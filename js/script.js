var map1 = L.map('map1');
var osmUrl1 = 'http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
var osmAttrib1 = 'Map data © OpenStreetMap contributors';
var osm1 = new L.TileLayer(osmUrl1, { attribution: osmAttrib1 }).addTo(map1);

var map2 = L.map('map2');
var osmUrl2 = 'https://tile.jawg.io/jawg-dark/{z}/{x}/{y}{r}.png?access-token={accessToken}';
var osmAttrib2 = '<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
var osm2 = new L.TileLayer(osmUrl2, {
  minZoom: 0,
	maxZoom: 22,
  attribution: osmAttrib2,
  accessToken: 'QO6g2NBAfU9q7okmTE7cAfWGzGH8IySjxQvCS2HuZ5ItbvafXh3ZGIWBG3ZKVjNO'
}).addTo(map2);

var map3 = L.map('map3');
var osmUrl3 = 'https://tile.jawg.io/jawg-light/{z}/{x}/{y}{r}.png?access-token={accessToken}';
var osmAttrib3 = '<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
var osm3 = new L.TileLayer(osmUrl3, {
  minZoom: 0,
	maxZoom: 22,
  attribution: osmAttrib3,
  accessToken: 'QO6g2NBAfU9q7okmTE7cAfWGzGH8IySjxQvCS2HuZ5ItbvafXh3ZGIWBG3ZKVjNO'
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
