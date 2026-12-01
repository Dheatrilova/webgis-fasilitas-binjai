var wms_layers = [];

var lyr_EsriSatelite_0 = new ol.layer.Tile({
  title: "Esri Satelite ",
  type: "base",
  opacity: 1.0,

  source: new ol.source.XYZ({
    attributions: " ",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  }),
});
var format_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_AR_50K_1 =
  format_ADMINISTRASIKECAMATAN_AR_50K_1.readFeatures(
    json_ADMINISTRASIKECAMATAN_AR_50K_1,
    { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" },
  );
var jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1.addFeatures(
  features_ADMINISTRASIKECAMATAN_AR_50K_1,
);
var lyr_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1,
  style: style_ADMINISTRASIKECAMATAN_AR_50K_1,
  popuplayertitle: "ADMINISTRASIKECAMATAN_AR_50K",
  interactive: true,
  title:
    '<img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_1.png" /> ADMINISTRASIKECAMATAN_AR_50K',
});
var format_ARENAOLAHRAGA_PT_50K_2 = new ol.format.GeoJSON();
var features_ARENAOLAHRAGA_PT_50K_2 =
  format_ARENAOLAHRAGA_PT_50K_2.readFeatures(json_ARENAOLAHRAGA_PT_50K_2, {
    dataProjection: "EPSG:4326",
    featureProjection: "EPSG:3857",
  });
var jsonSource_ARENAOLAHRAGA_PT_50K_2 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_ARENAOLAHRAGA_PT_50K_2.addFeatures(features_ARENAOLAHRAGA_PT_50K_2);
var lyr_ARENAOLAHRAGA_PT_50K_2 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_ARENAOLAHRAGA_PT_50K_2,
  style: style_ARENAOLAHRAGA_PT_50K_2,
  popuplayertitle: "ARENAOLAHRAGA_PT_50K",
  interactive: true,
  title:
    '<img src="styles/legend/ARENAOLAHRAGA_PT_50K_2.png" /> ARENAOLAHRAGA_PT_50K',
});
var format_PEMERINTAHAN_PT_50K_3 = new ol.format.GeoJSON();
var features_PEMERINTAHAN_PT_50K_3 = format_PEMERINTAHAN_PT_50K_3.readFeatures(
  json_PEMERINTAHAN_PT_50K_3,
  { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" },
);
var jsonSource_PEMERINTAHAN_PT_50K_3 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_PEMERINTAHAN_PT_50K_3.addFeatures(features_PEMERINTAHAN_PT_50K_3);
var lyr_PEMERINTAHAN_PT_50K_3 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_PEMERINTAHAN_PT_50K_3,
  style: style_PEMERINTAHAN_PT_50K_3,
  popuplayertitle: "PEMERINTAHAN_PT_50K",
  interactive: true,
  title:
    '<img src="styles/legend/PEMERINTAHAN_PT_50K_3.png" /> PEMERINTAHAN_PT_50K',
});
var format_PENDIDIKAN_PT_50K_4 = new ol.format.GeoJSON();
var features_PENDIDIKAN_PT_50K_4 = format_PENDIDIKAN_PT_50K_4.readFeatures(
  json_PENDIDIKAN_PT_50K_4,
  { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" },
);
var jsonSource_PENDIDIKAN_PT_50K_4 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_PENDIDIKAN_PT_50K_4.addFeatures(features_PENDIDIKAN_PT_50K_4);
var lyr_PENDIDIKAN_PT_50K_4 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_PENDIDIKAN_PT_50K_4,
  style: style_PENDIDIKAN_PT_50K_4,
  popuplayertitle: "PENDIDIKAN_PT_50K",
  interactive: true,
  title:
    '<img src="styles/legend/PENDIDIKAN_PT_50K_4.png" /> PENDIDIKAN_PT_50K',
});
var format_PUSKESMAS_PT_50K_5 = new ol.format.GeoJSON();
var features_PUSKESMAS_PT_50K_5 = format_PUSKESMAS_PT_50K_5.readFeatures(
  json_PUSKESMAS_PT_50K_5,
  { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" },
);
var jsonSource_PUSKESMAS_PT_50K_5 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_PUSKESMAS_PT_50K_5.addFeatures(features_PUSKESMAS_PT_50K_5);
var lyr_PUSKESMAS_PT_50K_5 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_PUSKESMAS_PT_50K_5,
  style: style_PUSKESMAS_PT_50K_5,
  popuplayertitle: "PUSKESMAS_PT_50K",
  interactive: true,
  title: '<img src="styles/legend/PUSKESMAS_PT_50K_5.png" /> PUSKESMAS_PT_50K',
});
var format_RUMAHSAKIT_PT_50K_6 = new ol.format.GeoJSON();
var features_RUMAHSAKIT_PT_50K_6 = format_RUMAHSAKIT_PT_50K_6.readFeatures(
  json_RUMAHSAKIT_PT_50K_6,
  { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" },
);
var jsonSource_RUMAHSAKIT_PT_50K_6 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_RUMAHSAKIT_PT_50K_6.addFeatures(features_RUMAHSAKIT_PT_50K_6);
var lyr_RUMAHSAKIT_PT_50K_6 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_RUMAHSAKIT_PT_50K_6,
  style: style_RUMAHSAKIT_PT_50K_6,
  popuplayertitle: "RUMAHSAKIT_PT_50K",
  interactive: true,
  title:
    '<img src="styles/legend/RUMAHSAKIT_PT_50K_6.png" /> RUMAHSAKIT_PT_50K',
});
var format_SUNGAI_LN_50K_7 = new ol.format.GeoJSON();
var features_SUNGAI_LN_50K_7 = format_SUNGAI_LN_50K_7.readFeatures(
  json_SUNGAI_LN_50K_7,
  { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" },
);
var jsonSource_SUNGAI_LN_50K_7 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_SUNGAI_LN_50K_7.addFeatures(features_SUNGAI_LN_50K_7);
var lyr_SUNGAI_LN_50K_7 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_SUNGAI_LN_50K_7,
  style: style_SUNGAI_LN_50K_7,
  popuplayertitle: "SUNGAI_LN_50K",
  interactive: true,
  title: '<img src="styles/legend/SUNGAI_LN_50K_7.png" /> SUNGAI_LN_50K',
});

lyr_EsriSatelite_0.setVisible(true);
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.setVisible(true);
lyr_ARENAOLAHRAGA_PT_50K_2.setVisible(true);
lyr_PEMERINTAHAN_PT_50K_3.setVisible(true);
lyr_PENDIDIKAN_PT_50K_4.setVisible(true);
lyr_PUSKESMAS_PT_50K_5.setVisible(true);
lyr_RUMAHSAKIT_PT_50K_6.setVisible(true);
lyr_SUNGAI_LN_50K_7.setVisible(true);
var layersList = [
  lyr_EsriSatelite_0,
  lyr_ADMINISTRASIKECAMATAN_AR_50K_1,
  lyr_ARENAOLAHRAGA_PT_50K_2,
  lyr_PEMERINTAHAN_PT_50K_3,
  lyr_PENDIDIKAN_PT_50K_4,
  lyr_PUSKESMAS_PT_50K_5,
  lyr_RUMAHSAKIT_PT_50K_6,
  lyr_SUNGAI_LN_50K_7,
];
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set("fieldAliases", {
  KDPPUM: "KDPPUM",
  NAMOBJ: "Nama Fasilitas",
  REMARK: "Keterangan",
  KDPBPS: "KDPBPS",
  FCODE: "Kode Unsur",
  LUASWH: "LUASWH",
  UUPP: "UUPP",
  SRS_ID: "SRS_ID",
  LCODE: "LCODE",
  METADATA: "METADATA",
  KDEBPS: "KDEBPS",
  KDEPUM: "KDEPUM",
  KDCBPS: "KDCBPS",
  KDCPUM: "KDCPUM",
  KDBBPS: "KDBBPS",
  KDBPUM: "KDBPUM",
  WADMKD: "WADMKD",
  WIADKD: "WIADKD",
  WADMKC: "WADMKC",
  WIADKC: "WIADKC",
  WADMKK: "WADMKK",
  WIADKK: "WIADKK",
  WADMPR: "WADMPR",
  WIADPR: "WIADPR",
  TIPADM: "TIPADM",
  SHAPE_Leng: "SHAPE_Leng",
  SHAPE_Area: "SHAPE_Area",
});
lyr_ARENAOLAHRAGA_PT_50K_2.set("fieldAliases", {
  NAMOBJ: "NAMOBJ",
  FCODE: "FCODE",
  ELEVAS: "ELEVAS",
  REMARK: "REMARK",
  SRS_ID: "SRS_ID",
  LCODE: "LCODE",
  METADATA: "METADATA",
});
lyr_PEMERINTAHAN_PT_50K_3.set("fieldAliases", {
  NAMOBJ: "NAMOBJ",
  FGSGOV: "FGSGOV",
  LUAS: "LUAS",
  FCODE: "FCODE",
  REMARK: "REMARK",
  SRS_ID: "SRS_ID",
  LCODE: "LCODE",
  METADATA: "METADATA",
});
lyr_PENDIDIKAN_PT_50K_4.set("fieldAliases", {
  NAMOBJ: "NAMOBJ",
  LUAS: "LUAS",
  KATPDK: "KATPDK",
  JLPDDK: "JLPDDK",
  FGGPDK: "FGGPDK",
  REMARK: "REMARK",
  FCODE: "FCODE",
  SRS_ID: "SRS_ID",
  LCODE: "LCODE",
  METADATA: "METADATA",
  JJGPDF: "JJGPDF",
  JNSPDL: "JNSPDL",
});
lyr_PUSKESMAS_PT_50K_5.set("fieldAliases", {
  NAMOBJ: "NAMOBJ",
  FCODE: "FCODE",
  LCODE: "LCODE",
  SRS_ID: "SRS_ID",
  REMARK: "REMARK",
  METADATA: "METADATA",
  KWKPKM_: "KWKPKM_",
  KMPPKM_: "KMPPKM_",
  JPLPKM_: "JPLPKM_",
  PKMKODE_: "PKMKODE_",
  PKMKAT_: "PKMKAT_",
  PKMLMT_: "PKMLMT_",
});
lyr_RUMAHSAKIT_PT_50K_6.set("fieldAliases", {
  NAMOBJ: "NAMOBJ",
  FCODE: "FCODE",
  LCODE: "LCODE",
  REMARK: "REMARK",
  METADATA: "METADATA",
  SRS_ID: "SRS_ID",
  TIPRST: "TIPRST",
  JPLYRS: "JPLYRS",
  ALAMAT: "ALAMAT",
});
lyr_SUNGAI_LN_50K_7.set("fieldAliases", {
  NAMOBJ: "NAMOBJ",
  TIPSNG: "TIPSNG",
  KLSSNG: "KLSSNG",
  FCODE: "FCODE",
  REMARK: "REMARK",
  SRS_ID: "SRS_ID",
  LCODE: "LCODE",
  METADATA: "METADATA",
  NAMWS: "NAMWS",
  NAMDAS: "NAMDAS",
  STATUS: "STATUS",
  WMAX: "WMAX",
  DBTMAX: "DBTMAX",
  SLPRT: "SLPRT",
  SHAPE_Leng: "SHAPE_Leng",
});
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set("fieldImages", {
  KDPPUM: "TextEdit",
  NAMOBJ: "TextEdit",
  REMARK: "TextEdit",
  KDPBPS: "TextEdit",
  FCODE: "TextEdit",
  LUASWH: "TextEdit",
  UUPP: "TextEdit",
  SRS_ID: "TextEdit",
  LCODE: "TextEdit",
  METADATA: "TextEdit",
  KDEBPS: "TextEdit",
  KDEPUM: "TextEdit",
  KDCBPS: "TextEdit",
  KDCPUM: "TextEdit",
  KDBBPS: "TextEdit",
  KDBPUM: "TextEdit",
  WADMKD: "TextEdit",
  WIADKD: "TextEdit",
  WADMKC: "TextEdit",
  WIADKC: "TextEdit",
  WADMKK: "TextEdit",
  WIADKK: "TextEdit",
  WADMPR: "TextEdit",
  WIADPR: "TextEdit",
  TIPADM: "Range",
  SHAPE_Leng: "TextEdit",
  SHAPE_Area: "TextEdit",
});
lyr_ARENAOLAHRAGA_PT_50K_2.set("fieldImages", {
  NAMOBJ: "TextEdit",
  FCODE: "TextEdit",
  ELEVAS: "TextEdit",
  REMARK: "TextEdit",
  SRS_ID: "TextEdit",
  LCODE: "TextEdit",
  METADATA: "TextEdit",
});
lyr_PEMERINTAHAN_PT_50K_3.set("fieldImages", {
  NAMOBJ: "TextEdit",
  FGSGOV: "Range",
  LUAS: "TextEdit",
  FCODE: "TextEdit",
  REMARK: "TextEdit",
  SRS_ID: "TextEdit",
  LCODE: "TextEdit",
  METADATA: "TextEdit",
});
lyr_PENDIDIKAN_PT_50K_4.set("fieldImages", {
  NAMOBJ: "TextEdit",
  LUAS: "TextEdit",
  KATPDK: "Range",
  JLPDDK: "Range",
  FGGPDK: "Range",
  REMARK: "TextEdit",
  FCODE: "TextEdit",
  SRS_ID: "TextEdit",
  LCODE: "TextEdit",
  METADATA: "TextEdit",
  JJGPDF: "Range",
  JNSPDL: "Range",
});
lyr_PUSKESMAS_PT_50K_5.set("fieldImages", {
  NAMOBJ: "TextEdit",
  FCODE: "TextEdit",
  LCODE: "TextEdit",
  SRS_ID: "TextEdit",
  REMARK: "TextEdit",
  METADATA: "TextEdit",
  KWKPKM_: "Range",
  KMPPKM_: "Range",
  JPLPKM_: "Range",
  PKMKODE_: "TextEdit",
  PKMKAT_: "Range",
  PKMLMT_: "TextEdit",
});
lyr_RUMAHSAKIT_PT_50K_6.set("fieldImages", {
  NAMOBJ: "TextEdit",
  FCODE: "TextEdit",
  LCODE: "TextEdit",
  REMARK: "TextEdit",
  METADATA: "TextEdit",
  SRS_ID: "TextEdit",
  TIPRST: "Range",
  JPLYRS: "Range",
  ALAMAT: "TextEdit",
});
lyr_SUNGAI_LN_50K_7.set("fieldImages", {
  NAMOBJ: "",
  TIPSNG: "",
  KLSSNG: "",
  FCODE: "",
  REMARK: "",
  SRS_ID: "",
  LCODE: "",
  METADATA: "",
  NAMWS: "",
  NAMDAS: "",
  STATUS: "",
  WMAX: "",
  DBTMAX: "",
  SLPRT: "",
  SHAPE_Leng: "",
});
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set("fieldLabels", {
  KDPPUM: "inline label - visible with data",
  NAMOBJ: "no label",
  REMARK: "inline label - visible with data",
  KDPBPS: "inline label - visible with data",
  FCODE: "inline label - visible with data",
  LUASWH: "header label - visible with data",
  UUPP: "inline label - visible with data",
  SRS_ID: "inline label - visible with data",
  LCODE: "inline label - visible with data",
  METADATA: "inline label - visible with data",
  KDEBPS: "inline label - visible with data",
  KDEPUM: "inline label - visible with data",
  KDCBPS: "inline label - visible with data",
  KDCPUM: "inline label - visible with data",
  KDBBPS: "inline label - visible with data",
  KDBPUM: "inline label - visible with data",
  WADMKD: "inline label - visible with data",
  WIADKD: "inline label - visible with data",
  WADMKC: "inline label - visible with data",
  WIADKC: "inline label - visible with data",
  WADMKK: "inline label - visible with data",
  WIADKK: "inline label - visible with data",
  WADMPR: "inline label - visible with data",
  WIADPR: "inline label - visible with data",
  TIPADM: "inline label - visible with data",
  SHAPE_Leng: "header label - visible with data",
  SHAPE_Area: "header label - visible with data",
});
lyr_ARENAOLAHRAGA_PT_50K_2.set("fieldLabels", {
  NAMOBJ: "no label",
  FCODE: "inline label - visible with data",
  ELEVAS: "inline label - visible with data",
  REMARK: "inline label - visible with data",
  SRS_ID: "inline label - visible with data",
  LCODE: "inline label - visible with data",
  METADATA: "inline label - always visible",
});
lyr_PEMERINTAHAN_PT_50K_3.set("fieldLabels", {
  NAMOBJ: "no label",
  FGSGOV: "inline label - visible with data",
  LUAS: "header label - visible with data",
  FCODE: "inline label - visible with data",
  REMARK: "inline label - visible with data",
  SRS_ID: "inline label - visible with data",
  LCODE: "inline label - visible with data",
  METADATA: "inline label - visible with data",
});
lyr_PENDIDIKAN_PT_50K_4.set("fieldLabels", {
  NAMOBJ: "no label",
  LUAS: "header label - visible with data",
  KATPDK: "inline label - visible with data",
  JLPDDK: "inline label - visible with data",
  FGGPDK: "inline label - visible with data",
  REMARK: "inline label - visible with data",
  FCODE: "inline label - visible with data",
  SRS_ID: "inline label - visible with data",
  LCODE: "inline label - visible with data",
  METADATA: "inline label - visible with data",
  JJGPDF: "inline label - visible with data",
  JNSPDL: "inline label - visible with data",
});
lyr_PUSKESMAS_PT_50K_5.set("fieldLabels", {
  NAMOBJ: "no label",
  FCODE: "inline label - visible with data",
  LCODE: "inline label - visible with data",
  SRS_ID: "inline label - visible with data",
  REMARK: "inline label - visible with data",
  METADATA: "inline label - visible with data",
  KWKPKM_: "inline label - visible with data",
  KMPPKM_: "inline label - visible with data",
  JPLPKM_: "inline label - visible with data",
  PKMKODE_: "inline label - visible with data",
  PKMKAT_: "inline label - visible with data",
  PKMLMT_: "inline label - visible with data",
});
lyr_RUMAHSAKIT_PT_50K_6.set("fieldLabels", {
  NAMOBJ: "no label",
  FCODE: "inline label - visible with data",
  LCODE: "inline label - visible with data",
  REMARK: "inline label - visible with data",
  METADATA: "inline label - visible with data",
  SRS_ID: "inline label - visible with data",
  TIPRST: "inline label - visible with data",
  JPLYRS: "inline label - visible with data",
  ALAMAT: "header label - visible with data",
});
lyr_SUNGAI_LN_50K_7.set("fieldLabels", {
  NAMOBJ: "no label",
  TIPSNG: "inline label - visible with data",
  KLSSNG: "inline label - visible with data",
  FCODE: "inline label - visible with data",
  REMARK: "inline label - always visible",
  SRS_ID: "inline label - visible with data",
  LCODE: "inline label - visible with data",
  METADATA: "inline label - visible with data",
  NAMWS: "inline label - visible with data",
  NAMDAS: "inline label - visible with data",
  STATUS: "inline label - visible with data",
  WMAX: "inline label - visible with data",
  DBTMAX: "inline label - visible with data",
  SLPRT: "inline label - visible with data",
  SHAPE_Leng: "inline label - always visible",
});
lyr_SUNGAI_LN_50K_7.on("precompose", function (evt) {
  evt.context.globalCompositeOperation = "normal";
});
