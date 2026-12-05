/* ============================================================
 * 图形动画库 - 3D 立体图形渲染器
 * 主方案：Three.js WebGL 真 3D（拖拽旋转/自动旋转/参数实时变化）
 * 降级方案：无 WebGL 时用 Canvas 2D 伪 3D 投影绘制（老设备也能看）
 * ============================================================ */
window.GRAPHICS3D = (function () {
  'use strict';
  let renderer, scene, camera, meshGroup, canvas;
  let autoRot = 0, userRotY = 0, mode = 'webgl';
  let fallbackCtx = null, fallbackShape = null, fallbackParams = null;
  const colors = [0x3b82f6, 0x60a5fa, 0x93c5fd, 0x2563eb, 0x1d4ed8, 0xbfdbfe];
  const cssColors = ['#3b82f6', '#60a5fa', '#93c5fd', '#2563eb', '#1d4ed8', '#bfdbfe'];

  function setup(cv, shape, params) {
    canvas = cv;
    // 优先尝试 WebGL
    try {
      if (window.THREE) {
        renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
        initWebGL(shape, params);
        mode = 'webgl';
        return { draw: drawWebGL, dispose: dispose, rebuild: function (s, p) { buildMesh(s, p); } };
      }
    } catch (e) {
      try { if (renderer) renderer.dispose(); } catch (e2) {}
      renderer = null;
    }
    // 降级：Canvas 2D 伪 3D
    mode = 'fallback';
    fallbackShape = shape; fallbackParams = params;
    fallbackCtx = cv.getContext('2d');
    return {
      draw: drawFallback,
      dispose: function () { fallbackCtx = null; },
      rebuild: function (s, p) { fallbackShape = s; fallbackParams = p; }
    };
  }

  /* ---------- WebGL 方案 ---------- */
  function initWebGL(shape, params) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    scene = new THREE.Scene();
    scene.background = null;
    camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(5, 4, 7);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const d1 = new THREE.DirectionalLight(0xffffff, 0.9); d1.position.set(5, 8, 6); scene.add(d1);
    const d2 = new THREE.DirectionalLight(0x93c5fd, 0.5); d2.position.set(-5, 3, -4); scene.add(d2);
    meshGroup = new THREE.Group();
    scene.add(meshGroup);
    buildMesh(shape, params);
    const gridHelper = new THREE.GridHelper(12, 24, 0xc7d2fe, 0xe5e7eb);
    gridHelper.position.y = -2.6;
    scene.add(gridHelper);
    userRotY = 0; autoRot = 0;
  }

  function mat(color, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({ color: color, metalness: 0.05, roughness: 0.55 }, opts || {}));
  }

  function buildMesh(shape, P) {
    while (meshGroup.children.length) {
      const c = meshGroup.children.pop();
      if (c.geometry) c.geometry.dispose();
      if (c.material) { (Array.isArray(c.material) ? c.material : [c.material]).forEach(function (m) { m.dispose(); }); }
    }
    let geo, materials;
    const multi = function (n, colorFn) { const arr = []; for (let i = 0; i < n; i++) arr.push(mat(colorFn(i))); return arr; };
    if (shape === 'cube') {
      geo = new THREE.BoxGeometry(P.a, P.a, P.a);
      materials = multi(6, function (i) { return colors[i % colors.length]; });
    } else if (shape === 'cuboid') {
      geo = new THREE.BoxGeometry(P.w, P.d, P.h);
      materials = multi(6, function (i) { return colors[i % colors.length]; });
    } else if (shape === 'cylinder') {
      geo = new THREE.CylinderGeometry(P.r, P.r, P.h, 48);
      materials = [mat(0x60a5fa), mat(0x93c5fd), mat(0xbfdbfe)];
    } else if (shape === 'cone') {
      geo = new THREE.ConeGeometry(P.r, P.h, 48);
      materials = mat(0xfbbf24);
    } else if (shape === 'sphere') {
      geo = new THREE.SphereGeometry(P.r, 48, 32);
      materials = mat(0x34d399, { transparent: true, opacity: 0.92 });
    } else if (shape === 'prism') {
      geo = new THREE.CylinderGeometry(P.h * 0.5, P.h * 0.5, P.h, P.n, 1);
      materials = mat(0xa78bfa);
    } else if (shape === 'pyramid') {
      geo = new THREE.ConeGeometry(P.h * 0.7, P.h, P.n, 1);
      materials = mat(0xf472b6);
    } else if (shape === 'frustum') {
      geo = new THREE.CylinderGeometry(P.r1, P.r2, P.h, 48, 1, true);
      materials = mat(0xfb923c, { side: THREE.DoubleSide });
    } else if (shape === 'torus') {
      geo = new THREE.TorusGeometry(P.R, P.r, 24, 64);
      materials = mat(0xf59e0b);
    } else if (shape === 'combo3d') {
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, P.h, 32), mat(0x60a5fa));
      cyl.position.y = -0.6; meshGroup.add(cyl);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.6, 32), mat(0xfbbf24));
      cone.position.y = P.h / 2 + 0.2; meshGroup.add(cone);
      geo = null;
    }
    if (geo) {
      const mesh = new THREE.Mesh(geo, materials);
      meshGroup.add(mesh);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 15), new THREE.LineBasicMaterial({ color: 0x1e3a8a, transparent: true, opacity: 0.45 }));
      meshGroup.add(edges);
    }
  }

  function drawWebGL(t) {
    if (!renderer) return;
    autoRot = t * Math.PI * 2;
    meshGroup.rotation.y = autoRot + userRotY;
    meshGroup.rotation.x = Math.sin(t * Math.PI * 2) * 0.12;
    renderer.render(scene, camera);
  }

  /* ---------- Canvas 2D 伪 3D 降级方案 ---------- */
  // 简单的 3D 点：绕 Y 轴旋转 + 绕 X 轴俯视 + 透视投影
  function project(p, ang, tilt, scale, cx, cy) {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    let x = p[0] * ca - p[2] * sa;
    let z = p[0] * sa + p[2] * ca;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    let y = p[1] * ct - z * st;
    let zz = p[1] * st + z * ct;
    const d = 9, f = d / (d + zz);
    return [cx + x * scale * f, cy - y * scale * f, f];
  }

  function drawFallback(t) {
    if (!fallbackCtx) return;
    const cv = canvas;
    const dpr = window.devicePixelRatio || 1;
    const w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    const ctx = fallbackCtx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    // 网格背景
    ctx.strokeStyle = '#eef2f7'; ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const ang = t * Math.PI * 2 + userRotY;
    const tilt = 0.42;
    const scale = Math.min(w, h) / 9;
    const cx = w / 2, cy = h / 2 + 10;
    const P = fallbackParams || {};
    const shape = fallbackShape;
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#1e3a8a';

    function face(pts, color, order) {
      const proj = pts.map(function (p) { return project(p, ang, tilt, scale, cx, cy); });
      const avgZ = proj.reduce(function (a, p) { return a + p[2]; }, 0) / proj.length;
      ctx.beginPath();
      proj.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
      ctx.closePath();
      ctx.fillStyle = color; ctx.globalAlpha = 0.55 + avgZ * 0.4;
      ctx.fill(); ctx.globalAlpha = 1; ctx.stroke();
    }

    if (shape === 'cube' || shape === 'cuboid') {
      const ww = (shape === 'cube' ? P.a : P.w) / 2;
      const dd = (shape === 'cube' ? P.a : P.d) / 2;
      const hh = (shape === 'cube' ? P.a : P.h) / 2;
      const v = [
        [-ww,-hh,-dd],[ww,-hh,-dd],[ww,hh,-dd],[-ww,hh,-dd],
        [-ww,-hh,dd],[ww,-hh,dd],[ww,hh,dd],[-ww,hh,dd]
      ];
      const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,3,7,4],[1,2,6,5]];
      const order = faces.map(function (f, i) {
        const z = f.reduce(function (a, k) { return a + v[k][2]; }, 0) / 4;
        return { f: f, z: z, i: i };
      }).sort(function (a, b) { return a.z - b.z; });
      order.forEach(function (o) { face(o.f.map(function (k) { return v[k]; }), cssColors[o.i % cssColors.length]); });
    } else if (shape === 'cylinder' || shape === 'cone' || shape === 'frustum') {
      const r2 = shape === 'frustum' ? P.r2 : P.r;
      const r1 = shape === 'cone' ? 0 : (shape === 'frustum' ? P.r1 : P.r);
      const hh = P.h / 2, seg = 24;
      for (let i = 0; i < seg; i++) {
        const a1 = i / seg * Math.PI * 2, a2 = (i + 1) / seg * Math.PI * 2;
        const p1 = [r2*Math.cos(a1),-hh,r2*Math.sin(a1)], p2 = [r2*Math.cos(a2),-hh,r2*Math.sin(a2)];
        const p3 = [r1*Math.cos(a2),hh,r1*Math.sin(a2)], p4 = [r1*Math.cos(a1),hh,r1*Math.sin(a1)];
        if (shape === 'cone') face([p1,p2,p3], cssColors[i % 3]);
        else face([p1,p2,p3,p4], cssColors[i % 3]);
      }
      // 顶底椭圆
      [[-hh,r2],[hh,r1]].forEach(function (e) {
        if (e[1] <= 0) return;
        const pts = [];
        for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2; pts.push([e[1]*Math.cos(a),e[0],e[1]*Math.sin(a)]); }
        face(pts, '#bfdbfe');
      });
    } else if (shape === 'sphere' || shape === 'torus') {
      const r = shape === 'sphere' ? P.r : P.R;
      const seg = 20;
      for (let j = 0; j < seg / 2; j++) {
        const lat1 = -Math.PI/2 + j/ (seg/2) * Math.PI, lat2 = -Math.PI/2 + (j+1)/(seg/2)*Math.PI;
        const pts = [];
        for (let i = 0; i <= seg; i++) {
          const lon = i / seg * Math.PI * 2;
          pts.push([r*Math.cos(lat1)*Math.cos(lon), r*Math.sin(lat1), r*Math.cos(lat1)*Math.sin(lon)]);
        }
        for (let i = seg; i >= 0; i--) {
          const lon = i / seg * Math.PI * 2;
          pts.push([r*Math.cos(lat2)*Math.cos(lon), r*Math.sin(lat2), r*Math.cos(lat2)*Math.sin(lon)]);
        }
        face(pts, cssColors[j % cssColors.length]);
      }
    } else if (shape === 'prism' || shape === 'pyramid') {
      const n = P.n, hh = P.h / 2, R = P.h * 0.5;
      const top = [], bot = [];
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2;
        bot.push([R*Math.cos(a),-hh,R*Math.sin(a)]);
        top.push([shape==='pyramid'?0:R*Math.cos(a), shape==='pyramid'?hh:hh, shape==='pyramid'?0:R*Math.sin(a)]);
      }
      for (let i = 0; i < n; i++) {
        const j = (i+1)%n;
        if (shape==='pyramid') face([bot[i],bot[j],top[i]], cssColors[i%cssColors.length]);
        else face([bot[i],bot[j],top[j],top[i]], cssColors[i%cssColors.length]);
      }
      face(bot, '#dbeafe'); if(shape==='prism') face(top, '#fef3c7');
    } else if (shape === 'combo3d') {
      const hh = P.h / 2;
      for (let i = 0; i < 20; i++) {
        const a1=i/20*Math.PI*2,a2=(i+1)/20*Math.PI*2;
        face([[1.4*Math.cos(a1),-hh,1.4*Math.sin(a1)],[1.4*Math.cos(a2),-hh,1.4*Math.sin(a2)],[1.4*Math.cos(a2),hh,1.4*Math.sin(a2)],[1.4*Math.cos(a1),hh,1.4*Math.sin(a1)]], cssColors[i%3]);
      }
      for (let i = 0; i < 20; i++) {
        const a1=i/20*Math.PI*2,a2=(i+1)/20*Math.PI*2;
        face([[1.4*Math.cos(a1),hh,1.4*Math.sin(a1)],[1.4*Math.cos(a2),hh,1.4*Math.sin(a2)],[0,hh+1.6,0]], '#fbbf24');
      }
    }
    ctx.fillStyle = '#6b7280'; ctx.font = '11px sans-serif';
    ctx.fillText('（兼容模式 · 2D 投影）', 10, h - 10);
  }

  function rotate(delta) { userRotY += delta; }

  function dispose() {
    if (mode === 'webgl' && meshGroup) {
      while (meshGroup.children.length) {
        const c = meshGroup.children.pop();
        if (c.geometry) c.geometry.dispose();
        if (c.material) { (Array.isArray(c.material) ? c.material : [c.material]).forEach(function (m) { m.dispose(); }); }
      }
    }
    if (renderer) { try { renderer.dispose(); } catch (e) {} renderer = null; }
    scene = null; camera = null; meshGroup = null; fallbackCtx = null;
  }

  function rebuild(shape, params) {
    if (mode === 'webgl') buildMesh(shape, params);
    else { fallbackShape = shape; fallbackParams = params; }
  }

  return { setup: setup, rotate: rotate, dispose: dispose, rebuild: rebuild };
})();
