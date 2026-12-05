/* ============================================================
 * 图形动画库 - 主框架 + 2D 渲染引擎
 * 入口：window.GRAPHICS.init() / open(toolId)
 * 依赖：data/graphics-data.js (GRAPHICS_DATA)
 *       js/graphics3d.js (window.GRAPHICS3D, 可选)
 * ============================================================ */
window.GRAPHICS = (function () {
  'use strict';
  const D = window.GRAPHICS_DATA;
  let catFilter = 'all', stageFilter = 'all';
  let currentTool = null, params = {}, animT = 0, playing = false, raf = null;
  let drawFn = null, disposeFn = null;

  const $ = function (id) { return document.getElementById(id); };

  /* ---------- 库首页 ---------- */
  function init() {
    const sub = $('gIntroSub');
    if (sub && D && D.tools) {
      const solid = D.tools.filter(function (t) { return t.type === 'solid3d'; }).length;
      const formula = D.tools.filter(function (t) { return t.cat === 'formula'; }).length;
      sub.textContent = '小初高 ' + D.tools.length + ' 个演示 · 其中 ' + solid + ' 个真 3D 可旋转 · ' + formula + ' 个公式定理推导';
    }
    renderFilters();
    renderGrid();
  }

  function renderFilters() {
    const catBox = $('gCatFilters'), stageBox = $('gStageFilters');
    if (!catBox || !stageBox) return;
    let h = '<button class="g-filter-chip' + (catFilter === 'all' ? ' active' : '') + '" data-cat="all">全部</button>';
    D.categories.forEach(function (c) {
      h += '<button class="g-filter-chip' + (catFilter === c.id ? ' active' : '') + '" data-cat="' + c.id + '">' + c.icon + ' ' + c.name + '</button>';
    });
    catBox.innerHTML = h;
    let s = '<button class="g-filter-chip' + (stageFilter === 'all' ? ' active' : '') + '" data-stage="all">全学段</button>';
    D.stages.forEach(function (st) {
      s += '<button class="g-filter-chip' + (stageFilter === st.id ? ' active' : '') + '" data-stage="' + st.id + '">' + st.name + '</button>';
    });
    stageBox.innerHTML = s;
    catBox.querySelectorAll('.g-filter-chip').forEach(function (b) {
      b.onclick = function () { catFilter = b.dataset.cat; renderFilters(); renderGrid(); };
    });
    stageBox.querySelectorAll('.g-filter-chip').forEach(function (b) {
      b.onclick = function () { stageFilter = b.dataset.stage; renderFilters(); renderGrid(); };
    });
  }

  function renderGrid() {
    const box = $('gGrid');
    if (!box) return;
    const list = D.tools.filter(function (t) {
      if (catFilter !== 'all' && t.cat !== catFilter) return false;
      if (stageFilter !== 'all' && t.stages.indexOf(stageFilter) < 0) return false;
      return true;
    });
    $('gCount').textContent = '（' + list.length + '）';
    if (!list.length) { box.innerHTML = '<div class="empty-state">该分类下暂无图形</div>'; return; }
    let h = '';
    list.forEach(function (t) {
      const cat = D.categories.find(function (c) { return c.id === t.cat; });
      const color = cat ? cat.color : '#2563eb';
      h += '<button class="g-tool-card" data-id="' + t.id + '">' +
        '<span class="g-tool-icon" style="background:' + color + '18;color:' + color + '">' + t.icon + '</span>' +
        '<span class="g-tool-name">' + t.name + '</span>' +
        '<span class="g-tool-cat">' + (cat ? cat.name : '') + '</span>' +
        '</button>';
    });
    box.innerHTML = h;
    box.querySelectorAll('.g-tool-card').forEach(function (b) {
      b.onclick = function () { open(b.dataset.id); };
    });
  }

  /* ---------- 打开演示器 ---------- */
  function open(toolId) {
    const tool = D.tools.find(function (t) { return t.id === toolId; });
    if (!tool) return;
    currentTool = tool;
    params = {};
    (tool.params || []).forEach(function (p) { params[p.key] = p.def; });
    animT = 0; playing = true;
    // 3D 与 2D 使用独立画布，避免 WebGL/2D context 冲突
    const is3d = tool.type === 'solid3d';
    $('gCanvas').style.display = is3d ? 'none' : 'block';
    $('gCanvas3D').style.display = is3d ? 'block' : 'none';
    $('gViewer').style.display = 'flex';
    $('gViewerTitle').textContent = tool.icon + ' ' + tool.name;
    $('gViewerDesc').textContent = tool.desc || '';
    $('gTip').textContent = '💡 ' + (tool.tip || '');
    buildControls();
    startAnim();
  }

  function close() {
    stopAnim();
    if (disposeFn) { try { disposeFn(); } catch (e) {} disposeFn = null; }
    $('gViewer').style.display = 'none';
    currentTool = null;
  }

  function buildControls() {
    const box = $('gControls');
    const ps = currentTool.params || [];
    if (!ps.length) { box.innerHTML = ''; return; }
    let h = '';
    ps.forEach(function (p) {
      h += '<div class="g-ctrl-row"><label>' + p.label + '</label>' +
        '<input type="range" data-key="' + p.key + '" min="' + p.min + '" max="' + p.max + '" step="' + p.step + '" value="' + p.def + '">' +
        '<span class="g-ctrl-val" id="gv-' + p.key + '">' + p.def + '</span></div>';
    });
    box.innerHTML = h;
    box.querySelectorAll('input[type=range]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        const k = inp.dataset.key;
        params[k] = parseFloat(inp.value);
        const v = $('gv-' + k);
        if (v) v.textContent = inp.value;
        // 3D 图形参数变化需重建几何体
        if (currentTool && currentTool.type === 'solid3d' && window.GRAPHICS3D && window.GRAPHICS3D.rebuild) {
          try { GRAPHICS3D.rebuild(currentTool.shape, params); } catch (e) {}
        }
        drawFrame();
      });
    });
  }

  /* ---------- 动画循环 ---------- */
  function startAnim() {
    stopAnim();
    const is3d = currentTool.type === 'solid3d';
    if (is3d && window.GRAPHICS3D) {
      const setup = GRAPHICS3D.setup($('gCanvas3D'), currentTool.shape, params);
      drawFn = setup.draw; disposeFn = setup.dispose;
      // 3D 用持续渲染，动画进度用于自动旋转
      const loop = function () {
        if (!playing) return;
        animT = (animT + 0.004) % 1;
        drawFn(animT);
        raf = requestAnimationFrame(loop);
      };
      drawFn(0);
      raf = requestAnimationFrame(loop);
    } else {
      drawFn = function (t) { draw2d(currentTool.shape, t); };
      // 2D 自动循环播放
      const loop = function () {
        if (!playing) return;
        animT = (animT + 0.006) % 1;
        drawFrame();
        raf = requestAnimationFrame(loop);
      };
      drawFrame();
      raf = requestAnimationFrame(loop);
    }
  }

  function stopAnim() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
  function drawFrame() { if (drawFn) drawFn(animT); }

  function togglePlay() {
    playing = !playing;
    $('gBtnPlay').textContent = playing ? '⏸ 暂停' : '▶ 播放';
    if (playing) {
      if (currentTool.type === 'solid3d' && window.GRAPHICS3D) {
        const loop = function () { if (!playing) return; animT = (animT + 0.004) % 1; drawFn(animT); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
      } else {
        const loop = function () { if (!playing) return; animT = (animT + 0.006) % 1; drawFrame(); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
      }
    } else stopAnim();
  }

  function replay() { animT = 0; drawFrame(); if (!playing) togglePlay(); }

  /* ---------- 2D 画布工具 ---------- */
  function ctx2d() {
    const cv = $('gCanvas');
    const dpr = window.devicePixelRatio || 1;
    const w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx: ctx, w: w, h: h };
  }

  // 网格背景 + 坐标轴
  function grid(ctx, w, h, opt) {
    opt = opt || {};
    const step = opt.step || 40;
    ctx.save();
    ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y <= h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    if (opt.axes) {
      const ox = opt.ox != null ? opt.ox : w / 2, oy = opt.oy != null ? opt.oy : h / 2;
      ctx.strokeStyle = '#9ca3af'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
      ctx.fillStyle = '#6b7280'; ctx.font = '12px sans-serif';
      ctx.fillText('x', w - 14, oy - 6); ctx.fillText('y', ox + 6, 14);
      ctx.beginPath(); ctx.moveTo(w - 14, oy); ctx.lineTo(w - 20, oy - 4); ctx.lineTo(w - 20, oy + 4); ctx.fill();
    }
    ctx.restore();
  }

  // 画多边形（顶点数组）
  function poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
  }

  function label(ctx, text, x, y, color, size) {
    ctx.fillStyle = color || '#1f2937'; ctx.font = (size || 14) + 'px sans-serif';
    ctx.fillText(text, x, y);
  }

  /* ---------- 2D 分发 ---------- */
  function draw2d(shape, t) {
    const c = ctx2d(); const ctx = c.ctx, w = c.w, h = c.h;
    const P = params;
    const cx = w / 2, cy = h / 2;
    const showIntro = t < 0.08; // 前 8% 显示标题淡入

    if (['square','rect','triangle','parallelogram','trapezoid','rhombus','circle','sector','ring','polygon','combo'].indexOf(shape) >= 0) {
      drawShape(ctx, w, h, shape, P, t);
    } else if (['translate','rotate','symmetry','central','similar','homothety'].indexOf(shape) >= 0) {
      drawTransform(ctx, w, h, shape, P, t);
    } else if (['cube-net','cuboid-net','cylinder-net','cone-net','views','section'].indexOf(shape) >= 0) {
      drawUnfold(ctx, w, h, shape, P, t);
    } else if (['linear','quadratic','reciprocal','exponential','logarithm','power','sine','cosine','tangent','absolute'].indexOf(shape) >= 0) {
      drawFunction(ctx, w, h, shape, P);
    } else if (['line2d','circle2d','ellipse','hyperbola','parabola'].indexOf(shape) >= 0) {
      drawAnalytic(ctx, w, h, shape, P);
    } else if (['bar','linechart','pie','histogram','scatter'].indexOf(shape) >= 0) {
      drawStat(ctx, w, h, shape, P, t);
    } else if (['pythagoras','trisum','inscribed','perpendicular','similartri','trig'].indexOf(shape) >= 0) {
      drawTheorem(ctx, w, h, shape, P, t);
    } else if (shape.indexOf('fm-') === 0) {
      drawFormula(ctx, w, h, shape, P, t);
    }
    if (showIntro) {
      ctx.save(); ctx.globalAlpha = 1 - t / 0.08;
      label(ctx, currentTool.name, 14, 24, '#2563eb', 18);
      ctx.restore();
    }
  }

  /* ---------- 平面图形 ---------- */
  function drawShape(ctx, w, h, shape, P, t) {
    const cx = w / 2, cy = h / 2 + 10;
    const s = Math.min(w, h) / 12;
    grid(ctx, w, h);
    const appear = Math.min(1, t / 0.15);
    ctx.save(); ctx.globalAlpha = appear;
    const fill = '#dbeafe', stroke = '#2563eb';
    if (shape === 'square') {
      const a = P.a * s;
      poly(ctx, [[cx-a/2,cy-a/2],[cx+a/2,cy-a/2],[cx+a/2,cy+a/2],[cx-a/2,cy+a/2]], fill, stroke, 3);
      label(ctx, 'a = ' + P.a, cx - a/2, cy - a/2 - 8, '#dc2626', 14);
      label(ctx, '面积 = ' + (P.a*P.a), cx + a/2 + 12, cy, '#16a34a', 14);
    } else if (shape === 'rect') {
      const ww = P.w * s, hh = P.h * s;
      poly(ctx, [[cx-ww/2,cy-hh/2],[cx+ww/2,cy-hh/2],[cx+ww/2,cy+hh/2],[cx-ww/2,cy+hh/2]], fill, stroke, 3);
      label(ctx, '长 ' + P.w, cx - ww/2, cy - hh/2 - 8, '#dc2626', 13);
      label(ctx, '宽 ' + P.h, cx + ww/2 + 8, cy, '#dc2626', 13);
      label(ctx, '面积 ' + (P.w*P.h), cx - 20, cy + 5, '#16a34a', 14);
    } else if (shape === 'triangle') {
      const b = P.b * s, hh = P.h * s;
      poly(ctx, [[cx-b/2,cy+hh/2],[cx+b/2,cy+hh/2],[cx,cy-hh/2]], fill, stroke, 3);
      // 高虚线
      ctx.setLineDash([5,4]); ctx.strokeStyle='#f59e0b'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(cx,cy-hh/2); ctx.lineTo(cx,cy+hh/2); ctx.stroke(); ctx.setLineDash([]);
      label(ctx, '底 ' + P.b, cx - b/2, cy+hh/2+18, '#dc2626', 13);
      label(ctx, '高 ' + P.h, cx + 6, cy, '#f59e0b', 13);
      label(ctx, '面积 ' + (P.b*P.h/2), cx + b/2 + 8, cy - hh/2, '#16a34a', 13);
    } else if (shape === 'parallelogram') {
      const b = P.b*s, hh=P.h*s, sk=P.s*s;
      poly(ctx, [[cx-b/2+sk,cy-hh/2],[cx+b/2+sk,cy-hh/2],[cx+b/2-sk,cy+hh/2],[cx-b/2-sk,cy+hh/2]], fill, stroke, 3);
      ctx.setLineDash([5,4]); ctx.strokeStyle='#f59e0b'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(cx+b/2+sk,cy-hh/2); ctx.lineTo(cx+b/2-sk,cy+hh/2); ctx.stroke(); ctx.setLineDash([]);
      label(ctx, '面积 = 底 × 高 = ' + (P.b*P.h), cx - b/2, cy - hh/2 - 10, '#16a34a', 13);
    } else if (shape === 'trapezoid') {
      const a=P.a*s,b=P.b*s,hh=P.h*s;
      poly(ctx, [[cx-a/2,cy-hh/2],[cx+a/2,cy-hh/2],[cx+b/2,cy+hh/2],[cx-b/2,cy+hh/2]], fill, stroke, 3);
      label(ctx, '上底 ' + P.a, cx - a/2, cy - hh/2 - 8, '#dc2626', 13);
      label(ctx, '下底 ' + P.b, cx - b/2, cy + hh/2 + 18, '#dc2626', 13);
      label(ctx, '面积 ' + ((P.a+P.b)*P.h/2), cx + b/2 + 6, cy, '#16a34a', 13);
    } else if (shape === 'rhombus') {
      const d1=P.d1*s,d2=P.d2*s;
      poly(ctx, [[cx,cy-d1/2],[cx+d2/2,cy],[cx,cy+d1/2],[cx-d2/2,cy]], fill, stroke, 3);
      ctx.strokeStyle='#f59e0b'; ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.moveTo(cx,cy-d1/2); ctx.lineTo(cx,cy+d1/2); ctx.moveTo(cx-d2/2,cy); ctx.lineTo(cx+d2/2,cy); ctx.stroke();
      label(ctx, '面积 ' + (P.d1*P.d2/2), cx + d2/2 + 8, cy - d1/2, '#16a34a', 13);
    } else if (shape === 'circle') {
      const r=P.r*s;
      ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fillStyle=fill; ctx.fill(); ctx.strokeStyle=stroke; ctx.lineWidth=3; ctx.stroke();
      ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+r,cy); ctx.strokeStyle='#f59e0b'; ctx.lineWidth=2; ctx.stroke(); ctx.setLineDash([]);
      label(ctx, 'r = ' + P.r, cx + r/2 - 10, cy - 8, '#dc2626', 14);
      label(ctx, '周长 ' + (2*3.14*P.r).toFixed(1) + '  面积 ' + (3.14*P.r*P.r).toFixed(1), cx - r, cy + r + 22, '#16a34a', 13);
    } else if (shape === 'sector') {
      const r=P.r*s, rad=P.deg*Math.PI/180;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+rad); ctx.closePath();
      ctx.fillStyle=fill; ctx.fill(); ctx.strokeStyle=stroke; ctx.lineWidth=3; ctx.stroke();
      label(ctx, P.deg + '°', cx + 12, cy - 12, '#dc2626', 14);
      label(ctx, '面积 ' + (P.deg/360*3.14*P.r*P.r).toFixed(1), cx - r, cy + r + 20, '#16a34a', 13);
    } else if (shape === 'ring') {
      const R=P.R*s,r=P.r*s;
      ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.arc(cx,cy,r,0,Math.PI*2,true);
      ctx.fillStyle=fill; ctx.fill('evenodd'); ctx.strokeStyle=stroke; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke();
      label(ctx, '面积 ' + (3.14*(P.R*P.R-P.r*P.r)).toFixed(1), cx - R, cy + R + 20, '#16a34a', 13);
    } else if (shape === 'polygon') {
      const n=P.n,r=P.r*s,pts=[];
      for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
      poly(ctx,pts,fill,stroke,3);
      label(ctx, n + ' 边形 · 内角和 ' + ((n-2)*180) + '°', cx - r, cy + r + 20, '#16a34a', 13);
    } else if (shape === 'combo') {
      const a=P.a*s;
      ctx.fillStyle=fill;ctx.strokeStyle=stroke;ctx.lineWidth=3;
      ctx.fillRect(cx-a,cy-a/2,a,a/2);ctx.strokeRect(cx-a,cy-a/2,a,a/2);
      ctx.beginPath();ctx.arc(cx,cy-a/2,a/2,Math.PI,0);ctx.fill();ctx.stroke();
      ctx.setLineDash([5,4]);ctx.strokeStyle='#f59e0b';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(cx-a,cy-a/2);ctx.lineTo(cx,cy-a/2);ctx.stroke();ctx.setLineDash([]);
      label(ctx, '长方形 + 半圆', cx - a, cy + a/2 + 22, '#16a34a', 13);
    }
    ctx.restore();
  }

  /* ---------- 图形变换 ---------- */
  function drawTransform(ctx, w, h, shape, P, t) {
    const cx=w/2, cy=h/2, s=Math.min(w,h)/12;
    grid(ctx,w,h);
    const prog = (t % 1);
    ctx.save();
    const base = [[cx-3*s,cy+2*s],[cx-1*s,cy+2*s],[cx-2*s,cy-1*s]]; // 三角形
    if (shape==='translate') {
      poly(ctx,base,'#dbeafe','#93c5fd',2);
      const dx=P.dx*s*prog, dy=-P.dy*s*prog;
      const moved=base.map(p=>[p[0]+dx,p[1]+dy]);
      poly(ctx,moved,'#bfdbfe','#2563eb',3);
      ctx.setLineDash([4,4]);ctx.strokeStyle='#f59e0b';ctx.lineWidth=1.5;
      base.forEach((p,i)=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(moved[i][0],moved[i][1]);ctx.stroke();});ctx.setLineDash([]);
      label(ctx,'平移 ('+P.dx+', '+P.dy+')',14,24,'#2563eb',16);
    } else if (shape==='rotate') {
      poly(ctx,base,'#dbeafe','#93c5fd',2);
      const ang=P.deg*Math.PI/180*prog;
      const rot=base.map(p=>{const dx=p[0]-cx,dy=p[1]-cy;return [cx+dx*Math.cos(ang)-dy*Math.sin(ang),cy+dx*Math.sin(ang)+dy*Math.cos(ang)];});
      poly(ctx,rot,'#bfdbfe','#2563eb',3);
      ctx.strokeStyle='#f59e0b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,2.5*s,-Math.PI/2,-Math.PI/2+ang);ctx.stroke();
      label(ctx,'旋转 '+(P.deg*prog).toFixed(0)+'°',14,24,'#2563eb',16);
    } else if (shape==='symmetry') {
      const ax=cx+P.x*s;
      ctx.strokeStyle='#dc2626';ctx.lineWidth=2;ctx.setLineDash([6,4]);
      ctx.beginPath();ctx.moveTo(ax,10);ctx.lineTo(ax,h-10);ctx.stroke();ctx.setLineDash([]);
      poly(ctx,base,'#dbeafe','#93c5fd',2);
      // 动画：镜像逐步出现
      const mirror=base.map(p=>[2*ax-p[0],p[1]]);
      ctx.save();ctx.globalAlpha=prog;poly(ctx,mirror,'#fef3c7','#f59e0b',3);ctx.restore();
      label(ctx,'对称轴 x = '+P.x,14,24,'#dc2626',16);
    } else if (shape==='central') {
      const pts=[[cx-3*s,cy+1*s],[cx-1*s,cy+2*s],[cx+0.5*s,cy-0.5*s],[cx-2*s,cy-1.5*s]];
      poly(ctx,pts,'#dbeafe','#93c5fd',2);
      const central=pts.map(p=>[2*cx-p[0],2*cy-p[1]]);
      ctx.save();ctx.globalAlpha=prog;poly(ctx,central,'#fef3c7','#f59e0b',3);ctx.restore();
      ctx.fillStyle='#dc2626';ctx.beginPath();ctx.arc(cx,cy,4,0,Math.PI*2);ctx.fill();
      label(ctx,'中心对称（绕原点转 180°）',14,24,'#dc2626',16);
    } else if (shape==='similar'||shape==='homothety') {
      const k=P.k, pts=[[cx-2.5*s,cy+1.5*s],[cx-0.5*s,cy+1.5*s],[cx-1.5*s,cy-1*s]];
      poly(ctx,pts,'#dbeafe','#93c5fd',2);
      const oc = shape==='homothety' ? [cx-3*s,cy-2*s] : [cx,cy];
      const scaled=pts.map(p=>[oc[0]+(p[0]-oc[0])*k,oc[1]+(p[1]-oc[1])*k]);
      poly(ctx,scaled,'#bfdbfe','#2563eb',3);
      ctx.setLineDash([3,3]);ctx.strokeStyle='#f59e0b';ctx.lineWidth=1;
      pts.forEach(p=>{ctx.beginPath();ctx.moveTo(oc[0],oc[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();});ctx.setLineDash([]);
      ctx.fillStyle='#dc2626';ctx.beginPath();ctx.arc(oc[0],oc[1],4,0,Math.PI*2);ctx.fill();
      label(ctx,(shape==='homothety'?'位似':'相似')+' 比 = '+k,14,24,'#2563eb',16);
      if(shape==='similar') label(ctx,'面积比 = '+(k*k).toFixed(2),cx-2*s,cy+2.5*s,'#16a34a',13);
    }
    ctx.restore();
  }

  /* ---------- 展开与视图 ---------- */
  function drawUnfold(ctx, w, h, shape, P, t) {
    grid(ctx,w,h);
    const cx=w/2,cy=h/2,s=Math.min(w,h)/14;
    ctx.save();
    if (shape==='cube-net') {
      const nets=[
        [[0,0],[1,0],[2,0],[3,0],[1,1],[1,-1]],
        [[0,0],[1,0],[2,0],[1,1],[1,-1],[1,-2]],
        [[0,0],[1,0],[2,0],[2,1],[2,-1],[3,-1]],
        [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],
        [[0,0],[1,0],[1,1],[1,-1],[2,1],[2,-1]],
        [[0,0],[1,0],[1,1],[1,-1],[1,2],[2,2]],
        [[0,0],[1,0],[2,0],[0,1],[0,-1],[1,-1]],
        [[0,0],[1,0],[2,0],[3,0],[2,1],[3,1]],
        [[0,0],[1,0],[2,0],[3,0],[0,1],[3,1]],
        [[0,0],[1,0],[2,0],[1,-1],[1,1],[2,-1]],
        [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]]
      ];
      const net=nets[(P.idx-1)%nets.length];
      const colors=['#bfdbfe','#fef3c7','#bbf7d0','#fecaca','#ddd6fe','#fed7aa'];
      net.forEach(function(cell,i){
        const x=cx+(cell[0]-1.5)*s, y=cy+(cell[1])*s;
        ctx.fillStyle=colors[i%colors.length];ctx.fillRect(x-s/2+2,y-s/2+2,s-4,s-4);
        ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.strokeRect(x-s/2+2,y-s/2+2,s-4,s-4);
      });
      label(ctx,'正方体展开图 '+(P.idx)+' / 11',14,24,'#2563eb',16);
      label(ctx,'相对的面展开后不相邻',cx-4*s,cy+2.6*s,'#16a34a',13);
    } else if (shape==='cuboid-net') {
      const w=P.w*s,h=P.h*s;
      // 十字展开：中、上、下、左、右、再上
      const cells=[[0,0],[0,-1],[0,1],[-1,0],[1,0],[0,-2]];
      const colors=['#bfdbfe','#fef3c7','#bbf7d0','#fecaca','#ddd6fe','#fed7aa'];
      cells.forEach(function(cell,i){
        const x=cx+cell[0]*w, y=cy+cell[1]*h;
        ctx.fillStyle=colors[i%colors.length];ctx.fillRect(x-w/2+2,y-h/2+2,w-4,h-4);
        ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.strokeRect(x-w/2+2,y-h/2+2,w-4,h-4);
      });
      label(ctx,'长方体展开图',14,24,'#2563eb',16);
    } else if (shape==='cylinder-net') {
      const r=P.r*s,h=P.h*s, per=2*Math.PI*P.r*s;
      // 侧面长方形（动画展开）
      const openW=Math.min(per, w*0.6)*Math.min(1,t/0.4);
      ctx.fillStyle='#bfdbfe';ctx.fillRect(cx-openW/2,cy-h/2,openW,h);
      ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.strokeRect(cx-openW/2,cy-h/2,openW,h);
      // 上下圆
      ctx.beginPath();ctx.arc(cx-openW/2-r-20,cy,r,0,Math.PI*2);ctx.fillStyle='#fef3c7';ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.arc(cx-openW/2-r-20,cy+h+20,r,0,Math.PI*2);ctx.fillStyle='#fef3c7';ctx.fill();ctx.stroke();
      label(ctx,'长方形长 = 2πr = '+(2*3.14*P.r).toFixed(1),14,24,'#2563eb',16);
      label(ctx,'宽 = 高 ' + P.h,cx-40,cy+h+20+r+18,'#16a34a',13);
    } else if (shape==='cone-net') {
      const r=P.r*s,l=P.l*s;
      const ang=(2*Math.PI*P.r/P.l); // 扇形圆心角弧度
      ctx.save();ctx.translate(cx,cy);
      ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,l,-Math.PI/2-ang/2,-Math.PI/2+ang/2);ctx.closePath();
      ctx.fillStyle='#bfdbfe';ctx.fill();ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.stroke();
      ctx.restore();
      ctx.beginPath();ctx.arc(cx+l+40,cy,r,0,Math.PI*2);ctx.fillStyle='#fef3c7';ctx.fill();ctx.strokeStyle='#2563eb';ctx.stroke();
      label(ctx,'扇形弧长 = 底面周长 2πr',14,24,'#2563eb',16);
      label(ctx,'圆心角 = '+(ang*180/Math.PI).toFixed(0)+'°',cx-l,cy-l+18,'#16a34a',13);
    } else if (shape==='views') {
      const names=['主视图','左视图','俯视图'];
      const shapes=[ [[0,0],[2,0],[2,2],[0,2]], [[0,0],[1.5,0],[1.5,2],[0,2]], [[0,0],[2,0],[2,1.5],[0,1.5]] ];
      if(P.type===1){shapes[0]=[[0,0],[2,0],[1,2],[0,2]];}
      if(P.type===2){shapes[0]=[[0,0],[2,0],[2,2],[0,2]];shapes[1]=[[0,0],[2,0],[2,1],[0,1]];shapes[2]=[[0,0],[2,0],[2,2],[0,2]];}
      shapes.forEach(function(poly,i){
        const ox=cx-3.5*s+i*2.6*s, oy=cy-s;
        ctx.beginPath();poly.forEach(function(p,j){j?ctx.lineTo(ox+p[0]*s,oy+p[1]*s):ctx.moveTo(ox+p[0]*s,oy+p[1]*s);});ctx.closePath();
        ctx.fillStyle='#dbeafe';ctx.fill();ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.stroke();
        label(ctx,names[i],ox,oy+2.5*s+20,'#dc2626',13);
      });
      label(ctx,'三视图',14,24,'#2563eb',16);
    } else if (shape==='section') {
      const R=3*s, rr=1.5*s;
      ctx.beginPath();ctx.ellipse(cx,cy,R,P.angle===0?rr:rr*0.5,0,0,Math.PI*2);
      ctx.fillStyle='#dbeafe';ctx.fill();ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.stroke();
      ctx.setLineDash([6,4]);ctx.strokeStyle='#f59e0b';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(cx-R-10,cy);ctx.lineTo(cx+R+10,cy);ctx.stroke();ctx.setLineDash([]);
      label(ctx,'截面角度 ' + P.angle + '°',14,24,'#2563eb',16);
      label(ctx,P.angle===0?'横截面：圆':(P.angle===90?'竖截面：长方形':'斜截面：椭圆'),cx-R,cy+R+22,'#16a34a',13);
    }
    ctx.restore();
  }

  /* ---------- 函数图像 ---------- */
  function drawFunction(ctx, w, h, shape, P) {
    const ox=w/2, oy=h/2, unit=Math.min(w,h)/12;
    grid(ctx,w,h,{axes:true,ox:ox,oy:oy,step:unit});
    const X=function(x){return ox+x*unit;}, Y=function(y){return oy-y*unit;};
    const f={
      linear:function(x){return P.k*x+P.b;},
      quadratic:function(x){return P.a*x*x+P.b*x+P.c;},
      reciprocal:function(x){return Math.abs(x)<0.05?null:P.k/x;},
      exponential:function(x){return Math.pow(P.a,x);},
      logarithm:function(x){return x<=0?null:Math.log(x)/Math.log(P.a);},
      power:function(x){return x<0&&P.a!==Math.round(P.a)?null:Math.pow(x,P.a);},
      sine:function(x){return P.A*Math.sin(P.w*x);},
      cosine:function(x){return P.A*Math.cos(P.w*x);},
      tangent:function(x){var v=Math.tan(P.k*x);return Math.abs(v)>8?null:v;},
      absolute:function(x){return Math.abs(P.a*x+P.b);}
    }[shape];
    if(!f)return;
    ctx.save();ctx.strokeStyle='#2563eb';ctx.lineWidth=3;ctx.beginPath();
    let started=false, prevY=null;
    for(let px=0;px<=w;px+=1){
      const x=(px-ox)/unit;const y=f(x);
      if(y===null||!isFinite(y)||Math.abs(y)>30){started=false;prevY=null;continue;}
      const py=Y(y);
      if(!started||(prevY!==null&&Math.abs(py-prevY)>h)){ctx.moveTo(px,py);started=true;}
      else ctx.lineTo(px,py);
      prevY=py;
    }
    ctx.stroke();ctx.restore();
    label(ctx,currentTool.name+' '+expr(shape,P),14,24,'#2563eb',15);
  }

  function expr(shape,P){
    if(shape==='linear')return 'y = '+P.k+'x + '+P.b;
    if(shape==='quadratic')return 'y = '+P.a+'x² + '+P.b+'x + '+P.c;
    if(shape==='reciprocal')return 'y = '+P.k+'/x';
    if(shape==='exponential')return 'y = '+P.a+'ˣ';
    if(shape==='logarithm')return 'y = log'+P.a+'x';
    if(shape==='power')return 'y = x^'+P.a;
    if(shape==='sine')return 'y = '+P.A+'sin('+P.w+'x)';
    if(shape==='cosine')return 'y = '+P.A+'cos('+P.w+'x)';
    if(shape==='tangent')return 'y = tan('+P.k+'x)';
    if(shape==='absolute')return 'y = |'+P.a+'x + '+P.b+'|';
    return '';
  }

  /* ---------- 解析几何 ---------- */
  function drawAnalytic(ctx,w,h,shape,P){
    const ox=w/2,oy=h/2+10,unit=Math.min(w,h)/12;
    grid(ctx,w,h,{axes:true,ox:ox,oy:oy,step:unit});
    const X=function(x){return ox+x*unit;},Y=function(y){return oy-y*unit;};
    const dot=function(x,y,color,r){ctx.beginPath();ctx.arc(x,y,r||5,0,Math.PI*2);ctx.fillStyle=color||'#dc2626';ctx.fill();};
    ctx.save();ctx.strokeStyle='#db2777';ctx.lineWidth=3;
    if(shape==='line2d'){
      // 主直线：先描边，再画截距点（避免 beginPath 清空主体路径）
      ctx.beginPath();
      ctx.moveTo(X(-6),Y(P.k*-6+P.b));ctx.lineTo(X(6),Y(P.k*6+P.b));ctx.stroke();
      if(Math.abs(P.k)>0.01){
        dot(X(0),Y(P.b),'#dc2626',5);
        dot(X(-P.b/P.k),Y(0),'#dc2626',5);
        label(ctx,'(0, '+P.b+')',X(0)+7,Y(P.b)-7,'#dc2626',12);
        label(ctx,'('+(-P.b/P.k).toFixed(1)+', 0)',X(-P.b/P.k)+7,Y(0)+16,'#dc2626',12);
      }
      label(ctx,'y = '+P.k+'x + '+P.b,18,84,'#db2777',14);
    } else if(shape==='circle2d'){
      ctx.beginPath();ctx.arc(X(P.a),Y(P.b),P.r*unit,0,Math.PI*2);ctx.stroke();
      dot(X(P.a),Y(P.b),'#dc2626',5);
      label(ctx,'圆心 ('+P.a+', '+P.b+')  半径 '+P.r,18,84,'#db2777',13);
      label(ctx,'(x−'+P.a+')² + (y−'+P.b+')² = '+(P.r*P.r),18,h-28,'#0f766e',13);
    } else if(shape==='ellipse'){
      ctx.beginPath();ctx.ellipse(ox,oy,P.a*unit,P.b*unit,0,0,Math.PI*2);ctx.stroke();
      const c=Math.sqrt(Math.max(0,P.a*P.a-P.b*P.b))*unit;
      dot(ox-c,oy,'#dc2626',5);dot(ox+c,oy,'#dc2626',5);
      label(ctx,'焦点',ox-c-22,oy-10,'#dc2626',11);
      label(ctx,'x²/'+P.a+'² + y²/'+P.b+'² = 1',18,84,'#db2777',13);
    } else if(shape==='hyperbola'){
      const a=P.a*unit,b=P.b*unit;
      // 渐近线（先画，虚线灰色）
      ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle='#cbd5e1';ctx.lineWidth=1.2;
      ctx.beginPath();
      ctx.moveTo(X(-6),Y(6*P.b/P.a));ctx.lineTo(X(6),Y(-6*P.b/P.a));
      ctx.moveTo(X(-6),Y(-6*P.b/P.a));ctx.lineTo(X(6),Y(6*P.b/P.a));
      ctx.stroke();ctx.restore();
      // 双曲线：参数方程 x=±a·cosh(t), y=b·sinh(t)，每条分支一条连续路径
      ctx.strokeStyle='#db2777';ctx.lineWidth=3;
      [-1,1].forEach(function(sign){
        ctx.beginPath();
        for(let t=-2.4;t<=2.4;t+=0.03){
          const x=sign*a*Math.cosh(t),y=b*Math.sinh(t);
          const px=X(x/unit),py=Y(y/unit);
          t===-2.4?ctx.moveTo(px,py):ctx.lineTo(px,py);
        }
        ctx.stroke();
      });
      dot(ox-a,oy,'#dc2626',5);dot(ox+a,oy,'#dc2626',5);
      label(ctx,'顶点 (±'+P.a+', 0)',ox-a-30,oy+20,'#dc2626',12);
      label(ctx,'x²/'+P.a+'² − y²/'+P.b+'² = 1',18,84,'#db2777',13);
    } else if(shape==='parabola'){
      ctx.beginPath();
      for(let py=0;py<=h;py+=2){const y=(oy-py)/unit;const x=y*y/(2*P.p);ctx.lineTo(X(x),py);}
      ctx.stroke();
      dot(X(P.p/2),oy,'#dc2626',5);
      ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle='#cbd5e1';ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(X(-P.p/2),50);ctx.lineTo(X(-P.p/2),h-30);ctx.stroke();ctx.restore();
      label(ctx,'焦点 ('+(P.p/2)+', 0)',X(P.p/2)+8,oy-8,'#dc2626',12);
    }
    ctx.restore();
  }

  /* ---------- 统计图表 ---------- */
  function drawStat(ctx,w,h,shape,P,t){
    grid(ctx,w,h);
    const data=[];
    const seed=[8,14,11,17,9,13,15,10];
    for(let i=0;i<(P.n||5);i++)data.push(seed[i%seed.length]);
    const total=data.reduce((a,b)=>a+b,0);
    ctx.save();
    if(shape==='bar'||shape==='histogram'){
      const left=50,right=w-20,top=50,bottom=h-50;
      const bw=(right-left)/data.length*0.7;
      ctx.strokeStyle='#9ca3af';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(left,bottom);ctx.lineTo(right,bottom);ctx.stroke();
      data.forEach(function(v,i){
        const bh=(v/20)*(bottom-top)*Math.min(1,t/0.3);
        const x=left+(i+0.5)*(right-left)/data.length-bw/2;
        ctx.fillStyle='#93c5fd';ctx.fillRect(x,bottom-bh,bw,bh);
        ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.strokeRect(x,bottom-bh,bw,bh);
        label(ctx,String(v),x+bw/2-6,bottom-bh-6,'#dc2626',12);
      });
      label(ctx,shape==='bar'?'条形统计图':'频数分布直方图',14,24,'#ca8a04',16);
    } else if(shape==='linechart'){
      const left=50,right=w-20,top=50,bottom=h-50;
      ctx.strokeStyle='#9ca3af';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(left,bottom);ctx.lineTo(right,bottom);ctx.stroke();
      const pts=data.map(function(v,i){return [left+(i+0.5)*(right-left)/data.length,bottom-(v/20)*(bottom-top)];});
      ctx.strokeStyle='#16a34a';ctx.lineWidth=3;ctx.beginPath();
      pts.slice(0,Math.max(1,Math.floor(pts.length*Math.min(1,t/0.5)))).forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.stroke();
      pts.forEach(function(p){ctx.fillStyle='#dc2626';ctx.beginPath();ctx.arc(p[0],p[1],4,0,Math.PI*2);ctx.fill();});
      label(ctx,'折线统计图',14,24,'#ca8a04',16);
    } else if(shape==='pie'){
      const r=Math.min(w,h)*0.32,cx=w/2,cy=h/2+10;
      const colors=['#60a5fa','#fbbf24','#4ade80','#f87171','#c084fc','#38bdf8'];
      let a=-Math.PI/2;
      data.forEach(function(v,i){
        const sweep=v/total*Math.PI*2*Math.min(1,t/0.5);
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a,a+sweep);ctx.closePath();
        ctx.fillStyle=colors[i%colors.length];ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
        a+=v/total*Math.PI*2;
      });
      label(ctx,'扇形统计图',14,24,'#ca8a04',16);
      label(ctx,'圆心角 = 百分比 × 360°',cx-r,w-30,'#16a34a',12);
    } else if(shape==='scatter'){
      const left=50,right=w-20,top=40,bottom=h-40;
      ctx.strokeStyle='#9ca3af';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(left,bottom);ctx.lineTo(right,bottom);ctx.stroke();
      for(let i=0;i<(P.n||20);i++){
        const x=((i*37)%100)/100*(right-left)+left;
        const y=bottom-((i*23+ x*0.3)%100)/100*(bottom-top);
        ctx.fillStyle='#ca8a04';ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fill();
      }
      label(ctx,'散点图（看相关趋势）',14,24,'#ca8a04',16);
    }
    ctx.restore();
  }

  /* ---------- 几何定理 ---------- */
  function drawTheorem(ctx,w,h,shape,P,t){
    grid(ctx,w,h);
    const cx=w/2,cy=h/2,s=Math.min(w,h)/12;
    ctx.save();
    if(shape==='pythagoras'){
      const a=P.a*s,b=P.b*s,c=Math.sqrt(P.a*P.a+P.b*P.b)*s;
      // 直角三角形
      const A=[cx-b/2,cy+a/2],B=[cx+b/2,cy+a/2],C=[cx-b/2,cy+a/2-a];
      poly(ctx,[A,B,C],'#dbeafe','#2563eb',3);
      // 三个正方形
      const sq=function(x,y,dx,dy,color){ctx.fillStyle=color;ctx.fillRect(x,y,dx,dy);ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.strokeRect(x,y,dx,dy);};
      sq(A[0]-a,A[1],a,a,'#fef3c7'); // a边正方形（画在左侧近似）
      sq(A[0],B[1],b,b,'#bbf7d0');
      label(ctx,'a='+P.a,A[0]-a/2,A[1]+a/2,'#dc2626',13);
      label(ctx,'b='+P.b,(A[0]+B[0])/2,B[1]+18,'#dc2626',13);
      label(ctx,'c='+Math.sqrt(P.a*P.a+P.b*P.b).toFixed(2),cx+8,cy,'#dc2626',13);
      label(ctx,P.a+'² + '+P.b+'² = '+(P.a*P.a+P.b*P.b)+' = c²',14,24,'#dc2626',16);
    } else if(shape==='trisum'){
      const c=180-P.a-P.b;
      const A=[cx-3*s,cy+2*s],B=[cx+3*s,cy+2*s],C=[cx-3*s+(3*s)*Math.tan(P.b*Math.PI/180),cy+2*s-4*s];
      poly(ctx,[A,B,C],'#dbeafe','#2563eb',3);
      // 三个角标注
      label(ctx,P.a+'°',A[0]+14,A[1]-6,'#dc2626',13);
      label(ctx,P.b+'°',B[0]-30,B[1]-6,'#dc2626',13);
      label(ctx,c+'°',C[0]+6,C[1]+14,'#dc2626',13);
      label(ctx,P.a+'° + '+P.b+'° + '+c+'° = 180°',14,24,'#dc2626',16);
      // 平角示意
      ctx.strokeStyle='#f59e0b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-2*s,cy+3*s);ctx.lineTo(cx+2*s,cy+3*s);ctx.stroke();
    } else if(shape==='inscribed'){
      const r=3*s;
      ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.stroke();
      const rad=P.deg*Math.PI/180;
      const A=[cx+r,cy],B=[cx+r*Math.cos(rad),cy+r*Math.sin(rad)];
      ctx.strokeStyle='#f59e0b';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(A[0],A[1]);ctx.moveTo(cx,cy);ctx.lineTo(B[0],B[1]);ctx.stroke();
      const D=[cx-r,cy];
      ctx.strokeStyle='#dc2626';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(D[0],D[1]);ctx.lineTo(A[0],A[1]);ctx.moveTo(D[0],D[1]);ctx.lineTo(B[0],B[1]);ctx.stroke();
      label(ctx,'圆心角 '+P.deg+'°',14,24,'#f59e0b',16);
      label(ctx,'圆周角 '+(P.deg/2)+'°',D[0]+10,D[1]-10,'#dc2626',14);
    } else if(shape==='perpendicular'){
      const r=3*s,d=P.d*s;
      ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.stroke();
      const half=Math.sqrt(r*r-d*d);
      ctx.strokeStyle='#dc2626';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(cx,cy-d);ctx.lineTo(cx,cy+d);ctx.moveTo(cx-half,cy);ctx.lineTo(cx+half,cy);ctx.stroke();
      ctx.fillStyle='#f59e0b';ctx.fillRect(cx-8,cy-8,16,16);
      label(ctx,'垂径定理：垂直于弦的直径平分弦',14,24,'#dc2626',15);
      label(ctx,'弦长 = '+(2*half/s).toFixed(1),cx-half,cy-12,'#16a34a',12);
    } else if(shape==='similartri'){
      const k=P.k;
      const A=[cx-3*s,cy+2*s],B=[cx+s,cy+2*s],C=[cx-3*s,cy-1*s];
      poly(ctx,[A,B,C],'#dbeafe','#93c5fd',2);
      const A2=[cx+s,cy+2*s],B2=[cx+s+k*4*s,cy+2*s],C2=[cx+s,cy+2*s-k*3*s];
      poly(ctx,[A2,B2,C2],'#fef3c7','#f59e0b',3);
      label(ctx,'相似比 = '+k+'，面积比 = '+(k*k).toFixed(2),14,24,'#dc2626',16);
    } else if(shape==='trig'){
      const rad=P.deg*Math.PI/180;
      const adj=4*s, opp=adj*Math.tan(rad), hyp=adj/Math.cos(rad);
      const A=[cx-2*s,cy+2*s],B=[cx-2*s+adj,cy+2*s],C=[cx-2*s,cy+2*s-opp];
      poly(ctx,[A,B,C],'#dbeafe','#2563eb',3);
      label(ctx,'∠A = '+P.deg+'°',A[0]+10,A[1]-8,'#dc2626',13);
      label(ctx,'sin '+P.deg+'° = '+(opp/hyp).toFixed(2),cx-2*s,cy-2*s,'#16a34a',13);
      label(ctx,'cos '+P.deg+'° = '+(adj/hyp).toFixed(2),cx-2*s,cy-2*s+18,'#16a34a',13);
      label(ctx,'tan '+P.deg+'° = '+(opp/adj).toFixed(2),cx-2*s,cy-2*s+36,'#16a34a',13);
    }
    ctx.restore();
  }

  /* ---------- 公式定理可视化 ---------- */
  function fBanner(ctx, w, text) {
    ctx.save();
    ctx.fillStyle = '#f0fdfa'; ctx.strokeStyle = '#99f6e4'; ctx.lineWidth = 1;
    const tw = Math.min(w - 28, Math.max(180, text.length * 11 + 28));
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect((w - tw) / 2, 8, tw, 34, 8);
    else ctx.rect((w - tw) / 2, 8, tw, 34);
    ctx.fill(); ctx.stroke();
    label(ctx, text, (w - tw) / 2 + 14, 31, '#0f766e', 16);
    ctx.restore();
  }
  function fRect(ctx, x, y, w, h, fill, stroke, lw) {
    ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.strokeRect(x, y, w, h); }
  }
  function fDot(ctx, x, y, r, color) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill(); }
  function fLine(ctx, x1, y1, x2, y2, color, lw, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function fAxes(ctx, w, h, oy) {
    oy = oy == null ? h / 2 + 20 : oy;
    fLine(ctx, 16, oy, w - 16, oy, '#94a3b8', 1.4);
    fLine(ctx, w / 2, 55, w / 2, h - 46, '#94a3b8', 1.4);
    label(ctx, 'x', w - 22, oy - 6, '#64748b', 12);
    label(ctx, 'y', w / 2 + 7, 62, '#64748b', 12);
    return oy;
  }

  function drawFormula(ctx, w, h, shape, P, t) {
    const mode = currentTool && currentTool.mode;
    const prog = Math.min(1, t / 0.6);
    const cx = w / 2, cy = h / 2 + 18;
    grid(ctx, w, h, { step: 36 });
    if (shape !== 'fm-pascal') fBanner(ctx, w, currentTool ? currentTool.desc : '');

    if (shape === 'fm-commute') {
      const total = P.a + P.b, sp = Math.min(28, (w - 70) / total);
      const y1 = cy - 70, y2 = cy + 70;
      label(ctx, P.a + ' + ' + P.b + ' = ' + total, 18, y1 - 24, '#2563eb', 15);
      label(ctx, P.b + ' + ' + P.a + ' = ' + total, 18, y2 - 24, '#7c3aed', 15);
      const x0 = cx - total * sp / 2;
      for (let i = 0; i < total; i++) {
        const c1 = i < P.a ? '#3b82f6' : '#f59e0b';
        fDot(ctx, x0 + i * sp + sp / 2, y1, 8, c1);
        const c2 = i < P.b ? '#f59e0b' : '#3b82f6';
        fDot(ctx, x0 + i * sp + sp / 2, y2, 8, c2);
      }
      fLine(ctx, 22, cy, w - 22, cy, '#e2e8f0', 1, [5, 5]);
      label(ctx, '只是顺序不同，总数相同', cx - 78, h - 42, '#16a34a', 14);
    } else if (shape === 'fm-distribute') {
      const s = Math.min(30, (w - 80) / (P.b + P.c + 1));
      const x0 = cx - (P.b + P.c) * s / 2, y0 = cy - P.a * s / 2;
      for (let r = 0; r < P.a; r++) for (let c = 0; c < P.b + P.c; c++) {
        fRect(ctx, x0 + c * s + 1, y0 + r * s + 1, s - 2, s - 2,
          c < P.b ? '#dbeafe' : '#fef3c7', c < P.b ? '#3b82f6' : '#f59e0b', 1);
      }
      fLine(ctx, x0 + P.b * s, y0 - 8, x0 + P.b * s, y0 + P.a * s + 8, '#dc2626', 2, [6, 4]);
      label(ctx, P.a + '×' + (P.b + P.c) + ' = ' + P.a + '×' + P.b + ' + ' + P.a + '×' + P.c, 18, h - 48, '#0f766e', 15);
      label(ctx, '= ' + (P.a * (P.b + P.c)), cx - 24, h - 26, '#16a34a', 14);
    } else if (shape === 'fm-fraction') {
      const bw = Math.min(160, (w - 100) / 3), x0 = 22;
      const drawBar = function (x, y, parts, filled, color) {
        for (let i = 0; i < parts; i++) {
          const on = i < filled && (prog > (parts === 12 ? 0.55 : 0.2));
          fRect(ctx, x + i * bw / parts, y, bw / parts - 1, 34, on ? color : '#f1f5f9', '#94a3b8', 1);
        }
      };
      label(ctx, P.m + '/3', x0 + bw / 2 - 10, cy - 46, '#2563eb', 15);
      drawBar(x0, cy - 36, 3, P.m, '#93c5fd');
      label(ctx, P.n + '/4', x0 + bw + 24, cy - 46, '#f59e0b', 15);
      drawBar(x0 + bw + 24, cy - 36, 4, P.n, '#fcd34d');
      label(ctx, '通分', cx + 8, cy - 46, '#dc2626', 15);
      drawBar(x0, cy + 26, 12, 4 * P.m, '#93c5fd');
      drawBar(x0, cy + 64, 12, 3 * P.n, '#fcd34d');
      label(ctx, '4×' + P.m + '/12 + 3×' + P.n + '/12 = ' + (4 * P.m + 3 * P.n) + '/12', 18, h - 34, '#16a34a', 15);
    } else if (shape === 'fm-percent') {
      const n = 10, cell = Math.min(32, (w - 70) / n), x0 = cx - n * cell / 2, y0 = cy - n * cell / 2 - 8;
      for (let i = 0; i < 100; i++) {
        const on = i < Math.round(P.p) * prog;
        fRect(ctx, x0 + (i % n) * cell, y0 + Math.floor(i / n) * cell, cell - 1.5, cell - 1.5,
          on ? '#2dd4bf' : '#f1f5f9', '#e2e8f0', 0.6);
      }
      label(ctx, P.p + '% = ' + (P.p / 100).toFixed(2) + ' = ' + P.p + '/100', cx - 78, h - 34, '#0f766e', 15);
    } else if (shape === 'fm-average') {
      const data = [2, 5, 3, 6, 4, 7, 3].slice(0, P.n);
      const avg = data.reduce(function (a, b) { return a + b; }, 0) / data.length;
      const bw = Math.min(38, (w - 70) / data.length), x0 = cx - data.length * bw / 2, base = cy + 110;
      const k = 20;
      data.forEach(function (v, i) {
        const vv = v + (avg - v) * prog;
        fRect(ctx, x0 + i * bw + 2, base - vv * k, bw - 6, vv * k, '#bfdbfe', '#2563eb', 1.5);
        label(ctx, String(v), x0 + i * bw + bw / 2 - 5, base - vv * k - 6, '#1e40af', 12);
      });
      fLine(ctx, x0, base - avg * k, x0 + data.length * bw, base - avg * k, '#dc2626', 2, [6, 4]);
      label(ctx, '平均数 = ' + avg.toFixed(1), x0 + 4, base - avg * k - 8, '#dc2626', 14);
    } else if (shape === 'fm-ratio') {
      const ox = 30, oy = cy - 40, seg = Math.min(36, (w - 90) / 8);
      for (let i = 0; i < 8; i++) {
        fLine(ctx, ox + i * seg, oy, ox + i * seg, oy + (i % 2 ? 8 : 14), '#475569', 1.5);
        label(ctx, String(i), ox + i * seg - 3, oy - 8, '#64748b', 11);
      }
      fLine(ctx, ox, oy, ox + 8 * seg, oy, '#2563eb', 2);
      label(ctx, '图上 1 cm', ox, oy + 32, '#2563eb', 13);
      const smallW = 2 * seg, bigW = Math.min(180, smallW + P.k / 12);
      fRect(ctx, cx - smallW / 2, cy + 42, smallW, 30, '#dbeafe', '#2563eb', 2);
      fRect(ctx, cx - bigW / 2, cy + 88, bigW, 30, '#fef3c7', '#f59e0b', 2);
      label(ctx, '1 : ' + P.k + '（图上 1 cm = 实际 ' + P.k + ' cm）', 18, h - 32, '#0f766e', 14);
    } else if (shape === 'fm-tile') {
      const u = Math.min(42, (w - 110) / 8);
      if (mode === 'sum') {
        const side = P.a + P.b, x0 = cx - side * u / 2, y0 = cy - side * u / 2;
        fRect(ctx, x0, y0, P.a * u, P.a * u, '#dbeafe', '#2563eb', 2);
        fRect(ctx, x0 + P.a * u, y0, P.b * u, P.a * u, '#fef3c7', '#f59e0b', 2);
        fRect(ctx, x0, y0 + P.a * u, P.a * u, P.b * u, '#fef3c7', '#f59e0b', 2);
        fRect(ctx, x0 + P.a * u, y0 + P.a * u, P.b * u, P.b * u, '#bbf7d0', '#16a34a', 2);
        label(ctx, 'a²', x0 + P.a * u / 2 - 8, y0 + P.a * u / 2, '#1e40af', 15);
        label(ctx, 'ab', x0 + P.a * u + P.b * u / 2 - 8, y0 + P.a * u / 2, '#b45309', 14);
        label(ctx, 'ab', x0 + P.a * u / 2 - 8, y0 + P.a * u + P.b * u / 2, '#b45309', 14);
        label(ctx, 'b²', x0 + P.a * u + P.b * u / 2 - 8, y0 + (P.a + P.b / 2) * u, '#15803d', 14);
      } else if (mode === 'diffsq') {
        const x0 = cx - P.a * u / 2, y0 = cy - P.a * u / 2;
        fRect(ctx, x0, y0, P.a * u, P.a * u, '#dbeafe', '#2563eb', 2);
        ctx.save(); ctx.globalAlpha = prog;
        fRect(ctx, x0 + (P.a - P.b) * u, y0, P.b * u, P.a * u, '#fee2e2', '#dc2626', 2);
        fRect(ctx, x0, y0 + (P.a - P.b) * u, (P.a - P.b) * u, P.b * u, '#fee2e2', '#dc2626', 2);
        ctx.restore();
        fRect(ctx, x0 + (P.a - P.b) * u, y0 + (P.a - P.b) * u, P.b * u, P.b * u, '#fecaca', '#dc2626', 2);
        label(ctx, '(a−b)²', x0 + 6, y0 + 22, '#1e40af', 14);
        label(ctx, '多减的 b² 要补回', x0 + (P.a - P.b) * u + 3, y0 + (P.a - P.b) * u + 22, '#b91c1c', 12);
      } else if (mode === 'sqdiff') {
        const x0 = cx - P.a * u / 2, y0 = cy - P.a * u / 2;
        if (prog < 0.55) {
          fRect(ctx, x0, y0, P.a * u, P.a * u, '#dbeafe', '#2563eb', 2);
          fRect(ctx, x0, y0, P.b * u, P.b * u, '#fee2e2', '#dc2626', 2);
          label(ctx, 'a² − b²', x0 + 6, y0 + 20, '#1e40af', 14);
        } else {
          const rw = (P.a + P.b) * u, rh = (P.a - P.b) * u;
          fRect(ctx, cx - rw / 2, cy - rh / 2, rw, rh, '#bbf7d0', '#16a34a', 2);
          label(ctx, '长 a+b', cx - rw / 2 + 6, cy - rh / 2 + 19, '#15803d', 13);
          label(ctx, '宽 a−b', cx - rw / 2 + 6, cy + rh / 2 - 6, '#15803d', 13);
        }
      } else if (mode === 'factor') {
        // 拼图占满画布主要区域：x² 块边长 84px，其余按比例排布
        const xsq = 84, strip = 26, x0 = cx - (xsq + P.q * strip) / 2, y0 = cy - (xsq + P.p * strip) / 2;
        fRect(ctx, x0, y0, xsq, xsq, '#dbeafe', '#2563eb', 2.5);
        for (let i = 0; i < P.q; i++) fRect(ctx, x0 + xsq + i * strip, y0, strip, xsq, '#fef3c7', '#f59e0b', 1.5);
        for (let i = 0; i < P.p; i++) fRect(ctx, x0, y0 + xsq + i * strip, xsq, strip, '#fef3c7', '#f59e0b', 1.5);
        for (let i = 0; i < P.q; i++) for (let j = 0; j < P.p; j++) fRect(ctx, x0 + xsq + i * strip, y0 + xsq + j * strip, strip, strip, '#bbf7d0', '#16a34a', 1.5);
        label(ctx, 'x²', x0 + xsq / 2 - 8, y0 + xsq / 2 + 5, '#1e40af', 16);
        label(ctx, 'x·' + P.q, x0 + xsq + P.q * strip / 2 - 14, y0 + xsq / 2, '#b45309', 13);
        label(ctx, 'x·' + P.p, x0 + xsq / 2 - 12, y0 + xsq + P.p * strip / 2, '#b45309', 13);
        label(ctx, '(x+' + P.q + ')(x+' + P.p + ')', 18, h - 34, '#0f766e', 15);
      }
    } else if (shape === 'fm-parabola' || shape === 'fm-discriminant') {
      const oy = fAxes(ctx, w, h);
      const a = shape === 'fm-discriminant' ? P.a : P.a, b = shape === 'fm-discriminant' ? 2 : P.b, c = P.c;
      const sc = Math.min(26, (w - 90) / 14);
      const fy = function (x) { return oy - (a * x * x + b * x + c) * sc; };
      ctx.beginPath();
      for (let x = -7; x <= 7; x += 0.06) {
        const px = cx + x * sc, py = fy(x);
        if (py < 40 || py > h - 30) continue;
        x === -7 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.5; ctx.stroke();
      const xv = -b / (2 * a), D = b * b - 4 * a * c;
      fLine(ctx, cx + xv * sc, 55, cx + xv * sc, h - 46, '#94a3b8', 1.2, [5, 4]);
      fDot(ctx, cx + xv * sc, fy(xv), 5, '#dc2626');
      label(ctx, '顶点 x = −b/(2a) = ' + xv.toFixed(2), 18, h - 48, '#dc2626', 13);
      if (D >= 0) {
        const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
        fDot(ctx, cx + r1 * sc, oy, 5, '#16a34a'); fDot(ctx, cx + r2 * sc, oy, 5, '#16a34a');
        label(ctx, '根: ' + r1.toFixed(2) + ', ' + r2.toFixed(2), 18, h - 28, '#16a34a', 13);
      }
      label(ctx, 'Δ = b²−4ac = ' + D.toFixed(2) + (D > 0 ? ' >0 两交点' : D === 0 ? ' =0 相切' : ' <0 无交点'), 18, 80, '#0f766e', 13);
    } else if (shape === 'fm-system') {
      const oy = fAxes(ctx, w, h), sc = Math.min(30, (w - 80) / 14);
      const drawLine = function (k, b, color) {
        ctx.beginPath();
        for (let x = -7; x <= 7; x += 0.2) {
          const px = cx + x * sc, py = oy - (k * x + b) * sc;
          if (py < 40 || py > h - 30) continue;
          x === -7 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke();
      };
      drawLine(1, 1, '#2563eb'); drawLine(P.k2, P.b2, '#f59e0b');
      const den = 1 - P.k2;
      if (Math.abs(den) > 0.01) {
        const x = (P.b2 - 1) / den, y = x + 1;
        fDot(ctx, cx + x * sc, oy - y * sc, 7, '#dc2626');
        label(ctx, '解 (' + x.toFixed(2) + ', ' + y.toFixed(2) + ')', 18, h - 38, '#dc2626', 14);
      }
      label(ctx, 'y = x + 1', 18, 82, '#2563eb', 13);
      label(ctx, 'y = ' + P.k2 + 'x + ' + P.b2, 18, 102, '#b45309', 13);
    } else if (shape === 'fm-numberline') {
      const oy = cy + 20, sc = Math.min(30, (w - 80) / 14);
      fLine(ctx, 30, oy, w - 30, oy, '#64748b', 1.8);
      for (let i = -6; i <= 6; i++) {
        const px = cx + i * sc;
        fLine(ctx, px, oy - 6, px, oy + 6, '#94a3b8', 1.2);
        label(ctx, String(i), px - 5, oy + 22, '#64748b', 11);
      }
      const ax = cx + P.a * sc;
      fDot(ctx, ax, oy, 7, '#2563eb');
      fLine(ctx, ax, oy - 42, ax + 46 * sc / 30, oy - 42, '#2563eb', 3);
      label(ctx, 'x > ' + P.a, ax - 12, oy - 50, '#2563eb', 13);
      const bx = cx + (P.a * P.k) * sc;
      fDot(ctx, Math.max(34, Math.min(w - 34, bx)), oy + 52, 7, '#dc2626');
      const dir = P.k < 0 ? -1 : 1;
      fLine(ctx, Math.max(34, Math.min(w - 34, bx)), oy + 10, Math.max(34, Math.min(w - 54, bx + dir * 46 * sc / 30)), oy + 10, '#dc2626', 3);
      label(ctx, P.k + 'x ' + (P.k < 0 ? '<' : '>') + ' ' + (P.a * P.k) + '（乘负数要变号）', 18, h - 30, '#dc2626', 13);
    } else if (shape === 'fm-bars') {
      const base = cy + 110, sc = 20;
      const am = (P.a + P.b) / 2, gm = Math.sqrt(P.a * P.b);
      fRect(ctx, cx - 130, base - P.a * sc, 80, P.a * sc, '#bfdbfe', '#2563eb', 2);
      fRect(ctx, cx + 50, base - P.b * sc, 80, P.b * sc, '#fef3c7', '#f59e0b', 2);
      label(ctx, 'a = ' + P.a, cx - 118, base - P.a * sc - 8, '#1e40af', 13);
      label(ctx, 'b = ' + P.b, cx + 62, base - P.b * sc - 8, '#b45309', 13);
      fLine(ctx, cx - 150, base - am * sc, cx + 150, base - am * sc, '#dc2626', 2, [6, 4]);
      fLine(ctx, cx - 150, base - gm * sc, cx + 150, base - gm * sc, '#16a34a', 2, [6, 4]);
      label(ctx, '算术平均数 ' + am.toFixed(2), cx - 148, base - am * sc - 7, '#dc2626', 12);
      label(ctx, '几何平均数 ' + gm.toFixed(2), cx - 148, base - gm * sc + 16, '#16a34a', 12);
    } else if (shape === 'fm-sequence') {
      const N = 6, bw = Math.min(38, (w - 70) / N), x0 = cx - N * bw / 2, base = cy + 110;
      let v = P.a1, maxv = 1; const arr = [];
      for (let i = 0; i < N; i++) { arr.push(v); maxv = Math.max(maxv, v); v = mode === 'geom' ? v * P.q : v + P.d; }
      const sc = Math.min(78 / maxv, 110);
      arr.forEach(function (val, i) {
        fRect(ctx, x0 + i * bw + 3, base - val * sc, bw - 8, val * sc, '#99f6e4', '#0d9488', 1.5);
        label(ctx, val.toFixed(1), x0 + i * bw + 4, base - val * sc - 6, '#0f766e', 11);
      });
      label(ctx, mode === 'geom' ? 'aₙ = a₁qⁿ⁻¹' : 'aₙ = a₁+(n−1)d', 18, h - 34, '#0f766e', 14);
    } else if (shape === 'fm-unitcircle') {
      const R = Math.min(120, h / 3.2), ox = cx, oy = cy + 18;
      ctx.beginPath(); ctx.arc(ox, oy, R, 0, Math.PI * 2);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.8; ctx.stroke();
      fLine(ctx, ox - R - 20, oy, ox + R + 20, oy, '#94a3b8', 1.3);
      fLine(ctx, ox, oy - R - 20, ox, oy + R + 20, '#94a3b8', 1.3);
      const rad = P.deg * Math.PI / 180;
      const px = ox + R * Math.cos(rad), py = oy - R * Math.sin(rad);
      fLine(ctx, ox, oy, px, oy, '#f59e0b', 2.5);
      fLine(ctx, px, oy, px, py, '#dc2626', 2.5);
      fLine(ctx, ox, oy, px, py, '#2563eb', 2, [5, 4]);
      fDot(ctx, px, py, 6, '#2563eb');
      label(ctx, 'cosθ=' + Math.cos(rad).toFixed(2), ox + 8, oy + 16, '#b45309', 13);
      label(ctx, 'sinθ=' + Math.sin(rad).toFixed(2), px + 8, oy - R * Math.sin(rad) / 2, '#b91c1c', 13);
      label(ctx, 'sin²θ+cos²θ = 1', 18, h - 34, '#0f766e', 14);
      if (mode === 'double') {
        const r2 = 2 * rad;
        const qx = ox + R * 0.92 * Math.cos(r2), qy = oy - R * 0.92 * Math.sin(r2);
        fLine(ctx, ox, oy, qx, qy, '#16a34a', 2);
        fDot(ctx, qx, qy, 6, '#16a34a');
        label(ctx, '2θ 对应点', qx + 8, qy - 8, '#16a34a', 12);
      }
    } else if (shape === 'fm-triangle') {
      const A = P.deg * Math.PI / 180, B = Math.PI * 0.38, C = Math.PI - A - B;
      const R = Math.min(110, h / 3.4), ox = cx, oy = cy + 10;
      const pt = function (ang) { return [ox + R * Math.cos(ang), oy - R * Math.sin(ang)]; };
      const pA = pt(0.3), pB = pt(0.3 + 2 * C), pC = pt(0.3 + 2 * C + 2 * A);
      poly(ctx, [pA, pB, pC], '#dbeafe', '#2563eb', 2.5);
      if (mode === 'sine') {
        ctx.beginPath(); ctx.arc(ox, oy, R, 0, Math.PI * 2); ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.2; ctx.stroke();
        label(ctx, '外接圆半径 R', 18, h - 56, '#64748b', 13);
      }
      const mid = function (p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
      const mA = mid(pB, pC), mB = mid(pA, pC), mC = mid(pA, pB);
      label(ctx, 'a', mA[0], mA[1], '#dc2626', 14);
      label(ctx, 'b', mB[0], mB[1], '#dc2626', 14);
      label(ctx, 'c', mC[0], mC[1], '#dc2626', 14);
      label(ctx, 'A=' + P.deg + '°', pA[0] - 14, pA[1] - 10, '#7c3aed', 13);
      label(ctx, mode === 'sine' ? 'a/sinA = b/sinB = c/sinC = 2R' : 'c² = a²+b²−2ab·cosC', 18, h - 30, '#0f766e', 14);
    } else if (shape === 'fm-vector') {
      const sc = Math.min(28, (w - 90) / 10), ox = cx, oy = cy + 10;
      fAxes(ctx, w, h, oy);
      if (mode === 'complex') {
        const px = ox + P.a * sc, py = oy - P.b * sc;
        fLine(ctx, ox, oy, px, py, '#2563eb', 3);
        fDot(ctx, px, py, 6, '#2563eb');
        label(ctx, 'z = ' + P.a + ' + ' + P.b + 'i', px + 8, py - 8, '#1e40af', 14);
        const rx = ox - P.b * sc, ry = oy - P.a * sc;
        fLine(ctx, ox, oy, rx, ry, '#16a34a', 2, [5, 4]);
        label(ctx, 'i·z（转90°）', rx - 30, ry - 8, '#16a34a', 12);
        label(ctx, '|z| = ' + Math.sqrt(P.a * P.a + P.b * P.b).toFixed(2), 18, h - 32, '#0f766e', 14);
      } else {
        const ax = ox + P.ax * sc, ay = oy - P.ay * sc;
        fLine(ctx, ox, oy, ax, ay, '#2563eb', 3);
        const rad = P.deg * Math.PI / 180, len = 2.5;
        const bx = ax + len * sc * Math.cos(rad), by = ay - len * sc * Math.sin(rad);
        fLine(ctx, ax, ay, bx, by, '#f59e0b', 3);
        fLine(ctx, ox, oy, bx, by, '#16a34a', 2.5, [6, 4]);
        fDot(ctx, bx, by, 6, '#16a34a');
        const dot = P.ax * len * Math.cos(rad) - P.ay * len * Math.sin(rad);
        label(ctx, 'a+b = (' + (P.ax + len * Math.cos(rad)).toFixed(1) + ', ' + (P.ay + len * Math.sin(rad)).toFixed(1) + ')', 18, h - 52, '#15803d', 13);
        label(ctx, 'a·b = ' + dot.toFixed(2), 18, h - 30, '#0f766e', 14);
      }
    } else if (shape === 'fm-calculus') {
      const oy = fAxes(ctx, w, h), sc = Math.min(34, (w - 80) / 12);
      const f = function (x) { return 0.25 * x * x * x - x; };
      const fx = function (x) { return 0.75 * x * x - 1; };
      if (mode === 'derivative') {
        ctx.beginPath();
        for (let x = -3; x <= 3; x += 0.04) {
          const px = cx + x * sc, py = oy - f(x) * sc * 0.7;
          x === -3 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.5; ctx.stroke();
        const x0 = P.x0, y0 = f(x0), k = fx(x0);
        fDot(ctx, cx + x0 * sc, oy - y0 * sc * 0.7, 6, '#dc2626');
        fLine(ctx, cx - 3 * sc, oy - (y0 + k * (-3 - x0)) * sc * 0.7,
          cx + 3 * sc, oy - (y0 + k * (3 - x0)) * sc * 0.7, '#dc2626', 2, [6, 4]);
        label(ctx, 'f′(' + x0 + ') = ' + k.toFixed(2) + '（切线斜率）', 18, h - 34, '#b91c1c', 14);
      } else {
        const b = P.b, N = 18;
        const g = function (x) { return 0.25 * x * x + 0.5; };
        ctx.beginPath();
        for (let x = 0; x <= b; x += 0.05) {
          const px = cx + x * sc, py = oy - g(x) * sc * 0.7;
          x === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.5; ctx.stroke();
        for (let i = 0; i < N; i++) {
          const x1 = i * b / N, x2 = (i + 1) * b / N;
          const val = g((x1 + x2) / 2);
          fRect(ctx, cx + x1 * sc, oy - val * sc * 0.7, (x2 - x1) * sc - 1, val * sc * 0.7, 'rgba(45,212,191,0.45)', '#0d9488', 0.5);
        }
        const exact = b * b * b / 12 + b / 2;
        label(ctx, '∫₀^' + b + ' (0.25x²+0.5)dx = ' + exact.toFixed(3), 18, h - 34, '#0f766e', 14);
      }
    } else if (shape === 'fm-pascal') {
      const N = Math.min(P.n, 7);
      const rowH = Math.min(44, (h - 130) / (N + 1));
      for (let r = 0; r <= N; r++) {
        const y = 90 + r * rowH;
        const start = cx - r * rowH / 2 - 10;
        for (let k = 0; k <= r; k++) {
          let v = 1;
          for (let i = 1; i <= Math.min(k, r - k); i++) v = v * (r - i + 1) / i;
          const on = r < N || prog > 0.4;
          fDot(ctx, start + k * rowH + 10, y, rowH * 0.34, on ? '#ccfbf1' : '#f1f5f9');
          label(ctx, String(Math.round(v)), start + k * rowH + 5, y + 5, '#0f766e', 12);
        }
      }
      label(ctx, '(a+b)' + P.n + ' 的系数：第 ' + (N + 1) + ' 行', 18, h - 28, '#0f766e', 14);
    }
  }

  /* ---------- 播放控制 ---------- */
  function bindViewerControls() {
    $('gBtnPlay').onclick = togglePlay;
    $('gBtnReplay').onclick = replay;
    $('gBtnClose').onclick = close;
    const bar = $('gTimeline');
    if (bar) {
      bar.addEventListener('input', function () {
        animT = parseFloat(bar.value) / 100;
        playing = false;
        $('gBtnPlay').textContent = '▶ 播放';
        drawFrame();
      });
    }
    // 画布拖拽：3D 图形旋转观察（绑定 2D 与 3D 两个画布）
    let dragging = false, lastX = 0;
    [$('gCanvas'), $('gCanvas3D')].forEach(function (cv) {
      cv.addEventListener('pointerdown', function (e) { dragging = true; lastX = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
      cv.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        const dx = e.clientX - lastX; lastX = e.clientX;
        if (currentTool && currentTool.type === 'solid3d' && window.GRAPHICS3D) GRAPHICS3D.rotate(dx * 0.01);
      });
      cv.addEventListener('pointerup', function () { dragging = false; });
      cv.addEventListener('pointercancel', function () { dragging = false; });
    });
  }

  return { init: init, open: open, close: close, bindViewerControls: bindViewerControls };
})();
