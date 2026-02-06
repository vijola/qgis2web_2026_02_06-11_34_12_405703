var wms_layers = [];


        var lyr_Googlesatelit_0 = new ol.layer.Tile({
            'title': 'Google satelit',
            'opacity': 0.600000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_belapodlagaclip_1 = new ol.format.GeoJSON();
var features_belapodlagaclip_1 = format_belapodlagaclip_1.readFeatures(json_belapodlagaclip_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_belapodlagaclip_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_belapodlagaclip_1.addFeatures(features_belapodlagaclip_1);
var lyr_belapodlagaclip_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_belapodlagaclip_1, 
                style: style_belapodlagaclip_1,
                popuplayertitle: 'bela podlaga clip',
                interactive: true,
                title: '<img src="styles/legend/belapodlagaclip_1.png" /> bela podlaga clip'
            });
var format_objekti_bcp_zdruzeno_2 = new ol.format.GeoJSON();
var features_objekti_bcp_zdruzeno_2 = format_objekti_bcp_zdruzeno_2.readFeatures(json_objekti_bcp_zdruzeno_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_objekti_bcp_zdruzeno_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_objekti_bcp_zdruzeno_2.addFeatures(features_objekti_bcp_zdruzeno_2);
var lyr_objekti_bcp_zdruzeno_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_objekti_bcp_zdruzeno_2, 
                style: style_objekti_bcp_zdruzeno_2,
                popuplayertitle: 'objekti_bcp_zdruzeno',
                interactive: true,
                title: '<img src="styles/legend/objekti_bcp_zdruzeno_2.png" /> objekti_bcp_zdruzeno'
            });
var format_mostovi_GJI_3 = new ol.format.GeoJSON();
var features_mostovi_GJI_3 = format_mostovi_GJI_3.readFeatures(json_mostovi_GJI_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mostovi_GJI_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mostovi_GJI_3.addFeatures(features_mostovi_GJI_3);
var lyr_mostovi_GJI_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mostovi_GJI_3, 
                style: style_mostovi_GJI_3,
                popuplayertitle: 'mostovi_GJI',
                interactive: true,
                title: '<img src="styles/legend/mostovi_GJI_3.png" /> mostovi_GJI'
            });
var group_ortofoto = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ortofoto'});

lyr_Googlesatelit_0.setVisible(true);lyr_belapodlagaclip_1.setVisible(true);lyr_objekti_bcp_zdruzeno_2.setVisible(true);lyr_mostovi_GJI_3.setVisible(true);
var layersList = [lyr_Googlesatelit_0,lyr_belapodlagaclip_1,lyr_objekti_bcp_zdruzeno_2,lyr_mostovi_GJI_3];
lyr_belapodlagaclip_1.set('fieldAliases', {'id': 'id', });
lyr_objekti_bcp_zdruzeno_2.set('fieldAliases', {'ODSEK': 'ODSEK', 'STAC_ZAC': 'STAC_ZAC', 'STAC_KON': 'STAC_KON', 'DOLZINA': 'DOLZINA', 'SIFRA': 'SIFRA', 'KRAJ': 'KRAJ', 'OBJEKT': 'OBJEKT', 'TIP': 'TIP', 'MATNK1': 'MATNK1', 'MATNK2': 'MATNK2', 'TIP_PREM': 'TIP_PREM', 'IME': 'IME', 'KOT': 'KOT', 'ODPRT1': 'ODPRT1', 'ODPRT2': 'ODPRT2', 'SIRV': 'SIRV', 'SIRHL': 'SIRHL', 'SIRHD': 'SIRHD', 'SVVIS': 'SVVIS', 'OMEJ': 'OMEJ', 'OBVOZ': 'OBVOZ', 'OPOMBA': 'OPOMBA', 'POSEG': 'POSEG', 'STPOLJ': 'STPOLJ', 'OPREMA': 'OPREMA', 'BcpID': 'BcpID', 'IDPRED': 'IDPRED', 'DAT_ZAC': 'DAT_ZAC', 'DAT_KON': 'DAT_KON', 'USER_ZAC': 'USER_ZAC', 'USER_KON': 'USER_KON', 'Priloge': 'Priloge', 'CreatedBy': 'CreatedBy', 'CreateTime': 'CreateTime', 'ID': 'ID', 'ModifiedBy': 'ModifiedBy', 'ModifyTime': 'ModifyTime', 'layer': 'layer', 'path': 'path', });
lyr_mostovi_GJI_3.set('fieldAliases', {'fid': 'fid', 'FEATUREID': 'FEATUREID', 'EID_LINIJA': 'EID_LINIJA', 'ID_UPRAVLJ': 'ID_UPRAVLJ', 'GJI_TEMATI': 'GJI_TEMATI', 'GJI_VRSTA_': 'GJI_VRSTA_', 'CC_KLASIFI': 'CC_KLASIFI', 'GJI_VRST_1': 'GJI_VRST_1', 'NATANCNOST': 'NATANCNOST', 'NATANCNO_1': 'NATANCNO_1', 'GJI_VIR_ID': 'GJI_VIR_ID', 'DATUM_VIRA': 'DATUM_VIRA', 'GJI_ID': 'GJI_ID', 'ZUNANJA_TL': 'ZUNANJA_TL', 'ZUNANJA_VE': 'ZUNANJA_VE', 'GJI_OPUSCE': 'GJI_OPUSCE', 'LETO_IZGRA': 'LETO_IZGRA', 'DATUM_H_ID': 'DATUM_H_ID', 'GJI_ATR1_I': 'GJI_ATR1_I', 'GJI_ATR2_I': 'GJI_ATR2_I', 'GJI_ATR3_I': 'GJI_ATR3_I', 'GJI_ATR4_I': 'GJI_ATR4_I', 'GJI_ATR5_I': 'GJI_ATR5_I', 'OPIS': 'OPIS', 'DATUM_SYS': 'DATUM_SYS', 'RPE_OBCINE': 'RPE_OBCINE', });
lyr_belapodlagaclip_1.set('fieldImages', {'id': 'TextEdit', });
lyr_objekti_bcp_zdruzeno_2.set('fieldImages', {'ODSEK': 'TextEdit', 'STAC_ZAC': 'TextEdit', 'STAC_KON': 'TextEdit', 'DOLZINA': 'TextEdit', 'SIFRA': 'TextEdit', 'KRAJ': 'TextEdit', 'OBJEKT': 'TextEdit', 'TIP': 'TextEdit', 'MATNK1': 'TextEdit', 'MATNK2': 'TextEdit', 'TIP_PREM': 'TextEdit', 'IME': 'TextEdit', 'KOT': 'TextEdit', 'ODPRT1': 'TextEdit', 'ODPRT2': 'TextEdit', 'SIRV': 'TextEdit', 'SIRHL': 'TextEdit', 'SIRHD': 'TextEdit', 'SVVIS': 'TextEdit', 'OMEJ': 'TextEdit', 'OBVOZ': 'TextEdit', 'OPOMBA': 'TextEdit', 'POSEG': 'TextEdit', 'STPOLJ': 'TextEdit', 'OPREMA': 'TextEdit', 'BcpID': 'TextEdit', 'IDPRED': 'TextEdit', 'DAT_ZAC': 'DateTime', 'DAT_KON': 'DateTime', 'USER_ZAC': 'TextEdit', 'USER_KON': 'TextEdit', 'Priloge': 'TextEdit', 'CreatedBy': 'TextEdit', 'CreateTime': 'DateTime', 'ID': 'TextEdit', 'ModifiedBy': 'TextEdit', 'ModifyTime': 'DateTime', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_mostovi_GJI_3.set('fieldImages', {'fid': 'TextEdit', 'FEATUREID': 'TextEdit', 'EID_LINIJA': 'TextEdit', 'ID_UPRAVLJ': 'TextEdit', 'GJI_TEMATI': 'TextEdit', 'GJI_VRSTA_': 'TextEdit', 'CC_KLASIFI': 'TextEdit', 'GJI_VRST_1': 'TextEdit', 'NATANCNOST': 'TextEdit', 'NATANCNO_1': 'TextEdit', 'GJI_VIR_ID': 'TextEdit', 'DATUM_VIRA': 'TextEdit', 'GJI_ID': 'TextEdit', 'ZUNANJA_TL': 'TextEdit', 'ZUNANJA_VE': 'TextEdit', 'GJI_OPUSCE': 'TextEdit', 'LETO_IZGRA': 'TextEdit', 'DATUM_H_ID': 'TextEdit', 'GJI_ATR1_I': 'TextEdit', 'GJI_ATR2_I': 'TextEdit', 'GJI_ATR3_I': 'TextEdit', 'GJI_ATR4_I': 'TextEdit', 'GJI_ATR5_I': 'TextEdit', 'OPIS': 'TextEdit', 'DATUM_SYS': 'TextEdit', 'RPE_OBCINE': 'TextEdit', });
lyr_belapodlagaclip_1.set('fieldLabels', {'id': 'hidden field', });
lyr_objekti_bcp_zdruzeno_2.set('fieldLabels', {'ODSEK': 'inline label - always visible', 'STAC_ZAC': 'inline label - always visible', 'STAC_KON': 'inline label - always visible', 'DOLZINA': 'inline label - always visible', 'SIFRA': 'inline label - always visible', 'KRAJ': 'inline label - always visible', 'OBJEKT': 'no label', 'TIP': 'no label', 'MATNK1': 'no label', 'MATNK2': 'no label', 'TIP_PREM': 'no label', 'IME': 'inline label - always visible', 'KOT': 'hidden field', 'ODPRT1': 'hidden field', 'ODPRT2': 'hidden field', 'SIRV': 'hidden field', 'SIRHL': 'hidden field', 'SIRHD': 'hidden field', 'SVVIS': 'hidden field', 'OMEJ': 'hidden field', 'OBVOZ': 'hidden field', 'OPOMBA': 'hidden field', 'POSEG': 'hidden field', 'STPOLJ': 'inline label - visible with data', 'OPREMA': 'hidden field', 'BcpID': 'hidden field', 'IDPRED': 'hidden field', 'DAT_ZAC': 'hidden field', 'DAT_KON': 'hidden field', 'USER_ZAC': 'hidden field', 'USER_KON': 'hidden field', 'Priloge': 'hidden field', 'CreatedBy': 'hidden field', 'CreateTime': 'hidden field', 'ID': 'hidden field', 'ModifiedBy': 'hidden field', 'ModifyTime': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_mostovi_GJI_3.set('fieldLabels', {'fid': 'hidden field', 'FEATUREID': 'hidden field', 'EID_LINIJA': 'hidden field', 'ID_UPRAVLJ': 'hidden field', 'GJI_TEMATI': 'hidden field', 'GJI_VRSTA_': 'hidden field', 'CC_KLASIFI': 'hidden field', 'GJI_VRST_1': 'hidden field', 'NATANCNOST': 'hidden field', 'NATANCNO_1': 'hidden field', 'GJI_VIR_ID': 'hidden field', 'DATUM_VIRA': 'hidden field', 'GJI_ID': 'hidden field', 'ZUNANJA_TL': 'hidden field', 'ZUNANJA_VE': 'hidden field', 'GJI_OPUSCE': 'hidden field', 'LETO_IZGRA': 'hidden field', 'DATUM_H_ID': 'hidden field', 'GJI_ATR1_I': 'hidden field', 'GJI_ATR2_I': 'hidden field', 'GJI_ATR3_I': 'hidden field', 'GJI_ATR4_I': 'inline label - always visible', 'GJI_ATR5_I': 'hidden field', 'OPIS': 'inline label - always visible', 'DATUM_SYS': 'hidden field', 'RPE_OBCINE': 'hidden field', });
lyr_mostovi_GJI_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});