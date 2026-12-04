(() => {
  const map = document.querySelector('.map-explorer');
  const stage = document.querySelector('#mapStage');
  const detail = document.querySelector('#mapDetail');
  if (!map || !stage || !detail) return;

  const lineInfo = {
    '1': {name:'1号线 · 城市南北轴', text:'从北城向南穿过中心城区，串起开福寺、五一广场与南门口一带。可以把它当作认识老城街巷与城市中心的一条主线。', stops:'重点站：开福寺 · 五一广场 · 南门口'},
    '2': {name:'2号线 · 湘江与城市客厅', text:'连接梅溪湖文化片区、橘子洲、湘江中路、五一广场与长沙南站。沿线既能感受江洲风景，也方便衔接城市中心和铁路枢纽。', stops:'重点站：文化艺术中心 · 橘子洲·青莲 · 湘江中路 · 五一广场'},
    '3': {name:'3号线 · 西南片区与星沙', text:'线路经过湘江两岸多个生活片区，向北连接星沙方向。它适合观察长沙中心城区之外的居住、商业与产业空间。', stops:'可留意：洋湖湿地 · 灵官渡 · 广生'},
    '4': {name:'4号线 · 城市东西向连接', text:'横向连接湘江两岸与多个居住、商务片区，在中心城区与多条线路换乘。出行前可结合目的地选择换乘点。', stops:'可留意：湖南大学 · 溁湾镇 · 黄土岭'},
    '5': {name:'5号线 · 北城与东南片区', text:'贯穿长沙东部城区并连接马栏山、万家丽一带与城南。适合把媒体创意片区与城市生活街区串联起来。', stops:'重点站：马栏山 · 万家丽广场'},
    '6': {name:'6号线 · 横跨东西的城市走廊', text:'从西部片区穿过主城，向东连接机场方向，经过多个换乘节点。适合前往城市东西两侧及机场片区。', stops:'可留意：文昌阁 · 六沟垅 · 人民东路 · 黄花机场'},
    S2: {name:'磁浮快线 · 高铁与机场接驳', text:'连接长沙火车南站与黄花机场，是轨道网络中面向航空出行的接驳线路。请以车站现场和运营方公布的班次、票务信息为准。', stops:'重点站：磁浮高铁站 · 磁浮榔梨 · 磁浮机场站'}
  };

  const places = {
    meixi: {name:'梅溪湖国际文化艺术中心', line:'2', station:'文化艺术中心站', text:'以剧院、展览与公共文化空间构成梅溪湖片区的重要文化地标。可以先了解当日演出与展览安排，再把建筑外观、湖岸步行和活动体验结合起来。'},
    orange: {name:'橘子洲青年艺术雕塑', line:'2', station:'橘子洲·青莲站', text:'雕塑、洲头绿地与湘江两岸构成长沙极具辨识度的城市景观。橘子洲步行距离较长，建议留足时间，并查看当日景区交通和预约提示。'},
    kaifu: {name:'古开福寺牌坊', line:'1', station:'开福寺站', text:'由此走近开福寺周边的寺院与北城生活空间。宗教场所请遵守参访礼仪和现场开放指引；开放安排以寺院公告为准。'},
    tianxin: {name:'天心阁与古城墙', line:'1', station:'南门口站', text:'天心阁片区保存着长沙古城墙遗存。由南门口站步行前往，可把登楼、沿城墙散步和老城街巷安排在同一段行程中。'},
    dufu: {name:'杜甫江阁', line:'2', station:'湘江中路站', text:'临湘江而建的现代纪念性建筑，适合与沿江步行、远眺橘子洲一并安排。它不在南门口附近；天心阁与古城墙应另作一段行程。'},
    malanshan: {name:'长沙广电大楼与马栏山', line:'5', station:'马栏山站', text:'马栏山与广播电视、视频文创产业紧密相连。可从公共空间认识“媒体长沙”，出发前确认园区开放区域和活动安排。'}
  };

  const hubs = {
    wuyi: {name:'五一广场站', lines:'1 · 2', text:'长沙中心城区的重要换乘节点，步行可接入商圈、街巷与多种城市服务。高峰时段人流较大，请按站内指引换乘。'},
    railway: {name:'长沙火车站', lines:'2 · 3', text:'连接地铁与铁路出行的城市枢纽。预留站内步行和安检时间，具体进出站方向请跟随现场标识。'},
    wanjiali: {name:'万家丽广场站', lines:'2 · 5', text:'东部城区的换乘节点，可衔接周边商业与城市生活片区。到站后根据出口编号选择目的地方向。'},
    renmin: {name:'人民东路站', lines:'2 · 6', text:'连接城市东西向线路的换乘站，适合前往东部生活片区或继续向中心城区出行。'},
    south: {name:'长沙火车南站 / 磁浮高铁站', lines:'2 · 4 · 5 · 磁浮', text:'地铁与高铁、磁浮接驳的重要枢纽。不同交通方式的站厅和进站口有步行距离，换乘时请预留时间并确认现场标识。'}
  };

  function linesFrom(value) {
    return value === 'all' ? Object.keys(lineInfo) : value.split(',').map(x => x.trim()).filter(Boolean);
  }

  function setFocus(value, updateButtons = true) {
    const selected = linesFrom(value);
    stage.dataset.focus = value;
    stage.querySelectorAll('.map-route').forEach(route => {
      route.classList.toggle('is-muted', value !== 'all' && !selected.includes(route.dataset.line));
      route.classList.toggle('is-selected', value !== 'all' && selected.includes(route.dataset.line));
    });
    if (updateButtons) {
      document.querySelectorAll('.route-filter').forEach(button => {
        const active = button.dataset.focusLines === value;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }
  }

  function showDetail(title, body, meta, focus = 'all') {
    detail.innerHTML = `<span class="detail-icon" aria-hidden="true">＋</span><div><strong>${title}</strong><p>${body}</p><small>${meta}</small></div>`;
    setFocus(focus);
  }

  document.querySelectorAll('.route-filter').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.focusLines;
      setFocus(id);
      if (id === 'all') showDetail('全网视图 · 七条线路', '长沙地铁与磁浮网络连接山水、老城、商圈、枢纽与机场。选择一条线路或点地图上的标记，继续了解沿线。', '示意线路，不按比例绘制。');
      else {
        const info = lineInfo[id];
        if (info) showDetail(info.name, info.text, info.stops, id);
      }
    });
  });

  stage.querySelectorAll('.map-route').forEach(route => {
    const line = route.dataset.line;
    route.setAttribute('tabindex', '0');
    route.setAttribute('role', 'button');
    route.setAttribute('aria-label', `查看${line === 'S2' ? '磁浮快线' : `${line}号线`}说明`);
    route.addEventListener('click', () => {
      const info = lineInfo[line];
      showDetail(info.name, info.text, info.stops, line);
    });
    route.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); route.click(); }
    });
  });

  function openMarker(marker) {
    if (marker.dataset.place) {
      const item = places[marker.dataset.place];
      if (item) showDetail(item.name, item.text, `${item.station} · ${item.line}号线`, item.line);
    } else if (marker.dataset.hub) {
      const item = hubs[marker.dataset.hub];
      if (item) showDetail(item.name, item.text, `换乘线路：${item.lines}`, item.lines.replaceAll(' · ', ',').replace('磁浮','S2'));
    }
  }
  stage.querySelectorAll('.map-hotspot').forEach(marker => {
    marker.addEventListener('click', () => openMarker(marker));
    marker.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openMarker(marker); }
    });
  });

  document.querySelectorAll('[data-focus-lines]:not(.route-filter)').forEach(button => {
    button.addEventListener('click', () => {
      const ids = button.dataset.focusLines;
      setFocus(ids);
      const active = linesFrom(ids);
      const descriptions = active.map(id => lineInfo[id]).filter(Boolean);
      showDetail(descriptions.map(x => x.name).join(' + '), descriptions.map(x => x.text).join(' '), '已在地图中高亮对应线路。', ids);
      if (button.hasAttribute('data-scroll-map')) document.querySelector('#map').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  document.querySelectorAll('[data-open-place]').forEach(button => {
    button.addEventListener('click', () => {
      const item = places[button.dataset.openPlace];
      if (!item) return;
      const marker = stage.querySelector(`[data-place="${button.dataset.openPlace}"]`);
      if (marker) openMarker(marker);
      document.querySelector('#map').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  const plans = {
    river: {lines:'2', place:'orange', title:'湘江与橘洲 · 江风慢行', body:'从文化艺术中心到橘子洲，再到湘江中路沿岸。每段都可单独停留，按天气、步行距离和景区开放情况调整。', meta:'2号线 · 文化艺术中心 → 橘子洲·青莲 → 湘江中路'},
    oldtown: {lines:'1', place:'tianxin', title:'北城古寺 · 城南旧墙', body:'从开福寺一带出发，经五一广场换乘和停留，再由南门口步行前往天心阁与古城墙。留意站点到景区之间的步行距离。', meta:'1号线 · 开福寺 → 五一广场 → 南门口'},
    creative: {lines:'5,2', place:'meixi', title:'媒体创意 · 当代建筑', body:'先认识马栏山媒体文创片区，再由万家丽广场换乘2号线前往梅溪湖文化艺术中心。园区和文化场馆请以当日开放信息为准。', meta:'5号线 → 2号线 · 马栏山 → 万家丽广场 → 文化艺术中心'}
  };
  document.querySelectorAll('[data-plan]').forEach(button => button.addEventListener('click', () => {
    const plan = plans[button.dataset.plan];
    if (!plan) return;
    showDetail(plan.title, plan.body, plan.meta, plan.lines);
    const marker = stage.querySelector(`[data-place="${plan.place}"]`);
    if (marker) marker.classList.add('is-plan-stop');
    stage.querySelectorAll('.is-plan-stop').forEach(node => { if (node !== marker) node.classList.remove('is-plan-stop'); });
    document.querySelector('#map').scrollIntoView({behavior:'smooth', block:'start'});
  }));

  const paths = stage.querySelectorAll('.route-draw');
  paths.forEach(path => {
    const length = path.getTotalLength();
    path.style.setProperty('--path-length', `${length}`);
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
  });
  const reveal = () => {
    if (stage.classList.contains('map-revealed')) return;
    stage.classList.add('map-revealed');
    paths.forEach(path => { path.style.strokeDashoffset = '0'; });
  };
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { reveal(); observer.disconnect(); }
    }, {threshold:.2});
    observer.observe(map);
  } else reveal();
  setFocus('all');
})();
