/* ============================================================
 * K12 学习工具 - 应用逻辑（纯前端 / localStorage）
 * ============================================================ */
(function () {
  'use strict';

  const D = window.APP_DATA;
  const $ = function (id) { return document.getElementById(id); };

  // ---------- 本地存储 ----------
  const KEY = 'k12tool_v1';
  const defaultStore = { answers: [], mistakes: {}, examHistory: [], learned: {} };
  let store = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultStore));
      const data = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(defaultStore)), data);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultStore));
    }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); }
    catch (e) { toast('存储空间不足'); }
  }

  // ---------- 工具函数 ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function normalize(s) {
    return String(s).trim()
      .replace(/[−﹣－]/g, '-').replace(/＋/g, '+')
      .replace(/（/g, '(').replace(/）/g, ')')
      .replace(/，/g, ',').replace(/。/g, '.')
      .replace(/\s+/g, '').toLowerCase();
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg; el.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.style.display = 'none'; }, 2000);
  }
  function showModal(html) {
    $('modalBody').innerHTML = html;
    $('modalOverlay').style.display = 'flex';
  }
  function hideModal() { $('modalOverlay').style.display = 'none'; }
  $('modalOverlay').addEventListener('click', function (e) {
    if (e.target === this) hideModal();
  });

  // ---------- 页面导航 ----------
  const pageTitles = {
    home: '学习工具', learn: '知识点讲解', practice: '章节练习',
    mistakes: '错题本', exam: '综合试卷', graphics: '图形动画', me: '我的'
  };
  let currentPage = 'home';
  let backTarget = 'home';

  function showPage(page) {
    document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
    $('page-' + page).classList.add('active');
    $('pageTitle').textContent = pageTitles[page] || '学习工具';
    document.querySelectorAll('.tab-item').forEach(function (t) {
      t.classList.toggle('active', t.dataset.page === page);
    });
    $('btnBack').style.display = (page === 'learn') ? 'flex' : 'none';
    currentPage = page;
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.tab-item').forEach(function (tab) {
    tab.addEventListener('click', function () {
      stopExamTimer();
      showPage(tab.dataset.page);
      if (tab.dataset.page === 'me') renderMe();
      if (tab.dataset.page === 'mistakes') renderMistakes();
      if (tab.dataset.page === 'home') renderHome();
      if (tab.dataset.page === 'graphics' && window.GRAPHICS) GRAPHICS.init();
    });
  });
  $('btnBack').addEventListener('click', function () { showPage(backTarget); });
  $('btnMenu').addEventListener('click', function () {
    showModal('<h3>关于本工具</h3><p>版本 ' + D.version + ' · 数据仅保存在本机浏览器。<br>可添加到手机主屏幕，像 App 一样全屏使用，完全离线。</p><button class="btn btn-primary" onclick="document.getElementById(\'modalOverlay\').style.display=\'none\'">知道了</button>');
  });

  // ---------- 数据索引 ----------
  function findChapter(chapterId) {
    for (const stage of D.stages) {
      for (const sub of stage.subjects) {
        const ch = sub.chapters.find(function (c) { return c.id === chapterId; });
        if (ch) return { stage: stage, subject: sub, chapter: ch };
      }
    }
    return null;
  }
  function allChapters() {
    const list = [];
    D.stages.forEach(function (stage) {
      stage.subjects.forEach(function (sub) {
        sub.chapters.forEach(function (ch) {
          // 未上线版本的题目不进入练习/试卷，避免"更新中"内容提前泄漏
          if (ch.questions && ch.questions.length && versionById(ch.version || 'rj').status === 'ready') {
            const vn = chapterVersionName(ch);
            const suffix = vn === '人教版' ? '' : '（' + vn + '）';
            list.push({ id: ch.id, name: stage.name + '·' + sub.name + '·' + ch.name + suffix, chapter: ch });
          }
        });
      });
    });
    return list;
  }
  function allQuestions() {
    const map = {};
    allChapters().forEach(function (item) {
      item.chapter.questions.forEach(function (q) { map[q.id] = q; });
    });
    return map;
  }
  const QUESTIONS = allQuestions();

  // ---------- 首页 ----------
  let selectedVersion = 'rj';
  let selectedStage = 'junior';
  let selectedSubject = 'j-math';
  let selectedChapter = null;

  function versionById(id) {
    return (D.versions || []).find(function (v) { return v.id === id; }) ||
      { id: id, name: id, status: 'updating', note: '内容整理中，敬请期待' };
  }
  function chapterVersionName(ch) {
    return versionById(ch.version || 'rj').name;
  }

  function renderHome() {
    const stage = D.stages.find(function (s) { return s.id === selectedStage; }) || D.stages[0];

    // 教材版本选择器：未上线的版本带黄点，点击后显示"更新中"
    $('versionPills').innerHTML = (D.versions || []).map(function (v) {
      return '<button class="pill ' + (v.id === selectedVersion ? 'active' : '') + '" data-version="' + v.id + '">' +
        esc(v.name) + (v.status === 'ready' ? '' : '<span class="soon-dot"></span>') + '</button>';
    }).join('');
    $('versionPills').querySelectorAll('.pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedVersion = btn.dataset.version;
        selectedChapter = null;
        renderHome();
      });
    });
    $('stagePills').innerHTML = D.stages.map(function (s) {
      return '<button class="pill ' + (s.id === selectedStage ? 'active' : '') + '" data-stage="' + s.id + '">' + s.name + '</button>';
    }).join('');
    $('subjectPills').innerHTML = stage.subjects.map(function (s) {
      return '<button class="pill ' + (s.id === selectedSubject ? 'active' : '') + '" data-subject="' + s.id + '">' + s.name + '</button>';
    }).join('');
    $('stagePills').querySelectorAll('.pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextStage = D.stages.find(function (s) { return s.id === btn.dataset.stage; });
        const oldStage = D.stages.find(function (s) { return s.id === selectedStage; });
        const idx = oldStage ? oldStage.subjects.findIndex(function (s) { return s.id === selectedSubject; }) : 1;
        selectedStage = btn.dataset.stage;
        selectedSubject = (nextStage.subjects[idx] || nextStage.subjects[0]).id;
        selectedChapter = null;
        renderHome();
      });
    });
    $('subjectPills').querySelectorAll('.pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedSubject = btn.dataset.subject;
        selectedChapter = null;
        renderHome();
      });
    });

    const sub = stage.subjects.find(function (s) { return s.id === selectedSubject; }) || stage.subjects[0];
    const ver = versionById(selectedVersion);
    const chapters = sub.chapters.filter(function (ch) { return (ch.version || 'rj') === selectedVersion; });
    $('chapterCount').textContent = '（' + chapters.length + '）';

    // 版本未上线 或 该学科暂无内容 → 统一显示"更新中"
    if (ver.status !== 'ready' || !chapters.length) {
      const title = ver.status !== 'ready' ? ver.name + ' · ' + sub.name : sub.name;
      const note = ver.status !== 'ready' ? ver.note : '该学科的讲解、动画和题库正在整理中';
      $('chapterList').innerHTML =
        '<div class="coming-soon">' +
          '<div class="cs-icon">⏳</div>' +
          '<h3>' + esc(title) + ' 内容更新中</h3>' +
          '<p>' + esc(note) + '<br>我们正按教材单元补充讲解、动画演示和配套练习，上线后即可在这里学习。</p>' +
          '<span class="cs-tag">即将上线</span>' +
          '<div><button class="btn btn-ghost" id="btnBackToReady">先去看看已上线内容</button></div>' +
        '</div>';
      $('btnBackToReady').onclick = function () {
        selectedVersion = 'rj';
        if (sub.id.indexOf('math') === -1) {
          selectedSubject = stage.id === 'primary' ? 'p-math' : 'j-math';
        }
        selectedChapter = null;
        renderHome();
      };
    } else {
      $('chapterList').innerHTML = chapters.map(function (ch, i) {
        const learned = store.learned[ch.id] ? store.learned[ch.id].length : 0;
        const total = ch.knowledge ? ch.knowledge.length : 0;
        const progress = total ? (learned / total * 100).toFixed(0) : 0;
        return '<div class="chapter-item" data-chapter="' + ch.id + '">' +
          '<div class="chapter-icon">' + (i + 1) + '</div>' +
          '<div class="chapter-info"><div class="chapter-name">' + esc(ch.name) + '</div>' +
          '<div class="chapter-desc">' + esc(ch.grade) + ' · ' + esc(ch.desc) + '</div>' +
          '<div class="chapter-desc" style="color:#16a34a">已学 ' + learned + '/' + total + ' 个知识点（' + progress + '%）</div></div>' +
          '<div class="chapter-arrow">›</div></div>';
      }).join('');
      $('chapterList').querySelectorAll('.chapter-item').forEach(function (item) {
        item.addEventListener('click', function () { openChapter(item.dataset.chapter); });
      });
    }

    const wrongCount = Object.keys(store.mistakes).length;
    const mastered = Object.keys(store.learned).reduce(function (sum, k) { return sum + store.learned[k].length; }, 0);
    $('heroStats').textContent = '已掌握 ' + mastered + ' 个知识点 · 错题 ' + wrongCount + ' 道';
  }

  // ---------- 知识点讲解 ----------
  let learnChapterId = null;
  let learnIndex = 0;

  function openChapter(chapterId) {
    const found = findChapter(chapterId);
    if (!found) return;
    selectedChapter = chapterId;
    learnChapterId = chapterId;
    learnIndex = 0;
    backTarget = 'home';
    showPage('learn');
    renderLearn();
  }

  function renderLearn() {
    const found = findChapter(learnChapterId);
    if (!found) return;
    const ch = found.chapter;
    $('learnChapter').textContent = found.stage.name + ' · ' + found.subject.name + ' · ' + ch.name;
    const ks = ch.knowledge || [];
    if (!ks.length) {
      $('learnTitle').textContent = ch.name;
      $('knowledgeTabs').innerHTML = '';
      $('learnContent').innerHTML = '<p class="muted">本章内容待补充。</p>';
      $('animCard').style.display = 'none';
      return;
    }
    if (learnIndex >= ks.length) learnIndex = 0;
    const k = ks[learnIndex];
    $('learnTitle').textContent = k.title;
    $('knowledgeTabs').innerHTML = ks.map(function (item, i) {
      return '<button class="pill ' + (i === learnIndex ? 'active' : '') + '" data-i="' + i + '">' + (i + 1) + '</button>';
    }).join('');
    $('knowledgeTabs').querySelectorAll('.pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        learnIndex = parseInt(btn.dataset.i, 10);
        renderLearn();
      });
    });
    $('learnContent').innerHTML = k.html;

    // 标记已学
    if (!store.learned[learnChapterId]) store.learned[learnChapterId] = [];
    if (store.learned[learnChapterId].indexOf(k.id) === -1) {
      store.learned[learnChapterId].push(k.id); save();
    }

    // 动画
    const animCard = $('animCard');
    if (k.anim || (k.animSteps && k.animSteps.length)) {
      animCard.style.display = 'block';
      renderAnimation(k.anim, k);
    } else {
      animCard.style.display = 'none';
    }
  }

  $('btnToPractice').addEventListener('click', function () {
    $('practiceChapterSelect').value = learnChapterId;
    setupPractice();
    showPage('practice');
  });

  // ---------- 动画：自动完整演示 + 手动控制 ----------
  let animTimer = null;
  function stopAnim() { if (animTimer) { clearInterval(animTimer); animTimer = null; } }

  function renderAnimation(type, knowledge) {
    stopAnim();
    // 数据文件自定义动画步骤：animSteps 为 HTML 字符串数组，自动播放+手动控制
    if (knowledge && knowledge.animSteps && knowledge.animSteps.length) {
      renderStepAnim(knowledge.animSteps, knowledge.animInterval || 2200);
      return;
    }
    if (type === 'complete-square') renderSquareAnim();
    else if (type === 'delta') renderDeltaAnim();
    else if (type === 'factor') renderFactorAnim();
  }

  // 通用步骤动画：数据驱动，自动播放一遍 + 手动单步/重播
  function renderStepAnim(steps, interval) {
    let idx = 0, playing = true;
    function draw() {
      $('animBody').innerHTML =
        '<div class="anim-stage">' + steps[idx] + '</div>' +
        '<div class="anim-controls">' +
        '<button class="mini-btn" id="animPrev"' + (idx === 0 ? ' disabled' : '') + '>← 上一步</button>' +
        '<button class="mini-btn" id="animPlay">' + (playing ? '⏸ 暂停' : '▶ 播放') + '</button>' +
        '<button class="mini-btn" id="animNext"' + (idx === steps.length - 1 ? ' disabled' : '') + '>下一步 →</button>' +
        '<button class="mini-btn" id="animReplay">↺ 重播</button>' +
        '</div><div class="anim-step-info">第 ' + (idx + 1) + ' / ' + steps.length + ' 步' + (playing ? ' · 自动演示中' : ' · 手动模式') + '</div>';
      $('animPrev').onclick = function () { stopAnim(); playing = false; if (idx > 0) { idx--; draw(); } };
      $('animNext').onclick = function () { stopAnim(); playing = false; if (idx < steps.length - 1) { idx++; draw(); } };
      $('animReplay').onclick = function () { idx = 0; playing = true; draw(); autoPlay(); };
      $('animPlay').onclick = function () {
        if (playing) { stopAnim(); playing = false; draw(); }
        else { playing = true; if (idx === steps.length - 1) idx = 0; draw(); autoPlay(); }
      };
    }
    function autoPlay() {
      stopAnim();
      animTimer = setInterval(function () {
        if (!playing) return;
        if (idx < steps.length - 1) { idx++; draw(); }
        else { stopAnim(); playing = false; draw(); }
      }, interval);
    }
    draw();
    autoPlay();
  }

  // 通用动画控制条：播放/暂停 + 重播 + 手动步进
  function animControlBar(mode) {
    return '<div class="anim-controls">' +
      '<button class="mini-btn" id="animPlay">' + (mode === 'playing' ? '⏸ 暂停' : '▶ 播放') + '</button>' +
      '<button class="mini-btn" id="animReplay">↺ 重播</button>' +
      '<span id="animStatus" style="font-size:12px;color:#6b7280;white-space:nowrap"></span>' +
      '</div>';
  }

  // ===== 动画1：配方法面积模型（3步自动演示）=====
  function renderSquareAnim() {
    const steps = [
      '<div class="anim-stage">' +
        '<svg viewBox="0 0 300 210" width="280">' +
        '<rect x="20" y="20" width="90" height="90" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="65" y="70" text-anchor="middle" font-size="18" fill="#1e40af">x²</text>' +
        '<rect x="115" y="20" width="30" height="90" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="150" y="20" width="30" height="90" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="185" y="20" width="30" height="90" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="20" y="115" width="90" height="30" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="20" y="150" width="90" height="30" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="20" y="185" width="90" height="20" fill="#fde68a" stroke="#f59e0b"/>' +
        '<text x="120" y="205" font-size="13" fill="#6b7280">x² + 6x + 5</text>' +
        '</svg></div><div class="anim-caption"><b>步骤1：</b>把 x²+6x+5 看成一块 x² 正方形，加上 6 个 x 和一块 5。</div>',
      '<div class="anim-stage">' +
        '<svg viewBox="0 0 300 210" width="280">' +
        '<rect x="20" y="20" width="90" height="90" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="65" y="70" text-anchor="middle" font-size="18" fill="#1e40af">x²</text>' +
        '<rect x="115" y="20" width="30" height="90" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="150" y="20" width="30" height="90" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="185" y="20" width="30" height="90" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="20" y="115" width="90" height="30" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="20" y="150" width="90" height="30" fill="#dbeafe" stroke="#2563eb"/>' +
        '<rect x="115" y="115" width="100" height="65" fill="#fef3c7" stroke="#f59e0b" stroke-dasharray="4"/>' +
        '<text x="165" y="150" text-anchor="middle" font-size="14" fill="#92400e">补 4</text>' +
        '<rect x="20" y="185" width="90" height="20" fill="#fde68a" stroke="#f59e0b"/>' +
        '<text x="120" y="205" font-size="13" fill="#6b7280">把 5 拆成 4 + 1</text>' +
        '</svg></div><div class="anim-caption"><b>步骤2：</b>把 5 拆成 4 和 1，将 4 移到右下角，剩一个 1。</div>',
      '<div class="anim-stage">' +
        '<svg viewBox="0 0 300 225" width="280">' +
        '<rect x="30" y="20" width="150" height="150" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/>' +
        '<text x="105" y="95" text-anchor="middle" font-size="20" fill="#1e40af">(x+3)²</text>' +
        '<rect x="185" y="20" width="40" height="150" fill="#fee2e2" stroke="#dc2626"/>' +
        '<text x="205" y="100" text-anchor="middle" font-size="13" fill="#991b1b">-4</text>' +
        '<text x="100" y="195" text-anchor="middle" font-size="15" fill="#166534" font-weight="bold">(x+3)² = 4</text>' +
        '</svg></div><div class="anim-caption"><b>步骤3：</b>补上 1 后整体成为边长 (x+3) 的正方形，多出的 4 移到旁边，得 (x+3)² = 4，开方得 x = -1 或 -5。</div>'
    ];
    let idx = 0, playing = true;
    $('animBody').innerHTML = '';

    function draw() {
      $('animBody').innerHTML =
        steps[idx] +
        '<div class="anim-controls">' +
        '<button class="mini-btn" id="animPrev"' + (idx === 0 ? ' disabled' : '') + '>← 上一步</button>' +
        '<button class="mini-btn" id="animPlay">' + (playing ? '⏸ 暂停' : '▶ 播放') + '</button>' +
        '<button class="mini-btn" id="animNext"' + (idx === steps.length - 1 ? ' disabled' : '') + '>下一步 →</button>' +
        '<button class="mini-btn" id="animReplay">↺ 重播</button>' +
        '</div><div class="anim-step-info">第 ' + (idx + 1) + ' / ' + steps.length + ' 步' + (playing ? ' · 自动演示中' : ' · 手动模式') + '</div>';
      $('animPrev').onclick = function () { stopAnim(); playing = false; if (idx > 0) { idx--; draw(); } };
      $('animNext').onclick = function () { stopAnim(); playing = false; if (idx < steps.length - 1) { idx++; draw(); } };
      $('animReplay').onclick = function () { idx = 0; playing = true; draw(); autoPlay(); };
      $('animPlay').onclick = function () {
        if (playing) { stopAnim(); playing = false; draw(); }
        else { playing = true; if (idx === steps.length - 1) idx = 0; draw(); autoPlay(); }
      };
    }
    function autoPlay() {
      stopAnim();
      animTimer = setInterval(function () {
        if (!playing) return;
        if (idx < steps.length - 1) { idx++; draw(); }
        else { stopAnim(); playing = false; draw(); }
      }, 1600);
    }
    draw();
    autoPlay(); // 进入即自动完整演示
  }

  // ===== 动画2：判别式抛物线（自动扫描 c，展示三种根的情况）=====
  function renderDeltaAnim() {
    $('animBody').innerHTML =
      '<div class="anim-stage"><svg id="deltaSvg" viewBox="0 0 320 220" width="300"></svg></div>' +
      '<div class="anim-caption" id="deltaCaption"></div>' +
      '<div class="anim-controls">' +
      '<button class="mini-btn" id="animPlay">⏸ 暂停</button>' +
      '<button class="mini-btn" id="animReplay">↺ 重播</button>' +
      '<span style="font-size:13px;white-space:nowrap">c = </span>' +
      '<input type="range" id="deltaRange" min="0" max="6" step="0.05" value="0.5">' +
      '<span id="deltaValue" style="font-weight:600;min-width:34px"></span>' +
      '</div><div class="anim-step-info" id="animStatus">自动演示中 · 拖动滑块可手动控制</div>';

    let playing = true, dir = 1;
    const range = $('deltaRange');

    function draw() {
      const c = parseFloat(range.value);
      const a = 1, b = 2; // 固定 a=1,b=2，Δ=4-4c；c=1 相切，c>1 无根，c<1 两根
      const delta = b * b - 4 * a * c;
      const X = function (x) { return 30 + (x + 4) / 6 * 270; };
      const Y = function (y) { return 200 - (y + 2) / 10 * 180; };
      let d = '';
      for (let i = 0; i <= 120; i++) {
        const x = -4 + i * 6 / 120;
        const y = x * x + b * x + c;
        d += (i ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(y).toFixed(1) + ' ';
      }
      let roots = '';
      if (delta > 0.02) {
        const r1 = (-b - Math.sqrt(delta)) / (2 * a);
        const r2 = (-b + Math.sqrt(delta)) / (2 * a);
        [r1, r2].forEach(function (r) {
          roots += '<circle cx="' + X(r).toFixed(1) + '" cy="' + Y(0).toFixed(1) + '" r="5" fill="#dc2626"/>';
        });
      } else if (Math.abs(delta) <= 0.02) {
        roots += '<circle cx="' + X(-b / (2 * a)).toFixed(1) + '" cy="' + Y(0).toFixed(1) + '" r="6" fill="#f59e0b"/>';
      }
      let msg;
      if (delta > 0.02) msg = 'Δ = ' + delta.toFixed(2) + ' > 0，抛物线与 x 轴有 <b>2 个交点</b> → 两个不等实根';
      else if (Math.abs(delta) <= 0.02) msg = 'Δ = 0，抛物线与 x 轴 <b>相切</b> → 两个相等实根';
      else msg = 'Δ = ' + delta.toFixed(2) + ' < 0，抛物线与 x 轴 <b>无交点</b> → 没有实根';
      $('deltaSvg').innerHTML =
        '<line x1="20" y1="' + Y(0) + '" x2="305" y2="' + Y(0) + '" stroke="#9ca3af" stroke-width="1"/>' +
        '<line x1="' + X(0) + '" y1="15" x2="' + X(0) + '" y2="205" stroke="#9ca3af" stroke-width="1"/>' +
        '<text x="300" y="' + (Y(0) - 6) + '" font-size="11" fill="#6b7280">x</text>' +
        '<text x="' + (X(0) + 6) + '" y="22" font-size="11" fill="#6b7280">y</text>' +
        '<path d="' + d + '" fill="none" stroke="#2563eb" stroke-width="3"/>' + roots;
      $('deltaCaption').innerHTML = msg;
      $('deltaValue').textContent = c.toFixed(2);
    }
    function autoPlay() {
      stopAnim();
      animTimer = setInterval(function () {
        if (!playing) return;
        let c = parseFloat(range.value) + dir * 0.05;
        if (c >= 6) { c = 6; dir = -1; }
        if (c <= 0.5) {
          c = 0.5; dir = 1;
          stopAnim(); playing = false; // 完整演示一个来回后停止
          $('animPlay').textContent = '▶ 播放';
          $('animStatus').textContent = '演示完成 · 拖动滑块可手动控制';
        }
        range.value = c;
        draw();
      }, 60);
    }
    range.addEventListener('input', function () {
      stopAnim(); playing = false;
      $('animPlay').textContent = '▶ 播放';
      $('animStatus').textContent = '手动模式 · 拖动滑块观察变化';
      draw();
    });
    $('animPlay').onclick = function () {
      if (playing) {
        stopAnim(); playing = false; this.textContent = '▶ 播放';
        $('animStatus').textContent = '已暂停 · 拖动滑块可手动控制';
      } else {
        playing = true; this.textContent = '⏸ 暂停';
        $('animStatus').textContent = '自动演示中 · 拖动滑块可手动控制';
        autoPlay();
      }
    };
    $('animReplay').onclick = function () {
      range.value = 0.5; dir = 1; playing = true;
      $('animPlay').textContent = '⏸ 暂停';
      $('animStatus').textContent = '自动演示中 · 拖动滑块可手动控制';
      draw(); autoPlay();
    };
    draw();
    autoPlay(); // 进入即自动完整演示
  }

  // ===== 动画3：因式分解法十字相乘演示 =====
  function renderFactorAnim() {
    const steps = [
      '<div class="anim-stage"><div style="font-size:17px;color:#1e40af;font-weight:600">x² - 5x + 6 = 0</div>' +
      '<div class="muted" style="margin-top:8px">目标：找两个数，<b>相乘等于 6，相加等于 -5</b></div></div>' +
      '<div class="anim-caption"><b>步骤1：</b>观察常数项 6 和一次项系数 -5，寻找满足条件的两个数。</div>',
      '<div class="anim-stage">' +
      '<div style="display:flex;justify-content:center;gap:40px;font-size:17px;margin-top:10px">' +
      '<div><div style="color:#2563eb;font-weight:700">-2　　-3</div><div style="border-top:2px solid #9ca3af;margin-top:6px;padding-top:6px;color:#dc2626">相乘 = 6　相加 = -5 ✓</div></div>' +
      '</div></div><div class="anim-caption"><b>步骤2：</b>试数：(-2)×(-3)=6，(-2)+(-3)=-5，正好符合！</div>',
      '<div class="anim-stage">' +
      '<div style="font-size:18px;color:#166534;font-weight:700;margin-top:14px">(x - 2)(x - 3) = 0</div>' +
      '<div style="font-size:16px;margin-top:10px">x - 2 = 0 或 x - 3 = 0</div>' +
      '<div style="font-size:18px;color:#2563eb;font-weight:700;margin-top:10px">∴ x₁ = 2，x₂ = 3</div>' +
      '</div><div class="anim-caption"><b>步骤3：</b>写成两个因式相乘，令每个因式为 0，解出两个根。</div>'
    ];
    let idx = 0, playing = true;
    function draw() {
      $('animBody').innerHTML = steps[idx] +
        '<div class="anim-controls">' +
        '<button class="mini-btn" id="animPrev"' + (idx === 0 ? ' disabled' : '') + '>← 上一步</button>' +
        '<button class="mini-btn" id="animPlay">' + (playing ? '⏸ 暂停' : '▶ 播放') + '</button>' +
        '<button class="mini-btn" id="animNext"' + (idx === steps.length - 1 ? ' disabled' : '') + '>下一步 →</button>' +
        '<button class="mini-btn" id="animReplay">↺ 重播</button>' +
        '</div><div class="anim-step-info">第 ' + (idx + 1) + ' / ' + steps.length + ' 步' + (playing ? ' · 自动演示中' : ' · 手动模式') + '</div>';
      $('animPrev').onclick = function () { stopAnim(); playing = false; if (idx > 0) { idx--; draw(); } };
      $('animNext').onclick = function () { stopAnim(); playing = false; if (idx < steps.length - 1) { idx++; draw(); } };
      $('animReplay').onclick = function () { idx = 0; playing = true; draw(); autoPlay(); };
      $('animPlay').onclick = function () {
        if (playing) { stopAnim(); playing = false; draw(); }
        else { playing = true; if (idx === steps.length - 1) idx = 0; draw(); autoPlay(); }
      };
    }
    function autoPlay() {
      stopAnim();
      animTimer = setInterval(function () {
        if (!playing) return;
        if (idx < steps.length - 1) { idx++; draw(); }
        else { stopAnim(); playing = false; draw(); }
      }, 1800);
    }
    draw();
    autoPlay();
  }

  // ---------- 通用答题渲染 ----------
  function renderQuestion(q, container, opts) {
    opts = opts || {};
    const typeName = { single: '单选题', fill: '填空题', judge: '判断题' }[q.type];
    const levelBadge = q.level === 'hard' ? '<span class="q-level hard">难题</span>' : '';
    let html = '<div class="q-type">' + typeName + '</div>' + levelBadge + '<div class="q-stem">' + esc(q.stem) + '</div>';
    if (q.type === 'single') {
      html += '<div class="q-options">' + q.options.map(function (o, i) {
        return '<div class="q-option" data-opt="' + i + '">' + esc(o) + '</div>';
      }).join('') + '</div>';
    } else if (q.type === 'judge') {
      html += '<div class="judge-options">' +
        '<div class="q-option" data-judge="true">正确 ✓</div>' +
        '<div class="q-option" data-judge="false">错误 ✗</div></div>';
    } else {
      html += '<input type="text" class="fill-input" id="fillInput" placeholder="输入你的答案">';
    }
    if (opts.analysis) {
      html += '<div class="analysis-box ' + (opts.correct ? 'success' : 'fail') + '">' +
        '<div class="tag">' + (opts.correct ? '✓ 回答正确' : '✗ 回答错误') + '</div>' +
        '<div>' + esc(q.analysis) + '</div></div>';
    }
    container.innerHTML = html;

    if (!opts.analysis) {
      container.querySelectorAll('.q-option').forEach(function (el) {
        el.addEventListener('click', function () {
          container.querySelectorAll('.q-option').forEach(function (x) { x.classList.remove('selected'); });
          el.classList.add('selected');
        });
      });
    } else {
      // 显示正确/错误选项（用传入的 selected 标记用户所答）
      const userAns = opts.selected;
      container.querySelectorAll('.q-option').forEach(function (el) {
        if (q.type === 'single') {
          const i = parseInt(el.dataset.opt, 10);
          if (i === q.answer) el.classList.add('correct');
          else if (i === userAns) el.classList.add('wrong');
        } else if (q.type === 'judge') {
          const v = el.dataset.judge === 'true';
          if (v === q.answer) el.classList.add('correct');
          else if (v === userAns) el.classList.add('wrong');
        }
      });
    }
  }

  function getUserAnswer(q, container) {
    if (q.type === 'single') {
      const sel = container.querySelector('.q-option.selected');
      return sel ? parseInt(sel.dataset.opt, 10) : null;
    }
    if (q.type === 'judge') {
      const sel = container.querySelector('.q-option.selected');
      return sel ? (sel.dataset.judge === 'true') : null;
    }
    const inp = container.querySelector('#fillInput');
    return inp && inp.value.trim() ? inp.value.trim() : null;
  }

  function isCorrect(q, ans) {
    if (ans === null || ans === undefined) return false;
    if (q.type === 'single') return ans === q.answer;
    if (q.type === 'judge') return ans === q.answer;
    const norm = normalize(ans);
    return q.answer.some(function (a) { return normalize(a) === norm; });
  }

  function answerText(q) {
    if (q.type === 'single') return q.options[q.answer];
    if (q.type === 'judge') return q.answer ? '正确' : '错误';
    return q.answer[0];
  }

  function recordAnswer(q, correct, chapterId) {
    store.answers.push({ qid: q.id, correct: correct, time: Date.now() });
    if (!correct) {
      store.mistakes[q.id] = {
        count: (store.mistakes[q.id] ? store.mistakes[q.id].count : 0) + 1,
        last: Date.now(), chapterId: chapterId
      };
    } else if (store.mistakes[q.id]) {
      // 答对一次，减少计数，归零则移出错题本
      store.mistakes[q.id].count -= 1;
      if (store.mistakes[q.id].count <= 0) delete store.mistakes[q.id];
    }
    save();
  }

  // 基础题在前（随机），难题放最后
  function orderQuestions(list) {
    const easy = shuffle(list.filter(function (q) { return q.level !== 'hard'; }));
    const hard = shuffle(list.filter(function (q) { return q.level === 'hard'; }));
    return easy.concat(hard);
  }

  // ---------- 章节练习 ----------
  let practiceList = [], practiceIdx = 0, practiceAnswered = false, practiceCorrect = 0;

  function setupPractice() {
    const list = allChapters();
    $('practiceChapterSelect').innerHTML = list.length
      ? list.map(function (c) { return '<option value="' + c.id + '" ' + (c.id === selectedChapter ? 'selected' : '') + '>' + esc(c.name) + '</option>'; }).join('')
      : '<option value="">暂无可用章节</option>';
    $('practiceSetup').style.display = 'block';
    $('practiceQuiz').style.display = 'none';
    $('practiceResult').style.display = 'none';
  }
  $('btnStartPractice').addEventListener('click', function () {
    const id = $('practiceChapterSelect').value;
    if (!id) { toast('暂无可用章节'); return; }
    selectedChapter = id;
    practiceList = orderQuestions(findChapter(id).chapter.questions);
    practiceIdx = 0; practiceCorrect = 0;
    $('practiceSetup').style.display = 'none';
    $('practiceQuiz').style.display = 'block';
    $('practiceResult').style.display = 'none';
    showPracticeQuestion();
  });

  function showPracticeQuestion() {
    const q = practiceList[practiceIdx];
    practiceAnswered = false;
    $('practiceProgressFill').style.width = (practiceIdx / practiceList.length * 100) + '%';
    $('practiceProgressText').textContent = (practiceIdx + 1) + ' / ' + practiceList.length;
    renderQuestion(q, $('practiceQuestion'));
    $('btnSubmitAnswer').style.display = 'block';
    $('btnNextQuestion').style.display = 'none';
  }
  $('btnSubmitAnswer').addEventListener('click', function () {
    if (practiceAnswered) return;
    const q = practiceList[practiceIdx];
    const ans = getUserAnswer(q, $('practiceQuestion'));
    if (ans === null) { toast('请先作答'); return; }
    const ok = isCorrect(q, ans);
    if (ok) practiceCorrect++;
    recordAnswer(q, ok, selectedChapter);
    renderQuestion(q, $('practiceQuestion'), { analysis: true, correct: ok, selected: ans });
    practiceAnswered = true;
    $('btnSubmitAnswer').style.display = 'none';
    $('btnNextQuestion').style.display = 'block';
    $('btnNextQuestion').textContent = (practiceIdx === practiceList.length - 1) ? '查看结果 →' : '下一题 →';
  });
  $('btnNextQuestion').addEventListener('click', function () {
    if (practiceIdx < practiceList.length - 1) { practiceIdx++; showPracticeQuestion(); }
    else showPracticeResult();
  });
  function showPracticeResult() {
    $('practiceQuiz').style.display = 'none';
    const total = practiceList.length;
    const rate = Math.round(practiceCorrect / total * 100);
    $('practiceResult').style.display = 'block';
    $('practiceResult').innerHTML =
      '<h2>练习完成</h2><div class="result-score">' + practiceCorrect + '<small> / ' + total + '　正确率 ' + rate + '%</small></div>' +
      (rate >= 80 ? '<p style="text-align:center;color:#16a34a">🎉 表现优秀！</p>' : '<p style="text-align:center;color:#f59e0b">💪 继续加油，错题已收进错题本。</p>') +
      '<div class="btn-row"><button class="btn btn-ghost" id="btnPracticeAgain">再练一次</button>' +
      '<button class="btn btn-primary" id="btnPracticeToMistakes">查看错题</button></div>';
    $('btnPracticeAgain').onclick = function () { $('btnStartPractice').click(); };
    $('btnPracticeToMistakes').onclick = function () { showPage('mistakes'); renderMistakes(); };
  }

  // ---------- 错题本 ----------
  let mistakeFilter = 'all';
  const filterKeys = ['all', 'concept', 'calc', 'reading', 'method'];

  function renderMistakes() {
    const ids = Object.keys(store.mistakes);
    const counts = { concept: 0, calc: 0, reading: 0, method: 0 };
    ids.forEach(function (id) {
      const q = QUESTIONS[id];
      if (q && counts[q.mistakeType] !== undefined) counts[q.mistakeType]++;
    });
    $('mistakeSummary').innerHTML =
      '<div class="num">' + ids.length + '</div><div class="label">道错题待复习</div>' +
      '<div class="types">' + Object.keys(D.mistakeTypes).map(function (k) {
        return '<span>' + D.mistakeTypes[k] + ' ' + counts[k] + '</span>';
      }).join('') + '</div>';

    $('mistakeFilterPills').innerHTML = filterKeys.map(function (k) {
      const label = k === 'all' ? '全部' : D.mistakeTypes[k];
      return '<button class="pill ' + (k === mistakeFilter ? 'active' : '') + '" data-filter="' + k + '">' + label + '</button>';
    }).join('');
    $('mistakeFilterPills').querySelectorAll('.pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mistakeFilter = btn.dataset.filter; renderMistakes();
      });
    });

    const filtered = ids.filter(function (id) {
      const q = QUESTIONS[id];
      return q && (mistakeFilter === 'all' || q.mistakeType === mistakeFilter);
    });
    $('mistakeCount').textContent = '（' + filtered.length + '）';
    if (!filtered.length) {
      $('mistakeList').innerHTML = '<div class="empty-state">暂无错题 🎉</div>';
      $('redoRow').style.display = 'none';
    } else {
      $('mistakeList').innerHTML = filtered.map(function (id) {
        const q = QUESTIONS[id];
        return '<div class="mistake-item" data-id="' + id + '">' +
          '<div class="mistake-stem">' + esc(q.stem) + '</div>' +
          '<div class="mistake-answer">正确答案：' + esc(answerText(q)) + '</div>' +
          '<div class="mistake-meta"><span class="type-tag">' + D.mistakeTypes[q.mistakeType] + '</span>' +
          '<span>错 ' + store.mistakes[id].count + ' 次</span></div>' +
          '<div class="mistake-actions"><button class="mini-btn" data-view="' + id + '">看解析</button></div></div>';
      }).join('');
      $('mistakeList').querySelectorAll('[data-view]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const q = QUESTIONS[btn.dataset.view];
          showModal('<h3>题目解析</h3><p style="color:#1f2937;font-size:15px">' + esc(q.stem) + '</p>' +
            '<div class="analysis-box"><div class="tag">正确答案：' + esc(answerText(q)) + '</div><div>' + esc(q.analysis) + '</div></div>' +
            '<div class="btn-row"><button class="btn btn-primary" onclick="document.getElementById(\'modalOverlay\').style.display=\'none\'">关闭</button></div>');
        });
      });
      $('redoRow').style.display = 'flex';
    }
    $('redoQuiz').style.display = 'none';
  }

  let redoList = [], redoIdx = 0, redoCorrect = 0, redoAnswered = false;
  $('btnRedoMistakes').addEventListener('click', function () {
    redoList = Object.keys(store.mistakes).filter(function (id) {
      const q = QUESTIONS[id];
      return q && (mistakeFilter === 'all' || q.mistakeType === mistakeFilter);
    }).map(function (id) { return QUESTIONS[id]; });
    if (!redoList.length) { toast('暂无错题'); return; }
    redoList = shuffle(redoList);
    redoIdx = 0; redoCorrect = 0;
    $('redoRow').style.display = 'none';
    $('mistakeList').style.display = 'none';
    $('redoQuiz').style.display = 'block';
    $('redoResult').style.display = 'none';
    showRedoQuestion();
  });
  function showRedoQuestion() {
    const q = redoList[redoIdx];
    redoAnswered = false;
    renderQuestion(q, $('redoQuestion'));
    $('btnSubmitRedo').style.display = 'block';
    $('btnNextRedo').style.display = 'none';
  }
  $('btnSubmitRedo').addEventListener('click', function () {
    if (redoAnswered) return;
    const q = redoList[redoIdx];
    const ans = getUserAnswer(q, $('redoQuestion'));
    if (ans === null) { toast('请先作答'); return; }
    const ok = isCorrect(q, ans);
    if (ok) redoCorrect++;
    recordAnswer(q, ok, (store.mistakes[q.id] || {}).chapterId);
    renderQuestion(q, $('redoQuestion'), { analysis: true, correct: ok, selected: ans });
    redoAnswered = true;
    $('btnSubmitRedo').style.display = 'none';
    $('btnNextRedo').style.display = 'block';
    $('btnNextRedo').textContent = (redoIdx === redoList.length - 1) ? '查看结果 →' : '下一题 →';
  });
  $('btnNextRedo').addEventListener('click', function () {
    if (redoIdx < redoList.length - 1) { redoIdx++; showRedoQuestion(); }
    else {
      $('redoQuestion').style.display = 'none';
      $('btnSubmitRedo').style.display = 'none';
      $('btnNextRedo').style.display = 'none';
      $('redoResult').style.display = 'block';
      $('redoResult').innerHTML = '<h2>重做完成</h2><div class="result-score">' + redoCorrect + '<small> / ' + redoList.length + '</small></div>' +
        '<p style="text-align:center" class="muted">答对的题已从错题本移除</p>' +
        '<div class="btn-row"><button class="btn btn-primary" id="btnRedoBack">返回错题本</button></div>';
      $('btnRedoBack').onclick = function () {
        $('redoQuestion').style.display = 'block';
        $('redoQuiz').style.display = 'none';
        $('mistakeList').style.display = 'flex';
        renderMistakes();
      };
    }
  });

  // ---------- 综合试卷 ----------
  let examList = [], examIdx = 0, examAnswers = {}, examRemaining = 0, examTimer = null;

  function renderExamHistory() {
    const h = store.examHistory.slice(0, 5);
    $('examHistory').innerHTML = '<h3>最近考试</h3>' + (h.length
      ? h.map(function (r) {
          return '<div class="history-row"><span>' + new Date(r.time).toLocaleDateString() + '</span><span>' + r.score + '/' + r.total + '（' + r.rate + '%）</span></div>';
        }).join('')
      : '<div class="muted">尚无考试记录</div>');
  }
  setupPractice();

  $('btnStartExam').addEventListener('click', function () {
    const n = parseInt($('examCountSelect').value, 10);
    const pool = Object.keys(QUESTIONS).map(function (id) { return QUESTIONS[id]; });
    if (!pool.length) { toast('题库为空'); return; }
    examList = orderQuestions(pool).slice(0, Math.min(n, pool.length));
    examIdx = 0; examAnswers = {};
    examRemaining = examList.length * 60;
    $('examSetup').style.display = 'none';
    $('examQuiz').style.display = 'block';
    $('examResult').style.display = 'none';
    showExamQuestion();
    stopExamTimer();
    examTimer = setInterval(function () {
      examRemaining--;
      updateExamTimer();
      if (examRemaining <= 0) { stopExamTimer(); submitExam(); }
    }, 1000);
    updateExamTimer();
  });
  function updateExamTimer() {
    const m = Math.floor(examRemaining / 60), s = examRemaining % 60;
    $('examTimer').textContent = '⏱ 剩余时间 ' + m + ':' + (s < 10 ? '0' : '') + s;
    $('examTimer').classList.toggle('urgent', examRemaining <= 60);
  }
  function stopExamTimer() { if (examTimer) { clearInterval(examTimer); examTimer = null; } }
  function showExamQuestion() {
    const q = examList[examIdx];
    renderQuestion(q, $('examQuestion'));
    // 恢复已作答选项
    const ans = examAnswers[q.id];
    if (ans !== undefined) {
      if (q.type === 'single') {
        const el = $('examQuestion').querySelector('[data-opt="' + ans + '"]');
        if (el) el.classList.add('selected');
      } else if (q.type === 'judge') {
        const el = $('examQuestion').querySelector('[data-judge="' + ans + '"]');
        if (el) el.classList.add('selected');
      } else {
        const inp = $('examQuestion').querySelector('#fillInput');
        if (inp) inp.value = ans;
      }
    }
    $('examProgressFill').style.width = ((examIdx + 1) / examList.length * 100) + '%';
    $('examProgressText').textContent = (examIdx + 1) + ' / ' + examList.length;
    $('btnPrevExam').disabled = examIdx === 0;
    $('btnNextExam').textContent = (examIdx === examList.length - 1) ? '最后一题' : '下一题 →';
  }
  function saveExamAnswer() {
    const q = examList[examIdx];
    const ans = getUserAnswer(q, $('examQuestion'));
    if (ans !== null) examAnswers[q.id] = ans;
  }
  $('btnPrevExam').addEventListener('click', function () {
    if (examIdx > 0) { saveExamAnswer(); examIdx--; showExamQuestion(); }
  });
  $('btnNextExam').addEventListener('click', function () {
    saveExamAnswer();
    if (examIdx < examList.length - 1) { examIdx++; showExamQuestion(); }
    else toast('已到最后一题，请点交卷');
  });
  $('btnSubmitExam').addEventListener('click', function () {
    showModal('<h3>确认交卷？</h3><p>交卷后将显示成绩和解析，未作答题目按错误计。</p>' +
      '<div class="btn-row"><button class="btn btn-ghost" id="modalCancel">继续答题</button>' +
      '<button class="btn btn-primary" id="modalSubmit">确认交卷</button></div>');
    $('modalCancel').onclick = hideModal;
    $('modalSubmit').onclick = function () { hideModal(); submitExam(); };
  });
  function submitExam() {
    stopExamTimer();
    saveExamAnswer();
    let score = 0;
    const details = examList.map(function (q) {
      const ok = isCorrect(q, examAnswers[q.id]);
      if (ok) score++;
      recordAnswer(q, ok, (store.mistakes[q.id] || {}).chapterId || 'exam');
      return { q: q, ok: ok, ans: examAnswers[q.id] };
    });
    const total = examList.length;
    const rate = Math.round(score / total * 100);
    store.examHistory.unshift({ score: score, total: total, rate: rate, time: Date.now() });
    save();
    $('examQuiz').style.display = 'none';
    $('examResult').style.display = 'block';
    $('examResult').innerHTML =
      '<h2>考试完成</h2><div class="result-score">' + rate + '<small> 分</small></div>' +
      '<div class="result-detail"><div class="result-detail-row"><span>答对</span><b>' + score + ' / ' + total + '</b></div>' +
      '<div class="result-detail-row"><span>用时</span><b>' + Math.floor((total * 60 - examRemaining) / 60) + ' 分 ' + ((total * 60 - examRemaining) % 60) + ' 秒</b></div></div>' +
      '<div class="section-title">逐题解析</div>' + details.map(function (d, i) {
        return '<div class="mistake-item"><div class="mistake-stem">' + (i + 1) + '. ' + esc(d.q.stem) + '</div>' +
          '<div class="' + (d.ok ? 'mistake-answer' : '') + '" style="font-size:13px;color:' + (d.ok ? '#16a34a' : '#dc2626') + '">' +
          (d.ok ? '✓ 正确' : '✗ 错误 · 正确答案：' + esc(answerText(d.q))) + '</div>' +
          '<div class="muted" style="margin-top:6px">' + esc(d.q.analysis) + '</div></div>';
      }).join('') +
      '<div class="btn-row"><button class="btn btn-primary" id="btnExamAgain">再考一次</button></div>';
    $('btnExamAgain').onclick = function () { showPage('exam'); renderExamHistory(); $('examSetup').style.display = 'block'; $('examResult').style.display = 'none'; };
  }
  renderExamHistory();

  // ---------- 我的：统计 / FAQ / 数据 ----------
  function renderMe() {
    const answers = store.answers;
    const correct = answers.filter(function (a) { return a.correct; }).length;
    const rate = answers.length ? Math.round(correct / answers.length * 100) : 0;
    const mastered = Object.keys(store.learned).reduce(function (s, k) { return s + store.learned[k].length; }, 0);
    const mistakes = Object.keys(store.mistakes).length;
    $('statsGrid').innerHTML =
      '<div class="stat-box"><div class="stat-num">' + answers.length + '</div><div class="stat-label">累计答题</div></div>' +
      '<div class="stat-box"><div class="stat-num">' + rate + '%</div><div class="stat-label">总正确率</div></div>' +
      '<div class="stat-box"><div class="stat-num">' + mastered + '</div><div class="stat-label">已学知识点</div></div>' +
      '<div class="stat-box"><div class="stat-num">' + mistakes + '</div><div class="stat-label">待复习错题</div></div>';

    // 掌握度
    const rows = [];
    allChapters().forEach(function (item) {
      const ch = item.chapter;
      ch.questions.forEach(function (q) {
        const recs = answers.filter(function (a) { return a.qid === q.id; });
        if (recs.length) {
          const ok = recs.filter(function (a) { return a.correct; }).length;
          const key = ch.name + '·' + D.mistakeTypes[q.mistakeType];
          let row = rows.find(function (r) { return r.key === key; });
          if (!row) { row = { key: key, ok: 0, total: 0 }; rows.push(row); }
          row.ok += ok; row.total += recs.length;
        }
      });
    });
    if (!rows.length) {
      $('masteryChart').innerHTML = '<p class="muted">答题后这里会显示各知识点掌握度</p>';
    } else {
      $('masteryChart').innerHTML = rows.map(function (r) {
        const pct = Math.round(r.ok / r.total * 100);
        return '<div class="mastery-row"><span style="width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.key) + '</span>' +
          '<div class="mastery-bar"><div class="mastery-fill" style="width:' + pct + '%;background:' + (pct >= 80 ? '#16a34a' : pct >= 60 ? '#f59e0b' : '#dc2626') + '"></div></div>' +
          '<span style="width:32px;text-align:right">' + pct + '%</span></div>';
      }).join('');
    }

    $('faqList').innerHTML = D.faq.map(function (f, i) {
      return '<div class="faq-item" data-i="' + i + '"><b>Q：' + esc(f.q) + '</b><p>' + esc(f.a) + '</p></div>';
    }).join('');
    $('faqList').querySelectorAll('.faq-item').forEach(function (el) {
      el.addEventListener('click', function () { el.classList.toggle('open'); });
    });
  }

  $('btnFaqSearch').addEventListener('click', function () {
    const text = $('faqInput').value.trim();
    if (!text) { toast('请输入问题'); return; }
    let best = null, bestScore = 0;
    D.faq.forEach(function (f) {
      let score = 0;
      f.keywords.forEach(function (k) { if (text.indexOf(k) !== -1) score++; });
      if (score > bestScore) { bestScore = score; best = f; }
    });
    const box = $('faqAnswer');
    box.style.display = 'block';
    box.innerHTML = bestScore
      ? '<b>🤖 找到相关问题：</b><br><b>Q：' + esc(best.q) + '</b><br>' + esc(best.a)
      : '🤖 问答库中暂未收录这个问题。你可以把问题记下来，后续在 data.js 的 faq 数组中添加答案，无需花钱调用 AI。';
  });
  $('faqInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btnFaqSearch').click(); });

  $('btnExport').addEventListener('click', function () {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'k12-learning-data.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast('数据已导出');
  });
  $('btnClear').addEventListener('click', function () {
    showModal('<h3>清空所有数据？</h3><p>这会删除全部答题记录、错题本和学习进度，且不可恢复。建议先导出备份。</p>' +
      '<div class="btn-row"><button class="btn btn-ghost" id="modalCancel">取消</button>' +
      '<button class="btn btn-danger" id="modalClear">确认清空</button></div>');
    $('modalCancel').onclick = hideModal;
    $('modalClear').onclick = function () {
      store = JSON.parse(JSON.stringify(defaultStore)); save(); hideModal();
      renderMe(); renderHome(); toast('数据已清空');
    };
  });

  // ---------- 添加到桌面：主动确认弹窗 + 点击跳转安装 ----------
  let deferredPrompt = null;
  // APK（Capacitor）里本身就是已安装的 App，不再提示添加到桌面
  const isNativeApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const isStandalone = isNativeApp ||
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const INSTALL_KEY = 'k12_install_state'; // { installed:true } 或 { dismissedAt:时间戳 }

  function installState() {
    try { return JSON.parse(localStorage.getItem(INSTALL_KEY) || '{}'); } catch (e) { return {}; }
  }
  function setInstallState(patch) {
    const s = installState();
    Object.keys(patch).forEach(function (k) { s[k] = patch[k]; });
    try { localStorage.setItem(INSTALL_KEY, JSON.stringify(s)); } catch (e) {}
  }

  // 操作引导弹窗（iOS / 浏览器不支持程序化安装时使用）
  function showInstallGuide() {
    if (isIOS) {
      showModal('<h3>添加到桌面（iPhone / iPad）</h3>' +
        '<div class="install-steps">' +
        '<div class="install-step"><b>1</b><span>点击底部中间的「分享」按钮 ⬆️</span></div>' +
        '<div class="install-step"><b>2</b><span>向下滑动，选择「添加到主屏幕」</span></div>' +
        '<div class="install-step"><b>3</b><span>点右上角「添加」，桌面出现图标</span></div>' +
        '</div><p class="muted">添加后可全屏运行、离线使用。</p>' +
        '<button class="btn btn-primary full" id="modalCancel">知道了</button>');
      $('modalCancel').onclick = hideModal;
      return;
    }
    showModal('<h3>添加到桌面</h3>' +
      '<p>请点击浏览器菜单（⋮ 或 ≡）中的「<b>添加到主屏幕</b>」或「<b>安装应用</b>」完成添加。</p>' +
      '<p class="muted">不同浏览器入口略有差异，一般就在右上角菜单里。</p>' +
      '<button class="btn btn-primary full" id="modalCancel">知道了</button>');
    $('modalCancel').onclick = hideModal;
  }

  // 点「立即添加」：优先唤起系统安装框，取消/失败/不支持时都给出操作引导
  function jumpToInstall() {
    const p = deferredPrompt;
    // 只有存在活跃用户手势时系统安装框才会成功唤起；否则直接走引导
    const hasGesture = !navigator.userActivation || navigator.userActivation.isActive;
    if (!p || !hasGesture) { showInstallGuide(); return; }

    hideModal(); // 先关确认框，让位给系统安装框
    const accepted = function () {
      setInstallState({ installed: true });
      $('btnInstall').style.display = 'none';
      toast('正在添加到桌面…');
    };
    try {
      const ret = p.prompt();
      const choice = (p.userChoice && p.userChoice.then) ? p.userChoice
        : (ret && ret.then ? ret : null);
      if (choice && choice.then) {
        choice.then(function (r) {
          if (r && r.outcome === 'accepted') accepted();
          else showInstallGuide(); // 用户取消系统安装 → 给手动引导
        }).catch(function () { showInstallGuide(); });
      } else {
        accepted();
      }
    } catch (e) {
      showInstallGuide(); // 浏览器拒绝程序化唤起 → 降级引导
    }
  }

  // 主动弹出的确认弹窗
  function showInstallConfirm() {
    showModal(
      '<div class="install-confirm-icon">📲</div>' +
      '<h3 class="install-confirm-title">添加到桌面，像 App 一样用</h3>' +
      '<p class="install-confirm-desc">一键打开、全屏学习，断网也能用。现在添加吗？</p>' +
      '<div class="btn-row two">' +
      '<button class="btn btn-ghost" id="installLater">暂不添加</button>' +
      '<button class="btn btn-primary" id="installNow">立即添加</button>' +
      '</div>'
    );
    $('installNow').onclick = jumpToInstall;
    $('installLater').onclick = function () {
      setInstallState({ dismissedAt: Date.now() }); // 7 天内不再自动弹
      hideModal();
    };
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    $('btnInstall').style.display = 'flex';
  });
  window.addEventListener('appinstalled', function () {
    setInstallState({ installed: true });
    $('btnInstall').style.display = 'none';
    toast('已添加到桌面');
  });

  // banner 按钮点击：同样弹出确认框（与主动弹窗保持一致）
  $('btnInstall').addEventListener('click', showInstallConfirm);

  // 首次进入（非独立模式、未安装、7 天内没点过"暂不添加"）→ 主动弹出确认框
  if (!isStandalone) {
    setTimeout(function () {
      const s = installState();
      if (s.installed) return;
      if (s.dismissedAt && (Date.now() - s.dismissedAt) < 7 * 24 * 3600 * 1000) return;
      showInstallConfirm();
    }, 1200);
  }

  // ---------- 用户登录状态 ----------
  function refreshUserBar() {
    if (!window.K12_AUTH) return;
    const user = window.K12_AUTH.getUser();
    if (user) {
      const name = user.name || user.phone || '学习者';
      $('userName').textContent = name;
      $('userDesc').textContent = '已登录 · 学习进度保存在云端';
      $('userAvatar').textContent = (name || '学').slice(0, 1).toUpperCase();
      $('btnUserLogin').textContent = '退出';
    } else {
      $('userName').textContent = '未登录';
      $('userDesc').textContent = '登录后学习进度保存在云端';
      $('userAvatar').textContent = '👤';
      $('btnUserLogin').textContent = '登录';
    }
  }
  $('btnUserLogin').addEventListener('click', function () {
    if (!window.K12_AUTH) return;
    if (window.K12_AUTH.isLoggedIn()) {
      showModal('<h3>退出登录？</h3><p>退出后本机学习记录仍可查看，但不再同步到云端。</p>' +
        '<div class="btn-row"><button class="btn btn-ghost" id="modalCancel">取消</button>' +
        '<button class="btn btn-primary" id="modalConfirmOut">确认退出</button></div>');
      $('modalCancel').onclick = hideModal;
      $('modalConfirmOut').onclick = function () {
        hideModal();
        window.K12_AUTH.signOut().then(refreshUserBar);
      };
    } else {
      window.K12_AUTH.openLogin();
    }
  });
  if (window.K12_AUTH) {
    window.K12_AUTH.setOnChange(refreshUserBar);
    // 启动时恢复会话（异步，不阻塞界面）
    window.K12_AUTH.restore().then(refreshUserBar);
  }

  // ---------- 启动 ----------
  // 实测顶部栏真实高度（含状态栏安全区），修正 body 顶部留白，避免内容被标题栏遮挡
  function syncHeaderOffset() {
    const header = document.getElementById('appHeader');
    if (!header) return;
    const h = Math.round(header.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--header-real-h', h + 'px');
  }
  syncHeaderOffset();
  window.addEventListener('resize', syncHeaderOffset);
  window.addEventListener('orientationchange', function () { setTimeout(syncHeaderOffset, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeaderOffset);

  renderHome();
  showPage('home');
  refreshUserBar();
  // 图形动画库：初始化 + 绑定演示器控制
  if (window.GRAPHICS) {
    GRAPHICS.init();
    GRAPHICS.bindViewerControls();
  }

  // PWA Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* 本地 file:// 下忽略 */ });
    });
  }
})();
