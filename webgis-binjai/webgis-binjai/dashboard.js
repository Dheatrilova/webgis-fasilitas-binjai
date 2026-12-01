(function () {
  "use strict";
  const pointLayers = [
    {
      key: "sport",
      label: "Arena Olahraga",
      layer: () => lyr_ARENAOLAHRAGA_PT_50K_2,
      color: "#8b5cf6",
    },
    {
      key: "government",
      label: "Pemerintahan",
      layer: () => lyr_PEMERINTAHAN_PT_50K_3,
      color: "#e59b35",
    },
    {
      key: "education",
      label: "Pendidikan",
      layer: () => lyr_PENDIDIKAN_PT_50K_4,
      color: "#3b82f6",
    },
    {
      key: "health",
      label: "Puskesmas",
      layer: () => lyr_PUSKESMAS_PT_50K_5,
      color: "#10a37f",
    },
    {
      key: "hospital",
      label: "Rumah Sakit",
      layer: () => lyr_RUMAHSAKIT_PT_50K_6,
      color: "#e05b64",
    },
  ];
  const districtLayer = lyr_ADMINISTRASIKECAMATAN_AR_50K_1;
  const districtFeatures = districtLayer.getSource().getFeatures();
  const districtName = (f) => {
    const raw = String(f.get("NAMOBJ") || "Kecamatan tidak diketahui").trim();
    return raw.toUpperCase() === "BINJAIKOTA" ? "BINJAI KOTA" : raw;
  };
  const allPoints = [];
  pointLayers.forEach((group) =>
    group
      .layer()
      .getSource()
      .getFeatures()
      .forEach((feature) => {
        const geom = feature.getGeometry();
        if (!geom || geom.getType() !== "Point") return;
        const coordinate = geom.getCoordinates();
        let district = "Di luar batas kecamatan";
        for (const area of districtFeatures) {
          const polygon = area.getGeometry();
          if (polygon && polygon.intersectsCoordinate(coordinate)) {
            district = districtName(area);
            break;
          }
        }
        allPoints.push({
          feature,
          group,
          name: String(feature.get("NAMOBJ") || "Tanpa nama"),
          district,
        });
      }),
  );

  const $ = (id) => document.getElementById(id);
  const search = $("search-input"),
    districtSelect = $("district-filter"),
    categorySelect = $("category-filter");
  const number = (n) => new Intl.NumberFormat("id-ID").format(n);
  $("stat-total").textContent = number(allPoints.length) - 1;
  $("stat-education").textContent = number(
    allPoints.filter((p) => p.group.key === "education").length,
  );
  $("stat-government").textContent = number(
    allPoints.filter((p) => p.group.key === "government").length,
  );
  $("stat-health").textContent = number(
    allPoints.filter((p) => ["health", "hospital"].includes(p.group.key))
      .length,
  );

  [...new Set(districtFeatures.map(districtName))]
    .sort((a, b) => a.localeCompare(b, "id"))
    .forEach((name) => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      districtSelect.appendChild(option);
    });

  const originalStyles = new Map();
  const districtOriginalStyle = districtLayer.getStyle();
  const riverLayer = lyr_SUNGAI_LN_50K_7;
  const riverOriginalStyle = riverLayer.getStyle();
  pointLayers.forEach((group) => {
    const layer = group.layer();
    originalStyles.set(layer, layer.getStyle());
  });

  function applyFilters() {
    const term = search.value.trim().toLocaleLowerCase("id");
    const chosenDistrict = districtSelect.value;
    const chosenCategory = categorySelect.value;

    // Hitung fasilitas yang sesuai dengan seluruh filter
    const filteredPoints = allPoints.filter((record) => {
      const matchCategory =
        chosenCategory === "all" ||
        chosenCategory === record.group.key ||
        (chosenCategory === "health" && record.group.key === "hospital");

      const matchDistrict =
        chosenDistrict === "all" || record.district === chosenDistrict;

      const matchName =
        !term || record.name.toLocaleLowerCase("id").includes(term);

      return matchCategory && matchDistrict && matchName;
    });

    // Simpan fasilitas yang lolos filter
    const visibleFeatures = new Set(
      filteredPoints.map((record) => record.feature),
    );

    const visible = filteredPoints.length;

    // Terapkan filter pada setiap layer fasilitas
    pointLayers.forEach((group) => {
      const layer = group.layer();
      const style = originalStyles.get(layer);

      layer.setStyle((feature, resolution) => {
        const show = visibleFeatures.has(feature);

        return show ? (style ? style(feature, resolution) : null) : null;
      });
    });

    // Filter wilayah kecamatan
    const chosenArea =
      chosenDistrict === "all"
        ? null
        : districtFeatures.find(
            (area) => districtName(area) === chosenDistrict,
          );

    districtLayer.setStyle((feature, resolution) => {
      if (!chosenArea || feature === chosenArea) {
        return districtOriginalStyle
          ? districtOriginalStyle(feature, resolution)
          : null;
      }
      return null;
    });

    // Filter sungai berdasarkan kecamatan
    riverLayer.setStyle((feature, resolution) => {
      if (!chosenArea) {
        return riverOriginalStyle
          ? riverOriginalStyle(feature, resolution)
          : null;
      }

      const geometry = feature.getGeometry();
      const areaGeometry = chosenArea.getGeometry();

      if (
        !geometry ||
        !areaGeometry ||
        !areaGeometry.intersectsExtent(geometry.getExtent())
      ) {
        return null;
      }

      return riverOriginalStyle
        ? riverOriginalStyle(feature, resolution)
        : null;
    });

    // Keterangan hasil filter
    let description = "";

    if (chosenDistrict === "all" && chosenCategory === "all" && !term) {
      description = `${number(visible)} titik fasilitas tersedia`;
    } else {
      description = `${number(visible)} dari ${number(allPoints.length)} titik ditampilkan`;
    }

    if (visible === 0) {
      description = "Tidak ada fasilitas yang ditemukan";
    }

    $("result-count").textContent = description;

    map.render();
  }

  [search, districtSelect, categorySelect].forEach((el) =>
    el.addEventListener("input", applyFilters),
  );
  districtSelect.addEventListener("change", () => {
    const selectedName = districtSelect.value;
    if (selectedName === "all") {
      map.getView().fit(districtLayer.getSource().getExtent(), {
        padding: [55, 55, 55, 55],
        duration: 650,
        maxZoom: 15,
      });
      return;
    }
    const selectedFeature = districtFeatures.find(
      (feature) => districtName(feature) === selectedName,
    );
    if (selectedFeature) {
      map.getView().fit(selectedFeature.getGeometry().getExtent(), {
        padding: [65, 65, 65, 65],
        duration: 650,
        maxZoom: 16,
      });
    }
  });
  $("reset-filter").addEventListener("click", () => {
    search.value = "";
    districtSelect.value = "all";
    categorySelect.value = "all";
    applyFilters();
    map.getView().fit(districtLayer.getSource().getExtent(), {
      padding: [55, 55, 55, 55],
      duration: 650,
      maxZoom: 15,
    });
  });
  $("zoom-city").addEventListener("click", () => {
    const extent = districtLayer.getSource().getExtent();
    map
      .getView()
      .fit(extent, { padding: [55, 55, 55, 55], duration: 650, maxZoom: 15 });
  });
  $("fullscreen-map").addEventListener("click", () => {
    const target = $("map-wrap");
    if (!document.fullscreenElement) {
      if (target.requestFullscreen) target.requestFullscreen();
    } else if (document.exitFullscreen) document.exitFullscreen();
    setTimeout(() => map.updateSize(), 250);
  });
  document.addEventListener("fullscreenchange", () =>
    setTimeout(() => map.updateSize(), 150),
  );
  applyFilters();
  // Ensure OpenLayers recalculates its viewport after the dashboard layout is painted.
  window.addEventListener("load", () =>
    setTimeout(() => {
      map.updateSize();
      map.getView().fit(districtLayer.getSource().getExtent(), {
        padding: [55, 55, 55, 55],
        duration: 0,
        maxZoom: 15,
      });
    }, 150),
  );
})();

// =====================================
// FITUR LOKASI SAYA
// =====================================

const myLocationButton = document.getElementById("btnMyLocation");

let userLocationLayer = null;
let userLocationWatch = null;

// Membuat layer lokasi pengguna
if (typeof map !== "undefined") {
  userLocationLayer = new ol.layer.Vector({
    source: new ol.source.Vector(),
    zIndex: 9999,
    style: new ol.style.Style({
      image: new ol.style.Circle({
        radius: 9,
        fill: new ol.style.Fill({
          color: "#2563eb",
        }),
        stroke: new ol.style.Stroke({
          color: "#ffffff",
          width: 3,
        }),
      }),
    }),
  });

  map.addLayer(userLocationLayer);
}

// Tombol lokasi
myLocationButton?.addEventListener("click", function () {
  if (!navigator.geolocation) {
    alert("Browser tidak mendukung fitur lokasi.");
    return;
  }

  myLocationButton.disabled = true;

  navigator.geolocation.getCurrentPosition(
    function (position) {
      const longitude = position.coords.longitude;
      const latitude = position.coords.latitude;

      const coordinate = ol.proj.fromLonLat([longitude, latitude]);

      // Hapus marker lokasi sebelumnya
      userLocationLayer.getSource().clear();

      // Buat marker lokasi pengguna
      const marker = new ol.Feature({
        geometry: new ol.geom.Point(coordinate),
      });

      userLocationLayer.getSource().addFeature(marker);

      // Pusatkan peta
      map.getView().animate({
        center: coordinate,
        zoom: 17,
        duration: 1000,
      });

      myLocationButton.disabled = false;
    },

    function (error) {
      let message = "Lokasi tidak berhasil ditemukan.";

      if (error.code === 1) {
        message = "Izin lokasi ditolak. Izinkan akses lokasi pada browser.";
      } else if (error.code === 2) {
        message = "Informasi lokasi tidak tersedia.";
      } else if (error.code === 3) {
        message = "Waktu pencarian lokasi habis.";
      }

      alert(message);
      myLocationButton.disabled = false;
    },

    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
    },
  );
});

/* =====================================
   CUSTOM LAYER CONTROL
===================================== */

// Pastikan peta sudah tersedia
if (typeof map !== "undefined") {
  // Membuat basemap OpenStreetMap
  const osmLayer = new ol.layer.Tile({
    source: new ol.source.OSM(),
    visible: false,
    properties: {
      title: "OpenStreetMap",
    },
  });

  // Masukkan OSM pada urutan paling bawah
  map.getLayers().insertAt(0, osmLayer);

  // Referensi basemap Esri
  const esriLayer = lyr_EsriSatelite_0;

  // Daftar layer tematik
  const thematicLayers = {
    "layer-district": lyr_ADMINISTRASIKECAMATAN_AR_50K_1,
    "layer-sport": lyr_ARENAOLAHRAGA_PT_50K_2,
    "layer-government": lyr_PEMERINTAHAN_PT_50K_3,
    "layer-education": lyr_PENDIDIKAN_PT_50K_4,
    "layer-health": lyr_PUSKESMAS_PT_50K_5,
    "layer-hospital": lyr_RUMAHSAKIT_PT_50K_6,
    "layer-river": lyr_SUNGAI_LN_50K_7,
  };

  // Buka dan tutup panel
  const layerButton = document.getElementById("layer-toggle-button");
  const layerPanel = document.getElementById("layer-control-panel");
  const closeLayerPanel = document.getElementById("close-layer-panel");

  layerButton.addEventListener("click", () => {
    layerPanel.classList.toggle("active");
  });

  closeLayerPanel.addEventListener("click", () => {
    layerPanel.classList.remove("active");
  });

  // Pilihan basemap
  document.querySelectorAll('input[name="basemap"]').forEach((input) => {
    input.addEventListener("change", function () {
      const useEsri = this.value === "esri";

      esriLayer.setVisible(useEsri);
      osmLayer.setVisible(!useEsri);

      map.render();
    });
  });

  // Kontrol visibilitas layer tematik
  Object.entries(thematicLayers).forEach(([id, layer]) => {
    const checkbox = document.getElementById(id);

    checkbox.addEventListener("change", function () {
      layer.setVisible(this.checked);
      map.render();
    });
  });
}

/* ========================================
   CUSTOM POPUP WEBGIS
======================================== */

// Daftar seluruh layer yang mendukung popup
const popupLayerConfigs = [
  { layer: lyr_ARENAOLAHRAGA_PT_50K_2, key: "sport", label: "Arena Olahraga" },
  {
    layer: lyr_PEMERINTAHAN_PT_50K_3,
    key: "government",
    label: "Pemerintahan",
  },
  { layer: lyr_PENDIDIKAN_PT_50K_4, key: "education", label: "Pendidikan" },
  { layer: lyr_PUSKESMAS_PT_50K_5, key: "health", label: "Puskesmas" },
  { layer: lyr_RUMAHSAKIT_PT_50K_6, key: "hospital", label: "Rumah Sakit" },
  {
    layer: lyr_ADMINISTRASIKECAMATAN_AR_50K_1,
    key: "district",
    label: "Wilayah Administrasi",
  },
  { layer: lyr_SUNGAI_LN_50K_7, key: "river", label: "Sungai" },
];

// Nama atribut yang ditampilkan pada popup.
const popupFieldLabels = {
  REMARK: "Keterangan",
  ELEVAS: "Elevasi",
  FGSGOV: "Kode kategori pemerintahan",
  LUAS: "Luas objek",
  KATPDK: "Kategori pendidikan",
  JLPDDK: "Jenjang pendidikan",
  FGGPDK: "Fungsi pendidikan",
  JJGPDF: "Jenis/jenjang fasilitas",
  JNSPDL: "Jenis pendidikan",
  PKMKAT_: "Kategori puskesmas",
  PKMKODE_: "Kode puskesmas",
  TIPRST: "Tipe rumah sakit",
  JPLYRS: "Jumlah pelayanan",
  ALAMAT: "Alamat",
  WADMKD: "Desa/Kelurahan",
  WADMKC: "Kecamatan",
  WADMKK: "Kota/Kabupaten",
  WADMPR: "Provinsi",
  TIPADM: "Tipe administrasi",
  LUASWH: "Luas wilayah",
  TIPSNG: "Tipe sungai",
  KLSSNG: "Kelas sungai",
  NAMWS: "Wilayah sungai",
  NAMDAS: "Daerah aliran sungai",
  STATUS: "Status sungai",
  WMAX: "Lebar maksimum",
  DBTMAX: "Kedalaman maksimum",
  SLPRT: "Kemiringan sungai",
};

// Urutan atribut dibuat sesuai jenis objek agar informasi terpenting muncul lebih dulu.
// Field teknis seperti FCODE, LCODE, SRS_ID, dan METADATA tidak ditampilkan.
const popupFieldOrders = {
  sport: ["REMARK", "ELEVAS"],
  government: ["REMARK", "FGSGOV", "LUAS"],
  education: ["KATPDK", "JLPDDK", "JNSPDL", "FGGPDK", "JJGPDF", "REMARK"],
  health: ["PKMKAT_", "PKMKODE_", "REMARK"],
  hospital: ["TIPRST", "JPLYRS", "ALAMAT", "REMARK"],
  district: ["WADMKD", "WADMKC", "WADMKK", "WADMPR", "TIPADM", "LUASWH"],
  river: [
    "TIPSNG",
    "KLSSNG",
    "STATUS",
    "NAMWS",
    "NAMDAS",
    "WMAX",
    "DBTMAX",
    "SLPRT",
    "REMARK",
  ],
};

const popupDescriptions = {
  sport: "Informasi lokasi arena olahraga yang dipetakan di Kota Binjai.",
  government: "Informasi instansi dan fasilitas pemerintahan.",
  education: "Informasi fasilitas dan jenjang pendidikan.",
  health: "Informasi lokasi fasilitas pelayanan kesehatan tingkat pertama.",
  hospital: "Informasi rumah sakit dan layanan yang tercatat pada data peta.",
  district: "Informasi wilayah administrasi pada area yang dipilih.",
  river: "Informasi unsur sungai dan karakteristiknya berdasarkan data peta.",
};

function formatPopupValue(value) {
  if (
    value === null ||
    value === undefined ||
    String(value).trim() === "" ||
    String(value).toLowerCase() === "null"
  )
    return "";

  if (typeof value === "number") {
    return value.toLocaleString("id-ID", { maximumFractionDigits: 3 });
  }
  return String(value).trim();
}

// Sembunyikan atribut yang nilainya kosong atau nol agar popup lebih ringkas.
function isPopupValueVisible(value) {
  const formattedValue = formatPopupValue(value);
  if (!formattedValue) return false;

  // Mencakup 0, 0.0, 0,00, dan variasi nol lainnya.
  if (/^[+-]?0+(?:[.,]0+)?$/.test(formattedValue)) return false;

  return true;
}

function createCustomPopup(feature, category, categoryKey) {
  const properties = feature.getProperties();
  const popupContent = document.getElementById("popup-content");
  if (!popupContent) return;

  const wrapper = document.createElement("div");
  wrapper.className = "custom-popup";

  const header = document.createElement("div");
  header.className = "custom-popup-header";

  const categoryLabel = document.createElement("span");
  categoryLabel.className = "custom-popup-category";
  categoryLabel.textContent = category;

  const title = document.createElement("h3");
  title.className = "custom-popup-title";
  title.textContent = formatPopupValue(properties.NAMOBJ) || "Objek tanpa nama";

  const description = document.createElement("p");
  description.className = "custom-popup-description";
  description.textContent =
    popupDescriptions[categoryKey] || "Informasi objek pada peta.";

  header.append(categoryLabel, title, description);
  wrapper.appendChild(header);

  const detail = document.createElement("div");
  detail.className = "custom-popup-details";

  const sectionTitle = document.createElement("div");
  sectionTitle.className = "custom-popup-section-title";
  sectionTitle.textContent = "INFORMASI OBJEK";
  detail.appendChild(sectionTitle);

  const fieldOrder = popupFieldOrders[categoryKey] || [];
  const shownFields = fieldOrder
    .map((key) => [key, properties[key]])
    .filter(
      ([key, value]) => key in popupFieldLabels && isPopupValueVisible(value),
    );

  if (shownFields.length === 0) {
    const empty = document.createElement("p");
    empty.className = "custom-popup-empty";
    empty.textContent =
      "Belum ada atribut tambahan yang tersedia untuk objek ini.";
    detail.appendChild(empty);
  } else {
    shownFields.forEach(([key, value]) => {
      const row = document.createElement("div");
      row.className = "custom-popup-row";

      const fieldLabel = document.createElement("span");
      fieldLabel.className = "custom-popup-label";
      fieldLabel.textContent = popupFieldLabels[key];

      const fieldValue = document.createElement("span");
      fieldValue.className = "custom-popup-value";
      fieldValue.textContent = formatPopupValue(value);

      row.append(fieldLabel, fieldValue);
      detail.appendChild(row);
    });
  }

  wrapper.appendChild(detail);
  popupContent.replaceChildren(wrapper);
}

// Klik objek pada peta untuk menampilkan informasi sesuai jenis layer.
map.on("singleclick", function (evt) {
  const featureInfo = map.forEachFeatureAtPixel(
    evt.pixel,
    function (feature, layer) {
      const selectedLayer = popupLayerConfigs.find(
        (item) => item.layer === layer,
      );
      if (!selectedLayer) return null;
      return {
        feature,
        category: selectedLayer.label,
        categoryKey: selectedLayer.key,
      };
    },
    {
      hitTolerance: 8,
      layerFilter: (layer) =>
        popupLayerConfigs.some((item) => item.layer === layer),
    },
  );

  if (featureInfo) {
    createCustomPopup(
      featureInfo.feature,
      featureInfo.category,
      featureInfo.categoryKey,
    );
    overlayPopup.setPosition(evt.coordinate);
  } else {
    overlayPopup.setPosition(undefined);
  }
});

/* =====================================
   FITUR UKUR JARAK
===================================== */
(function initDistanceMeasure() {
  const startButton = document.getElementById("measure-start");
  const clearButton = document.getElementById("measure-clear");
  const result = document.getElementById("measure-result");
  if (!startButton || !clearButton || !result || typeof map === "undefined")
    return;

  const measureSource = new ol.source.Vector();
  const measureLayer = new ol.layer.Vector({
    source: measureSource,
    zIndex: 10000,
    style: new ol.style.Style({
      fill: new ol.style.Fill({ color: "rgba(13, 148, 136, 0.12)" }),
      stroke: new ol.style.Stroke({
        color: "#0d9488",
        width: 3,
        lineDash: [8, 6],
      }),
      image: new ol.style.Circle({
        radius: 5,
        fill: new ol.style.Fill({ color: "#ffffff" }),
        stroke: new ol.style.Stroke({ color: "#0d9488", width: 2 }),
      }),
    }),
  });
  map.addLayer(measureLayer);

  let drawInteraction = null;
  let isMeasuring = false;

  function formatDistance(line) {
    const meters = ol.sphere.getLength(line, {
      projection: map.getView().getProjection(),
    });
    if (meters >= 1000)
      return (
        (meters / 1000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) +
        " km"
      );
    return meters.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " m";
  }

  function stopMeasure() {
    if (drawInteraction) map.removeInteraction(drawInteraction);
    drawInteraction = null;
    isMeasuring = false;
    startButton.textContent = "📏";
    startButton.title = "Mulai pengukuran jarak";
    startButton.classList.remove("is-active");
  }

  startButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isMeasuring) {
      stopMeasure();
      return;
    }
    isMeasuring = true;
    startButton.textContent = "■";
    startButton.title = "Akhiri pengukuran";
    startButton.classList.add("is-active");
    result.hidden = false;
    result.textContent = "Klik titik pada peta untuk mengukur";
    drawInteraction = new ol.interaction.Draw({
      source: measureSource,
      type: "LineString",
    });
    map.addInteraction(drawInteraction);
    drawInteraction.on("drawstart", (event) => {
      result.hidden = false;
      result.textContent = "Mengukur...";
      event.feature.getGeometry().on("change", (geometryEvent) => {
        result.textContent =
          "Jarak sementara: " + formatDistance(geometryEvent.target);
      });
    });
    drawInteraction.on("drawend", (event) => {
      result.hidden = false;
      result.textContent =
        "Jarak: " + formatDistance(event.feature.getGeometry());
      stopMeasure();
    });
  });

  clearButton.addEventListener("click", (event) => {
    event.stopPropagation();
    measureSource.clear();
    result.textContent = "";
    result.hidden = true;
    stopMeasure();
  });
})();
