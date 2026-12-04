window.ADD_CHAPTERS('junior', 'j-math', [
  {
    id: 'g8', name: '八年级数学', grade: '人教版·八年级上下册',
    desc: '三角形 · 全等三角形 · 轴对称 · 整式乘法与因式分解 · 分式 · 二次根式 · 勾股定理 · 平行四边形 · 一次函数 · 数据分析',
    knowledge: [
      {
        id: 'g8k1',
        title: '1. 三角形',
        html: '<p><b>三角形的三边关系</b>：三角形任意两边之和大于第三边，任意两边之差小于第三边，即 |a−b| &lt; c &lt; a + b。判断三条线段能否组成三角形，只需检验两条较短边之和是否大于最长边。三角形按角分为锐角三角形、直角三角形和钝角三角形，按边分为不等边三角形和等腰三角形（等边三角形是特殊的等腰三角形）。</p><div class="formula">内角和定理：∠A + ∠B + ∠C = 180°<br>外角性质：三角形的一个外角等于与它不相邻的两个内角之和<br>外角大于任何一个与它不相邻的内角<br>外角和：任意三角形的外角和等于 360°<br>三边关系：|a−b| &lt; c &lt; a + b</div><ol><li><b>三角形的高</b>：从顶点向对边所在直线作垂线，顶点与垂足之间的线段叫高。锐角三角形三条高都在内部；直角三角形两条直角边互为高；钝角三角形有两条高落在边的延长线上；</li><li><b>中线</b>：连接顶点与对边中点的线段叫中线，三条中线交于重心，每条中线把三角形分成面积相等的两部分；</li><li><b>角平分线</b>：平分内角的线段叫角平分线，三条角平分线交于内心，内心到三边的距离相等；</li><li><b>稳定性</b>：三角形具有稳定性，四边形不具有稳定性，这是三角形独有的重要性质，在生活中应用广泛。</li></ol><p>例题一：三角形三个内角之比为 1∶2∶3，则三个角分别为 30°、60°、90°，是直角三角形。例题二：△ABC 中 ∠A = 50°，∠B = 60°，则 ∠C = 180° − 50° − 60° = <b>70°</b>，与 ∠C 相邻的外角 = 50° + 60° = <b>110°</b>，也可用 180° − 70° = 110° 计算。</p><div class="tip-box"><b>易错点：</b>判断能否构成三角形时只检验一组“两边之和大于第三边”不够，应检验两短边之和；钝角三角形的高可能落在外部；“外角大于任何不相邻内角”与“外角等于两不相邻内角之和”要区分使用；等腰三角形中“腰”与“底”不确定时必须分类讨论。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：三角形内角和定理</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">∠A + ∠B + ∠C = 180°</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：三边关系要牢记</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">|a−b| &lt; c &lt; a + b</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：外角等于不相邻两内角和</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">∠外 = ∠A + ∠B</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：求角常用方程思想</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">50° + 60° + 70° = 180°</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g8k2',
        title: '2. 全等三角形',
        html: '<p><b>全等三角形</b>：能够完全重合的两个三角形叫全等三角形，记作 △ABC ≌ △DEF，读作“△ABC 全等于 △DEF”。互相重合的顶点叫对应顶点，互相重合的边叫对应边，互相重合的角叫对应角。全等三角形的对应边相等、对应角相等，其周长和面积也相等。</p><div class="formula">判定1（SSS）：三边分别相等的两个三角形全等<br>判定2（SAS）：两边及其夹角分别相等的两个三角形全等<br>判定3（ASA）：两角及其夹边分别相等的两个三角形全等<br>判定4（AAS）：两角及其中一个角的对边分别相等的两个三角形全等<br>判定5（HL）：斜边和一条直角边分别相等的两个直角三角形全等</div><ol><li><b>找对应关系</b>：书写全等式时对应顶点必须写在对应位置，如 △ABC ≌ △DEF 表示 A↔D、B↔E、C↔F，据此可准确找出对应边 AB↔DE、BC↔EF；</li><li><b>证明书写格式</b>：先列出三个条件（已知、公共边、中点或平行推得的角），再注明判定方法，最后写出全等结论；</li><li><b>角的两条推导途径</b>：由平行线可得内错角、同位角相等；由等边对等角或同角的余角、补角相等也可得到所需角；</li><li><b>常用辅助线</b>：连接公共边、延长线段构造对顶角、作平行线转移角，都是证明全等的常规手段。</li></ol><p>例题：在 △ABC 中，AB = AC，D 为 BC 中点。因为 AB = AC，BD = CD（中点定义），AD = AD（公共边），所以 △ABD ≌ △ACD（SSS），从而 ∠B = ∠C，这正是等腰三角形“等边对等角”的证明思路。</p><div class="tip-box"><b>易错点：</b>“两边及其中一边的对角（SSA）”不能判定全等；HL 只适用于直角三角形，必须先说明是直角三角形；证明时把对应顶点写错位置会导致对应边错位；把“对应角相等”误当成判定条件；公共边常被漏写。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：先找对应顶点与对应边</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">△ABC ≌ △DEF：A↔D，B↔E，C↔F</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：三边对应相等 → SSS</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">AB=DE，BC=EF，AC=DF</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：两边及夹角 → SAS</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">夹角必须是两边的公共角</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：直角三角形可用 HL</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">斜边 + 一条直角边</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g8k3',
        title: '3. 轴对称',
        html: '<p><b>轴对称</b>：把一个图形沿某条直线折叠，如果直线两旁的部分能够完全重合，这个图形叫轴对称图形，这条直线叫对称轴。两个图形成轴对称时，对称轴是任何一对对应点所连线段的垂直平分线。轴对称不改变图形的形状和大小，对应线段相等、对应角相等。</p><div class="formula">线段垂直平分线性质：垂直平分线上的点到线段两端距离相等<br>逆定理：到线段两端距离相等的点在线段的垂直平分线上<br>等腰三角形：等边对等角，∠B = ∠C = (180° − ∠A)/2<br>三线合一：顶角平分线、底边上的中线、底边上的高互相重合<br>等边三角形：三边相等，三内角都等于 60°<br>直角三角形中，30° 角所对的直角边等于斜边的一半</div><ol><li><b>等腰三角形的判定</b>：如果一个三角形有两个角相等，那么这两个角所对的边也相等（等角对等边）；</li><li><b>对称轴条数</b>：等腰三角形有 1 条对称轴，等边三角形有 3 条对称轴，线段有 2 条对称轴，角有 1 条对称轴；</li><li><b>坐标中的对称</b>：点 (x, y) 关于 x 轴对称的点为 (x, −y)，关于 y 轴对称的点为 (−x, y)，关于原点对称的点为 (−x, −y)；</li><li><b>最短路径问题</b>：在直线上找一点使到两定点距离之和最小，常作其中一个点关于直线的对称点，转化后用“两点之间线段最短”解决。</li></ol><p>例题：等腰三角形的两边长分别为 5 和 2，求周长。若腰为 5，则三边为 5、5、2，满足三边关系，周长 = 12；若腰为 2，则三边为 2、2、5，因为 2 + 2 &lt; 5 不能构成三角形，舍去。所以周长只能是 <b>12</b>。</p><div class="tip-box"><b>易错点：</b>“三线合一”必须以等腰三角形为前提，且必须是顶角平分线、底边中线、底边高三线合一；等腰三角形只给两边时必须分类讨论并检验三边关系；点关于坐标轴对称时容易把横纵坐标搞反；对称轴是直线而不是线段。</div>'
      },
      {
        id: 'g8k4',
        title: '4. 整式的乘法与因式分解',
        html: '<p><b>幂的运算</b>是整式乘法的基础：同底数幂相乘底数不变、指数相加；幂的乘方底数不变、指数相乘；积的乘方等于把积的每个因式分别乘方再相乘。整式乘法包括单项式乘单项式、单项式乘多项式、多项式乘多项式，多项式相乘要不重不漏地逐项相乘再合并同类项。</p><div class="formula">同底数幂相乘：aᵐ · aⁿ = aᵐ⁺ⁿ<br>幂的乘方：(aᵐ)ⁿ = aᵐⁿ<br>积的乘方：(ab)ⁿ = aⁿbⁿ<br>同底数幂相除：aᵐ ÷ aⁿ = aᵐ⁻ⁿ（a ≠ 0）<br>平方差公式：(a + b)(a − b) = a² − b²<br>完全平方公式：(a ± b)² = a² ± 2ab + b²<br>因式分解常用方法：提公因式法、公式法、分组分解法、十字相乘法</div><ol><li><b>平方差公式</b>：两项之和乘两项之差等于这两项的平方差，例如 (2x + 3)(2x − 3) = (2x)² − 3² = <b>4x² − 9</b>；</li><li><b>完全平方公式</b>：(a + b)² = a² + 2ab + b²，(a − b)² = a² − 2ab + b²，中间项 2ab 绝对不能漏；</li><li><b>因式分解步骤</b>：先观察有无公因式，有则先提公因式；再观察是否符合平方差或完全平方公式；多项式项数较多时考虑分组分解；</li><li><b>分解要彻底</b>：每个因式都必须分解到在有理数范围内不能再分为止，如 x³ − 4x = x(x² − 4) = x(x − 2)(x + 2)。</li></ol><p>例题一：分解 x² − 6x + 9，这是完全平方式，结果为 (x − 3)²。例题二：已知 x + y = 5，xy = 3，则 x² + y² = (x + y)² − 2xy = 25 − 6 = <b>19</b>，这里用到了完全平方公式的变形。</p><div class="tip-box"><b>易错点：</b>(a + b)² ≠ a² + b²，漏掉中间项 2ab 是最常见错误；−(a − b)² 展开时整体符号容易出错；因式分解与整式乘法是互逆过程，不要混用；提公因式时系数取最大公约数、字母取最低次幂；分解后要检查每个因式是否还能继续分解。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：先提公因式</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">x³ − 4x = x(x² − 4)</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：再用平方差公式</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">x² − 4 = (x−2)(x+2)</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：完全平方公式别漏项</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">(a+b)² = a² + 2ab + b²</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：分解要彻底</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">x³ − 4x = x(x−2)(x+2)</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g8k5',
        title: '5. 分式',
        html: '<p><b>分式</b>：形如 A/B（A、B 都是整式，且 B 中含有字母）的式子叫分式。分式有意义的条件是分母不等于 0；分式的值为 0 的条件是分子等于 0 且分母不等于 0，二者缺一不可。分母为 0 时式子在实数范围内无意义，这是分式与整式最关键的区别。</p><div class="formula">基本性质：A/B = (A·C)/(B·C)，A/B = (A÷C)/(B÷C)（C ≠ 0）<br>乘除法：A/B · C/D = AC/BD；A/B ÷ C/D = A/B · D/C<br>同分母加减：A/C ± B/C = (A ± B)/C<br>异分母加减：先通分，再按同分母加减<br>分式方程：去分母化为整式方程，求出解后<b>必须验根</b></div><ol><li><b>约分与通分</b>：约分要约去分子分母的公因式，结果化为最简分式；通分要先确定各分母的最简公分母，各项同乘适当的因式；</li><li><b>分式的乘除混合运算</b>：先把除法转化为乘法，再把分子分母中的多项式因式分解，最后约分；</li><li><b>分式化简求值</b>：先化简再代入，代入的数值必须使原式及化简过程中的所有分母、除数都不为 0；</li><li><b>分式方程与增根</b>：去分母时两边同乘最简公分母，可能产生使最简公分母为 0 的根，这个根叫增根，必须舍去。</li></ol><p>例题：解方程 1/(x − 2) = 3/x。两边同乘 x(x − 2) 得 x = 3(x − 2)，去括号得 x = 3x − 6，移项得 2x = 6，解得 x = <b>3</b>。检验：x = 3 时各分母均不为 0，所以 x = 3 是原方程的解。</p><div class="tip-box"><b>易错点：</b>忽略分母不为 0 的限制条件；分式方程解完不验根；通分时漏乘不含分母的项；约分时把加减关系错误约掉（如把 (x + 2)/(x) 中的 x 直接约去）；把“分式值为 0”误认为只需分子为 0。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：分式有意义 → 分母≠0</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">A/B 中 B ≠ 0</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：先因式分解再约分</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">(x²−4)/(x−2) = x+2</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：异分母先通分</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">找最简公分母，各项同乘</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：分式方程必须验根</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">使公分母为 0 的根是增根</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g8k6',
        title: '6. 二次根式',
        html: '<p><b>二次根式</b>：形如 √a（a ≥ 0）的式子叫二次根式，其中 a 叫被开方数。二次根式有意义的条件是被开方数大于或等于 0；若被开方数是含字母的式子，则要先解不等式确定字母的取值范围。二次根式具有双重非负性：√a ≥ 0 且 a ≥ 0。</p><div class="formula">(√a)² = a（a ≥ 0）<br>√(a²) = |a| = a（a ≥ 0），= −a（a &lt; 0）<br>√(ab) = √a · √b（a ≥ 0，b ≥ 0）<br>√(a/b) = √a / √b（a ≥ 0，b &gt; 0）<br>最简二次根式：被开方数不含分母，也不含能开得尽方的因数或因式</div><ol><li><b>化简二次根式</b>：把被开方数分解成完全平方数与非完全平方数的乘积，再把完全平方数开出来，如 √8 = √(4 × 2) = <b>2√2</b>；</li><li><b>同类二次根式</b>：化成最简二次根式后被开方数相同的二次根式叫同类二次根式，只有同类二次根式才能合并；</li><li><b>加减运算</b>：先把各项化为最简二次根式，再合并同类二次根式，如 √12 − √3 = 2√3 − √3 = <b>√3</b>；</li><li><b>分母有理化</b>：利用平方差公式，把分母中的根号化去，如 1/(√2 − 1) = (√2 + 1)/[(√2)² − 1] = √2 + 1。</li></ol><p>例题：计算 √(3 − π)²。因为 π ≈ 3.14 &gt; 3，所以 3 − π &lt; 0，根据 √(a²) = |a| 得原式 = |3 − π| = <b>π − 3</b>。这道题的关键是判断被开方数中底数的正负，不能想当然地直接去掉根号。</p><div class="tip-box"><b>易错点：</b>√(a²) = |a| 而不是 a，必须先判断 a 的正负；(√a)² 与 √(a²) 意义不同；被开方数必须非负，含字母时要先求取值范围；两个二次根式相加前必须先化为最简；分母有理化时分子分母要同乘同一个式子。</div>'
      },
      {
        id: 'g8k7',
        title: '7. 勾股定理',
        html: '<p><b>勾股定理</b>：直角三角形两条直角边的平方和等于斜边的平方。若直角三角形的两条直角边为 a、b，斜边为 c，则 a² + b² = c²。勾股定理揭示了直角三角形三边之间的数量关系，已知其中任意两边就能求出第三边，是几何计算的重要工具。</p><div class="formula">勾股定理：a² + b² = c²（c 为斜边）<br>求直角边：a = √(c² − b²)，b = √(c² − a²)<br>勾股定理逆定理：若 a² + b² = c²，则以 a、b、c 为边的三角形是直角三角形，c 为斜边<br>常见勾股数：3，4，5；5，12，13；6，8，10；7，24，25；8，15，17<br>含 30° 角的直角三角形：三边比为 1∶√3∶2；等腰直角三角形：三边比为 1∶1∶√2</div><ol><li><b>确定斜边</b>：斜边是直角所对的边，也是三边中最长的一条。使用逆定理时必须先计算较小两边的平方和，再与最大边的平方比较；</li><li><b>实际应用</b>：将实际问题（如梯子滑动、旗杆折断、最短路径）抽象为直角三角形，再用勾股定理列方程求解；</li><li><b>折叠问题</b>：折叠前后对应边、对应角相等，常设未知数表示某条线段，再在直角三角形中用勾股定理列方程；</li><li><b>最短路径</b>：求立体图形表面上两点间的最短距离，要把侧面展开成平面图形，用“两点之间线段最短”结合勾股定理计算。</li></ol><p>例题：长方形 ABCD 中 AB = 8，BC = 10，沿对角线 AC 折叠使点 B 落在点 E，CE 交 AD 于点 F。由折叠得 AE = 8，CE = 10，∠AEC = 90°，可证 △AEF ≌ △CDF，得 AF = CF。设 AF = x，则 FD = 10 − x，在 Rt△CDF 中有 x² = 8² + (10 − x)²，解得 x = <b>41/5</b>。</p><div class="tip-box"><b>易错点：</b>分不清斜边而错误套用公式；使用逆定理时未先找最大边；把 a² + b² = c² 写成 a + b = c；折叠问题中忘记利用“折叠前后图形全等”得到的相等关系；开方时忽略线段长度取正值；含 30° 角的直角三角形中斜边是短直角边的 2 倍，别弄反。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：认准斜边 c</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">斜边是直角所对的边，最长</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：勾股定理求边</div><div style="font-size:28px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">a² + b² = c²</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：逆定理判定直角</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">3² + 4² = 5² → 直角三角形</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：折叠题设未知数列方程</div><div style="font-size:24px;color:#059669;font-weight:700;text-align:center;margin-top:8px">x² = 8² + (10−x)²</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g8k8',
        title: '8. 平行四边形',
        html: '<p><b>平行四边形</b>：两组对边分别平行的四边形叫平行四边形。它有很强的对称性——对角线互相平分，是中心对称图形，对称中心就是两条对角线的交点。矩形、菱形、正方形都是特殊的平行四边形，它们既具有平行四边形的所有性质，又有各自特有的性质。</p><div class="formula">平行四边形性质：对边平行且相等，对角相等，邻角互补，对角线互相平分<br>面积公式：S = 底 × 高<br>判定：两组对边分别平行 / 两组对边分别相等 / 一组对边平行且相等 / 两组对角分别相等 / 对角线互相平分<br>矩形：四个角都是直角，对角线相等，S = 长 × 宽<br>菱形：四边相等，对角线互相垂直且平分每组对角，S = 对角线乘积 ÷ 2<br>正方形：兼具矩形与菱形的一切性质<br>三角形中位线：平行于第三边且等于第三边的一半</div><ol><li><b>性质的使用</b>：由平行四边形可得对边相等、对角相等、对角线互相平分，常用于证明线段相等或角相等；</li><li><b>判定的选择</b>：证明一个四边形是平行四边形，要根据已知条件灵活选择判定方法，“一组对边平行且相等”是常用且简洁的判定；</li><li><b>特殊平行四边形</b>：对角线相等的平行四边形是矩形；对角线互相垂直的平行四边形是菱形；既是矩形又是菱形的四边形是正方形；</li><li><b>中位线定理</b>：连接三角形两边中点的线段平行于第三边且等于第三边的一半，常用于证明平行与倍分关系。</li></ol><p>例题：平行四边形 ABCD 的对角线交于点 O，已知 AC = 8，BD = 6，AB = 5。因为 AO = 4，BO = 3，而 4² + 3² = 25 = 5²，由勾股定理逆定理得 AC ⊥ BD，所以这个平行四边形是菱形，面积 S = AC × BD ÷ 2 = 8 × 6 ÷ 2 = <b>24</b>。</p><div class="tip-box"><b>易错点：</b>平行四边形邻角互补而不是相等；“对角线相等的四边形是矩形”是错的，必须加“平行四边形”前提；“一组对边平行、另一组对边相等”不能判定平行四边形；菱形面积是对角线乘积的一半，别忘除以 2；中位线定理中的“一半”容易漏掉。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：平行四边形对边平行且相等</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">AB ∥ CD，AB = CD</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：对角线互相平分</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">AO = CO，BO = DO</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：邻角互补，对角相等</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">∠A + ∠B = 180°</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：菱形面积公式</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">S = 对角线之积 ÷ 2</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g8k9',
        title: '9. 一次函数',
        html: '<p><b>函数</b>：在一个变化过程中，如果有两个变量 x 和 y，并且对于 x 的每一个确定的值，y 都有唯一确定的值与之对应，那么 y 是 x 的函数，x 是自变量。形如 y = kx + b（k、b 是常数，k ≠ 0）的函数叫一次函数；当 b = 0 时，y = kx 叫正比例函数，正比例函数是一次函数的特殊情况。</p><div class="formula">一次函数：y = kx + b（k ≠ 0）<br>k &gt; 0 时，y 随 x 增大而增大，图像从左向右上升<br>k &lt; 0 时，y 随 x 增大而减小，图像从左向右下降<br>b &gt; 0 时图像交 y 轴正半轴；b &lt; 0 时交 y 轴负半轴<br>与 y 轴交点：(0，b)；与 x 轴交点：(−b/k，0)<br>待定系数法：设 y = kx + b，代入两点坐标解方程组求 k、b</div><ol><li><b>图像与性质</b>：一次函数的图像是一条直线，画图像时取两点即可，通常取与两坐标轴的交点；k 决定增减性和倾斜方向，b 决定直线与 y 轴的交点位置；</li><li><b>待定系数法</b>：已知函数图像经过两个点，设出解析式 y = kx + b，把两点坐标代入得到关于 k、b 的二元一次方程组，解出即可；</li><li><b>与方程、不等式的关系</b>：求 y = kx + b 与 x 轴交点即解方程 kx + b = 0；求 kx + b &gt; 0 的解集就是看图像在 x 轴上方时对应的 x 范围；</li><li><b>实际应用</b>：行程问题、销售利润问题、水费电费阶梯收费问题常建立一次函数模型，要注意自变量的实际取值范围。</li></ol><p>例题：求经过点 (1, 3) 和 (−1, −1) 的一次函数解析式。设 y = kx + b，代入得 k + b = 3，−k + b = −1，两式相加得 2b = 2，b = 1，代回得 k = 2，所以解析式为 <b>y = 2x + 1</b>。</p><div class="tip-box"><b>易错点：</b>k ≠ 0 这个条件不能漏，否则就不是一次函数；增减性只由 k 决定，与 b 无关；与 y 轴交点是 (0, b) 而不是 (b, 0)；待定系数法代入坐标时横纵坐标别颠倒；实际问题中自变量的取值范围要符合实际意义。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：一次函数标准形式</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">y = kx + b（k ≠ 0）</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：k 决定增减性</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">k &gt; 0 上升；k &lt; 0 下降</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：b 决定与 y 轴交点</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">交点是 (0，b)</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：待定系数法求解析式</div><div style="font-size:24px;color:#059669;font-weight:700;text-align:center;margin-top:8px">代入两点 → 解方程组</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g8k10',
        title: '10. 数据的分析',
        html: '<p><b>数据的分析</b>主要研究一组数据的集中趋势和波动程度。集中趋势用平均数、中位数、众数刻画，波动程度用极差和方差刻画。平均数反映数据的平均水平，对极端值比较敏感；中位数反映数据的中间位置，不受极端值影响；众数反映出现次数最多的数据，可能不止一个。</p><div class="formula">平均数：x̄ = (x₁ + x₂ + … + xₙ)/n<br>加权平均数：x̄ = (x₁f₁ + x₂f₂ + … + xₖfₖ)/(f₁ + f₂ + … + fₖ)<br>中位数：把 n 个数据从小到大排列，n 为奇数时取第 (n+1)/2 个，n 为偶数时取中间两个数的平均数<br>众数：一组数据中出现次数最多的数据<br>极差：最大值 − 最小值<br>方差：s² = [(x₁−x̄)² + (x₂−x̄)² + … + (xₙ−x̄)²]/n<br>标准差：s = √(s²)</div><ol><li><b>求中位数的步骤</b>：先把所有数据从小到大（或从大到小）排列，再根据数据总个数的奇偶性确定取哪一个，偶数个时必须取中间两个数的平均值；</li><li><b>方差的意义</b>：方差越大，说明数据的波动越大、越不稳定；方差越小，说明数据越集中、越稳定，常用于比较两组数据的稳定性；</li><li><b>加权平均数</b>：当各数据的重要程度不同时，用加权平均数，权数之和等于总频数，计算时不要把权数漏乘；</li><li><b>统计图表的选择</b>：条形统计图便于比较数量，折线统计图便于看变化趋势，扇形统计图便于看所占百分比。</li></ol><p>例题：求数据 1、2、3、4、5 的平均数与方差。平均数 x̄ = (1+2+3+4+5)/5 = <b>3</b>；方差 s² = [(1−3)² + (2−3)² + (3−3)² + (4−3)² + (5−3)²]/5 = (4+1+0+1+4)/5 = <b>2</b>。</p><div class="tip-box"><b>易错点：</b>求中位数前必须先排序；数据个数为偶数时中位数是中间两个数的平均数而不是其中某一个；众数可能不止一个，也可能没有；方差公式中除以的是数据总个数 n，不是 n−1；平均数受极端值影响较大，遇到极端值时要结合中位数分析。</div>'
      }
    ],
    questions: [
      {
        id: 'g8q1',
        type: 'single',
        stem: '下列长度的三条线段能组成三角形的是（　）。',
        options: ['A. 2，3，5', 'B. 3，4，5', 'C. 1，2，4', 'D. 5，5，10'],
        answer: 1,
        analysis: '思路点拨：三角形任意两边之和必须大于第三边，只需检验两短边之和。A 中 2 + 3 = 5，不能；B 中 3 + 4 = 7 &gt; 5，能；C 中 1 + 2 = 3 &lt; 4，不能；D 中 5 + 5 = 10，不能，选B。易错提醒：当两短边之和等于最长边时，三条线段共线，不能构成三角形。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q2',
        type: 'fill',
        stem: '三角形三个内角的度数比为 1∶2∶3，则最大内角等于 ___°。',
        answer: ['90'],
        analysis: '思路点拨：三角形内角和为 180°，三份共 1 + 2 + 3 = 6 份，每份 180° ÷ 6 = 30°，最大角为 3 × 30° = 90°。易错提醒：是按比例分配 180°，不是把 180° 平均分成三份。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q3',
        type: 'single',
        stem: '已知两个三角形的两条边及其夹角对应相等，判定这两个三角形全等的依据是（　）。',
        options: ['A. SSS', 'B. SAS', 'C. ASA', 'D. HL'],
        answer: 1,
        analysis: '思路点拨：两边及其夹角对应相等，符合“边角边”，即 SAS，选B。易错提醒：若相等的角不是两边的夹角（SSA），则不能判定全等；HL 只适用于直角三角形。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q4',
        type: 'fill',
        stem: '计算：a³ · a² = ___。（用含 a 的式子表示）',
        answer: ['a^5'],
        analysis: '思路点拨：同底数幂相乘，底数不变、指数相加，所以 a³ · a² = a³⁺² = a⁵。易错提醒：不要误把指数相乘得 a⁶，也不要把底数相乘。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q5',
        type: 'judge',
        stem: '判断：分式 (x − 1)/(x − 2) 在 x = 2 时无意义。（　）',
        answer: true,
        analysis: '思路点拨：分式有意义的条件是分母不等于 0。当 x = 2 时，分母 x − 2 = 0，分式无意义，所以说法正确。易错提醒：此时分子 x − 1 = 1 并不影响判断，分母为 0 才是关键。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q6',
        type: 'single',
        stem: '下列二次根式的化简结果正确的是（　）。',
        options: ['A. √8 = 2√2', 'B. √8 = 4√2', 'C. √8 = 2', 'D. √8 = 8 ÷ 2'],
        answer: 0,
        analysis: '思路点拨：√8 = √(4 × 2) = √4 × √2 = 2√2，选A。易错提醒：化简时要把被开方数中的完全平方数开出来，4 开方得 2 而不是 4；也不能把根号当成除法运算。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q7',
        type: 'fill',
        stem: '直角三角形的两条直角边长分别为 3 和 4，则斜边长为 ___。',
        answer: ['5'],
        analysis: '思路点拨：由勾股定理，斜边 c = √(3² + 4²) = √(9 + 16) = √25 = 5。易错提醒：3、4、5 是一组常见勾股数，要熟记；斜边是直角所对的边，也是最长边。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q8',
        type: 'single',
        stem: '平行四边形 ABCD 中，∠A = 60°，则 ∠B 的度数为（　）。',
        options: ['A. 60°', 'B. 120°', 'C. 30°', 'D. 150°'],
        answer: 1,
        analysis: '思路点拨：平行四边形的邻角互补，所以 ∠B = 180° − ∠A = 180° − 60° = 120°，选B。易错提醒：平行四边形的对角相等、邻角互补，不要把邻角当成相等角。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q9',
        type: 'single',
        stem: '一次函数 y = 2x + 1 的图像与 y 轴交点的坐标是（　）。',
        options: ['A. (0，1)', 'B. (1，0)', 'C. (0，2)', 'D. (2，0)'],
        answer: 0,
        analysis: '思路点拨：与 y 轴交点处横坐标 x = 0，代入得 y = 2 × 0 + 1 = 1，所以交点为 (0, 1)，选A。易错提醒：y 轴上的点横坐标为 0，x 轴上的点纵坐标为 0，两者不要弄反。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q10',
        type: 'fill',
        stem: '数据 2，3，3，4，5 的中位数是 ___。',
        answer: ['3'],
        analysis: '思路点拨：数据已按从小到大排列，共 5 个（奇数个），中位数是第 (5+1)/2 = 3 个数，即 3。易错提醒：求中位数前一定要先排序；若数据个数为偶数，要取中间两个数的平均数。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q11',
        type: 'single',
        stem: '三角形的一个外角等于与它不相邻的两个内角之和。若某三角形的一个外角为 110°，与它不相邻的一个内角为 40°，则另一个不相邻的内角为（　）。',
        options: ['A. 40°', 'B. 60°', 'C. 70°', 'D. 110°'],
        answer: 2,
        analysis: '思路点拨：由外角性质，另一个不相邻内角 = 110° − 40° = 70°，选C。易错提醒：外角是与它相邻内角的补角，计算时要用外角减去已知的那个不相邻内角，不能用 180° 去减。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q12',
        type: 'fill',
        stem: '等腰三角形的顶角为 100°，则它的一个底角为 ___°。',
        answer: ['40'],
        analysis: '思路点拨：等腰三角形两底角相等，由内角和定理得底角 = (180° − 100°) ÷ 2 = 40°。易错提醒：顶角是两个腰的夹角，若误把 100° 当成底角，会出现 180° − 2 × 100° &lt; 0 的错误。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q13',
        type: 'single',
        stem: '已知 △ABC ≌ △DEF，且 A 与 D、B 与 E 是对应顶点，则与边 BC 对应的边是（　）。',
        options: ['A. DE', 'B. EF', 'C. DF', 'D. AC'],
        answer: 1,
        analysis: '思路点拨：由全等式 △ABC ≌ △DEF 知对应关系为 A↔D、B↔E、C↔F，所以 BC 对应 EF，选B。易错提醒：全等式的书写顺序决定对应关系，读图或写结论时必须按对应顶点的顺序排列。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q14',
        type: 'fill',
        stem: '等腰三角形 ABC 中，AB = AC = 10，BC = 12，AD 是 BC 边上的中线，则 AD = ___。',
        answer: ['8'],
        analysis: '思路点拨：由等腰三角形“三线合一”，AD ⊥ BC 且 BD = BC/2 = 6。在 Rt△ABD 中，AD = √(AB² − BD²) = √(10² − 6²) = √64 = 8。易错提醒：中线、高、角平分线三线合一的前提是等腰三角形且底边上的中线。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g8q15',
        type: 'single',
        stem: '计算 (2x + 3)(2x − 3) 的结果是（　）。',
        options: ['A. 4x² − 9', 'B. 4x² + 9', 'C. 2x² − 9', 'D. 4x² − 6x + 9'],
        answer: 0,
        analysis: '思路点拨：由平方差公式 (a + b)(a − b) = a² − b²，得 (2x + 3)(2x − 3) = (2x)² − 3² = 4x² − 9，选A。易错提醒：2x 是一个整体，平方时要连系数一起平方得 4x²；结果中间没有一次项。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q16',
        type: 'fill',
        stem: '因式分解：x² − 6x + 9 = ___。（写成完全平方的形式）',
        answer: ['(x-3)^2'],
        analysis: '思路点拨：x² − 6x + 9 符合完全平方式 a² − 2ab + b²，其中 a = x，b = 3，因为 2ab = 2 · x · 3 = 6x，所以 x² − 6x + 9 = (x − 3)²。易错提醒：中间项是一次项 −6x 时，括号里应为 −3 而不是 +3。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q17',
        type: 'single',
        stem: '化简分式 (x² − 4)/(x − 2)（x ≠ 2）的结果是（　）。',
        options: ['A. x − 2', 'B. x + 2', 'C. x² + 4', 'D. (x + 2)/(x − 2)'],
        answer: 1,
        analysis: '思路点拨：先把分子因式分解，x² − 4 = (x + 2)(x − 2)，所以原式 = (x + 2)(x − 2)/(x − 2) = x + 2，选B。易错提醒：约分的前提是先分解因式，不能直接把 x² 与 x 约去。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q18',
        type: 'fill',
        stem: '计算：√12 − √3 = ___。（结果化为最简二次根式）',
        answer: ['√3'],
        analysis: '思路点拨：√12 = √(4 × 3) = 2√3，所以 √12 − √3 = 2√3 − √3 = √3。易错提醒：只有同类二次根式（化为最简后被开方数相同）才能合并，合并时只合并系数，被开方数不变。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q19',
        type: 'single',
        stem: '下列长度的三条线段能构成直角三角形的是（　）。',
        options: ['A. 2，3，4', 'B. 5，12，13', 'C. 4，5，6', 'D. 1，1，2'],
        answer: 1,
        analysis: '思路点拨：由勾股定理逆定理，先找最大边再检验。B 中 5² + 12² = 25 + 144 = 169 = 13²，能构成直角三角形，选B。A 中 4 + 9 = 13 ≠ 16；C 中 16 + 25 = 41 ≠ 36；D 中 1 + 1 = 2 ≠ 4，且 1 + 1 = 2 连三角形都构不成。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q20',
        type: 'fill',
        stem: '平行四边形的周长是 36，其中一边长为 8，则与它相邻的另一边长为 ___。',
        answer: ['10'],
        analysis: '思路点拨：平行四边形对边相等，周长等于相邻两边之和的 2 倍，所以相邻两边之和 = 36 ÷ 2 = 18，另一边 = 18 − 8 = 10。易错提醒：不要直接用 36 − 8 求另一边。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q21',
        type: 'single',
        stem: '关于一次函数 y = −3x + 2，下列说法正确的是（　）。',
        options: ['A. y 随 x 增大而增大', 'B. y 随 x 增大而减小', 'C. 图像与 x 轴平行', 'D. 图像经过原点'],
        answer: 1,
        analysis: '思路点拨：因为 k = −3 &lt; 0，所以 y 随 x 增大而减小，图像从左向右下降，选B。易错提醒：增减性只由 k 的符号决定，与 b 无关；b = 2 ≠ 0，图像不经过原点。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q22',
        type: 'fill',
        stem: '一组数据 3，5，7，9 的平均数是 ___。',
        answer: ['6'],
        analysis: '思路点拨：平均数 = (3 + 5 + 7 + 9) ÷ 4 = 24 ÷ 4 = 6。易错提醒：平均数是所有数据之和除以数据的个数，这里的个数是 4。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g8q23',
        type: 'single',
        stem: '点 P(3，−2) 关于 x 轴对称的点的坐标是（　）。',
        options: ['A. (3，2)', 'B. (−3，−2)', 'C. (−3，2)', 'D. (3，−2)'],
        answer: 0,
        analysis: '思路点拨：关于 x 轴对称时，横坐标不变，纵坐标变为相反数，所以对称点为 (3, 2)，选A。易错提醒：关于 y 轴对称才是横坐标变相反数；关于原点对称则两个坐标都变号。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g8q24',
        type: 'single',
        stem: '【难题】如图，在 △ABC 中，AB = AC，D 是 BC 的中点，连接 AD。求证 △ABD ≌ △ACD 时，最直接可用的判定方法是（　）。',
        options: ['A. SSS', 'B. SAS', 'C. ASA', 'D. HL'],
        answer: 0,
        analysis: '思路点拨：AB = AC（已知），BD = CD（D 为 BC 中点），AD = AD（公共边），三条边分别对应相等，所以用 SSS 判定，选A。易错提醒：若用 SAS 则需要夹角 ∠BAD = ∠CAD，而这正是全等之后才能得到的结论，不能循环论证。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q25',
        type: 'fill',
        stem: '【难题】因式分解：x³ − 4x = ___。（分解到不能再分为止）',
        answer: ['x(x-2)(x+2)'],
        analysis: '思路点拨：先提公因式 x，得 x(x² − 4)；再用平方差公式把 x² − 4 分解为 (x − 2)(x + 2)，所以结果为 x(x − 2)(x + 2)。易错提醒：因式分解必须彻底，只写到 x(x² − 4) 不算完成；提公因式时不要漏掉系数 1 的情况。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q26',
        type: 'fill',
        stem: '【难题】先化简 (1 − 1/(x − 1)) ÷ (x − 2)/(x² − 1)，再取 x = 3 代入求值，结果为 ___。',
        answer: ['4'],
        analysis: '思路点拨：括号内 1 − 1/(x − 1) = (x − 2)/(x − 1)；除以 (x − 2)/(x² − 1) 等于乘以 (x² − 1)/(x − 2) = (x − 1)(x + 1)/(x − 2)。约分后得 x + 1。代入 x = 3 得 3 + 1 = 4。易错提醒：原式要求 x ≠ 1、2、−1；做除法时要把除式的分子分母颠倒。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q27',
        type: 'fill',
        stem: '【难题】如图，长方形 ABCD 中，AB = 8，BC = 10，沿对角线 AC 折叠，使点 B 落在点 E 处，CE 与 AD 交于点 F，则 AF = ___。（写成分数）',
        answer: ['41/5'],
        analysis: '思路点拨：由折叠得 AE = AB = CD = 8，CE = BC = AD = 10，∠AEC = ∠B = 90°。在 △AEF 与 △CDF 中，∠AEF = ∠D = 90°，∠AFE = ∠CFD（对顶角），AE = CD，故两三角形全等，得 AF = CF。设 AF = x，则 FD = 10 − x，在 Rt△CDF 中由勾股定理得 x² = 8² + (10 − x)²，即 20x = 164，解得 x = 41/5。易错提醒：关键是借助全等得到 AF = CF，再在直角三角形中列方程。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q28',
        type: 'fill',
        stem: '【难题】平行四边形 ABCD 的对角线 AC、BD 交于点 O，已知 AC = 8，BD = 6，AB = 5，则这个平行四边形的面积为 ___。',
        answer: ['24'],
        analysis: '思路点拨：由对角线互相平分得 AO = 4，BO = 3，又 AB = 5，而 4² + 3² = 25 = 5²，由勾股定理逆定理得 AC ⊥ BD，所以该平行四边形是菱形，面积 S = AC × BD ÷ 2 = 8 × 6 ÷ 2 = 24。易错提醒：不要误用“底 × 高”而缺少高的数据；只有对角线互相垂直的平行四边形才可用对角线乘积的一半求面积。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q29',
        type: 'fill',
        stem: '【难题】一次函数 y = −x + 4 的图像与 x 轴、y 轴分别交于 A、B 两点，点 C 是线段 OA 的中点（O 为原点），则 △ABC 的面积为 ___。',
        answer: ['4'],
        analysis: '思路点拨：令 y = 0 得 x = 4，故 A(4, 0)；令 x = 0 得 y = 4，故 B(0, 4)。C 是 OA 中点，所以 C(2, 0)，AC = 4 − 2 = 2。以 AC 为底，B 到 x 轴的距离 4 为高，面积 = 2 × 4 ÷ 2 = 4。易错提醒：先准确求出两个截距点，再选水平线段作底便于求高。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q30',
        type: 'fill',
        stem: '【难题】在 Rt△ABC 中，∠C = 90°，AC = 6，BC = 8。点 P 从 C 出发沿 CA 向 A 以每秒 1 个单位长度运动，点 Q 从 C 出发沿 CB 向 B 以每秒 2 个单位长度运动，两点同时出发，当其中一点到达终点时另一点停止。若 PQ = 5，则运动时间 t = ___ 秒。（用含根号的式子表示）',
        answer: ['√5'],
        analysis: '思路点拨：t 秒后 CP = t，CQ = 2t，∠PCQ = 90°，由勾股定理得 PQ² = t² + (2t)² = 5t²。由 PQ = 5 得 5t² = 25，t² = 5，因 t &gt; 0 所以 t = √5。又 P 到 A 需 6 秒、Q 到 B 需 4 秒，√5 ≈ 2.24 &lt; 4，符合运动范围。易错提醒：长度取正值，负根要舍去；还要检验结果是否在允许的运动时间内。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q31',
        type: 'single',
        stem: '【难题】在 △ABC 中，AB = AC，∠BAC = 120°，D 是 BC 边上一点，且 AD = BD，则 ∠ADC 的度数为（　）。',
        options: ['A. 30°', 'B. 45°', 'C. 60°', 'D. 90°'],
        answer: 2,
        analysis: '思路点拨：由 AB = AC、∠BAC = 120° 得底角 ∠B = ∠C = (180° − 120°) ÷ 2 = 30°。由 AD = BD 得 ∠DAB = ∠B = 30°（等边对等角）。∠ADC 是 △ABD 的外角，所以 ∠ADC = ∠DAB + ∠B = 30° + 30° = 60°，选C。易错提醒：也可先求 ∠ADB = 180° − 30° − 30° = 120°，再用平角得 ∠ADC = 60°。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g8q32',
        type: 'fill',
        stem: '【难题】一组数据 1，2，3，4，5 的方差是 ___。',
        answer: ['2'],
        analysis: '思路点拨：平均数 x̄ = (1+2+3+4+5) ÷ 5 = 3。方差 s² = [(1−3)² + (2−3)² + (3−3)² + (4−3)² + (5−3)²] ÷ 5 = (4 + 1 + 0 + 1 + 4) ÷ 5 = 2。易错提醒：方差公式中除以的是数据个数 5，而不是 4；先求平均数再求偏差平方。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g8q33',
        type: 'single',
        stem: '【难题】已知 x + y = 5，xy = 3，则 x² + y² 的值为（　）。',
        options: ['A. 19', 'B. 25', 'C. 22', 'D. 13'],
        answer: 0,
        analysis: '思路点拨：利用完全平方公式变形，x² + y² = (x + y)² − 2xy = 5² − 2 × 3 = 25 − 6 = 19，选A。易错提醒：不要误算成 (x + y)² = x² + y²；这种“已知和与积求平方和”的题型常结合整体代换与公式变形。',
        mistakeType: 'method',
        level: 'hard'
      }
    ]
  }
]);
