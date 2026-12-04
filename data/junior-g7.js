window.ADD_CHAPTERS('junior', 'j-math', [
  {
    id: 'g7', name: '七年级数学', grade: '人教版·七年级上下册',
    desc: '有理数 · 整式加减 · 一元一次方程 · 几何图形 · 相交线与平行线 · 实数 · 平面直角坐标系 · 二元一次方程组 · 不等式 · 数据分析',
    knowledge: [
      {
        id: 'g7k1',
        title: '1. 有理数',
        html: '<p><b>正数与负数</b>：像 +3、+0.5 这样的数叫正数，像 −3、−0.5 这样的数叫负数；0 既不是正数也不是负数。正整数、0、负整数统称整数，正分数和负分数统称分数，整数和分数统称<b>有理数</b>。</p><div class="formula">数轴三要素：原点、正方向、单位长度<br>|a| = a（a&gt;0）；|a| = 0（a=0）；|a| = −a（a&lt;0）<br>加法：同号相加取相同符号，绝对值相加；异号相加取绝对值较大数的符号，用较大绝对值减较小绝对值<br>减法：a − b = a + (−b)<br>乘法：同号得正，异号得负，绝对值相乘；任何数乘 0 都得 0<br>除法：a ÷ b = a × 1/b（b≠0）</div><ol><li><b>绝对值</b>：数轴上表示数 a 的点与原点的距离叫 a 的绝对值，记作 |a|，绝对值一定大于等于 0；</li><li><b>数轴比较</b>：数轴上右边的数总比左边的大，正数大于 0，0 大于负数，两个负数比较绝对值大的反而小；</li><li><b>乘方</b>：求 n 个相同因数乘积的运算叫乘方，aⁿ 中 a 叫底数，n 叫指数；</li><li><b>科学记数法</b>：把一个数写成 a × 10ⁿ 的形式，其中 1 ≤ |a| &lt; 10，n 为整数。</li></ol><p>例题一：计算 (−2)³ − (−3)² = −8 − 9 = <b>−17</b>。注意 (−2)³ 是三个 −2 相乘得 −8，(−3)² 是两个 −3 相乘得 +9，前面再带减号。</p><p>例题二：若 |a| = 3，|b| = 2 且 a &lt; b，则 a = −3，b = 2 或 b = −2，所以 a + b = <b>−1 或 −5</b>，必须分类讨论。</p><div class="tip-box"><b>易错点：</b>−a 不一定是负数；由 |a| = a 只能得 a ≥ 0，别漏掉 0；异号两数相加时符号容易取反；(−2)² = 4 而 −2² = −4，括号位置决定符号；0 不能作除数；两个负数比较大小时不要忘记绝对值大的反而小。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：画数轴，标出原点与单位长度</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">右边数 &gt; 左边数</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：绝对值是到原点的距离</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">|−3| = 3，|3| = 3</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：去绝对值先判符号</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">a&gt;0 时 |a|=a；a&lt;0 时 |a|=−a</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：分类讨论不遗漏</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">|a|=3 → a=3 或 a=−3</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g7k2',
        title: '2. 整式的加减',
        html: '<p><b>单项式</b>：由数与字母的乘积组成的代数式叫单项式，单独的一个数或一个字母也是单项式。单项式中的数字因数叫<b>系数</b>，所有字母的指数之和叫<b>次数</b>。例如 −3x²y 的系数是 −3，次数是 2 + 1 = 3。</p><div class="formula">多项式：几个单项式的和<br>多项式的次数 = 次数最高项的次数<br>同类项：所含字母相同，且相同字母的指数也相同<br>合并同类项：系数相加，字母及其指数不变<br>去括号：+(a − b + c) = a − b + c<br>−(a − b + c) = −a + b − c</div><ol><li><b>判断同类项</b>：一要看字母相同，二要看相同字母的指数相同，与字母书写顺序无关，与系数大小无关；</li><li><b>去括号</b>：括号前是“+”号，把括号和它前面的“+”去掉，括号内各项不变号；括号前是“−”号，去掉后括号内<b>每一项</b>都要变号；</li><li><b>合并同类项</b>：把同类项的系数相加，所得结果作为新系数，字母和字母的指数保持不变；</li><li><b>整式加减</b>：先去括号，再合并同类项，结果一般按某个字母的降幂排列。</li></ol><p>例题一：3a − (2a − b) = 3a − 2a + b = <b>a + b</b>。</p><p>例题二：2(x − 3) − (5 − x) = 2x − 6 − 5 + x = <b>3x − 11</b>。这里括号前是负号，5 与 −x 都要变号。</p><div class="tip-box"><b>易错点：</b>括号前是负号时只变第一项的符号是最常见错误；同类项只看字母和相同字母的指数；合并同类项时字母和指数不变，只加系数；−3x²y 的次数是 3 不是 2；单独一个数（如 5）的次数是 0。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：看清括号前的符号</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">3a − (2a − b)</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：括号前是负号，各项都变号</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">= 3a − 2a + b</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：找出同类项</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">3a 与 −2a 是同类项</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：系数相加，字母不变</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">= a + b</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g7k3',
        title: '3. 一元一次方程',
        html: '<p><b>方程</b>是含有未知数的等式；只含一个未知数，未知数的次数是 1，且等号两边都是整式的方程叫<b>一元一次方程</b>，标准形式为 ax + b = 0（a ≠ 0）。使方程左右两边相等的未知数的值叫方程的<b>解</b>。</p><div class="formula">等式性质1：两边都加上（或减去）同一个数，等式仍成立<br>等式性质2：两边都乘（或除以）同一个不为 0 的数，等式仍成立<br>解一元一次方程五步：去分母 → 去括号 → 移项 → 合并同类项 → 系数化为 1</div><ol><li><b>去分母</b>：两边同乘各分母的最小公倍数，不含分母的项<b>也要乘</b>，分子是多项式时要加括号；</li><li><b>去括号</b>：括号前是负号时括号内各项都变号；</li><li><b>移项</b>：把含未知数的项移到等号左边，常数项移到右边，<b>移项一定要变号</b>；</li><li><b>系数化为 1</b>：两边同除以未知数的系数 a（a ≠ 0），注意符号。</li></ol><p>例题：解方程 (2x − 1)/3 − (x + 2)/6 = 1。两边同乘 6 得 2(2x − 1) − (x + 2) = 6，去括号得 4x − 2 − x − 2 = 6，合并得 3x − 4 = 6，移项得 3x = 10，所以 x = <b>10/3</b>。</p><p><b>列方程解应用题</b>：审（读清题意）→ 设（设未知数）→ 列（找等量关系）→ 解 → 验 → 答。常见等量关系：路程 = 速度 × 时间，售价 = 原价 × 折扣，工作量 = 工作效率 × 时间。</p><div class="tip-box"><b>易错点：</b>去分母时漏乘不含分母的项；移项忘记变号；系数化为 1 时分子分母颠倒；含参数方程中未知数系数含字母时必须先讨论系数是否为 0；应用题答案要写单位并检验是否符合实际。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：去分母（两边同乘 6）</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">2(2x−1) − (x+2) = 6</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：去括号，注意变号</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">4x − 2 − x − 2 = 6</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：移项并合并同类项</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">3x − 4 = 6 → 3x = 10</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：系数化为 1</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">x = 10/3</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g7k4',
        title: '4. 几何图形初步',
        html: '<p><b>立体图形与平面图形</b>：长方体、正方体、圆柱、圆锥、球、棱柱、棱锥都是立体图形；从正面、左面、上面观察物体可以得到不同的平面图形。正方体的展开图有 11 种，相对的面在展开图中不相邻。</p><div class="formula">点动成线，线动成面，面动成体<br>直线：无端点，可向两方无限延伸<br>射线：有一个端点，向一方无限延伸<br>线段：有两个端点，可以度量长度<br>两点之间，线段最短<br>中点：AM = MB = AB/2<br>角平分线：∠AOC = ∠COB = ∠AOB/2</div><ol><li><b>直线、射线、线段</b>：经过两点有且只有一条直线（两点确定一条直线）；两点之间线段的长度叫这两点的距离；</li><li><b>角</b>：由有公共端点的两条射线组成，角的大小只与两条射线张开的程度有关，与边的长短无关；</li><li><b>余角与补角</b>：如果两个角的和是 90°，它们互为余角；和是 180°，互为补角。同角（或等角）的余角相等，同角（或等角）的补角相等；</li><li><b>方位角</b>：以正北、正南方向为基准描述方向，如“北偏东 30°”。</li></ol><p>例题：∠A = 35°，则它的余角 = 90° − 35° = <b>55°</b>，补角 = 180° − 35° = <b>145°</b>。3 点 30 分时，分针指向 6（180°），时针走过 3 点半（105°），夹角为 180° − 105° = <b>75°</b>。</p><div class="tip-box"><b>易错点：</b>“射线有两个端点”“直线可以度量”都是错的；角的大小与边画得多长无关；余角补角说的是两个角的数量关系，与位置无关；延长线段 AB 与反向延长线段 AB 的方向不同；方位角要以南北为基准。</div>'
      },
      {
        id: 'g7k5',
        title: '5. 相交线与平行线',
        html: '<p><b>相交线</b>：两条直线相交形成四个角，相对的两个角叫<b>对顶角</b>，对顶角相等；相邻且有一边互为反向延长线的两个角叫<b>邻补角</b>，邻补角之和为 180°。两条直线相交成直角时互相垂直，垂线段最短，点到直线的距离就是垂线段的长度。</p><div class="formula">对顶角相等；邻补角互补<br>同位角相等 → 两直线平行<br>内错角相等 → 两直线平行<br>同旁内角互补 → 两直线平行<br>两直线平行 → 同位角相等、内错角相等、同旁内角互补</div><ol><li><b>三线八角</b>：两条直线被第三条直线所截，形成同位角（F 形）、内错角（Z 形）、同旁内角（U 形）；判断时先看截线，再看两个角分别在什么位置；</li><li><b>平行线的判定</b>：由角的数量关系推出线的位置关系，常用“同位角相等、内错角相等、同旁内角互补”；</li><li><b>平行线的性质</b>：由线的平行关系推出角的数量关系，与判定正好是相反的推理方向；</li><li><b>命题</b>：判断一件事情的语句叫命题，正确的命题叫真命题，错误的叫假命题；</li><li><b>平移</b>：平移不改变图形的形状和大小，对应点连线平行且相等。</li></ol><p>例题（铅笔模型）：如图，AB∥CD，点 E 在两平行线之间，∠BAE = 120°，∠DCE = 40°，过点 E 作 EF∥AB，则 ∠AEF = 180° − 120° = 60°，∠CEF = 180° − 40° = 140°，所以 ∠AEC = 360° − 60° − 140° = <b>160°</b>；也可直接记住此类“铅笔模型”中 ∠AEC = ∠BAE + ∠DCE = 120° + 40° = 160°。</p><div class="tip-box"><b>易错点：</b>对顶角相等但相等角不一定是对顶角；同旁内角是“互补”不是“相等”；判定是由角推平行，性质是由平行推角，写推理依据时不能写反；同位角的边构成 F 形，找角时先确定截线。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：找截线，识别角的位置关系</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">同位角 F 形 · 内错角 Z 形</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：同旁内角互补</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">∠1 + ∠2 = 180°</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：由角的关系判定平行</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">同旁内角互补 → a ∥ b</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：平行后再用性质求角</div><div style="font-size:24px;color:#059669;font-weight:700;text-align:center;margin-top:8px">两直线平行 → 内错角相等</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g7k6',
        title: '6. 实数',
        html: '<p><b>平方根</b>：如果 x² = a（a ≥ 0），那么 x 叫 a 的平方根，正数 a 有两个平方根，它们互为相反数，记作 ±√a；其中正的平方根 √a 叫<b>算术平方根</b>，0 的算术平方根是 0，负数没有平方根。<b>立方根</b>：如果 x³ = a，那么 x 叫 a 的立方根，记作 ∛a，正数的立方根是正数，负数的立方根是负数。</p><div class="formula">(√a)² = a（a ≥ 0）<br>√(a²) = |a|<br>(∛a)³ = a<br>∛(−a) = −∛a<br>无限不循环小数叫无理数，有理数和无理数统称实数</div><ol><li><b>算术平方根的双重非负性</b>：√a ≥ 0 且 a ≥ 0，两者缺一不可；</li><li><b>无理数识别</b>：开方开不尽的数（如 √2、√5）、π 及其倍数、人为构造的无限不循环小数（如 0.1010010001…）都是无理数；带根号的数不一定是无理数，例如 √4 = 2 是有理数；</li><li><b>实数与数轴</b>：每一个实数都可以用数轴上的一个点表示，数轴上的点与实数一一对应；</li><li><b>估算</b>：因为 2² = 4 &lt; 5 &lt; 9 = 3²，所以 2 &lt; √5 &lt; 3，√5 的整数部分是 2，小数部分是 √5 − 2。</li></ol><p>例题一：√16 = 4，而 4 的算术平方根是 2，所以“√16 的算术平方根”是 <b>2</b>，不是 4。</p><p>例题二：设 a 是 √5 的整数部分，b 是它的小数部分，则 a = 2，b = √5 − 2，a − b = 2 − (√5 − 2) = <b>4 − √5</b>。</p><div class="tip-box"><b>易错点：</b>√a 表示算术平方根，本身就是非负数，不要写成 ±√a；负数没有平方根但有立方根；√(a²) = |a|，不能直接写成 a；判断无理数不能只看有没有根号；比较两个无理数大小可用平方（或立方）比较法。</div>'
      },
      {
        id: 'g7k7',
        title: '7. 平面直角坐标系',
        html: '<p><b>平面直角坐标系</b>：在平面内画两条互相垂直、原点重合的数轴，水平的叫 x 轴（横轴），竖直的叫 y 轴（纵轴），交点 O 叫原点。平面内任意一点 P 可以用有序数对 (x, y) 表示，x 叫横坐标，y 叫纵坐标，<b>顺序不能颠倒</b>。</p><div class="formula">第一象限：(+, +)　第二象限：(−, +)<br>第三象限：(−, −)　第四象限：(+, −)<br>x 轴上的点：纵坐标为 0，写作 (x, 0)<br>y 轴上的点：横坐标为 0，写作 (0, y)<br>点到 x 轴的距离 = |y|；点到 y 轴的距离 = |x|<br>关于 x 轴对称：(x, y) → (x, −y)<br>关于 y 轴对称：(x, y) → (−x, y)<br>关于原点对称：(x, y) → (−x, −y)<br>平移：左减右加（横坐标），下减上加（纵坐标）</div><ol><li><b>象限符号</b>：右上第一、左上第二、左下第三、右下第四，坐标轴上的点不属于任何象限；</li><li><b>点到坐标轴的距离</b>：到 x 轴看纵坐标的绝对值，到 y 轴看横坐标的绝对值，例如 P(−3, 4) 到 y 轴的距离是 3，到 x 轴的距离是 4；</li><li><b>对称与平移</b>：关于谁对称，谁不变、另一个变号；平移时横坐标“右加左减”，纵坐标“上加下减”；</li><li><b>规律探索</b>：观察点的排列规律，先找横坐标变化的周期，再找纵坐标变化的周期。</li></ol><p>例题：点 A₁(1, 1)、A₂(2, −1)、A₃(3, 1)、A₄(4, −1)……横坐标依次加 1，纵坐标按 1、−1 循环，偶数项为 −1，所以 A₂₀₂₆ 的坐标是 <b>(2026, −1)</b>。</p><div class="tip-box"><b>易错点：</b>(3, −2) 与 (−2, 3) 是两个不同的点；点在坐标轴上时不属于任何象限；点到 x 轴的距离对应纵坐标而不是横坐标；关于原点对称是两个坐标都变号，不要与关于 x 轴对称混淆。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：建立坐标系，标出原点与正方向</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">横轴 x，纵轴 y</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：记住四个象限的符号</div><div style="font-size:22px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">Ⅰ(+,+) Ⅱ(−,+) Ⅲ(−,−) Ⅳ(+,−)</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：点到坐标轴的距离看绝对值</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">P(−3,4)：到 y 轴 3，到 x 轴 4</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：平移与对称有规律</div><div style="font-size:22px;color:#059669;font-weight:700;text-align:center;margin-top:8px">右加左减，上加下减</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g7k8',
        title: '8. 二元一次方程组',
        html: '<p><b>二元一次方程</b>：含有两个未知数，且每个未知数的次数都是 1 的整式方程叫二元一次方程；含有两个未知数的两个一次方程合在一起就组成<b>二元一次方程组</b>。使方程组中每个方程都成立的未知数的值叫方程组的解。</p><div class="formula">代入消元法：由一个方程得 y = kx + b，代入另一个方程<br>加减消元法：两方程同一未知数的系数相反时相加，相同时相减<br>核心思想：二元 → 一元（消元转化）</div><ol><li><b>代入消元法</b>：从系数较简单的方程出发，用一个未知数表示另一个未知数，再代入另一个方程；注意<b>不能代回原方程</b>，否则会得到恒等式；</li><li><b>加减消元法</b>：先统一某个未知数的系数（同乘适当的数），系数相同或相反时相减或相加实现消元；</li><li><b>解方程组</b>：求出一个未知数后，回代求另一个未知数，最后写成 x = …，y = … 的形式并检验；</li><li><b>应用题</b>：设两个未知数，找出两个独立的等量关系列出方程组，解完要检验并作答。</li></ol><p>例题一：解方程组 x + y = 5，x − y = 1。两式相加得 2x = 6，所以 x = 3；回代得 y = 2，即方程组的解为 <b>x = 3，y = 2</b>。</p><p>例题二：旅行团住店，每间住 4 人剩 19 人，每间住 6 人则最后一间只住 3 人。设房间 x 间、旅客 y 人，则 y = 4x + 19，y = 6(x − 1) + 3 = 6x − 3，联立得 4x + 19 = 6x − 3，x = 11，y = <b>63</b>。</p><div class="tip-box"><b>易错点：</b>代入时把表达式代回原方程会得到 0 = 0，必须代入<b>另一个</b>方程；加减消元时若系数一正一负要相加而不是相减；用等式性质同乘时等号右边的常数项也要乘；应用题要检验结果是否为正整数、是否符合实际。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：观察两个方程，选定要消去的未知数</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">x + y = 5，x − y = 1</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：y 的系数互为相反数，两式相加</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">2x = 6</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：解一元一次方程</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">x = 3</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：回代求出另一个未知数</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">y = 5 − 3 = 2</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g7k9',
        title: '9. 不等式与不等式组',
        html: '<p><b>不等式</b>：用不等号（&gt;、&lt;、≥、≤、≠）表示不等关系的式子叫不等式。使不等式成立的未知数的值叫不等式的解，所有解组成的集合叫<b>解集</b>。只含一个未知数、未知数次数是 1 的不等式叫一元一次不等式。</p><div class="formula">性质1：两边都加（减）同一个数，不等号方向不变<br>性质2：两边都乘（除以）同一个正数，不等号方向不变<br>性质3：两边都乘（除以）同一个负数，不等号方向<b>改变</b><br>不等式组解集口诀：同大取大，同小取小，大小小大中间找，大大小小无解了</div><ol><li><b>解一元一次不等式</b>：去分母、去括号、移项、合并同类项、系数化为 1，步骤与解方程类似，但<b>乘除负数必须变号</b>；</li><li><b>数轴表示</b>：大于向右画、小于向左画；含等号用实心圆点，不含等号用空心圆圈；</li><li><b>不等式组</b>：分别求出各个不等式的解集，再取它们的<b>公共部分</b>（交集）；</li><li><b>整数解</b>：先求出解集范围，再在范围内列举符合条件的整数，注意端点是否包含。</li></ol><p>例题：解不等式组 2x − 1 ≥ 3，x − 2 &lt; 3。由第一个不等式得 2x ≥ 4，即 x ≥ 2；由第二个得 x &lt; 5。所以解集为 <b>2 ≤ x &lt; 5</b>，其中的整数解是 2、3、4，整数解之和为 <b>9</b>。</p><p>再看变号：解 −2x &gt; 6，两边同除以 −2，不等号方向改变，得 <b>x &lt; −3</b>，若忘记变号就会得到完全相反的结果。</p><div class="tip-box"><b>易错点：</b>两边同时乘除负数时忘记改变不等号方向，这是最高频错误；去分母时不含分母的项也要乘；x ≥ 2 在数轴上用实心点且向右画；“大大小小无解了”指大于大的数又小于小的数时解集为空。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：分别解出每个不等式</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">2x−1 ≥ 3 → x ≥ 2</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：注意乘除负数要变号</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">−2x &gt; 6 → x &lt; −3</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：求公共部分（交集）</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">同大取大，大小小大中间找</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：在数轴上找整数解</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">2 ≤ x &lt; 5 → 2, 3, 4</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g7k10',
        title: '10. 数据的收集、整理与描述',
        html: '<p><b>全面调查与抽样调查</b>：对所有考察对象进行的调查叫全面调查（普查），从总体中抽取一部分对象进行的调查叫抽样调查。普查结果准确但耗费大；抽样调查省时省力，但要注意样本必须具有<b>代表性</b>和广泛性。</p><div class="formula">总体：所要考察的全体对象<br>个体：组成总体的每一个考察对象<br>样本：从总体中抽取的一部分个体<br>样本容量：样本中个体的数目（不带单位）<br>扇形圆心角 = 360° × 该部分所占百分比<br>该部分数量 = 总数 × 所占百分比<br>频率 = 频数 ÷ 数据总数</div><ol><li><b>选择调查方式</b>：事关重大、要求结果准确、调查对象数量较少时适合普查；调查对象数量庞大或调查具有破坏性时适合抽样调查；</li><li><b>统计图选择</b>：条形统计图能清楚显示各组的具体数量；折线统计图能反映数据的变化趋势；扇形统计图能显示各部分在总体中所占的百分比；</li><li><b>频数分布直方图</b>：先求极差（最大值减最小值），再决定组距和组数，分组时遵循“上组限不在内”原则，纵轴表示频数；</li><li><b>扇形图计算</b>：先求百分比 = 部分 ÷ 总数，再乘 360° 得圆心角。</li></ol><p>例题：某班 50 名学生测试，优秀 20 人、良好 18 人、及格 8 人、不及格 4 人。良好所占百分比 = 18 ÷ 50 = 36%，对应扇形圆心角 = 360° × 36% = <b>129.6°</b>。</p><div class="tip-box"><b>易错点：</b>样本容量是一个数字，后面不能带“人”“个”等单位；扇形统计图中各百分比之和一定等于 100%，圆心角之和等于 360%；不能从扇形统计图直接读出具体数量，必须知道总数；条形图与直方图外形相似但直方图相邻小长方形通常相连。</div>'
      }
    ],
    questions: [
      {
        id: 'g7q1',
        type: 'single',
        stem: '计算：−2 + 5 = （　）。',
        options: ['A. −7', 'B. −3', 'C. 3', 'D. 7'],
        answer: 2,
        analysis: '思路点拨：异号两数相加，取绝对值较大数的符号（这里 5 的绝对值大，取正号），并用较大的绝对值减较小的绝对值：5 − 2 = 3，所以 −2 + 5 = 3，选C。易错提醒：不要把符号直接写成负号或两个绝对值相加。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q2',
        type: 'fill',
        stem: '−1/2 的倒数是 ___。（填最简形式）',
        answer: ['-2'],
        analysis: '思路点拨：乘积是 1 的两个数互为倒数。设 −1/2 的倒数为 x，则 (−1/2) × x = 1，解得 x = −2。易错提醒：倒数要保持原数的符号，−1/2 的倒数是 −2 而不是 2；0 没有倒数。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q3',
        type: 'judge',
        stem: '判断：若 |a| = a，则 a 一定是正数。（　）',
        answer: false,
        analysis: '思路点拨：由 |a| = a 只能推出 a ≥ 0。当 a = 0 时，|0| = 0 也成立，但 0 既不是正数也不是负数，所以“一定是正数”的说法错误。易错提醒：这个结论常被漏掉 a = 0 的情形。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q4',
        type: 'single',
        stem: '下列单项式中，与 −3x²y 是同类项的是（　）。',
        options: ['A. 2xy²', 'B. 5x²y', 'C. −3xy', 'D. x²y²'],
        answer: 1,
        analysis: '思路点拨：同类项要求所含字母相同，并且相同字母的指数也相同。−3x²y 中 x 的指数是 2、y 的指数是 1；只有 5x²y 满足，与系数无关，选B。易错提醒：A 中 x、y 的指数对调了，C 少了一个 x，D 中 y 的指数变成了 2。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q5',
        type: 'fill',
        stem: '化简：3a − (2a − b) = ___。',
        answer: ['a+b'],
        analysis: '思路点拨：括号前是负号，去括号后括号内每一项都要变号：3a − 2a + b = a + b。易错提醒：常见错误是只把 2a 变号而漏掉 −b，正确结果是 a + b。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q6',
        type: 'single',
        stem: '方程 2x − 3 = 5 的解是（　）。',
        options: ['A. x = 1', 'B. x = 4', 'C. x = −4', 'D. x = 8'],
        answer: 1,
        analysis: '思路点拨：移项得 2x = 5 + 3 = 8，两边同除以 2 得 x = 4，选B。检验：2 × 4 − 3 = 5，正确。易错提醒：移项要变号，−3 移到右边应变成 +3。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q7',
        type: 'fill',
        stem: '若 x = 2 是方程 3x − a = 4 的解，则 a = ___。',
        answer: ['2'],
        analysis: '思路点拨：把 x = 2 代入方程得 3 × 2 − a = 4，即 6 − a = 4，移项解得 a = 2。易错提醒：方程的解代入后要使等式成立，不要把 a 当成未知数去解 x。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q8',
        type: 'single',
        stem: '下列说法正确的是（　）。',
        options: ['A. 两点之间直线最短', 'B. 两点之间线段最短', 'C. 射线有两个端点', 'D. 角的大小与边的长短有关'],
        answer: 1,
        analysis: '思路点拨：直线可以向两端无限延伸，不能度量长度，A 错；两点之间线段最短是基本事实，B 对；射线只有一个端点，C 错；角的大小只与两边张开的程度有关，与边画的长短无关，D 错。故选B。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q9',
        type: 'fill',
        stem: '若 ∠A = 35°，则 ∠A 的余角为 ___°，补角为 ___°。（用逗号分隔）',
        answer: ['55', '145'],
        analysis: '思路点拨：余角之和为 90°，所以余角 = 90° − 35° = 55°；补角之和为 180°，所以补角 = 180° − 35° = 145°。易错提醒：余角与补角是两个角之间的数量关系，与它们的位置无关。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q10',
        type: 'single',
        stem: '若 ∠1 与 ∠2 是对顶角，且 ∠1 = 50°，则 ∠2 = （　）。',
        options: ['A. 40°', 'B. 50°', 'C. 130°', 'D. 150°'],
        answer: 1,
        analysis: '思路点拨：对顶角相等，所以 ∠2 = ∠1 = 50°，选B。易错提醒：130° 是 ∠1 的邻补角的度数，对顶角与邻补角不要混淆。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q11',
        type: 'fill',
        stem: '计算：(−2)³ − (−3)² = ___。',
        answer: ['-17'],
        analysis: '思路点拨：(−2)³ = (−2)×(−2)×(−2) = −8，(−3)² = (−3)×(−3) = 9，所以原式 = −8 − 9 = −17。易错提醒：负数的奇次幂为负、偶次幂为正；括号不能丢，(−3)² = 9 而 −3² = −9。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q12',
        type: 'single',
        stem: '若 a &lt; 0 &lt; b，且 |a| &gt; |b|，则 a + b 的值（　）。',
        options: ['A. 一定是正数', 'B. 一定是负数', 'C. 一定等于 0', 'D. 无法确定'],
        answer: 1,
        analysis: '思路点拨：a 是负数、b 是正数，异号相加取绝对值较大数的符号。因为 |a| &gt; |b|，负数的绝对值更大，所以 a + b &lt; 0，一定是负数，选B。可举例 a = −5、b = 2，a + b = −3 &lt; 0。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q13',
        type: 'fill',
        stem: '化简：2(x − 3) − (5 − x) = ___。',
        answer: ['3x-11'],
        analysis: '思路点拨：先去括号，2(x − 3) = 2x − 6，−(5 − x) = −5 + x，所以原式 = 2x − 6 − 5 + x = 3x − 11。易错提醒：第二个括号前是负号，5 和 −x 都要变号，常见错误是写成 2x − 6 − 5 − x。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q14',
        type: 'single',
        stem: '若多项式 3x² − 2x + 7 与 ax² + bx + c 表示同一个多项式，则 a + b + c 的值为（　）。',
        options: ['A. 8', 'B. 9', 'C. 10', 'D. 12'],
        answer: 0,
        analysis: '思路点拨：两个多项式相同，则对应项的系数分别相等：a = 3，b = −2，c = 7，所以 a + b + c = 3 + (−2) + 7 = 8，选A。易错提醒：b 是 −2 而不是 2，符号不能丢。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q15',
        type: 'fill',
        stem: '解方程：(2x − 1)/3 − (x + 2)/6 = 1，则 x = ___。',
        answer: ['10/3'],
        analysis: '思路点拨：两边同乘 6 去分母，得 2(2x − 1) − (x + 2) = 6；去括号得 4x − 2 − x − 2 = 6；合并得 3x − 4 = 6；移项得 3x = 10；系数化为 1 得 x = 10/3。易错提醒：去分母时右边的 1 也要乘 6。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q16',
        type: 'single',
        stem: '某商品原价 200 元，打 x 折后售价为 160 元，则 x 的值为（　）。',
        options: ['A. 6', 'B. 7', 'C. 8', 'D. 9'],
        answer: 2,
        analysis: '思路点拨：打 x 折表示按原价的 x/10 出售，列方程 200 × x/10 = 160，即 20x = 160，解得 x = 8，选C。易错提醒：打 8 折是乘 0.8 而不是乘 0.08。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g7q17',
        type: 'fill',
        stem: '钟面上 3 点 30 分时，时针与分针的夹角为 ___°。',
        answer: ['75'],
        analysis: '思路点拨：分针指向数字 6，位置为 6 × 30° = 180°；时针每小时走 30°，3 点 30 分走了 3.5 × 30° = 105°；夹角 = 180° − 105° = 75°。易错提醒：时针在半小时内也会走动 15°，不能仍按指向 3 来算（那样会得到 90°）。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q18',
        type: 'single',
        stem: '直线 a、b 被直线 c 所截，若一对同旁内角互补，则可判定（　）。',
        options: ['A. a ∥ b', 'B. a ⊥ b', 'C. a 与 b 相交', 'D. 无法判定'],
        answer: 0,
        analysis: '思路点拨：平行线的判定方法之一是“同旁内角互补，两直线平行”，所以可判定 a ∥ b，选A。易错提醒：同旁内角是“互补”（和为 180°）而不是“相等”，相等是同位角或内错角的判定条件。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q19',
        type: 'fill',
        stem: '√16 的算术平方根是 ___。',
        answer: ['2'],
        analysis: '思路点拨：先化简 √16 = 4，题目实际是求 4 的算术平方根，即 √4 = 2。易错提醒：这是常见陷阱，答案不是 4；√a 表示 a 的算术平方根，结果一定非负。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q20',
        type: 'single',
        stem: '点 P(−3, 4) 到 y 轴的距离是（　）。',
        options: ['A. 3', 'B. 4', 'C. −3', 'D. 5'],
        answer: 0,
        analysis: '思路点拨：点到 y 轴的距离等于横坐标的绝对值，即 |−3| = 3，选A。（到 x 轴的距离才是 |4| = 4。）易错提醒：距离一定是非负数，不会是 −3。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q21',
        type: 'fill',
        stem: '解方程组：x + y = 5，x − y = 1，则 x = ___，y = ___。（用逗号分隔）',
        answer: ['3', '2'],
        analysis: '思路点拨：两式相加消去 y，得 2x = 6，所以 x = 3；代入第一式得 y = 5 − 3 = 2。易错提醒：y 的系数互为相反数时应当相加消元，若相减会出错。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q22',
        type: 'single',
        stem: '不等式 2x − 4 &gt; 0 的解集是（　）。',
        options: ['A. x &gt; 2', 'B. x &lt; 2', 'C. x &gt; −2', 'D. x &lt; −2'],
        answer: 0,
        analysis: '思路点拨：移项得 2x &gt; 4，两边同除以正数 2，不等号方向不变，得 x &gt; 2，选A。易错提醒：只有乘除负数时才改变不等号方向，这里除以的是正数 2，方向不变。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g7q23',
        type: 'single',
        stem: '一组数据 2，3，3，4，8 的中位数是（　）。',
        options: ['A. 3', 'B. 3.5', 'C. 4', 'D. 8'],
        answer: 0,
        analysis: '思路点拨：数据已按从小到大排列，共 5 个数据，中位数是第 3 个数，即 3，选A。易错提醒：中位数只看位置，与平均数无关；若数据个数为偶数，则取中间两个数的平均数。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g7q24',
        type: 'fill',
        stem: '【难题】已知 |a| = 3，|b| = 2，且 a &lt; b，则 a + b 的值为 ___。（多个答案用“或”连接）',
        answer: ['-1或-5'],
        analysis: '思路点拨：由 |a| = 3 得 a = 3 或 a = −3；由 |b| = 2 得 b = 2 或 b = −2。逐一检验 a &lt; b：a = 3 时 3 &lt; 2、3 &lt; −2 都不成立，舍去；a = −3 时，b = 2 得 a + b = −1，b = −2 得 a + b = −5。故答案为 −1 或 −5。易错提醒：绝对值题必须分类讨论，不能只取一种情况。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g7q25',
        type: 'single',
        stem: '【难题】有理数 a、b 在数轴上满足 a &lt; 0 &lt; b，且 |a| &gt; b，则 |a + b| − |b − a| 化简的结果是（　）。',
        options: ['A. −2b', 'B. 2b', 'C. −2a', 'D. 2a'],
        answer: 0,
        analysis: '思路点拨：由 a &lt; 0 &lt; b 且 |a| &gt; b 知 −a &gt; b，即 a + b &lt; 0，所以 |a + b| = −a − b；又 b − a = b + (−a) &gt; 0，所以 |b − a| = b − a。原式 = (−a − b) − (b − a) = −2b，选A。易错提醒：去绝对值前必须先判断绝对值符号内式子的正负。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g7q26',
        type: 'fill',
        stem: '【难题】若关于 x 的方程 2x − 3 = kx + 5 有正整数解，且 k 为整数，则 k 的所有取值是 ___。（用逗号分隔）',
        answer: ['1,0,-2,-6'],
        analysis: '思路点拨：移项得 (2 − k)x = 8，当 k ≠ 2 时 x = 8/(2 − k)。要使 x 为正整数，2 − k 必须是 8 的正约数，即 2 − k = 1、2、4、8，对应 k = 1、0、−2、−6。易错提醒：别忘了讨论 2 − k 为 0 时方程无解；也不能漏掉负整数 k 的情况。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g7q27',
        type: 'single',
        stem: '【难题】若代数式 x² − 2x + 3 的值为 6，则代数式 3x² − 6x − 5 的值为（　）。',
        options: ['A. 4', 'B. 9', 'C. 13', 'D. 14'],
        answer: 0,
        analysis: '思路点拨：由 x² − 2x + 3 = 6 得 x² − 2x = 3。整体代入：3x² − 6x − 5 = 3(x² − 2x) − 5 = 3 × 3 − 5 = 4，选A。易错提醒：不要试图先解出 x 的具体值，本题用的是“整体代入”思想。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g7q28',
        type: 'fill',
        stem: '【难题】如图，直线 AB ∥ CD，点 E 在两平行线之间，连接 EA、EC，已知 ∠BAE = 120°，∠DCE = 40°，则 ∠AEC = ___°。',
        answer: ['160'],
        analysis: '思路点拨：过点 E 作 EF ∥ AB，则 EF ∥ CD。由平行线性质，∠AEF = 180° − ∠BAE = 60°，∠CEF = 180° − ∠DCE = 140°，所以 ∠AEC = 360° − 60° − 140° = 160°。也可利用“铅笔模型”直接得 ∠AEC = ∠BAE + ∠DCE = 120° + 40° = 160°。易错提醒：作辅助平行线时，同旁内角互补关系不要写错。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g7q29',
        type: 'single',
        stem: '【难题】点 A₁(1, 1)，A₂(2, −1)，A₃(3, 1)，A₄(4, −1)，……按此规律，点 A₂₀₂₆ 的坐标是（　）。',
        options: ['A. (2026, 1)', 'B. (2026, −1)', 'C. (2025, −1)', 'D. (2025, 1)'],
        answer: 1,
        analysis: '思路点拨：横坐标与下标相同，所以 A₂₀₂₆ 的横坐标是 2026；纵坐标按 1、−1 交替出现，奇数项为 1、偶数项为 −1，2026 是偶数，故纵坐标为 −1，坐标为 (2026, −1)，选B。易错提醒：找规律题要分别观察横、纵坐标的变化周期，不要被下标干扰。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g7q30',
        type: 'fill',
        stem: '【难题】某旅行团入住旅店，若每间住 4 人，则还剩 19 人无房住；若每间住 6 人，则最后一间只住 3 人。设房间有 x 间、旅客共 y 人，则旅客共有 ___ 人。',
        answer: ['63'],
        analysis: '思路点拨：由第一种安排得 y = 4x + 19；由第二种安排，前 x − 1 间住满 6 人、最后一间住 3 人，得 y = 6(x − 1) + 3 = 6x − 3。联立得 4x + 19 = 6x − 3，解得 x = 11，y = 4 × 11 + 19 = 63。检验：6 × 10 + 3 = 63，符合。易错提醒：第二种安排中“最后一间只住 3 人”意味着只有 x − 1 间住满 6 人。',
        mistakeType: 'reading',
        level: 'hard'
      },
      {
        id: 'g7q31',
        type: 'fill',
        stem: '【难题】不等式组 2x − 1 ≥ 3，x − 2 &lt; 3 的所有整数解之和为 ___。',
        answer: ['9'],
        analysis: '思路点拨：由 2x − 1 ≥ 3 得 2x ≥ 4，即 x ≥ 2；由 x − 2 &lt; 3 得 x &lt; 5。所以解集为 2 ≤ x &lt; 5，整数解为 2、3、4，其和为 2 + 3 + 4 = 9。易错提醒：x &lt; 5 不含 5，而 x ≥ 2 含 2，端点是否包含要分清。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g7q32',
        type: 'single',
        stem: '【难题】某班 50 名学生参加测试，成绩为优秀 20 人、良好 18 人、及格 8 人、不及格 4 人。若绘制扇形统计图，则“良好”所对应的扇形圆心角为（　）。',
        options: ['A. 108°', 'B. 129.6°', 'C. 144°', 'D. 72°'],
        answer: 1,
        analysis: '思路点拨：“良好”所占百分比 = 18 ÷ 50 = 36%，对应的圆心角 = 360° × 36% = 129.6°，选B。易错提醒：圆心角要用“部分 ÷ 总数 × 360°”，不是直接用人数乘 360°，也不要误用 18 ÷ 20。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g7q33',
        type: 'fill',
        stem: '【难题】已知 a 是 √5 的整数部分，b 是 √5 的小数部分，则 a − b = ___。（用含根号的式子表示）',
        answer: ['4-√5'],
        analysis: '思路点拨：因为 2² = 4 &lt; 5 &lt; 9 = 3²，所以 2 &lt; √5 &lt; 3，整数部分 a = 2，小数部分 b = √5 − 2。于是 a − b = 2 − (√5 − 2) = 4 − √5。易错提醒：小数部分等于原数减去整数部分，不能直接写成 √5；去括号时括号内的 −2 要变号。',
        mistakeType: 'method',
        level: 'hard'
      }
    ]
  }
]);
