var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ADMINISTRASIDESA_AR_25K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIDESA_AR_25K_1 = format_ADMINISTRASIDESA_AR_25K_1.readFeatures(json_ADMINISTRASIDESA_AR_25K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIDESA_AR_25K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIDESA_AR_25K_1.addFeatures(features_ADMINISTRASIDESA_AR_25K_1);
var lyr_ADMINISTRASIDESA_AR_25K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIDESA_AR_25K_1, 
                style: style_ADMINISTRASIDESA_AR_25K_1,
                popuplayertitle: 'ADMINISTRASIDESA_AR_25K',
                interactive: true,
                title: '<img src="styles/legend/ADMINISTRASIDESA_AR_25K_1.png" /> ADMINISTRASIDESA_AR_25K'
            });
var format_Objekwisatakotabatu_2 = new ol.format.GeoJSON();
var features_Objekwisatakotabatu_2 = format_Objekwisatakotabatu_2.readFeatures(json_Objekwisatakotabatu_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Objekwisatakotabatu_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Objekwisatakotabatu_2.addFeatures(features_Objekwisatakotabatu_2);
var lyr_Objekwisatakotabatu_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Objekwisatakotabatu_2, 
                style: style_Objekwisatakotabatu_2,
                popuplayertitle: 'Objek wisata kota batu',
                interactive: true,
                title: 'Objek wisata kota batu'
            });
var format_ObjekwisatakotabatuSHP_3 = new ol.format.GeoJSON();
var features_ObjekwisatakotabatuSHP_3 = format_ObjekwisatakotabatuSHP_3.readFeatures(json_ObjekwisatakotabatuSHP_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ObjekwisatakotabatuSHP_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ObjekwisatakotabatuSHP_3.addFeatures(features_ObjekwisatakotabatuSHP_3);
var lyr_ObjekwisatakotabatuSHP_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ObjekwisatakotabatuSHP_3, 
                style: style_ObjekwisatakotabatuSHP_3,
                popuplayertitle: 'Objek wisata kota batu SHP',
                interactive: true,
                title: '<img src="styles/legend/ObjekwisatakotabatuSHP_3.png" /> Objek wisata kota batu SHP'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ADMINISTRASIDESA_AR_25K_1.setVisible(true);lyr_Objekwisatakotabatu_2.setVisible(true);lyr_ObjekwisatakotabatuSHP_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ADMINISTRASIDESA_AR_25K_1,lyr_Objekwisatakotabatu_2,lyr_ObjekwisatakotabatuSHP_3];
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Objekwisatakotabatu_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_ObjekwisatakotabatuSHP_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Dusun': 'Dusun', 'Jenis': 'Jenis', 'Garis Bujr': 'Garis Bujr', 'Garis Lint': 'Garis Lint', });
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldImages', {'KDPPUM': '', 'NAMOBJ': '', 'REMARK': '', 'KDPBPS': '', 'FCODE': '', 'LUASWH': '', 'UUPP': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'KDEBPS': '', 'KDEPUM': '', 'KDCBPS': '', 'KDCPUM': '', 'KDBBPS': '', 'KDBPUM': '', 'WADMKD': '', 'WIADKD': '', 'WADMKC': '', 'WIADKC': '', 'WADMKK': '', 'WIADKK': '', 'WADMPR': '', 'WIADPR': '', 'TIPADM': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Objekwisatakotabatu_2.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_ObjekwisatakotabatuSHP_3.set('fieldImages', {'id': '', 'Name': '', 'Dusun': '', 'Jenis': '', 'Garis Bujr': '', 'Garis Lint': '', });
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Objekwisatakotabatu_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_ObjekwisatakotabatuSHP_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'Dusun': 'no label', 'Jenis': 'no label', 'Garis Bujr': 'no label', 'Garis Lint': 'no label', });
lyr_ObjekwisatakotabatuSHP_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});