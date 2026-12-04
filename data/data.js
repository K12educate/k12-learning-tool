/* ============================================================
 * K12 学习工具 - 数据层
 * 纯前端数据，无需后端。新增章节只需在此追加对象。
 * ============================================================ */

window.APP_DATA = {
  appName: 'K12 学习工具',
  version: '1.1',

  // 教材版本目录：status='ready' 已有内容，'updating' 点击显示"更新中"
  // 后续加苏教版内容时，只需在数据文件里把章节的 version 改成 'sj'，
  // 并把下面对应版本的 status 改为 'ready' 即可，无需改界面代码。
  versions: [
    { id: 'rj',  name: '人教版',   status: 'ready',    note: '数学小初全年级已上线' },
    { id: 'sj',  name: '苏教版',   status: 'updating', note: '内容整理中，敬请期待' },
    { id: 'bsd', name: '北师大版', status: 'updating', note: '内容整理中，敬请期待' },
    { id: 'hsd', name: '华师大版', status: 'updating', note: '内容整理中，敬请期待' },
    { id: 'yl',  name: '译林版',   status: 'updating', note: '英语内容整理中，敬请期待' }
  ],

  // 学段 / 学科 / 章节三级结构（骨架已建好，内容可逐步补充）
  stages: [
    {
      id: 'primary', name: '小学',
      subjects: [
        { id: 'p-chinese', name: '语文', chapters: [] },
        { id: 'p-math', name: '数学', chapters: [] },
        { id: 'p-english', name: '英语', chapters: [] }
      ]
    },
    {
      id: 'junior', name: '初中',
      subjects: [
        { id: 'j-chinese', name: '语文', chapters: [] },
        {
          id: 'j-math', name: '数学',
          chapters: [
            {
              id: 'eq1',
              name: '一元二次方程',
              grade: '九年级上册',
              desc: '定义 · 四种解法 · 判别式 · 韦达定理 · 难题',
              knowledge: [
                {
                  id: 'k1',
                  title: '1. 什么是一元二次方程',
                  anim: null,
                  html: `<p>只含有<b>一个未知数</b>，并且未知数的最高次数是 <b>2</b> 的<b>整式方程</b>，叫做一元二次方程。</p>
                         <p>它的一般形式是：</p>
                         <div class="formula">ax² + bx + c = 0　(a ≠ 0)</div>
                         <p>其中 <b>a</b> 是二次项系数，<b>b</b> 是一次项系数，<b>c</b> 是常数项。</p>
                         <div class="tip-box"><b>关键点：</b>a 绝对不能为 0！如果 a = 0，方程就退化成一元一次方程了。但 b、c 可以是 0。</div>`
                },
                {
                  id: 'k2',
                  title: '2. 解法一：直接开平方法',
                  anim: null,
                  html: `<p>适合形如 <b>x² = p</b> 或 <b>(mx+n)² = p</b>（p ≥ 0）的方程，直接两边开平方。</p>
                         <div class="formula">若 x² = p（p ≥ 0），则 x = ±√p</div>
                         <p>例1：x² = 9 → x = ±3，即 x₁=3，x₂=-3。</p>
                         <p>例2：(x+2)² = 9 → x+2 = ±3 → x₁=1，x₂=-5。</p>
                         <div class="tip-box"><b>易错：</b>开方一定要取<b>正负两个值</b>，只写一个正根是最常见的失分点。若 p &lt; 0，则方程无实数根。</div>`
                },
                {
                  id: 'k3',
                  title: '3. 解法二：因式分解法',
                  anim: 'factor',
                  html: `<p>把方程右边化为 0，左边分解成两个一次因式相乘，令每个因式为 0 求解。</p>
                         <div class="formula">若 (x-a)(x-b) = 0，则 x-a=0 或 x-b=0，即 x₁=a，x₂=b</div>
                         <p>例：x² - 5x + 6 = 0</p>
                         <ol>
                           <li>找两个数：相乘得 6，相加得 -5 → -2 和 -3</li>
                           <li>分解：(x-2)(x-3) = 0</li>
                           <li>求解：x₁=2，x₂=3</li>
                         </ol>
                         <p>常用方法：提公因式、十字相乘、平方差公式。</p>
                         <div class="tip-box"><b>提示：</b>因式分解法最快，但不是所有方程都能分解。分解不了就用公式法。上面动画会演示完整试数过程。</div>`
                },
                {
                  id: 'k4',
                  title: '4. 解法三：配方法',
                  anim: 'complete-square',
                  html: `<p>把方程左边配成<b>完全平方式</b>，再用直接开平方法求解。它是公式法的来源。</p>
                         <p>以 <b>x² + 6x + 5 = 0</b> 为例：</p>
                         <ol>
                           <li>移项：x² + 6x = -5</li>
                           <li>两边同加一次项系数一半的平方：(6/2)² = 9</li>
                           <li>得到：x² + 6x + 9 = -5 + 9</li>
                           <li>配方：(x + 3)² = 4</li>
                           <li>开方：x + 3 = ±2，所以 x₁ = -1，x₂ = -5</li>
                         </ol>
                         <div class="tip-box"><b>口诀：</b>一移、二配、三开方、四求解。配方时别忘了"两边同时加"！动画用面积模型演示为什么这么配。</div>`
                },
                {
                  id: 'k5',
                  title: '5. 解法四：公式法与判别式',
                  anim: 'delta',
                  html: `<p>对于一般形式 ax² + bx + c = 0，定义<b>判别式</b>：</p>
                         <div class="formula">Δ = b² - 4ac</div>
                         <p>当 Δ ≥ 0 时，方程的求根公式为：</p>
                         <div class="formula">x = (-b ± √Δ) / (2a)</div>
                         <p>判别式决定根的情况：</p>
                         <ul>
                           <li><b>Δ &gt; 0</b>：两个不相等的实数根</li>
                           <li><b>Δ = 0</b>：两个相等的实数根</li>
                           <li><b>Δ &lt; 0</b>：没有实数根</li>
                         </ul>
                         <p>例：2x² - 4x - 1 = 0，a=2,b=-4,c=-1，Δ=16+8=24&gt;0，x=(4±√24)/4=(2±√6)/2。</p>
                         <div class="tip-box"><b>用法：</b>公式法最通用，任何方程都能解。做题先算 Δ，动画里拖动滑块可以看到抛物线与 x 轴交点的变化。</div>`
                },
                {
                  id: 'k6',
                  title: '6. 韦达定理',
                  anim: null,
                  html: `<p>如果一元二次方程 ax² + bx + c = 0 的两个根是 x₁ 和 x₂，那么：</p>
                         <div class="formula">x₁ + x₂ = -b/a　　x₁ · x₂ = c/a</div>
                         <p>这叫做<b>韦达定理</b>，它揭示了根与系数之间的关系。</p>
                         <p>例：方程 x² - 3x + 2 = 0 中，a=1, b=-3, c=2，所以两根之和为 3，两根之积为 2（两根正是 1 和 2）。</p>
                         <div class="tip-box"><b>注意：</b>使用韦达定理的前提是 Δ ≥ 0，即方程有实数根。</div>`
                },
                {
                  id: 'k7',
                  title: '7. 解法选择与难题思路',
                  anim: null,
                  html: `<p><b>四种解法怎么选？</b></p>
                         <ol>
                           <li>能直接开方 → <b>直接开平方法</b>（最快）</li>
                           <li>能分解 → <b>因式分解法</b>（很快）</li>
                           <li>一次项系数为偶数且简单 → <b>配方法</b></li>
                           <li>以上都不行 → <b>公式法</b>（万能）</li>
                         </ol>
                         <p><b>难题常用技巧：</b></p>
                         <ul>
                           <li>求与两根有关的式子（如 x₁²+x₂²）→ 用韦达定理 + 恒等变形：x₁²+x₂² = (x₁+x₂)² - 2x₁x₂</li>
                           <li>含参数的方程求根的情况 → 用判别式 Δ 列不等式</li>
                           <li>实际应用题 → 先设未知数、列方程，再验根是否符合实际</li>
                         </ul>
                         <div class="tip-box"><b>提示：</b>本章最后的难题就用到这些技巧，做完记得看解析，理解"为什么这样想"。</div>`
                }
              ],
              questions: [
                {
                  id: 'q1', type: 'single',
                  stem: '下列方程中，是一元二次方程的是（　）',
                  options: ['A. 2x + 1 = 0', 'B. x² - 3x + 2 = 0', 'C. x³ - x = 0', 'D. 1/x + x = 1'],
                  answer: 1,
                  analysis: '一元二次方程要求：只含一个未知数、最高次数为2、且是整式方程。A是一元一次方程；C最高次数是3；D含分式不是整式方程。只有B符合。',
                  mistakeType: 'concept'
                },
                {
                  id: 'q2', type: 'single',
                  stem: '方程 x² - 5x + 6 = 0 的根是（　）',
                  options: ['A. x₁=2，x₂=3', 'B. x₁=-2，x₂=-3', 'C. x₁=1，x₂=6', 'D. x₁=-1，x₂=-6'],
                  answer: 0,
                  analysis: '用因式分解法：(x-2)(x-3)=0，所以 x₁=2，x₂=3。也可用韦达定理验证：两根之和=5，两根之积=6。',
                  mistakeType: 'method'
                },
                {
                  id: 'q3', type: 'fill',
                  stem: '方程 x² = 9 的解是 x = ______（两个解用"±"或逗号分隔）',
                  answer: ['±3', '3,-3', '-3,3', '3，−3', '± 3'],
                  analysis: '用直接开平方法：x = ±√9 = ±3，即 x₁=3，x₂=-3。注意正负两个根不能漏掉负根。',
                  mistakeType: 'calc'
                },
                {
                  id: 'q4', type: 'judge',
                  stem: '一元二次方程 ax² + bx + c = 0 中，a 可以等于 0。（　）',
                  answer: false,
                  analysis: '错误。若 a=0，二次项消失，方程变成 bx+c=0（一元一次方程），不再是一元二次方程。所以必须 a≠0。',
                  mistakeType: 'concept'
                },
                {
                  id: 'q5', type: 'single',
                  stem: '用配方法解 x² + 6x + 5 = 0，配方正确的是（　）',
                  options: ['A. (x+3)² = 4', 'B. (x+3)² = 9', 'C. (x-3)² = 4', 'D. (x+6)² = 5'],
                  answer: 0,
                  analysis: '移项得 x²+6x=-5；两边加 (6÷2)²=9，得 x²+6x+9=4；即 (x+3)²=4。注意右边也要加9。',
                  mistakeType: 'calc'
                },
                {
                  id: 'q6', type: 'fill',
                  stem: '方程 x² - 4x + 4 = 0 的判别式 Δ = ______',
                  answer: ['0'],
                  analysis: 'a=1，b=-4，c=4，Δ=b²-4ac=(-4)²-4×1×4=16-16=0。Δ=0 说明方程有两个相等的实数根（x=2）。',
                  mistakeType: 'calc'
                },
                {
                  id: 'q7', type: 'single',
                  stem: '方程 x² + x + 1 = 0 的根的情况是（　）',
                  options: ['A. 两个不相等的实数根', 'B. 两个相等的实数根', 'C. 没有实数根', 'D. 无法确定'],
                  answer: 2,
                  analysis: 'Δ = b²-4ac = 1² - 4×1×1 = -3 < 0，所以方程没有实数根。',
                  mistakeType: 'concept'
                },
                {
                  id: 'q8', type: 'judge',
                  stem: '若一元二次方程的判别式 Δ > 0，则方程有两个相等的实数根。（　）',
                  answer: false,
                  analysis: '错误。Δ>0 对应两个"不相等"的实数根；Δ=0 才是两个相等的实数根。这是判别式最常见的混淆点。',
                  mistakeType: 'concept'
                },
                {
                  id: 'q9', type: 'fill',
                  stem: '已知方程 x² - 3x + 2 = 0 的两根为 x₁、x₂，则 x₁ + x₂ = ______',
                  answer: ['3'],
                  analysis: '由韦达定理：x₁+x₂ = -b/a = -(-3)/1 = 3。（顺便：x₁x₂ = c/a = 2）',
                  mistakeType: 'method'
                },
                {
                  id: 'q10', type: 'single',
                  stem: '某商品原价100元，连续两次降价，降价率均为 x，现价81元，可列方程为（　）',
                  options: ['A. 100(1-x)² = 81', 'B. 100(1+x)² = 81', 'C. 100(1-2x) = 81', 'D. 100x² = 81'],
                  answer: 0,
                  analysis: '第一次降价后为 100(1-x)，第二次在此基础上再降：100(1-x)(1-x)=100(1-x)²=81。注意不能简单写成 100(1-2x)，那是两次降价率相加的错误做法。',
                  mistakeType: 'reading'
                },
                {
                  id: 'q11', type: 'single', level: 'basic',
                  stem: '用直接开平方法解方程 (x+2)² = 9，得到的解是（　）',
                  options: ['A. x₁=1，x₂=-5', 'B. x₁=5，x₂=-1', 'C. x=1', 'D. x=-5'],
                  answer: 0,
                  analysis: '两边开方：x+2 = ±3。当 x+2=3 时 x=1；当 x+2=-3 时 x=-5。所以 x₁=1，x₂=-5。注意开方有正负两个值。',
                  mistakeType: 'calc'
                },
                {
                  id: 'q12', type: 'single', level: 'basic',
                  stem: '用因式分解法解方程 x² + x - 6 = 0，分解正确的是（　）',
                  options: ['A. (x+3)(x-2)=0', 'B. (x-3)(x+2)=0', 'C. (x+6)(x-1)=0', 'D. (x-6)(x+1)=0'],
                  answer: 0,
                  analysis: '找两个数：相乘得 -6，相加得 1 → 3 和 -2。所以 x²+x-6=(x+3)(x-2)=0，解得 x₁=-3，x₂=2。',
                  mistakeType: 'method'
                },
                {
                  id: 'q13', type: 'single', level: 'basic',
                  stem: '用公式法解方程 2x² - 4x - 1 = 0，其解为（　）',
                  options: ['A. x=(2±√6)/2', 'B. x=(4±√6)/2', 'C. x=(2±√24)/2', 'D. x=(-2±√6)/2'],
                  answer: 0,
                  analysis: 'a=2,b=-4,c=-1，Δ=b²-4ac=16+8=24。x=(4±√24)/4=(4±2√6)/4=(2±√6)/2。注意最后要约分。',
                  mistakeType: 'calc'
                },
                {
                  id: 'q14', type: 'fill', level: 'hard',
                  stem: '【难题】已知方程 x² - 3x + 2 = 0 的两根为 x₁、x₂，则 x₁² + x₂² = ______',
                  answer: ['5'],
                  analysis: '用韦达定理：x₁+x₂=3，x₁x₂=2。恒等变形 x₁²+x₂²=(x₁+x₂)²-2x₁x₂=9-4=5。不必先解出每个根，这是韦达定理的经典用法。',
                  mistakeType: 'method'
                },
                {
                  id: 'q15', type: 'single', level: 'hard',
                  stem: '【难题】若关于 x 的一元二次方程 x² - 2x + m = 0 有两个不相等的实数根，则 m 的取值范围是（　）',
                  options: ['A. m < 1', 'B. m > 1', 'C. m ≤ 1', 'D. m ≥ 1'],
                  answer: 0,
                  analysis: '有两个不等实根 ⇔ Δ>0。Δ=(-2)²-4×1×m=4-4m>0，解得 m<1。注意题目要"不相等"，所以用严格大于号，不能取等号。',
                  mistakeType: 'concept'
                },
                {
                  id: 'q16', type: 'fill', level: 'hard',
                  stem: '【难题】设 x₁、x₂ 是方程 2x² - 4x - 1 = 0 的两根，则 1/x₁ + 1/x₂ = ______',
                  answer: ['-4'],
                  analysis: '由韦达定理：x₁+x₂=-b/a=2，x₁x₂=c/a=-1/2。通分 1/x₁+1/x₂=(x₁+x₂)/(x₁x₂)=2÷(-1/2)=-4。关键是先通分再用韦达定理，不要分别求根。',
                  mistakeType: 'method'
                },
                {
                  id: 'q17', type: 'fill', level: 'hard',
                  stem: '【难题】直角三角形的两条直角边恰好是方程 x² - 7x + 12 = 0 的两个根，则该直角三角形的斜边长为 ______',
                  answer: ['5'],
                  analysis: '解方程 x²-7x+12=0 → (x-3)(x-4)=0，两直角边为 3 和 4。由勾股定理：斜边=√(3²+4²)=√25=5。这是"方程+几何"的综合题，先解方程再用几何知识。',
                  mistakeType: 'method'
                }
              ]
            }
          ]
        },
        { id: 'j-english', name: '英语', chapters: [] }
      ]
    },
    {
      id: 'senior', name: '高中',
      subjects: [
        { id: 's-chinese', name: '语文', chapters: [] },
        { id: 's-math', name: '数学', chapters: [] },
        { id: 's-english', name: '英语', chapters: [] }
      ]
    }
  ],

  // 错题类型的中文名（与分析标签对应）
  mistakeTypes: {
    concept: '概念不清',
    calc: '计算失误',
    reading: '审题错误',
    method: '方法不会'
  },

  // 预置问答库：用关键词匹配，不调用 AI，完全免费
  faq: [
    {
      q: '什么是一元二次方程？',
      keywords: ['定义', '什么', '一元二次方程'],
      a: '只含一个未知数、未知数最高次数为2的整式方程。一般形式 ax²+bx+c=0，且 a≠0。'
    },
    {
      q: '一元二次方程有哪些解法？',
      keywords: ['解法', '方法', '怎么解'],
      a: '四种：①直接开平方法（适合 x²=p 形式）；②配方法（通用，也是公式法的来源）；③公式法（最通用，套求根公式）；④因式分解法（最快，但仅当能分解时使用）。'
    },
    {
      q: '判别式 Δ 有什么用？',
      keywords: ['判别式', 'Δ', '根的情况', '几个根'],
      a: 'Δ=b²-4ac。Δ>0 有两个不等实根；Δ=0 有两个相等实根；Δ<0 没有实根。做题先算 Δ，能快速判断根的情况。'
    },
    {
      q: '配方法的关键步骤是什么？',
      keywords: ['配方', '配方法'],
      a: '一移（常数项移到右边）、二配（两边同加一次项系数一半的平方）、三开方、四求解。最容易错的是"只给左边加、忘了右边也加"。'
    },
    {
      q: '韦达定理怎么用？',
      keywords: ['韦达', '两根之和', '两根之积', '根与系数'],
      a: '若 ax²+bx+c=0 的两根是 x₁、x₂，则 x₁+x₂=-b/a，x₁x₂=c/a。常用于求两根之和/积、已知一根求另一根、构造方程。前提是 Δ≥0。'
    },
    {
      q: 'a 可以等于 0 吗？',
      keywords: ['a', '等于0', '二次项系数'],
      a: '不可以。a=0 时二次项消失，方程退化为一元一次方程，就不再是一元二次方程了。b 和 c 可以为 0。'
    }
  ]
};

/* ------------------------------------------------------------
 * 章节注册器：各年级数据文件调用此函数，把章节追加到对应学科。
 * 这样每个年级一个文件，互不干扰，方便后续继续扩充。
 * ------------------------------------------------------------ */
window.ADD_CHAPTERS = function (stageId, subjectId, chapters) {
  var stage = window.APP_DATA.stages.find(function (s) { return s.id === stageId; });
  if (!stage) return;
  var subject = stage.subjects.find(function (s) { return s.id === subjectId; });
  if (!subject) return;
  chapters.forEach(function (ch) {
    // 未显式声明版本的章节默认归入人教版
    if (!ch.version) ch.version = 'rj';
    // 避免重复注册（刷新/热更新时安全）
    if (!subject.chapters.some(function (c) { return c.id === ch.id; })) {
      subject.chapters.push(ch);
    }
  });
};
