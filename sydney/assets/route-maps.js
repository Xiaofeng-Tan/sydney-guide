
var _at = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
var _tl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
function nm(n){ return L.divIcon({className:'',html:'<div style="background:#c14545;color:#fff;width:24px;height:24px;border-radius:50%;text-align:center;line-height:24px;font-weight:700;font-size:12px;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)">'+n+'</div>',iconSize:[24,24],iconAnchor:[12,12]}) }
function mk(id, pts, scroll){
  if(!document.getElementById(id))return;
  var m=L.map(id,{scrollWheelZoom:!!scroll});
  L.tileLayer(_tl,{attribution:_at,maxZoom:18}).addTo(m);
  pts.forEach(function(p,i){ L.marker([p[0],p[1]],{icon:nm(p[3] || i+1)}).addTo(m).bindPopup(p[2]); });
  m.fitBounds(pts.map(function(p){return [p[0],p[1]];}),{padding:[24,24]});
  return m;
}

(function () {
  const select = document.getElementById('d1-stop');
  if (!select) return;
  const box = document.getElementById('map-d1');
  const info = document.getElementById('d1-place-info');
  const optional = document.getElementById('d1-optional');
  const initialInfo = info.textContent;
  const map = L.map(box, {scrollWheelZoom: false});
  L.tileLayer(_tl, {attribution: _at, maxZoom: 19}).addTo(map);
  const layers = {main: L.featureGroup().addTo(map), optional: L.featureGroup(), lunch: L.featureGroup()};
  const stops = new Map();
  function description(o) {
    const el = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = o.text;
    const directions = document.createElement('a');
    directions.textContent = '步行导航到此点';
    directions.href = 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=' + encodeURIComponent(o.dataset.pos);
    el.append(title, document.createElement('br'), o.dataset.tip, document.createElement('br'), o.dataset.pos + ' · ', directions);
    return el;
  }
  for (const o of select.querySelectorAll('option[data-pos]')) {
    const group = o.parentElement.dataset.group;
    const marker = L.marker(o.dataset.pos.split(',').map(Number), {
      icon: L.divIcon({className: 'd1-pin d1-pin-' + group, html: o.value, iconSize: [27,27], iconAnchor: [13,13]}),
      title: o.text, alt: o.text
    }).bindTooltip(o.text).bindPopup(description(o)).addTo(layers[group]);
    marker.on('popupopen', () => { select.value = o.value; info.replaceChildren(description(o)); });
    stops.set(o.value, {marker, group});
  }
  function reset(all) {
    map.closePopup();
    for (const group of ['lunch','optional']) {
      if (all) layers[group].addTo(map); else map.removeLayer(layers[group]);
    }
    optional.checked = all;
    select.value = '';
    info.textContent = initialInfo;
    const bounds = layers.main.getBounds();
    if (all) bounds.extend(layers.optional.getBounds()).extend(layers.lunch.getBounds());
    map.fitBounds(bounds, {padding:[25,25],maxZoom:17});
  }
  select.addEventListener('change', () => {
    const stop = stops.get(select.value);
    if (!stop) return reset(false);
    layers[stop.group].addTo(map);
    optional.checked = map.hasLayer(layers.optional);
    map.setView(stop.marker.getLatLng(), 18, {animate:false});
    stop.marker.openPopup();
  });
  optional.addEventListener('change', () => {
    if (optional.checked) layers.optional.addTo(map);
    else {
      map.removeLayer(layers.optional);
      if (stops.get(select.value)?.group === 'optional') { select.value = ''; info.textContent = initialInfo; }
    }
  });
  document.getElementById('d1-main').onclick = () => reset(false);
  document.getElementById('d1-all').onclick = () => reset(true);
  reset(false);
  if (typeof day1FootRoute !== 'undefined') {
    L.geoJSON(day1FootRoute, {
      interactive:false, style:{color:'#196d99',weight:4,opacity:0.8},
      attribution:'步行路网：<a href="https://routing.openstreetmap.de/">FOSSGIS</a>'
    }).addTo(map);
  } else {
    const note = document.createElement('p');
    note.textContent = '步行线路未加载；仍可选各点查看门牌与步行导航。';
    box.after(note);
  }
})();
mk('map-d2',[
  [-33.883,151.2063,'<b>① Central</b><br>374 路回程'],
  [-33.8908,151.2743,'<b>② Bondi Beach</b><br>333 路到达'],
  [-33.8946,151.2747,'<b>③ Icebergs</b><br>步道起点 · 泳池 AUD 10'],
  [-33.8995,151.2705,'<b>④ Tamarama</b>'],
  [-33.9035,151.268,'<b>⑤ Bronte</b>'],
  [-33.9085,151.2665,'<b>⑥ Waverley 墓园</b>'],
  [-33.9142,151.2633,'<b>⑦ Clovelly</b>'],
  [-33.9206,151.2585,'<b>⑧ Coogee</b><br>午饭 · Wylie’s Baths'],
  [-33.8735,151.2005,'<b>⑨ ICC</b><br>17:00–20:00 poster']
], true);
mk('map-d3',[
  [-33.8555,151.2108,'<b>① 环形码头</b><br>F1 渡轮 22 分钟'],
  [-33.8,151.2845,'<b>② Manly</b><br>The Corso'],
  [-33.8,151.2975,'<b>③ Shelly Beach</b>'],
  [-33.818,151.296,'<b>④ North Head</b><br>Fairfax Walk 1km'],
  [-33.8735,151.2005,'<b>⑤ ICC</b><br>17:00–20:00 poster'],
  [-33.8688,151.2173,'<b>⑥ 新州美术馆</b><br>免费 · 周三到 22:00']
], true);
mk('map-d4',[
  [-33.8735,151.2005,'<b>① ICC</b><br>10:00–13:00 必到'],
  [-33.8755,151.2015,'<b>② Cockle Bay</b><br>木栈道'],
  [-33.8695,151.1995,'<b>③ 海事博物馆</b><br>10:00–16:00'],
  [-33.8625,151.2015,'<b>④ Barangaroo Reserve</b>'],
  [-33.86,151.209,'<b>⑤ MCA</b><br>周四到 21:00'],
  [-33.8678,151.21,'<b>⑥ 马丁广场</b><br>20:00 灯光秀'],
  [-33.8568,151.2153,'<b>⑦ 歌剧院</b>']
], true);
mk('map-d5',[
  [-33.8882,151.1432,'<b>① 住处</b><br>09:30–10:00 退房、寄行李'],
  [-33.8748,151.1936,'<b>② 10:30 线上会议</b><br>大堂或房间（待确认）'],
  [-33.8615,151.2105,'<b>③ Malay Chinese</b><br>叻沙（工作日午市）'],
  [-33.843,151.2411,'<b>④ 塔龙加动物园</b><br>13:00–16:40 · 海狮 14:00'],
  [-33.8882,151.1432,'<b>⑤ 回住处取行李</b><br>约 17:00–17:30'],
  [-33.9399,151.1753,'<b>⑥ SYD T1</b><br>晚间起飞<br>18:25 前到']
], true);

mk('map-hike',[
  [-33.8946,151.2747,'<b>① Bondi → Coogee</b><br>6km · Grade 2'],
  [-33.8037,151.2466,'<b>② Spit Bridge → Manly</b><br>10km · Grade 3'],
  [-33.8530,151.2470,'<b>③ Bradleys Head → Chowder Bay</b><br>4km · Grade 3'],
  [-33.8505,151.2672,'<b>④ Hermitage Foreshore</b><br>1.8km'],
  [-33.8335,151.2810,'<b>⑤ South Head</b><br>1km 环线'],
  [-34.0860,151.1500,'<b>⑥ 皇家国家公园</b><br>Bundeena → Wedding Cake Rock'],
  [-33.7320,150.3120,'<b>⑦ Echo Point</b><br>Three Sisters · ⚠️ 悬崖步道部分关闭'],
  [-33.6466,150.3328,'<b>⑧ Grand Canyon Track</b><br>6.3km · Grade 3']
], true);

mk('map-conf',[
  [-33.8735,151.2005,'<b>① ICC Sydney</b><br>Darling Harbour 会场'],
  [-33.8790,151.2045,'<b>② Haymarket</b><br>粤菜 / 上海菜 / 面馆'],
  [-33.8678,151.2100,'<b>③ Martin Place</b><br>20:00 起每 15 分钟灯光秀'],
  [-33.8688,151.2173,'<b>④ 新州美术馆</b><br>周三到 22:00'],
  [-33.8600,151.2090,'<b>⑤ MCA</b><br>周四到 21:00'],
  [-33.8555,151.2108,'<b>⑥ Circular Quay</b><br>渡轮 1/2/3/4 号码头'],
  [-33.8595,151.2085,'<b>⑦ The Rocks</b><br>周五 / 周末集市'],
  [-33.8568,151.2153,'<b>⑧ 歌剧院</b><br>导览 / 演出']
], true);

// 08 交互地图
(function(){
  if(!document.getElementById("map-s15"))return;
  var pts=[
    [-33.8568,151.2153,'<b>悉尼歌剧院</b><br>💰 外观免费；导览 AUD 50/55；演出 A$80+（未核实）<br>📍 Bennelong Point，Circular Quay 步行 5–10 分钟<br>🏁 值得','#1a7f37'],
    [-33.8587,151.2047,'<b>天文台山</b><br>💰 山上免费；天文台馆免费（周四–日 12:00–19:30）<br>📍 Millers Point，Circular Quay 步行约 15 分钟，坡多<br>🏁 看条件','#bf8700'],
    [-33.861,151.21,'<b>Circular Quay 站台</b><br>💰 免费<br>📍 火车/轻轨/渡轮枢纽，歌剧院旁<br>🏁 顺路','#bf8700'],
    [-33.8433,151.2413,'<b>塔龙加动物园</b><br>💰 网上 51.30 / 现场 57；渡轮 7.35<br>📍 Bradleys Head Rd, Mosman；F2 渡轮约 12 分钟<br>🏁 值得','#1a7f37'],
    [-33.732,150.312,'<b>蓝山三姐妹峰</b><br>💰 三姐妹峰免费；Scenic World 64 起<br>📍 Katoomba；Central 约 2 小时 + 686 公交<br>🏁 可跳过（非徒步者）','#cf222e'],
    [-33.8555,151.2115,'<b>出海观鲸</b><br>💰 帖子写 A$77–135（未核实）<br>📍 Circular Quay / Darling Harbour 出发；12 月非季<br>🏁 可跳过','#cf222e'],
    [-34.671,150.855,'<b>Kiama</b><br>💰 Opal 刷卡<br>📍 Central 单程 2–2.5 小时；周末需转车<br>🏁 可跳过','#cf222e'],
    [-33.8908,151.2743,'<b>Bondi Beach</b><br>💰 免费；Icebergs 泳池 A$10（未核实）<br>📍 Bondi Junction 转 333/380<br>🏁 看条件（要晴天）','#bf8700'],
    [-33.796,151.287,'<b>Manly Beach</b><br>💰 免费；F1 渡轮 9.20<br>📍 Circular Quay 3 号码头，22–30 分钟<br>🏁 值得','#1a7f37'],
    [-33.8433,151.281,'<b>Watsons Bay</b><br>💰 免费；F9 渡轮 7.35<br>📍 Circular Quay 2 号码头，20–25 分钟<br>🏁 值得','#1a7f37'],
    [-33.8718,151.2068,'<b>QVB</b><br>💰 免费<br>📍 455 George St，Town Hall 站<br>🏁 顺路','#bf8700'],
    [-33.873,151.199,'<b>达令港</b><br>💰 免费<br>📍 ICC 步行 5 分钟；轻轨 Convention Centre<br>🏁 顺路','#bf8700'],
    [-33.8704,151.2089,'<b>悉尼塔</b><br>💰 29 起；Skywalk 99 起<br>📍 100 Market St，Westfield 4 楼<br>🏁 看条件（晴天+白天）','#bf8700'],
    [-33.8475,151.21,'<b>Luna Park</b><br>💰 入园免费；项目 15 起（未核实）<br>📍 Milsons Point；F4 渡轮或火车<br>🏁 看条件（周一二三 Lite）','#bf8700'],
    [-33.8642,151.2166,'<b>皇家植物园</b><br>💰 免费<br>📍 Mrs Macquaries Rd；12 月 7:00–20:00<br>🏁 值得','#1a7f37'],
    [-33.8595,151.208,'<b>The Rocks</b><br>💰 免费；博物馆免费 10:00–17:00<br>📍 Circular Quay 西侧；周六集市<br>🏁 顺路','#bf8700'],
    [-33.8688,151.2173,'<b>新州美术馆</b><br>💰 常设展免费<br>📍 Art Gallery Rd；周三到 22:00<br>🏁 值得','#1a7f37'],
    [-33.847,151.171,'<b>Cockatoo 岛</b><br>💰 免费上岛；渡轮另计<br>📍 F3/F8 渡轮 10–20 分钟<br>🏁 顺路','#bf8700'],
    [-33.849,151.216,'<b>Kirribilli</b><br>💰 免费<br>📍 Milsons Point 站 / Kirribilli 码头<br>🏁 顺路','#bf8760'],
  ];
  var m=L.map('map-s15',{scrollWheelZoom:false});
  L.tileLayer(_tl,{attribution:_at,maxZoom:18}).addTo(m);
  pts.forEach(function(p,i){
    var ic=L.divIcon({className:'',html:'<div style="background:'+p[3]+';color:#fff;width:24px;height:24px;border-radius:50%;text-align:center;line-height:24px;font-weight:700;font-size:11px;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)">'+(i+1)+'</div>',iconSize:[24,24],iconAnchor:[12,12]});
    L.marker([p[0],p[1]],{icon:ic}).addTo(m).bindPopup(p[2]);
  });
  m.fitBounds(pts.map(function(p){return [p[0],p[1]];}),{padding:[30,30]});
})();


