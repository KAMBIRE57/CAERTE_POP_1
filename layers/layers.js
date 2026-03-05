var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PRO_1 = new ol.format.GeoJSON();
var features_PRO_1 = format_PRO_1.readFeatures(json_PRO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PRO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PRO_1.addFeatures(features_PRO_1);
var lyr_PRO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PRO_1, 
                style: style_PRO_1,
                popuplayertitle: 'PRO',
                interactive: true,
    title: 'PRO<br />\
    <img src="styles/legend/PRO_1_0.png" /> 70036 - 277205<br />\
    <img src="styles/legend/PRO_1_1.png" /> 277205 - 484375<br />\
    <img src="styles/legend/PRO_1_2.png" /> 484375 - 691544<br />\
    <img src="styles/legend/PRO_1_3.png" /> 691544 - 898713<br />\
    <img src="styles/legend/PRO_1_4.png" /> 898713 - 1105882<br />\
    <img src="styles/legend/PRO_1_5.png" /> 1105882 - 1313052<br />\
    <img src="styles/legend/PRO_1_6.png" /> 1313052 - 1520221<br />\
    <img src="styles/legend/PRO_1_7.png" /> 1520221 - 1727390<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_PRO_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_PRO_1];
lyr_PRO_1.set('fieldAliases', {'COUNTRY': 'COUNTRY', 'NAME_2': 'NAME_2', 'pop_19_POP': 'pop_19_POP', });
lyr_PRO_1.set('fieldImages', {'COUNTRY': 'TextEdit', 'NAME_2': 'TextEdit', 'pop_19_POP': 'TextEdit', });
lyr_PRO_1.set('fieldLabels', {'COUNTRY': 'hidden field', 'NAME_2': 'inline label - always visible', 'pop_19_POP': 'inline label - always visible', });
lyr_PRO_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});