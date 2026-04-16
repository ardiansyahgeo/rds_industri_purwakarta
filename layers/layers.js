var wms_layers = [];


        var lyr_googlehybrid_0 = new ol.layer.Tile({
            'title': 'google  hybrid',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_kecamatan_1 = new ol.format.GeoJSON();
var features_kecamatan_1 = format_kecamatan_1.readFeatures(json_kecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_1.addFeatures(features_kecamatan_1);
var lyr_kecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_1, 
                style: style_kecamatan_1,
                popuplayertitle: "kecamatan",
                interactive: true,
    title: 'kecamatan<br />\
    <img src="styles/legend/kecamatan_1_0.png" /> Babakancikao<br />\
    <img src="styles/legend/kecamatan_1_1.png" /> Bungursari<br />\
    <img src="styles/legend/kecamatan_1_2.png" /> Campaka<br />\
    <img src="styles/legend/kecamatan_1_3.png" /> Cibatu<br />\
    <img src="styles/legend/kecamatan_1_4.png" /> Jatiluhur<br />\
    <img src="styles/legend/kecamatan_1_5.png" /> Purwakarta<br />\
    <img src="styles/legend/kecamatan_1_6.png" /> Sukatani<br />'
        });
var format_kawasan_industri_2 = new ol.format.GeoJSON();
var features_kawasan_industri_2 = format_kawasan_industri_2.readFeatures(json_kawasan_industri_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kawasan_industri_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kawasan_industri_2.addFeatures(features_kawasan_industri_2);
var lyr_kawasan_industri_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kawasan_industri_2, 
                style: style_kawasan_industri_2,
                popuplayertitle: "kawasan_industri",
                interactive: true,
                title: '<img src="styles/legend/kawasan_industri_2.png" /> kawasan_industri'
            });
var format_SELURUHINDUSTRI_3 = new ol.format.GeoJSON();
var features_SELURUHINDUSTRI_3 = format_SELURUHINDUSTRI_3.readFeatures(json_SELURUHINDUSTRI_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SELURUHINDUSTRI_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SELURUHINDUSTRI_3.addFeatures(features_SELURUHINDUSTRI_3);
var lyr_SELURUHINDUSTRI_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SELURUHINDUSTRI_3, 
                style: style_SELURUHINDUSTRI_3,
                popuplayertitle: "SELURUH INDUSTRI",
                interactive: true,
                title: '<img src="styles/legend/SELURUHINDUSTRI_3.png" /> SELURUH INDUSTRI'
            });
var format_mbayuli_4 = new ol.format.GeoJSON();
var features_mbayuli_4 = format_mbayuli_4.readFeatures(json_mbayuli_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mbayuli_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mbayuli_4.addFeatures(features_mbayuli_4);
var lyr_mbayuli_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mbayuli_4, 
                style: style_mbayuli_4,
                popuplayertitle: "mba yuli",
                interactive: true,
                title: '<img src="styles/legend/mbayuli_4.png" /> mba yuli'
            });
var format_mbatya_5 = new ol.format.GeoJSON();
var features_mbatya_5 = format_mbatya_5.readFeatures(json_mbatya_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mbatya_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mbatya_5.addFeatures(features_mbatya_5);
var lyr_mbatya_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mbatya_5, 
                style: style_mbatya_5,
                popuplayertitle: "mba tya",
                interactive: true,
                title: '<img src="styles/legend/mbatya_5.png" /> mba tya'
            });
var format_pakhendrayana_6 = new ol.format.GeoJSON();
var features_pakhendrayana_6 = format_pakhendrayana_6.readFeatures(json_pakhendrayana_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pakhendrayana_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pakhendrayana_6.addFeatures(features_pakhendrayana_6);
var lyr_pakhendrayana_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pakhendrayana_6, 
                style: style_pakhendrayana_6,
                popuplayertitle: "pak hendrayana",
                interactive: true,
                title: '<img src="styles/legend/pakhendrayana_6.png" /> pak hendrayana'
            });

lyr_googlehybrid_0.setVisible(true);lyr_kecamatan_1.setVisible(true);lyr_kawasan_industri_2.setVisible(true);lyr_SELURUHINDUSTRI_3.setVisible(true);lyr_mbayuli_4.setVisible(true);lyr_mbatya_5.setVisible(true);lyr_pakhendrayana_6.setVisible(true);
var layersList = [lyr_googlehybrid_0,lyr_kecamatan_1,lyr_kawasan_industri_2,lyr_SELURUHINDUSTRI_3,lyr_mbayuli_4,lyr_mbatya_5,lyr_pakhendrayana_6];
lyr_kecamatan_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', });
lyr_kawasan_industri_2.set('fieldAliases', {'KI': 'KI', });
lyr_SELURUHINDUSTRI_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAME': 'Nama Industri', 'LAYER': 'Jenis Industri', 'KML_FOLDER': 'Status', 'KI': 'Kawasan Industri', 'WADMKC': 'Kecamatan', 'WADMKD': 'kelurahan', 'surveyor': 'surveyor', });
lyr_mbayuli_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAME': 'Nama Industri', 'LAYER': 'Jenis Industri', 'KML_FOLDER': 'Status', 'KI': 'Kawasan Industri', 'WADMKC': 'Kecamatan', 'WADMKD': 'kelurahan', 'surveyor': 'surveyor', });
lyr_mbatya_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAME': 'Nama Industri', 'LAYER': 'Jenis Industri', 'KML_FOLDER': 'Status', 'KI': 'Kawasan Industri', 'WADMKC': 'Kecamatan', 'WADMKD': 'kelurahan', 'surveyor': 'surveyor', });
lyr_pakhendrayana_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAME': 'Nama Industri', 'LAYER': 'Jenis Industri', 'KML_FOLDER': 'Status', 'KI': 'Kawasan Industri', 'WADMKC': 'Kecamatan', 'WADMKD': 'kelurahan', 'surveyor': 'surveyor', });
lyr_kecamatan_1.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', });
lyr_kawasan_industri_2.set('fieldImages', {'KI': 'TextEdit', });
lyr_SELURUHINDUSTRI_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAME': 'TextEdit', 'LAYER': 'TextEdit', 'KML_FOLDER': 'TextEdit', 'KI': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'surveyor': 'TextEdit', });
lyr_mbayuli_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAME': 'TextEdit', 'LAYER': 'TextEdit', 'KML_FOLDER': 'TextEdit', 'KI': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'surveyor': 'TextEdit', });
lyr_mbatya_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAME': 'TextEdit', 'LAYER': 'TextEdit', 'KML_FOLDER': 'TextEdit', 'KI': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'surveyor': 'TextEdit', });
lyr_pakhendrayana_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAME': 'TextEdit', 'LAYER': 'TextEdit', 'KML_FOLDER': 'TextEdit', 'KI': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'surveyor': 'TextEdit', });
lyr_kecamatan_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', });
lyr_kawasan_industri_2.set('fieldLabels', {'KI': 'inline label - always visible', });
lyr_SELURUHINDUSTRI_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAME': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'KML_FOLDER': 'inline label - always visible', 'KI': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'surveyor': 'inline label - always visible', });
lyr_mbayuli_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAME': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'KML_FOLDER': 'inline label - always visible', 'KI': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'surveyor': 'inline label - always visible', });
lyr_mbatya_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAME': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'KML_FOLDER': 'inline label - always visible', 'KI': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'surveyor': 'inline label - always visible', });
lyr_pakhendrayana_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAME': 'inline label - always visible', 'LAYER': 'inline label - always visible', 'KML_FOLDER': 'inline label - always visible', 'KI': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'surveyor': 'inline label - always visible', });
lyr_pakhendrayana_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});