function getSentinel1(startDate, endDate) {
  var collection = ee.ImageCollection('COPERNICUS/S1_GRD')
      .filterBounds(geometry)
      .filterDate(startDate, endDate)
      .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
      .filter(ee.Filter.eq('instrumentMode', 'IW'))
      .filter(ee.Filter.eq('orbitProperties_pass', 'ASCENDING'))
      .select('VV');
      
  return collection;
}

var col_sebelum = getSentinel1('2026-10-15', '2026-11-23');
var col_banjir  = getSentinel1('2026-11-24', '2026-12-07');

// Tanggal rekaman satelit yang tertangkap di area
print('Tanggal Citra Sebelum Banjir (ASCENDING):', col_sebelum.aggregate_array('system:time_start').map(function(d){ return ee.Date(d).format('YYYY-MM-dd'); }));
print('Tanggal Citra Saat/Sesudah Banjir (ASCENDING):', col_banjir.aggregate_array('system:time_start').map(function(d){ return ee.Date(d).format('YYYY-MM-dd'); }));

var img_sebelum = col_sebelum.median().clip(geometry);
var img_banjir  = col_banjir.min().clip(geometry);

Map.centerObject(geometry, 13);
Map.addLayer(img_sebelum, {min: -25, max: 0}, '1. S1 Sebelum Banjir');
Map.addLayer(img_banjir,  {min: -25, max: 0}, '2. S1 Saat Banjir (Hitam = Air)');

Export.image.toDrive({
  image: img_sebelum.toFloat(),
  description: 'S1_Dayeuhkolot_Sebelum',
  folder: 'GEE_Banjir_Bandung',
  region: geometry,
  scale: 10,
  crs: 'EPSG:32748',
  maxPixels: 1e9
});

Export.image.toDrive({
  image: img_banjir.toFloat(),
  description: 'S1_Dayeuhkolot_Banjir',
  folder: 'GEE_Banjir_Bandung',
  region: geometry,
  scale: 10,
  crs: 'EPSG:32748',
  maxPixels: 1e9
});
