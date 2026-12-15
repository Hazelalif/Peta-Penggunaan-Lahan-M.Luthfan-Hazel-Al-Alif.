var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Tutupanlahan_1 = new ol.format.GeoJSON();
var features_Tutupanlahan_1 = format_Tutupanlahan_1.readFeatures(json_Tutupanlahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tutupanlahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupanlahan_1.addFeatures(features_Tutupanlahan_1);
var lyr_Tutupanlahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupanlahan_1, 
                style: style_Tutupanlahan_1,
                popuplayertitle: 'Tutupan lahan',
                interactive: true,
    title: 'Tutupan lahan<br />\
    <img src="styles/legend/Tutupanlahan_1_0.png" /> Empang<br />\
    <img src="styles/legend/Tutupanlahan_1_1.png" /> Hutan<br />\
    <img src="styles/legend/Tutupanlahan_1_2.png" /> Kebun<br />\
    <img src="styles/legend/Tutupanlahan_1_3.png" /> Ladang<br />\
    <img src="styles/legend/Tutupanlahan_1_4.png" /> Pasir<br />\
    <img src="styles/legend/Tutupanlahan_1_5.png" /> Permukiman<br />\
    <img src="styles/legend/Tutupanlahan_1_6.png" /> Sawah Irigasi<br />\
    <img src="styles/legend/Tutupanlahan_1_7.png" /> Tanah Kosong<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Tutupanlahan_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Tutupanlahan_1];
lyr_Tutupanlahan_1.set('fieldAliases', {'id': 'id', 'Tutupan LH': 'Tutupan LH', 'Nilai CP': 'Nilai CP', });
lyr_Tutupanlahan_1.set('fieldImages', {'id': 'TextEdit', 'Tutupan LH': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_Tutupanlahan_1.set('fieldLabels', {'id': 'no label', 'Tutupan LH': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_Tutupanlahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});