window.ADD_CHAPTERS('junior', 'j-math', [
  {
    id: 'g9', name: '九年级数学（其他单元）', grade: '人教版·九年级上下册',
    desc: '二次函数 · 旋转 · 圆 · 概率初步 · 反比例函数 · 相似 · 锐角三角函数 · 投影与视图',
    knowledge: [
      {
        id: 'g9k1',
        title: '1. 二次函数',
        html: '<p><b>定义与三种表达形式</b>：一般地，形如 y = ax² + bx + c（a、b、c 为常数，a≠0）的函数叫做二次函数。a≠0 是关键条件，否则二次项消失就退化成一次函数。除一般式外，还有顶点式 y = a(x−h)² + k（顶点为 (h, k)，对称轴为直线 x = h）和交点式 y = a(x−x₁)(x−x₂)（x₁、x₂ 是图像与 x 轴交点的横坐标）。已知顶点时用顶点式最方便，已知与 x 轴两交点时用交点式最快。</p><div class="formula">对称轴：x = −b ÷ (2a)<br>顶点坐标：(−b ÷ 2a, (4ac − b²) ÷ 4a)<br>判别式：Δ = b² − 4ac；Δ&gt;0 与 x 轴有两个交点，Δ=0 有一个交点，Δ&lt;0 没有交点<br>平移口诀：左加右减（对 x），上加下减（对常数项）</div><p><b>图像与性质</b>：二次函数的图像是抛物线。a&gt;0 时开口向上，a&lt;0 时开口向下，|a| 越大开口越窄。当 a&gt;0 时，在对称轴左侧 y 随 x 增大而减小，右侧 y 随 x 增大而增大，顶点处取得最小值；a&lt;0 时相反，顶点处取得最大值。系数符号也有规律：c 决定与 y 轴的交点 (0, c)；ab 同号时对称轴在 y 轴左侧，ab 异号时对称轴在 y 轴右侧（左同右异）。</p><ol><li><b>求解析式</b>：用待定系数法，设出合适形式，代入已知点解方程组；</li><li><b>画图步骤</b>：先配方求顶点和对称轴，再求与坐标轴的交点，最后列表描点、光滑连线；</li><li><b>最值问题</b>：给定自变量范围时，先看顶点是否在范围内，再比较端点处的函数值。</li></ol><p>例题：y = x² − 2x − 3 = (x−1)² − 4，开口向上，对称轴 x = 1，顶点 (1, −4)；令 y = 0 解得 x = −1 或 x = 3，与 x 轴交于 (−1, 0)、(3, 0)，与 y 轴交于 (0, −3)。</p><div class="tip-box"><b>易错点：</b>① 向右平移 h 个单位是把 x 换成 (x−h)，不是 (x+h)；② 求最值时不能忘记自变量的取值范围，顶点不在范围内要比较端点；③ 对称轴公式是 x = −b ÷ (2a)，负号容易漏；④ 顶点式 y = a(x−h)² + k 中顶点是 (h, k)，符号与括号内相反。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：化为顶点式，找准顶点与对称轴</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">y = ax² + bx + c = a(x + b÷2a)² + (4ac−b²)÷4a</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：由 a 的符号定开口与最值</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">a&gt;0 开口向上，顶点处取最小值<br>a&lt;0 开口向下，顶点处取最大值</div>',
          '<div style="font-size:18px;color:#dc2626;font-weight:700">步骤3：左右平移——左加右减（对 x）</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">y = x² → y = (x−2)²　向右平移 2 个单位</div>',
          '<div style="font-size:18px;color:#7c3aed;font-weight:700">步骤4：上下平移——上加下减（对常数）</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">y = (x−2)² → y = (x−2)² + 1　向上平移 1 个单位</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g9k2',
        title: '2. 旋转',
        html: '<p><b>旋转的定义</b>：在平面内，将一个图形绕着一个定点 O 按某个方向转动一个角度，这样的图形变换叫做旋转。这个定点 O 叫做旋转中心，转动的角叫做旋转角。旋转的三要素是<b>旋转中心、旋转方向、旋转角</b>，三者缺一不可，描述旋转时必须交代清楚。</p><div class="formula">旋转的性质：对应点到旋转中心的距离相等<br>任意一对对应点与旋转中心所连线段的夹角等于旋转角<br>旋转前后的两个图形全等（形状、大小都不变）<br>关于原点中心对称：(x, y) → (−x, −y)<br>关于点 (a, b) 中心对称：(x, y) → (2a−x, 2b−y)</div><ol><li><b>作图步骤</b>：连接各顶点与旋转中心，以旋转中心为顶点按要求方向和角度作角，在射线上截取与原线段相等的线段得到对应点，最后顺次连接；</li><li><b>中心对称</b>：把一个图形绕某点旋转 180°，如果它能与另一个图形重合，就说这两个图形关于该点中心对称，该点叫对称中心，对应点连线的中点都是对称中心；</li><li><b>中心对称图形</b>：绕某点旋转 180° 后能与自身重合的图形，如平行四边形、矩形、菱形、正方形、圆，线段也是中心对称图形；</li><li><b>与轴对称的区别</b>：轴对称是翻折后重合，对称轴是一条直线；中心对称是旋转 180° 后重合，对称中心是一个点。</li></ol><p>例题：点 P(1, 2) 绕原点逆时针旋转 90°，坐标变为 (−2, 1)；所得点再关于 x 轴对称，则变为 (−2, −1)。</p><div class="tip-box"><b>易错点：</b>① 旋转方向（顺时针或逆时针）不能搞反；② 旋转角是对应点与旋转中心连线的夹角，不是图形内部某个角；③ 中心对称图形与轴对称图形要分清，等边三角形是轴对称图形但不是中心对称图形；④ 关于非原点的中心对称时坐标公式要用 2a−x、2b−y，别漏乘 2。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：旋转三要素缺一不可</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">旋转中心 + 旋转方向 + 旋转角</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：作图时抓住两条性质</div><div style="font-size:22px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">OP = OP′　且　∠POP′ = 旋转角</div>',
          '<div style="font-size:18px;color:#dc2626;font-weight:700">步骤3：绕原点逆时针旋转 90°</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">(x, y) → (−y, x)　例：(1, 2) → (−2, 1)</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g9k3',
        title: '3. 圆',
        html: '<p><b>圆的基本概念</b>：在一个平面内，线段 OA 绕它固定的一个端点 O 旋转一周，另一个端点 A 所形成的图形叫做圆，O 为圆心，OA 为半径。连接圆上任意两点的线段叫弦，经过圆心的弦叫直径，直径是最长的弦。圆上两点之间的部分叫弧，大于半圆的叫优弧，小于半圆的叫劣弧。顶点在圆心的角叫圆心角，顶点在圆上且两边都与圆相交的角叫圆周角。</p><div class="formula">垂径定理：垂直于弦的直径平分这条弦，并且平分弦所对的两条弧<br>勾股关系（半径 r、半弦长 a、弦心距 d）：r² = a² + d²<br>圆周角定理：同弧（或等弧）所对的圆周角等于它所对圆心角的一半<br>直径所对的圆周角是直角；90° 的圆周角所对的弦是直径<br>圆内接四边形的对角互补<br>点与圆：d&gt;r 在圆外，d=r 在圆上，d&lt;r 在圆内<br>直线与圆：d&gt;r 相离，d=r 相切，d&lt;r 相交</div><ol><li><b>切线判定</b>：经过半径的外端并且垂直于这条半径的直线是圆的切线；</li><li><b>切线性质</b>：圆的切线垂直于经过切点的半径；</li><li><b>切线长定理</b>：从圆外一点引圆的两条切线，切线长相等，圆心和该点的连线平分两条切线的夹角；</li><li><b>正多边形与圆</b>：把圆 n 等分，依次连接各分点得到正 n 边形，其中心角为 360° ÷ n。</li></ol><p>例题：⊙O 半径为 10，弦 AB 长 16，作 OM⊥AB 于 M，则 AM = 8，OM = √(10²−8²) = 6。</p><div class="tip-box"><b>易错点：</b>① 垂径定理必须同时满足“过圆心”和“垂直于弦”；② 圆周角定理强调“同弧或等弧”，不同弧不能直接用；③ 判定切线必须说明经过半径外端且垂直，只说“垂直半径”不够；④ 弦长计算常用垂径定理构造直角三角形，两弦在圆心同侧或异侧要分类讨论。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：垂径定理构造直角三角形</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">OM⊥AB ⇒ AM = BM = 弦长的一半</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：勾股求弦心距</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">r² = a² + d²　例：6² = 10² − 8²</div>',
          '<div style="font-size:18px;color:#dc2626;font-weight:700">步骤3：圆周角定理</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">同弧所对圆周角 = 圆心角的一半<br>直径所对圆周角 = 90°</div>',
          '<div style="font-size:18px;color:#7c3aed;font-weight:700">步骤4：切线的判定与性质</div><div style="font-size:22px;color:#334155;font-weight:700;text-align:center;margin-top:8px">过半径外端且垂直于半径 ⇒ 是切线<br>切线 ⊥ 过切点的半径</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g9k4',
        title: '4. 概率初步',
        html: '<p><b>事件与概率</b>：在一定条件下必然会发生的事件叫必然事件（概率为 1），不可能发生的事件叫不可能事件（概率为 0），可能发生也可能不发生的事件叫随机事件（概率在 0 和 1 之间）。一般地，如果一次试验中共有 n 种等可能的结果，事件 A 包含其中 m 种结果，那么 P(A) = m ÷ n。概率只反映可能性的大小，并不保证某一次试验的具体结果。</p><div class="formula">P(必然事件) = 1，P(不可能事件) = 0，0 ≤ P(随机事件) ≤ 1<br>频率 = 事件发生的次数 ÷ 试验总次数<br>大量重复试验时，频率会逐渐稳定在概率附近</div><ol><li><b>列表法</b>：适合两步试验，横纵坐标分别列出两次所有可能结果，再数出符合条件的结果数；</li><li><b>树状图法</b>：适合两步或两步以上试验，逐层画出分支，做到不重不漏；</li><li><b>放回与不放回</b>：放回抽取时每次总数不变；不放回抽取时第二次的总数少 1，画树状图时分支数也随之减少；</li><li><b>几何概型</b>：结果落在某区域的概率等于该区域长度（或面积）与总区域长度（或面积）之比。</li></ol><p>例题：同时掷两枚质地均匀的骰子，共有 6×6 = 36 种等可能结果，点数之和为 7 的有 (1,6)、(2,5)、(3,4)、(4,3)、(5,2)、(6,1) 共 6 种，所以 P(和为 7) = 6 ÷ 36 = 1/6。</p><div class="tip-box"><b>易错点：</b>① 列举时要有顺序地枚举，避免漏数或重复；② “放回”与“不放回”的总结果数不同，务必先判断；③ 频率是试验值、概率是理论值，不能用少数几次试验的频率代替概率；④ 概率结果要化成最简分数。</div>'
      },
      {
        id: 'g9k5',
        title: '5. 反比例函数',
        html: '<p><b>定义</b>：形如 y = k ÷ x（k 为常数，k≠0）的函数叫做反比例函数，其中 x 是自变量，x≠0。它也可以写成 xy = k 或 y = kx⁻¹ 的形式。因为 x≠0，所以图像与坐标轴永不相交，只是无限靠近坐标轴。</p><div class="formula">图像：双曲线。k&gt;0 时两支分别在第一、第三象限；k&lt;0 时在第二、第四象限<br>增减性：k&gt;0 时，在每个象限内 y 随 x 增大而减小；k&lt;0 时，在每个象限内 y 随 x 增大而增大<br>对称性：关于原点成中心对称，关于直线 y = x 和 y = −x 成轴对称<br>k 的几何意义：图像上一点向两坐标轴作垂线所得矩形面积 = |k|，与两坐标轴围成的直角三角形面积 = |k| ÷ 2</div><ol><li><b>求解析式</b>：用待定系数法，设 y = k ÷ x，代入一个已知点的坐标求出 k；</li><li><b>比较函数值</b>：可代入计算，也可结合图像所在象限与增减性判断，注意“在每个象限内”这一前提；</li><li><b>与一次函数联立</b>：把两个解析式联立消去 y 得一元方程，解出交点坐标；直线与双曲线的两个交点关于原点对称；</li><li><b>实际应用</b>：面积一定时压强与受力面积、路程一定时速度与时间等都成反比例关系。</li></ol><p>例题：点 (2, 3) 在 y = k ÷ x 的图像上，则 k = 2×3 = 6；过该点向两坐标轴作垂线，矩形面积为 6，三角形面积为 3。</p><div class="tip-box"><b>易错点：</b>① 增减性必须限定“在每个象限内”，跨象限比较会出错；② k≠0、x≠0 两个条件不能漏；③ 几何意义中面积是 |k|，k 为负数时不能写成 −k；④ 判断点是否在图像上，只需检验横纵坐标之积是否等于 k。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：定义与图像位置</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">y = k ÷ x（k≠0，x≠0）<br>k&gt;0 在一、三象限；k&lt;0 在二、四象限</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：增减性要加前提</div><div style="font-size:22px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">k&gt;0：在每个象限内 y 随 x 增大而减小</div>',
          '<div style="font-size:18px;color:#dc2626;font-weight:700">步骤3：k 的几何意义</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">矩形面积 = |k|　三角形面积 = |k| ÷ 2</div>',
          '<div style="font-size:18px;color:#7c3aed;font-weight:700">步骤4：与直线联立求交点</div><div style="font-size:22px;color:#334155;font-weight:700;text-align:center;margin-top:8px">y = −x + 4 与 y = 3 ÷ x 联立 ⇒ x² − 4x + 3 = 0</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g9k6',
        title: '6. 相似',
        html: '<p><b>相似三角形的定义</b>：对应角相等、对应边成比例的两个三角形叫做相似三角形，记作 △ABC ∽ △A′B′C′，读作“△ABC 相似于 △A′B′C′”。记相似比为 k，即 AB ÷ A′B′ = BC ÷ B′C′ = CA ÷ C′A′ = k。书写相似符号时，对应顶点必须写在对应位置，这是后续所有计算的基础。</p><div class="formula">比例的基本性质：若 a ÷ b = c ÷ d，则 ad = bc<br>判定1（AA）：两角分别相等的两个三角形相似<br>判定2（SAS）：两边成比例且夹角相等的两个三角形相似<br>判定3（SSS）：三边成比例的两个三角形相似<br>性质：对应角相等、对应边成比；对应高、中线、角平分线之比 = 相似比<br>周长之比 = 相似比，面积之比 = 相似比的平方<br>平行线分线段成比例：平行于三角形一边的直线截其他两边，所得三角形与原三角形相似</div><ol><li><b>黄金分割</b>：若 AP ÷ AB = PB ÷ AP，则 P 是 AB 的黄金分割点，比值为 (√5−1) ÷ 2 ≈ 0.618；</li><li><b>位似</b>：如果两个相似图形的每组对应点所在直线都经过同一点，那么这样的两个图形叫位似图形，这个点叫位似中心；</li><li><b>位似与坐标</b>：以原点为位似中心、位似比为 k 时，对应点坐标变为 (kx, ky) 或 (−kx, −ky)；</li><li><b>解题思路</b>：先找平行线或相等角确定相似关系，再按对应顺序列出比例式求解。</li></ol><p>例题：△ABC ∽ △DEF，相似比为 2∶3，则周长比为 2∶3，面积比为 4∶9；若 DE = 6，则 AB = 4。</p><div class="tip-box"><b>易错点：</b>① 列比例式时对应边必须对齐，顶点顺序错会导致全盘皆错；② 面积比是相似比的平方，不是相似比；③ 位似中心在两图形同侧时坐标同号，异侧时坐标反号；④ 动点问题中相似对应关系可能有两种，要分类讨论。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：先用 AA 判定相似</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">两角对应相等 ⇒ △ABC ∽ △DEF</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：按对应顺序写比例式</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">AB ÷ DE = BC ÷ EF = AC ÷ DF = 相似比</div>',
          '<div style="font-size:18px;color:#dc2626;font-weight:700">步骤3：周长比与面积比</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">周长比 = k　面积比 = k²<br>相似比 2∶3 ⇒ 面积比 4∶9</div>',
          '<div style="font-size:18px;color:#7c3aed;font-weight:700">步骤4：位似坐标变化</div><div style="font-size:22px;color:#334155;font-weight:700;text-align:center;margin-top:8px">以原点为中心、位似比 k：(x, y) → (kx, ky) 或 (−kx, −ky)</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g9k7',
        title: '7. 锐角三角函数',
        html: '<p><b>定义</b>：在直角三角形 ABC 中，∠C = 90°，把锐角 A 的对边与斜边的比叫做 ∠A 的正弦，记作 sinA = BC ÷ AB；邻边与斜边的比叫做余弦，cosA = AC ÷ AB；对边与邻边的比叫做正切，tanA = BC ÷ AC。三角函数值只与角的大小有关，与直角三角形的大小无关。</p><div class="formula">sin²A + cos²A = 1<br>tanA = sinA ÷ cosA<br>sin30° = 1/2，cos30° = √3/2，tan30° = √3/3<br>sin45° = √2/2，cos45° = √2/2，tan45° = 1<br>sin60° = √3/2，cos60° = 1/2，tan60° = √3<br>锐角范围内：sinA、tanA 随 A 增大而增大，cosA 随 A 增大而减小</div><ol><li><b>解直角三角形</b>：已知两个元素（其中至少有一条边），利用三角函数、勾股定理和两锐角互余求出其余元素；</li><li><b>仰角与俯角</b>：视线与水平线的夹角，向上看叫仰角，向下看叫俯角；</li><li><b>坡度（坡比）</b>：i = tanα = 铅直高度 h ÷ 水平长度 l，坡度通常写成 1∶m 的形式；</li><li><b>实际应用</b>：测高、测距问题要先画出直角三角形，找准已知边和所求边，再选合适的三角函数列式。</li></ol><p>例题：在 Rt△ABC 中，∠C = 90°，AB = 6，∠A = 30°，则 BC = AB·sin30° = 3，AC = AB·cos30° = 3√3。</p><div class="tip-box"><b>易错点：</b>① 三角函数定义必须在直角三角形中使用；② tan30° = √3/3，不要写成 √3；③ 坡度是铅直高度与水平长度之比，不是与斜边之比；④ 仰角、俯角都以水平线为基准，别与竖直线混淆；⑤ 实际测量题要加上观测点自身的高度。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：牢记三个定义（∠C = 90°）</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">sinA = 对边÷斜边　cosA = 邻边÷斜边<br>tanA = 对边÷邻边</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：特殊角数值表</div><div style="font-size:22px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">30°：1/2，√3/2，√3/3<br>45°：√2/2，√2/2，1<br>60°：√3/2，1/2，√3</div>',
          '<div style="font-size:18px;color:#dc2626;font-weight:700">步骤3：同角关系与增减性</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">sin²A + cos²A = 1　tanA = sinA ÷ cosA</div>',
          '<div style="font-size:18px;color:#7c3aed;font-weight:700">步骤4：实际应用（测高）</div><div style="font-size:22px;color:#334155;font-weight:700;text-align:center;margin-top:8px">旗杆高 = 观测点高 + 水平距离 × tan(仰角)</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g9k8',
        title: '8. 投影与视图',
        html: '<p><b>投影</b>：物体在光线照射下，在地面或墙壁上留下影子，这种现象叫投影，影子所在的平面叫投影面。太阳光线可以看成平行光线，由平行光线形成的投影叫平行投影；由同一点（点光源）发出的光线形成的投影叫中心投影。当投影光线与投影面垂直时，这种平行投影叫正投影，正投影能真实反映物体的形状和大小，是画三视图的基础。</p><div class="formula">三视图：主视图（从正面看）、左视图（从左面看）、俯视图（从上面看）<br>位置关系：俯视图在主视图的正下方，左视图在主视图的正右方<br>尺寸关系：主视图与俯视图长对正；主视图与左视图高平齐；俯视图与左视图宽相等</div><ol><li><b>常见几何体的三视图</b>：球的三视图都是圆；圆柱的主视图和左视图是矩形，俯视图是圆；圆锥的主视图和左视图是等腰三角形，俯视图是圆（带圆心）；</li><li><b>画法要点</b>：看得见的轮廓线画实线，看不见的轮廓线画虚线；</li><li><b>由三视图还原几何体</b>：先由俯视图确定底面形状与摆放方式，再结合主视图、左视图确定高度与组合关系；</li><li><b>由几何体画三视图</b>：分别从三个方向观察，把看到的轮廓按长对正、高平齐、宽相等的原则画在对应位置。</li></ol><p>例题：底面半径为 1、高为 2 的圆柱，它的主视图是宽 2、高 2 的正方形，俯视图是半径为 1 的圆。</p><div class="tip-box"><b>易错点：</b>① 左视图是从物体左面看，不是从右面看；② 三视图的位置不能画错，俯视图在主视图正下方；③ 圆和球的俯视图都是圆，要结合主视图区分；④ “宽相等”指俯视图与左视图的宽度相同，容易与主视图混淆。</div>'
      }
    ],
    questions: [
      {
        id: 'g9q1', type: 'single',
        stem: '抛物线 y = 2x² 的开口方向是（　）。',
        options: ['A. 向上', 'B. 向下', 'C. 向左', 'D. 向右'],
        answer: 0,
        analysis: '二次函数 y = ax² + bx + c 中，a 决定开口方向。这里 a = 2 &gt; 0，所以抛物线开口向上，顶点在原点，选A。易错提醒：开口只有向上或向下两种，与一次项系数无关。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q2', type: 'fill',
        stem: '二次函数 y = x² − 4x + 1 的图像对称轴是直线 x = ___。',
        answer: ['2'],
        analysis: '由对称轴公式 x = −b ÷ (2a)，这里 a = 1，b = −4，所以 x = −(−4) ÷ (2×1) = 2。也可配方：y = (x−2)² − 3，直接看出对称轴为 x = 2。易错提醒：公式中的负号容易漏掉。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q3', type: 'single',
        stem: '反比例函数 y = 3 ÷ x 的图像位于（　）。',
        options: ['A. 第一、二象限', 'B. 第二、四象限', 'C. 第一、三象限', 'D. 第三、四象限'],
        answer: 2,
        analysis: '反比例函数 y = k ÷ x 中，k = 3 &gt; 0，双曲线的两支分别位于第一、第三象限，选C。易错提醒：k&gt;0 对应一、三象限，k&lt;0 对应二、四象限，不要记反。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q4', type: 'single',
        stem: 'sin30° 的值是（　）。',
        options: ['A. 1/2', 'B. √2/2', 'C. √3/2', 'D. √3'],
        answer: 0,
        analysis: '特殊角三角函数值：sin30° = 1/2，cos30° = √3/2，tan30° = √3/3。所以选A。易错提醒：30° 与 60° 的正弦、余弦值互换，tan30° 是 √3/3 而不是 √3。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q5', type: 'fill',
        stem: '在 Rt△ABC 中，∠C = 90°，AC = 3，BC = 4，则斜边 AB = ___。',
        answer: ['5'],
        analysis: '由勾股定理 AB² = AC² + BC² = 3² + 4² = 9 + 16 = 25，所以 AB = 5（长度取正值）。这是常见的 3—4—5 直角三角形。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q6', type: 'judge',
        stem: '半圆（或直径）所对的圆周角是直角。（　）',
        answer: true,
        analysis: '正确。由圆周角定理，直径所对的圆心角是 180°，同弧所对的圆周角等于圆心角的一半，即 180° ÷ 2 = 90°，所以直径所对的圆周角是直角。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q7', type: 'single',
        stem: '下列事件中，是必然事件的是（　）。',
        options: ['A. 掷一枚骰子得到 6 点', 'B. 太阳从东方升起', 'C. 明天会下雨', 'D. 从装有红球的袋中摸到白球'],
        answer: 1,
        analysis: '必然事件是在一定条件下一定会发生的事件。B 一定会发生，概率为 1；A、C 是随机事件；D 若袋中只有红球则是不可能事件，概率为 0。选B。',
        mistakeType: 'reading', level: 'basic'
      },
      {
        id: 'g9q8', type: 'fill',
        stem: '若点 P(2, 3) 在反比例函数 y = k ÷ x 的图像上，则 k = ___。',
        answer: ['6'],
        analysis: '点在函数图像上，坐标必满足解析式。把 x = 2，y = 3 代入 y = k ÷ x，得 3 = k ÷ 2，所以 k = 2×3 = 6。易错提醒：也可直接用 xy = k 计算。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q9', type: 'single',
        stem: '一个几何体的主视图是矩形，俯视图是圆，这个几何体可能是（　）。',
        options: ['A. 圆柱', 'B. 圆锥', 'C. 球', 'D. 正方体'],
        answer: 0,
        analysis: '圆柱从正面看是矩形，从上面看是圆，符合条件，选A。圆锥的主视图是等腰三角形；球的三视图都是圆；正方体的俯视图是正方形。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q10', type: 'single',
        stem: '已知 △ABC ∽ △DEF，相似比为 2∶3，则它们的面积之比为（　）。',
        options: ['A. 2∶3', 'B. 4∶9', 'C. 3∶2', 'D. 9∶4'],
        answer: 1,
        analysis: '相似三角形的周长比等于相似比，面积比等于相似比的平方。相似比为 2∶3，所以面积比为 2²∶3² = 4∶9，选B。易错提醒：不要误选 2∶3。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q11', type: 'single',
        stem: '【提升】将抛物线 y = x² 先向右平移 2 个单位，再向上平移 1 个单位，所得抛物线的解析式是（　）。',
        options: ['A. y = (x+2)² + 1', 'B. y = (x−2)² + 1', 'C. y = (x−2)² − 1', 'D. y = (x+2)² − 1'],
        answer: 1,
        analysis: '平移规律是“左加右减（对 x），上加下减（对常数）”。向右平移 2 个单位，把 x 换成 (x−2)；再向上平移 1 个单位，整体加 1，得 y = (x−2)² + 1，选B。易错提醒：左右平移的符号最容易搞反，可代入原顶点 (0,0) 平移后为 (2,1) 检验。',
        mistakeType: 'method', level: 'basic'
      },
      {
        id: 'g9q12', type: 'fill',
        stem: '【提升】抛物线 y = x² − 2x − 3 的顶点坐标是 ___。',
        answer: ['(1,-4)'],
        analysis: '配方：y = x² − 2x − 3 = (x² − 2x + 1) − 1 − 3 = (x−1)² − 4，所以顶点坐标为 (1, −4)。也可用公式：x = −b÷(2a) = 2÷2 = 1，代入得 y = 1 − 2 − 3 = −4。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q13', type: 'single',
        stem: '【提升】如图，⊙O 的半径为 5，弦 AB 长为 8，OM⊥AB 于点 M，则 OM 的长为（　）。',
        options: ['A. 3', 'B. 4', 'C. 5', 'D. √41'],
        answer: 0,
        analysis: '由垂径定理，M 是 AB 的中点，AM = 8 ÷ 2 = 4。连接 OA，则 OA = 5，在 Rt△OAM 中，OM = √(OA² − AM²) = √(25 − 16) = √9 = 3，选A。易错提醒：垂径定理构造直角三角形是求弦心距的常用方法。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q14', type: 'fill',
        stem: '【提升】已知扇形的半径为 5，弧长为 6π，则该扇形的面积为 ___。（结果保留 π）',
        answer: ['15π'],
        analysis: '扇形面积可用公式 S = (1/2)·l·R（l 为弧长，R 为半径）。代入得 S = (1/2) × 6π × 5 = 15π。易错提醒：不要与扇形弧长公式 l = nπR÷180 混淆；本题已知弧长用 (1/2)lR 最简便。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q15', type: 'single',
        stem: '【提升】同时掷两枚质地均匀的骰子，点数之和为 7 的概率是（　）。',
        options: ['A. 1/6', 'B. 1/12', 'C. 1/9', 'D. 1/36'],
        answer: 0,
        analysis: '共有 6×6 = 36 种等可能结果。和为 7 的有 (1,6)、(2,5)、(3,4)、(4,3)、(5,2)、(6,1) 共 6 种，所以 P = 6 ÷ 36 = 1/6，选A。易错提醒：两枚骰子要区分先后，用列表法有序列举最稳妥。',
        mistakeType: 'method', level: 'basic'
      },
      {
        id: 'g9q16', type: 'fill',
        stem: '【提升】点 A(−2, y₁)、B(1, y₂) 都在反比例函数 y = −6 ÷ x 的图像上，则 y₁ − y₂ = ___。',
        answer: ['9'],
        analysis: '代入计算：y₁ = −6 ÷ (−2) = 3，y₂ = −6 ÷ 1 = −6，所以 y₁ − y₂ = 3 − (−6) = 9。易错提醒：k = −6 &lt; 0 时图像在第二、四象限，A 在第二象限 y₁ 为正，B 在第四象限 y₂ 为负，直接代入比跨象限套用增减性更可靠。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q17', type: 'single',
        stem: '【提升】在 Rt△ABC 中，∠C = 90°，斜边 AB = 6，∠A = 30°，则直角边 AC 的长为（　）。',
        options: ['A. 3', 'B. 3√3', 'C. 6', 'D. 6√3'],
        answer: 1,
        analysis: 'AC 是 ∠A 的邻边，AB 是斜边，由 cosA = 邻边÷斜边得 AC = AB·cos30° = 6 × (√3/2) = 3√3，选B。易错提醒：若求对边 BC，则用 BC = AB·sin30° = 3，注意区分对边与邻边。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q18', type: 'fill',
        stem: '【提升】如图，在 △ABC 中，DE∥BC，点 D 在 AB 上，点 E 在 AC 上，AD = 2，DB = 3，AE = 4，则 EC = ___。',
        answer: ['6'],
        analysis: '由 DE∥BC 得 AD÷DB = AE÷EC（平行线分线段成比例）。代入 2÷3 = 4÷EC，交叉相乘得 2·EC = 12，所以 EC = 6。易错提醒：比例式两边要对应，也可写成 AD÷AB = AE÷AC，即 2÷5 = 4÷(4+EC)，结果相同。',
        mistakeType: 'method', level: 'basic'
      },
      {
        id: 'g9q19', type: 'single',
        stem: '【提升】点 P(3, −2) 关于原点中心对称的点的坐标是（　）。',
        options: ['A. (3, 2)', 'B. (−3, 2)', 'C. (−3, −2)', 'D. (2, −3)'],
        answer: 1,
        analysis: '关于原点中心对称时，横纵坐标都变为相反数，即 (x, y) → (−x, −y)。所以 P(3, −2) 的对称点为 (−3, 2)，选B。易错提醒：关于 x 轴对称只变纵坐标符号，关于 y 轴对称只变横坐标符号，三者要区分。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q20', type: 'fill',
        stem: '【提升】二次函数 y = −x² + 2x + 3 的最大值是 ___。',
        answer: ['4'],
        analysis: '因为 a = −1 &lt; 0，抛物线开口向下，顶点处取得最大值。对称轴 x = −b÷(2a) = −2÷(−2) = 1，代入得 y = −1 + 2 + 3 = 4。也可配方：y = −(x−1)² + 4，直接看出最大值为 4。',
        mistakeType: 'calc', level: 'basic'
      },
      {
        id: 'g9q21', type: 'judge',
        stem: '【提升】对于反比例函数 y = k ÷ x，当 k &lt; 0 时，y 随 x 的增大而增大。（　）',
        answer: false,
        analysis: '错误。必须强调“在每个象限内”：k &lt; 0 时图像在第二、第四象限，在每一支上 y 随 x 增大而增大；但跨象限比较不成立。例如取 x₁ = −1 得 y₁ = 6，x₂ = 1 得 y₂ = −6，虽然 x₁ &lt; x₂，却有 y₁ &gt; y₂。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q22', type: 'single',
        stem: '【提升】正六边形的中心角等于（　）。',
        options: ['A. 30°', 'B. 45°', 'C. 60°', 'D. 120°'],
        answer: 2,
        analysis: '正 n 边形的中心角为 360° ÷ n。正六边形 n = 6，中心角 = 360° ÷ 6 = 60°，选C。易错提醒：正六边形每个内角是 120°，与中心角不同，题目问的是中心角。',
        mistakeType: 'concept', level: 'basic'
      },
      {
        id: 'g9q23', type: 'single',
        stem: '【提升】甲、乙两人各自从 A、B 两个路口中随机选择一个通过，两人选择同一路口的概率是（　）。',
        options: ['A. 1/4', 'B. 1/2', 'C. 1/3', 'D. 1/8'],
        answer: 1,
        analysis: '画树状图可知共有 (A,A)、(A,B)、(B,A)、(B,B) 4 种等可能结果，其中两人选择同一路口的是 (A,A)、(B,B) 共 2 种，所以 P = 2 ÷ 4 = 1/2，选B。',
        mistakeType: 'method', level: 'basic'
      },
      {
        id: 'g9q24', type: 'fill',
        stem: '【提升】将点 A(1, 2) 绕原点 O 逆时针旋转 90°，得到的对应点坐标是 ___。',
        answer: ['(-2,1)'],
        analysis: '点 (x, y) 绕原点逆时针旋转 90° 的坐标变化规律是 (x, y) → (−y, x)。所以 (1, 2) → (−2, 1)。也可结合图形验证：OP = OA，且 ∠POP′ = 90°，点落在第二象限。易错提醒：顺时针旋转 90° 的规律是 (x, y) → (y, −x)，方向不能搞反。',
        mistakeType: 'method', level: 'basic'
      },
      {
        id: 'g9q25', type: 'single',
        stem: '【提升】一个几何体的主视图和左视图都是矩形，俯视图是正方形，这个几何体可能是（　）。',
        options: ['A. 圆柱', 'B. 圆锥', 'C. 底面为正方形的长方体', 'D. 球'],
        answer: 2,
        analysis: '底面为正方形的长方体，从正面和左面看都是矩形，从上面看是正方形，符合条件，选C。圆柱的俯视图是圆；圆锥的主视图是三角形；球的三视图都是圆。易错提醒：由三视图还原几何体时，先由俯视图定底面形状。',
        mistakeType: 'reading', level: 'basic'
      },
      {
        id: 'g9q26', type: 'fill',
        stem: '【难题】已知二次函数 y = x² − 4x + m（m 为常数）在 1 ≤ x ≤ 3 范围内的最小值为 −3，则 m = ___。',
        answer: ['1'],
        analysis: '思路点拨：先配方 y = (x−2)² + m − 4，对称轴 x = 2 落在区间 [1, 3] 内，且 a &gt; 0，所以最小值在顶点处取得，为 m − 4。由题意 m − 4 = −3，解得 m = 1。检验：此时 y = (x−2)² − 3，端点 y(1) = −2，y(3) = −2，确实都大于 −3。易错提醒：若对称轴不在给定区间内，就不能用顶点求最值，必须比较端点。',
        mistakeType: 'method', level: 'hard'
      },
      {
        id: 'g9q27', type: 'single',
        stem: '【难题】抛物线 y = x² − 2x − 3 与 x 轴交于 A、B 两点（A 在左），与 y 轴交于点 C，则 △ABC 的面积为（　）。',
        options: ['A. 4', 'B. 6', 'C. 8', 'D. 12'],
        answer: 1,
        analysis: '思路点拨：令 y = 0，得 x² − 2x − 3 = 0，即 (x+1)(x−3) = 0，所以 A(−1, 0)、B(3, 0)，AB = 4。令 x = 0 得 C(0, −3)，点 C 到 x 轴的距离为 3。以 AB 为底，S = (1/2) × 4 × 3 = 6，选B。易错提醒：底边取水平线段 AB 时，高是 C 到 x 轴的距离，即纵坐标的绝对值。',
        mistakeType: 'method', level: 'hard'
      },
      {
        id: 'g9q28', type: 'fill',
        stem: '【难题】在 Rt△ABC 中，∠C = 90°，AC = 8，BC = 6。以点 C 为圆心作圆与斜边 AB 相切，则该圆的半径是 ___。（写成分数）',
        answer: ['24/5'],
        analysis: '思路点拨：圆与 AB 相切，半径等于圆心 C 到直线 AB 的距离，即斜边 AB 上的高。由勾股定理 AB = √(8² + 6²) = 10。利用面积相等：(1/2)·AC·BC = (1/2)·AB·h，所以 h = (8×6) ÷ 10 = 48 ÷ 10 = 24/5。易错提醒：斜边上的高小于任一直角边；也可用“直角三角形斜边上的高等于两直角边乘积除以斜边”直接计算。',
        mistakeType: 'method', level: 'hard'
      },
      {
        id: 'g9q29', type: 'single',
        stem: '【难题】如图，PA、PB 是 ⊙O 的两条切线，A、B 为切点，若 ∠APB = 60°，则 ∠AOB 的度数为（　）。',
        options: ['A. 60°', 'B. 90°', 'C. 120°', 'D. 150°'],
        answer: 2,
        analysis: '思路点拨：由切线性质，OA⊥PA、OB⊥PB，所以 ∠OAP = ∠OBP = 90°。四边形 OAPB 的内角和为 360°，故 ∠AOB = 360° − 90° − 90° − 60° = 120°，选C。易错提醒：也可利用切线长定理，OP 平分 ∠APB 与 ∠AOB，在 Rt△OAP 中 ∠AOP = 60°，所以 ∠AOB = 120°。',
        mistakeType: 'method', level: 'hard'
      },
      {
        id: 'g9q30', type: 'fill',
        stem: '【难题】如图，⊙O 的半径为 10，弦 AB∥CD，AB = 12，CD = 16，且两弦在圆心 O 的同一侧，则 AB 与 CD 两弦之间的距离是 ___。',
        answer: ['2'],
        analysis: '思路点拨：分别作 OM⊥AB、ON⊥CD。由垂径定理，AM = 6，CN = 8。在 Rt△OAM 中，OM = √(10² − 6²) = √64 = 8；在 Rt△OCN 中，ON = √(10² − 8²) = √36 = 6。两弦在圆心同侧，所以距离 = OM − ON = 8 − 6 = 2。易错提醒：若两弦在圆心异侧，距离应为 OM + ON = 14，务必读清“同一侧”这一条件。',
        mistakeType: 'calc', level: 'hard'
      },
      {
        id: 'g9q31', type: 'fill',
        stem: '【难题】如图，在 Rt△ABC 中，∠A = 90°，AB = 6，AC = 8。点 P 从 A 出发沿 AB 向点 B 以每秒 1 个单位长度运动，点 Q 从 C 出发沿 CA 向点 A 以每秒 2 个单位长度运动，两点同时出发，当其中一点到达终点时另一点停止。当 △APQ 与 △ABC 相似时，较小的时间 t = ___ 秒。（写成分数）',
        answer: ['12/5'],
        analysis: '思路点拨：t 秒后 AP = t，AQ = 8 − 2t（Q 从 C 出发），Q 先到 A，故 0 &lt; t ≤ 4。两三角形都有直角 ∠A，相似有两种对应：① AP÷AB = AQ÷AC，即 t÷6 = (8−2t)÷8，得 8t = 48 − 12t，20t = 48，t = 12/5；② AP÷AC = AQ÷AB，即 t÷8 = (8−2t)÷6，得 6t = 64 − 16t，22t = 64，t = 32/11。两者都在范围内，较小的是 12/5。易错提醒：对应关系有两种，必须分类讨论，不能只列一个比例式。',
        mistakeType: 'method', level: 'hard'
      },
      {
        id: 'g9q32', type: 'fill',
        stem: '【难题】直线 y = −x + 4 与双曲线 y = 3 ÷ x 交于 A、B 两点，O 为坐标原点，则 △AOB 的面积是 ___。',
        answer: ['4'],
        analysis: '思路点拨：联立 −x + 4 = 3 ÷ x，两边乘 x 得 −x² + 4x = 3，即 x² − 4x + 3 = 0，解得 x₁ = 1，x₂ = 3，对应交点为 A(1, 3)、B(3, 1)。用坐标求三角形面积：S = (1/2)·|x₁y₂ − x₂y₁| = (1/2)·|1×1 − 3×3| = (1/2) × 8 = 4。易错提醒：解出交点后也可分割图形求面积；两个交点关于直线 y = x 对称。',
        mistakeType: 'method', level: 'hard'
      },
      {
        id: 'g9q33', type: 'fill',
        stem: '【难题】如图，小明站在距地面高 1.5 m 的观测台 A 处，测得旗杆顶端 C 的仰角为 30°，观测台底部 B 到旗杆底部 D 的水平距离为 10√3 m，且 A、B 与 C、D 均在同一竖直平面内，则旗杆 CD 的高度为 ___ m。',
        answer: ['11.5'],
        analysis: '思路点拨：过 A 作水平线交旗杆于 E，则 AE = BD = 10√3，四边形 ABDE 是矩形，ED = AB = 1.5。在 Rt△AEC 中，tan30° = CE ÷ AE，所以 CE = AE·tan30° = 10√3 × (√3/3) = 10。故旗杆高 CD = CE + ED = 10 + 1.5 = 11.5（m）。易错提醒：仰角以水平线 AE 为基准，最后必须加上观测台高度，不能只算 CE。',
        mistakeType: 'method', level: 'hard'
      },
      {
        id: 'g9q34', type: 'single',
        stem: '【难题】不透明袋中有分别标号 1、2、3 的三个完全相同的小球，随机摸出一个后不放回，再随机摸出一个，则两次摸出小球的标号之和为偶数的概率是（　）。',
        options: ['A. 1/3', 'B. 1/2', 'C. 2/3', 'D. 1/6'],
        answer: 0,
        analysis: '思路点拨：画树状图（不放回），共有 (1,2)、(1,3)、(2,1)、(2,3)、(3,1)、(3,2) 共 6 种等可能结果。标号之和为偶数的只有 (1,3)、(3,1) 两种（同为奇数），所以 P = 2 ÷ 6 = 1/3，选A。易错提醒：“不放回”时第二次只有 2 个球可选；两个偶数之和为偶数，但本题只有一个偶数，无法同偶。',
        mistakeType: 'method', level: 'hard'
      }
    ]
  }
]);
