var map1 = L.map('map1');
var osmUrl1 = 'http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
var osmAttrib1 = 'Map data © OpenStreetMap contributors';
var osm1 = new L.TileLayer(osmUrl1, { attribution: osmAttrib1 }).addTo(map1);

var map2 = L.map('map2');
var osmUrl2 = 'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.{ext}';
var osmAttrib2 = '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
var osm2 = new L.TileLayer(osmUrl2, {
  minZoom: 0,
	maxZoom: 20,
  attribution: osmAttrib2,
  ext: 'png'
}).addTo(map2);

var map3 = L.map('map3');
var osmUrl3 = 'https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.{ext}';
var osmAttrib3 = '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
var osm3 = new L.TileLayer(osmUrl3, {
  minZoom: 0,
	maxZoom: 20,
  attribution: osmAttrib3,
  ext: 'jpg'
}).addTo(map3);

var map4 = L.map('map4');
var osmUrl4 = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
var osmAttrib4 = 'Tiles &copy; Esri';
var osm4 = new L.TileLayer(osmUrl4, { attribution: osmAttrib4 }).addTo(map4);

map1.setView([45.7172, 4.9190], 17);
map2.setView([45.7172, 4.9190], 17);
map3.setView([45.7172, 4.9190], 17);
map4.setView([45.7172, 4.9190], 17);

// Without offsets
/*map1.sync(map2);
map1.sync(map3);
map1.sync(map4);

map2.sync(map1);
map2.sync(map3);
map2.sync(map4);

map3.sync(map1);
map3.sync(map2);
map3.sync(map4);

map4.sync(map1);
map4.sync(map2);
map4.sync(map3);*/

// With offsets
map1.sync(map2, {offsetFn: L.Sync.offsetHelper([1, 0], [0, 0])});
map1.sync(map3, {offsetFn: L.Sync.offsetHelper([0, 1], [0, 0])});
map1.sync(map4, {offsetFn: L.Sync.offsetHelper([1, 1], [0, 0])});

map2.sync(map1, {offsetFn: L.Sync.offsetHelper([0, 0], [1, 0])});
map2.sync(map3, {offsetFn: L.Sync.offsetHelper([0, 1], [1, 0])});
map2.sync(map4, {offsetFn: L.Sync.offsetHelper([0, 1], [0, 0])});

map3.sync(map1, {offsetFn: L.Sync.offsetHelper([0, 0], [0, 1])});
map3.sync(map2, {offsetFn: L.Sync.offsetHelper([1, 0], [0, 1])});
map3.sync(map4, {offsetFn: L.Sync.offsetHelper([1, 0], [0, 0])});

map4.sync(map1, {offsetFn: L.Sync.offsetHelper([0, 0], [1, 1])});
map4.sync(map2, {offsetFn: L.Sync.offsetHelper([0, 0], [0, 1])});
map4.sync(map3, {offsetFn: L.Sync.offsetHelper([0, 0], [1, 0])});
