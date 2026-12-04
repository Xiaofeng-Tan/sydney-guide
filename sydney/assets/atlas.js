
(function(){
  const places=[["酒店", "悉尼内西区住宿（Haberfield 区域示意）", -33.88, 151.139], ["机场", "悉尼金斯福德·史密斯机场 SYD · 国际 T1", -33.9341, 151.1796], ["市中心与海港", "悉尼歌剧院 Sydney Opera House（前广场／导览）", -33.8572, 151.2153], ["市中心与海港", "海港大桥 Harbour Bridge 东侧人行道", -33.8523, 151.2108], ["市中心与海港", "BridgeMuseum / Pylon Lookout 桥塔", -33.8548, 151.2093], ["市中心与海港", "BridgeClimb 攀桥集合处", -33.8586, 151.2073], ["市中心与海港", "Circular Quay 环形码头／观鲸出发区", -33.8612, 151.2102], ["市中心与海港", "The Rocks 岩石区集市／Jolly 夜市片区", -33.8581, 151.2088], ["市中心与海港", "MCA 当代艺术馆", -33.8598, 151.209], ["市中心与海港", "Cadman's Cottage", -33.8595, 151.2094], ["市中心与海港", "The Rocks Discovery Museum", -33.8593, 151.2083], ["市中心与海港", "Susannah Place Museum", -33.8609, 151.2072], ["市中心与海港", "Sydney Observatory 天文台山", -33.8596, 151.2047], ["市中心与海港", "Barangaroo Reserve", -33.8558, 151.2009], ["市中心与海港", "皇家植物园 Royal Botanic Garden", -33.8642, 151.2166], ["市中心与海港", "麦考利夫人椅 Mrs Macquarie’s Chair", -33.8595, 151.2223], ["市中心与海港", "新州美术馆 Art Gallery of NSW", -33.8688, 151.2173], ["市中心与海港", "新州图书馆 State Library of NSW", -33.8669, 151.2133], ["市中心与海港", "海德公园 Hyde Park", -33.8732, 151.2107], ["市中心与海港", "圣玛丽大教堂 St Mary’s Cathedral", -33.8712, 151.2133], ["市中心与海港", "澳大利亚博物馆 Australian Museum", -33.8744, 151.2131], ["市中心与海港", "Hyde Park Barracks 海德公园兵营", -33.8695, 151.2129], ["市中心与海港", "悉尼博物馆 Museum of Sydney", -33.8637, 151.2117], ["市中心与海港", "悉尼塔 Sydney Tower Eye", -33.8704, 151.2089], ["市中心与海港", "QVB 维多利亚女王大厦", -33.8718, 151.2068], ["市中心与海港", "悉尼市政厅 Town Hall", -33.8735, 151.2069], ["市中心与海港", "圣安德鲁教堂 St Andrew’s Cathedral", -33.8746, 151.2063], ["市中心与海港", "Angel Place 鸟笼巷", -33.8668, 151.2076], ["市中心与海港", "Pitt Street Mall 圣诞灯廊", -33.8697, 151.2091], ["市中心与海港", "Martin Place 圣诞树／市集", -33.8678, 151.2075], ["市中心与海港", "Justice & Police Museum", -33.8621, 151.2124], ["市中心与海港", "Fort Denison 丹尼森堡", -33.8552, 151.2254], ["达令港与内城区", "ICC Sydney 会场", -33.8735, 151.2005], ["达令港与内城区", "Darling Harbour 达令港／Cockle Bay 木栈道", -33.8734, 151.2019], ["达令港与内城区", "海事博物馆 Australian National Maritime Museum", -33.8695, 151.1989], ["达令港与内城区", "SEA LIFE Sydney Aquarium 水族馆", -33.8696, 151.202], ["达令港与内城区", "WILD LIFE Sydney Zoo", -33.869, 151.2021], ["达令港与内城区", "Madame Tussauds 悉尼杜莎夫人蜡像馆", -33.8692, 151.2019], ["达令港与内城区", "Sydney Fish Market 新鱼市场（Blackwattle Bay）", -33.875117, 151.189992], ["达令港与内城区", "谊园 Chinese Garden of Friendship", -33.8755, 151.2028], ["达令港与内城区", "Powerhouse Ultimo（旧馆，见开放说明）", -33.8784, 151.1993], ["达令港与内城区", "Paddy’s Markets Haymarket", -33.8796, 151.2032], ["达令港与内城区", "唐人街 Dixon Street 夜市", -33.8782, 151.2036], ["达令港与内城区", "Darling Square", -33.8772, 151.2013], ["达令港与内城区", "Steam Mill Lane", -33.8782, 151.2013], ["达令港与内城区", "白兔美术馆 White Rabbit Gallery", -33.8875, 151.1996], ["达令港与内城区", "UTS 周泽荣博士大楼 Dr Chau Chak Wing Building", -33.8792, 151.2005], ["达令港与内城区", "One Central Park 垂直花园", -33.8847, 151.2013], ["达令港与内城区", "悉尼大学主楼 The Quadrangle", -33.8861, 151.1898], ["达令港与内城区", "Newtown · King Street", -33.8978, 151.1797], ["达令港与内城区", "Paddington · 周六集市", -33.8857, 151.2302], ["达令港与内城区", "Surry Hills · Crown Street", -33.8839, 151.2135], ["达令港与内城区", "Elizabeth Bay House", -33.8694, 151.2254], ["达令港与内城区", "Centennial Park · Moonlight Cinema", -33.8922, 151.2354], ["东区海岸与南部", "Bondi Beach 邦迪海滩", -33.8908, 151.2743], ["东区海岸与南部", "Bondi 海岸观景点／Bondi to Coogee 步道", -33.8956, 151.2755], ["东区海岸与南部", "Bondi Icebergs 泳池", -33.8946, 151.2747], ["东区海岸与南部", "Tamarama Beach", -33.8995, 151.2705], ["东区海岸与南部", "Bronte Beach", -33.9035, 151.268], ["东区海岸与南部", "Waverley Cemetery", -33.9085, 151.2665], ["东区海岸与南部", "Clovelly Beach", -33.9142, 151.2633], ["东区海岸与南部", "Gordons Bay", -33.9162, 151.2608], ["东区海岸与南部", "Coogee Beach", -33.9206, 151.2585], ["东区海岸与南部", "Wylie’s Baths", -33.9255, 151.2592], ["东区海岸与南部", "Watsons Bay 码头", -33.8433, 151.281], ["东区海岸与南部", "Camp Cove", -33.8402, 151.2798], ["东区海岸与南部", "South Head Heritage Trail／Hornby Lighthouse", -33.8323, 151.2809], ["东区海岸与南部", "The Gap / Gap Park", -33.8432, 151.2832], ["东区海岸与南部", "Diamond Bay Cliff Walk", -33.858, 151.2831], ["东区海岸与南部", "Dudley Page Reserve", -33.8684, 151.2794], ["东区海岸与南部", "Nielsen Park／Shark Beach", -33.8513, 151.2672], ["东区海岸与南部", "Hermitage Foreshore Track 南端", -33.8595, 151.2674], ["东区海岸与南部", "Milk Beach", -33.8524, 151.2654], ["东区海岸与南部", "Rose Bay 轮渡码头", -33.8705, 151.2626], ["东区海岸与南部", "Little Bay Beach", -33.9794, 151.2517], ["东区海岸与南部", "La Perouse 拉彼鲁兹", -33.9873, 151.2325], ["东区海岸与南部", "Brighton-Le-Sands Beach", -33.9612, 151.1562], ["北岸与北部海滩", "Manly Beach／The Corso", -33.7965, 151.2876], ["北岸与北部海滩", "Manly Wharf 曼利码头", -33.8, 151.2845], ["北岸与北部海滩", "Shelly Beach", -33.8004, 151.2975], ["北岸与北部海滩", "North Head／Fairfax Walk", -33.8207, 151.3002], ["北岸与北部海滩", "Spit Bridge · Manly Scenic Walkway 起点", -33.8037, 151.2466], ["北岸与北部海滩", "Taronga Zoo 塔龙加动物园", -33.8433, 151.2413], ["北岸与北部海滩", "Balmoral Beach", -33.8257, 151.2513], ["北岸与北部海滩", "Chowder Bay", -33.8403, 151.2533], ["北岸与北部海滩", "Bradleys Head", -33.853, 151.247], ["北岸与北部海滩", "Cremorne Point 码头／拍照点", -33.8473, 151.231], ["北岸与北部海滩", "Mosman Bay 码头", -33.8389, 151.2333], ["北岸与北部海滩", "Kirribilli · Broughton Street Lookout", -33.8499, 151.2142], ["北岸与北部海滩", "Milson Park · 蓝花楹街区", -33.8432, 151.2152], ["北岸与北部海滩", "Luna Park 月神公园", -33.8475, 151.21], ["北岸与北部海滩", "Wendy Whiteley’s Secret Garden", -33.8446, 151.2076], ["北岸与北部海滩", "Chinamans Beach", -33.8192, 151.2495], ["北岸与北部海滩", "Freshwater Beach", -33.7821, 151.2911], ["北岸与北部海滩", "Narrabeen Lagoon", -33.7147, 151.2867], ["北岸与北部海滩", "Mona Vale Beach", -33.6778, 151.3119], ["北岸与北部海滩", "Avalon Beach", -33.6362, 151.3306], ["岛屿、西区、蓝山与南海岸", "Cockatoo Island 鹦鹉岛", -33.8475, 151.1713], ["岛屿、西区、蓝山与南海岸", "Powerhouse Parramatta 新馆", -33.812814, 151.006128], ["岛屿、西区、蓝山与南海岸", "Featherdale Wildlife Park", -33.7664, 150.884], ["岛屿、西区、蓝山与南海岸", "Katoomba 卡通巴车站", -33.7128, 150.3113], ["岛屿、西区、蓝山与南海岸", "Echo Point／蓝山三姐妹峰／Three Sisters Walk", -33.732, 150.312], ["岛屿、西区、蓝山与南海岸", "Giant Stairway 巨人阶梯", -33.7331, 150.3135], ["岛屿、西区、蓝山与南海岸", "Scenic World", -33.7288, 150.3003], ["岛屿、西区、蓝山与南海岸", "Leura 小镇", -33.7128, 150.3314], ["岛屿、西区、蓝山与南海岸", "Lincoln’s Rock", -33.751, 150.3703], ["岛屿、西区、蓝山与南海岸", "Grand Canyon Track · Evans Lookout", -33.6471, 150.3264], ["岛屿、西区、蓝山与南海岸", "Royal National Park · Bundeena 步道入口", -34.086, 151.15], ["岛屿、西区、蓝山与南海岸", "Wedding Cake Rock 婚礼蛋糕岩", -34.1074, 151.1382], ["岛屿、西区、蓝山与南海岸", "Figure Eight Pools 八字池", -34.1932, 151.0383], ["岛屿、西区、蓝山与南海岸", "Bald Hill Lookout", -34.2235, 150.9964], ["岛屿、西区、蓝山与南海岸", "Kiama Blowhole 喷水洞", -34.6712, 150.862], ["岛屿、西区、蓝山与南海岸", "Gerringong 小镇", -34.7471, 150.8289], ["岛屿、西区、蓝山与南海岸", "Minnamurra 河口", -34.624, 150.8562]], sel=document.getElementById('atlas-place'), link=document.getElementById('atlas-external');
  if(sel){
  const map=window.L && L.map('atlas-map',{scrollWheelZoom:false}).setView([-33.872,151.201],11);
  if(map) L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:19}).addTo(map);
  const markers=places.map(([group,name,lat,lon],i)=>{
    if(!map) return null;
    const special=group==='酒店'||group==='机场', color=group==='酒店'?'#8038a6':group==='机场'?'#bd5200':'#17629a';
    const m=L.circleMarker([lat,lon],{radius:special?9:5,color:'#fff',weight:1.5,fillColor:color,fillOpacity:1}).addTo(map);
    const title=document.createElement('span');title.textContent=name;
    m.bindTooltip(title).bindPopup(title.cloneNode(true)).on('click',()=>select(i,false));
    if(special) m.bringToFront();return m;
  });
  function select(i,zoom){
    const [,name,lat,lon]=places[i];sel.value=String(i);
    link.href='https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lon+'#map=16/'+lat+'/'+lon;
    link.textContent='在 OpenStreetMap 查看：'+name;
    if(zoom && map){map.setView([lat,lon],15);markers[i].openPopup();}
  }
  sel.onchange=()=>{if(sel.value!=='')select(Number(sel.value),true);};
  function reset(all){sel.value='';link.textContent='用 OpenStreetMap 查看';link.href='https://www.openstreetmap.org/#map=11/-33.87/151.20';if(map){map.closePopup();if(all)map.fitBounds(places.map(p=>p.slice(2)),{padding:[16,16]});else map.setView([-33.872,151.201],11);}}
  document.getElementById('atlas-city').onclick=()=>reset(false);
  document.getElementById('atlas-all').onclick=()=>reset(true);
  }
  if(!document.getElementById("sights-area"))return;
  // Chapter 04 reads the coordinates from the atlas and the actual prices and reviews from its own tables.
  (function(){
    const area=document.getElementById('sights-area'),select=document.getElementById('sights-place'),info=document.getElementById('sights-info');
    const index=new Map();
    for(const kind of ['price','review']){
      document.querySelectorAll('tr[data-sight-'+kind+']').forEach(row=>{
        for(const name of row.getAttribute('data-sight-'+kind).split('|')){
          if(!index.has(name))index.set(name,{price:[],review:[]});
          index.get(name)[kind].push(row);
        }
      });
    }
    const records=places.filter(p=>index.has(p[1]));
    const sm=window.L && L.map('sights-map',{scrollWheelZoom:false,zoomAnimation:false}).setView([-33.866,151.208],12);
    if(sm)L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(sm);
    const layer=sm && L.layerGroup().addTo(sm);
    const byName=new Map();
    for(const group of new Set(records.map(p=>p[0])))area.add(new Option(group,group));
    function show(p,zoom){
      const name=p[1],data=index.get(name);
      select.value=name;info.replaceChildren();
      const title=document.createElement('strong');title.textContent=name;info.append(title);
      for(const row of data.price){
        const line=document.createElement('div');line.textContent=row.cells[0].textContent+'：'+row.cells[1].textContent+'；'+row.cells[2].textContent+'。 ';
        const a=document.createElement('a');a.href='#'+row.id;a.textContent='看票价原表';line.append(a);info.append(line);
      }
      for(const row of data.review){
        const a=document.createElement('a');a.href='#'+row.id;a.textContent='看好评、差评与照片：'+row.cells[0].querySelector('strong').textContent;
        const line=document.createElement('div');line.append(a);info.append(line);
      }
      if(sm){if(zoom)sm.setView(p.slice(2),15);byName.get(name).openTooltip();}
    }
    function render(){
      select.replaceChildren(new Option('请选择景点',''));byName.clear();if(layer)layer.clearLayers();
      const subset=records.filter(p=>!area.value||area.value===p[0]);
      for(const p of subset){
        select.add(new Option(p[1],p[1]));
        if(sm){
          const label=document.createElement('span');label.textContent=p[1];
          const marker=L.circleMarker(p.slice(2),{radius:index.get(p[1]).review.length?8:6,color:'#fff',weight:1.5,fillColor:index.get(p[1]).review.length?'#7835a6':'#17629a',fillOpacity:1}).bindTooltip(label).addTo(layer);
          marker.on('click',()=>show(p,false));byName.set(p[1],marker);
        }
      }
      info.textContent='当前范围有 '+subset.length+' 个地点。请选择一个地点。';
      if(sm){if(area.value)sm.fitBounds(subset.map(p=>p.slice(2)),{padding:[22,22],maxZoom:15});else sm.setView([-33.866,151.208],12);}
    }
    select.onchange=()=>{const p=records.find(p=>p[1]===select.value);if(p)show(p,true);else info.textContent='请选择一个地点。';};
    area.onchange=render;render();
  })();

})();
