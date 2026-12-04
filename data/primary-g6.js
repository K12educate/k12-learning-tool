window.ADD_CHAPTERS('primary', 'p-math', [
  {
    id: 'g6', name: '六年级数学', grade: '人教版·六年级上下册',
    desc: '分数乘除法 · 比 · 圆 · 百分数 · 负数 · 圆柱与圆锥 · 比例 · 鸽巢问题',
    knowledge: [
      {
        id: 'g6k1',
        title: '1. 分数乘法',
        html: '<p><b>分数乘整数</b>：用分子乘整数作分子，分母不变；能约分的先约分再算更简便。</p><div class="formula">分数乘整数：a/b × c = (a × c)/b<br>分数乘分数：a/b × c/d = (a × c)/(b × d)</div><ol><li><b>分数乘分数</b>：用分子相乘的积作分子，分母相乘的积作分母；</li><li>计算时先<b>交叉约分</b>，再把分子、分母分别相乘，结果要化成最简分数；</li><li>带分数要先化成假分数再计算。</li></ol><p><b>意义</b>：一个数乘分数，就是求这个数的几分之几是多少。例：一根绳子长 5/6 米，用去它的 2/5，用去 5/6 × 2/5 = <b>1/3（米）</b>。</p><p>例题：3/4 × 2/3，先把分子3与分母3约分、分子2与分母4约分，得 1/2。</p><div class="tip-box"><b>易错点：</b>约分要约在分子与分母之间，不能分子与分子约；结果必须是最简分数；“求一个数的几分之几”用乘法，不要用除法；分数乘整数时整数不能与分子相加。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：看清算式 3/4 × 2/3</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">分子乘分子，分母乘分母</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：先交叉约分</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">3与3约分 → 1；2与4约分 → 1/2</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：约分后再相乘</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">1/2 × 1/1 = 1/2</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：结果化最简分数</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">3/4 × 2/3 = 1/2</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g6k2',
        title: '2. 位置与方向（二）',
        html: '<p>在平面上确定物体的位置，需要同时知道<b>方向（角度）</b>和<b>距离</b>，两者缺一不可。</p><div class="formula">位置 = 观测点 + 方向（如北偏东30°）+ 距离</div><ol><li>先确定<b>观测点</b>（以谁为中心）；</li><li>再确定方向：一般说“北偏东30°”“南偏西40°”，角度从基准方向（正北或正南）量起；</li><li>最后按给定的距离和比例尺画出位置。</li></ol><p>描述路线时，每走一段都要重新说清<b>新的观测点</b>：如“从A地向东偏北20°方向走200米到B地，再从B地向南偏东30°方向走150米到C地”。</p><p><b>相对位置</b>：甲在乙的北偏东30°方向，那么乙就在甲的南偏西30°方向，方向正好相反，角度不变。</p><div class="tip-box"><b>易错点：</b>“北偏东30°”与“东偏北30°”不一样，基准方向不能混；观测点变了，方向的描述也要跟着变；画路线图要注意每一段的起点。</div>'
      },
      {
        id: 'g6k3',
        title: '3. 分数除法',
        html: '<p><b>倒数的意义</b>：乘积是1的两个数互为倒数。求一个分数的倒数，只要把分子、分母调换位置；1的倒数是1，<b>0没有倒数</b>。</p><div class="formula">分数除法法则：a ÷ b = a × 1/b （b ≠ 0）<br>除以一个不为0的数，等于乘这个数的倒数</div><ol><li>先把除法转化成乘法，除数变成它的倒数；</li><li>再按分数乘法的方法计算，能约分的先约分；</li><li><b>已知一个数的几分之几是多少，求这个数</b>，用除法计算，也可列方程解。</li></ol><p>例题一：3/5 ÷ 6 = 3/5 × 1/6 = <b>1/10</b>。</p><p>例题二：一桶油倒出 2/5 后还剩18千克。剩下的是总数的 1 − 2/5 = 3/5，原有油 18 ÷ 3/5 = 18 × 5/3 = <b>30（千克）</b>。</p><div class="tip-box"><b>易错点：</b>除以一个分数要乘它的倒数，不能把分子分母直接相除；0没有倒数，1的倒数是它本身；商与被除数的大小关系要看除数：除以大于1的数商变小，除以小于1的数（0除外）商变大。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：看清算式 3/5 ÷ 6</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">除数是整数 6</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：6 的倒数是 1/6</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">除以 6 → 乘 1/6</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：转化成乘法并约分</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">3/5 × 1/6 = 3/30 = 1/10</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：检验：1/10 × 6 = 3/5</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">3/5 ÷ 6 = 1/10</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g6k4',
        title: '4. 比',
        html: '<p>两个数<b>相除</b>又叫两个数的比，记作 a:b，读作“a比b”。比号前面的数叫<b>前项</b>，后面的数叫<b>后项</b>，前项除以后项所得的商叫<b>比值</b>（后项不能为0）。</p><div class="formula">a : b = a ÷ b （b ≠ 0）<br>比的基本性质：前项和后项同时乘或除以相同的数（0除外），比值不变</div><ol><li><b>化简比</b>：整数比除以最大公因数；分数比先乘分母的最小公倍数；小数比先化成整数比；</li><li>结果是一个<b>比</b>，前项和后项必须是互质的整数；</li><li><b>求比值</b>：用前项除以后项，结果是一个数（整数、小数或分数）。</li></ol><p><b>按比分配</b>：先求总份数，再求每份数，最后求各部分量。例：把60按 2:3 分配，总份数 2+3=5，较大的数 = 60 × 3/5 = <b>36</b>。</p><div class="tip-box"><b>易错点：</b>化简比的结果写成“2:3”，求比值的结果写成“2/3”，两者不能混；比的后项不能为0；按比分配时要看清谁对应哪一份，不要分配到相反的量上。</div>'
      },
      {
        id: 'g6k5',
        title: '5. 圆',
        html: '<p>圆中心的点叫<b>圆心O</b>，连接圆心和圆上任意一点的线段叫<b>半径r</b>，通过圆心且两端都在圆上的线段叫<b>直径d</b>。<b>d = 2r</b>，同一个圆里半径处处相等，直径是最长的弦。</p><div class="formula">圆的周长：C = πd = 2πr<br>圆的面积：S = πr² （π ≈ 3.14）<br>半圆周长 = πr + 2r</div><ol><li><b>面积公式推导</b>：把圆平均分成若干偶数份，剪开后拼成一个近似的长方形。长方形的长相当于圆周长的一半（πr），宽相当于半径（r），所以 S = πr × r = πr²；</li><li>分得越细，拼成的图形越接近长方形，这体现了<b>转化</b>的思想；</li><li>已知周长求面积，要先由 C = 2πr 求出半径，再代入面积公式。</li></ol><p>例题：半径3厘米的圆，周长 = 2×3.14×3 = <b>18.84（厘米）</b>，面积 = 3.14×3² = 3.14×9 = <b>28.26（平方厘米）</b>。</p><div class="tip-box"><b>易错点：</b>r² 表示 r×r，不是 r×2；周长用长度单位、面积用面积单位，不能混；半圆的周长要加上一条直径；计算时先看清给的是半径还是直径。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：把圆平均分成16、32……偶数份</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">每一份近似一个小三角形</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：交错拼合成近似长方形</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">长 = 圆周长的一半 = πr</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：长方形的宽就是半径</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">宽 = r</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：长方形面积 = 长 × 宽</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">S = πr × r = πr²</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g6k6',
        title: '6. 百分数（一）',
        html: '<p><b>百分数</b>表示一个数是另一个数的百分之几，也叫<b>百分率</b>或<b>百分比</b>，分母固定是100，写成带有“%”的形式。</p><div class="formula">小数化百分数：小数点右移两位，添上 %<br>百分数化小数：去掉 %，小数点左移两位<br>分数化百分数：先化成小数，再化成百分数<br>百分率 = 部分 ÷ 总数 × 100%</div><ol><li><b>求一个数的百分之几是多少</b>：用乘法，如 200 × 80% = 160；</li><li><b>求百分率</b>：用比较量 ÷ 标准量 × 100%，如出勤率 = 出勤人数 ÷ 总人数 × 100%；</li><li>出勤率、成活率、合格率最大是100%，增长率可以超过100%。</li></ol><p>例题：六(1)班50人，出勤48人，出勤率 = 48 ÷ 50 × 100% = <b>96%</b>。</p><div class="tip-box"><b>易错点：</b>百分数只表示两个数的倍比关系，后面<b>不能带单位</b>；百分数化小数时小数点移动方向别弄反；求百分率时“÷100%”这一步不能漏；不要说“甲比乙多20%人”。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：明确题意——求出勤率</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">总数50人，出勤48人</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：百分率 = 部分 ÷ 总数</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">48 ÷ 50 = 0.96</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：小数化成百分数</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">0.96 → 小数点右移两位 → 96%</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：写出结论</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">出勤率是 96%</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g6k7',
        title: '7. 扇形统计图',
        html: '<p><b>扇形统计图</b>用整个圆表示<b>总数（100%）</b>，用圆内各个扇形的大小表示各部分数量占总数的<b>百分比</b>。</p><div class="formula">扇形圆心角 = 360° × 该部分所占百分比<br>该部分数量 = 总数 × 所占百分比</div><ol><li>优点：能清楚地看出<b>各部分与总数之间的关系</b>；</li><li>不足：不能从这里直接看出各部分的具体数量，必须知道总数才能求；</li><li>折线统计图看变化趋势，条形统计图看数量多少，扇形统计图看占比，要根据需要选择。</li></ol><p>例题：某部分占总数的25%，它对应的圆心角 = 360° × 25% = <b>90°</b>；若总数是80，则该部分数量 = 80 × 25% = <b>20</b>。</p><div class="tip-box"><b>易错点：</b>整个圆代表100%，各扇形百分比之和一定是100%；扇形的大小看的是百分比，不是圆心角度数本身；不能从扇形统计图直接读出具体数量。</div>'
      },
      {
        id: 'g6k8',
        title: '8. 数学广角——数与形',
        html: '<p><b>数形结合</b>就是把抽象的数与直观的图形联系起来：用图形发现数的规律，用计算验证图形的结论。</p><div class="formula">从1开始的连续奇数之和：1 + 3 + 5 + … + (2n − 1) = n²<br>例：1 + 3 + 5 + 7 = 16 = 4²</div><ol><li>边长为n的正方形点阵可以分成n层，每层增加 (2n−1) 个点，所以前n个奇数之和是 n²；</li><li>用图形可以直观看出：1/2 + 1/4 + 1/8 + 1/16 + … 越来越接近1；</li><li>找规律时先用图形猜想，再代入具体数检验，不能只看一两项就下结论。</li></ol><p>例题：按规律填数 1，3，6，10，15，___。相邻两数的差依次是2、3、4、5，所以下一个差是6，填 <b>21</b>。</p><div class="tip-box"><b>易错点：</b>找规律要多验证几项；图形规律与算式要一一对应，不能只凭感觉；注意区分“第n个数”和“相邻两数的差”。</div>'
      },
      {
        id: 'g6k9',
        title: '9. 负数',
        html: '<p><b>正数</b>和<b>负数</b>用来表示一对<b>具有相反意义的量</b>。如零上5℃记作 +5℃，零下5℃记作 −5℃；收入记为正，支出记为负。</p><div class="formula">0 既不是正数，也不是负数，是正数与负数的分界点<br>在数轴上：左边的数 ＜ 右边的数，负数 ＜ 0 ＜ 正数</div><ol><li>写负数时“−”不能省略；</li><li>比较负数大小：绝对值大的反而小，如 −5 ＜ −3；</li><li>数轴上越往右数越大， −2 在 −5 的右边，所以 −2 ＞ −5。</li></ol><p>例题：水库水位上升3米记作 +3米，下降2米记作 <b>−2米</b>；某地气温由 −3℃ 下降到 −8℃，下降了 <b>5℃</b>。</p><div class="tip-box"><b>易错点：</b>0不是正数也不是负数；带“+”的正数可以省略“+”，但负号不能省；比较两个负数时不要只看数字大小，−8 比 −3 更小（更冷）。</div>'
      },
      {
        id: 'g6k10',
        title: '10. 百分数（二）',
        html: '<p>百分数在生活中的应用主要有<b>折扣、成数、税率、利率</b>四类。</p><div class="formula">折扣：现价 = 原价 × 折扣（几折就是百分之几十）<br>成数：几成就是十分之几，即百分之几十<br>应纳税额 = 收入 × 税率<br>利息 = 本金 × 利率 × 时间；本息 = 本金 + 利息</div><ol><li><b>折扣</b>：打八折就是按原价的80%出售，比原价便宜20%；</li><li><b>成数</b>：三成就是 3/10，也就是30%；</li><li><b>税率</b>：税率是应纳税额与收入的比率；</li><li><b>利率</b>：利率是利息与本金的比率，计算利息别忘乘存期。</li></ol><p>例题：原价200元的衣服打八折，现价 = 200 × 80% = <b>160（元）</b>；存5000元定期2年，年利率2.25%，利息 = 5000 × 2.25% × 2 = 225（元），到期共取回 <b>5225（元）</b>。</p><div class="tip-box"><b>易错点：</b>打八折是80%，不是8%；求“便宜了多少”要用原价 × (1 − 折扣)；利率必须与时间对应，年利率乘年数、月利率乘月数；利息要加上本金才是取回的钱。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：原价200元，打八折</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">八折 = 80%</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：现价 = 原价 × 折扣</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">200 × 80% = 200 × 0.8</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：算出结果</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">200 × 0.8 = 160（元）</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：便宜了 200 − 160 = 40元</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">也可算 200 × (1 − 80%) = 40</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g6k11',
        title: '11. 圆柱与圆锥',
        html: '<p><b>圆柱</b>有两个大小相等的圆形底面和一个曲面侧面。把侧面沿高展开是一个<b>长方形</b>：长等于底面周长 2πr，宽等于圆柱的高 h。</p><div class="formula">圆柱侧面积：S侧 = 2πrh = Ch<br>圆柱表面积：S表 = 2πrh + 2πr²<br>圆柱体积：V柱 = πr²h = 底面积 × 高<br>圆锥体积：V锥 = (1/3)πr²h = (1/3) × 底面积 × 高</div><ol><li><b>圆柱体积推导</b>：把圆柱底面平均分成若干偶数份，沿高切开拼成一个近似长方体。长方体的底面积等于圆柱底面积，高等于圆柱的高，所以 V = 底面积 × 高；</li><li><b>圆锥体积</b>：等底等高的圆锥体积是圆柱的 1/3，所以公式里要乘 1/3；</li><li><b>削切问题</b>：正方体里削最大的圆柱，圆柱底面直径和高都等于棱长；削成最大的圆锥，再乘 1/3。</li></ol><p>例题：底面半径2分米、高5分米的圆柱，侧面积 = 2×3.14×2×5 = 62.8（平方分米），体积 = 3.14×2²×5 = <b>62.8（立方分米）</b>。</p><div class="tip-box"><b>易错点：</b>圆锥体积公式的 1/3 千万别漏；侧面积展开长方形的长是底面周长不是半径；表面积要加两个底面（无盖的只加一个）；削切后先看清算出的直径和高。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：把圆柱底面平均分成若干偶数份</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">沿高切开，分成许多小扇形柱</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：交错拼合成近似长方体</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">底面积 = 圆柱的底面积 πr²</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：长方体的高就是圆柱的高</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">高 = h</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：长方体体积 = 底面积 × 高</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">V柱 = πr²h　　V锥 = (1/3)πr²h</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g6k12',
        title: '12. 比例',
        html: '<p><b>比例</b>是表示两个比相等的式子。组成比例的四个数叫比例的项，两端的两项叫<b>外项</b>，中间的两项叫<b>内项</b>。</p><div class="formula">比例的基本性质：内项之积 = 外项之积（若 a:b = c:d，则 ad = bc）<br>正比例：y/x = k（一定）　　反比例：xy = k（一定）</div><ol><li><b>解比例</b>：根据比例的基本性质，把比例写成乘积相等的等式，再解方程；</li><li><b>正比例</b>：两种量的<b>比值</b>一定，图像是一条过原点的直线，如圆的周长与半径；</li><li><b>反比例</b>：两种量的<b>乘积</b>一定，图像是一条曲线，如路程一定时速度与时间。</li></ol><p>例题：解比例 3:4 = x:8，由内项之积等于外项之积得 4x = 3×8 = 24，所以 <b>x = 6</b>。</p><p>比例尺 = 图上距离 ÷ 实际距离，图上距离 = 实际距离 × 比例尺（计算时单位要统一）。</p><div class="tip-box"><b>易错点：</b>判断正反比例要看“比值一定”还是“乘积一定”，不能只看是不是同时变大；圆的面积与半径不成正比例（S/r = πr 不是定值）；解比例时内项外项不要配错对。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：写出比例 3:4 = 6:8</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">外项是3和8，内项是4和6</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：计算外项之积</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">3 × 8 = 24</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：计算内项之积</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">4 × 6 = 24</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：两积相等，比例成立</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">内项之积 = 外项之积</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g6k13',
        title: '13. 数学广角——鸽巢问题',
        html: '<p><b>鸽巢问题</b>又叫抽屉原理：把多于n个的物体放进n个抽屉，那么至少有一个抽屉里放了<b>两个或更多</b>的物体。</p><div class="formula">物体数 ÷ 抽屉数 = 商 …… 余数<br>至少有一个抽屉里的物体数 = 商 + 1（有余数时）<br>刚好整除时：至少有一个抽屉里的物体数 = 商</div><ol><li>先找准<b>物体</b>和<b>抽屉</b>分别是什么；</li><li>用物体数除以抽屉数，求出商和余数；</li><li>考虑<b>最不利（最平均）</b>的情况：每个抽屉先尽量平均放，再多出的一个必然使某个抽屉多1个。</li></ol><p>例题：把5个苹果放进2个抽屉，5 ÷ 2 = 2 …… 1，至少有一个抽屉放 2 + 1 = <b>3（个）</b>。</p><p>例二：盒里有红、黄、蓝球各10个，要保证摸出4个同色的球，最不利情况是每种各摸3个共9个，再摸1个必定有一种达到4个，所以至少摸 <b>10（个）</b>。</p><div class="tip-box"><b>易错点：</b>求的是“至少保证”，必须按最不利情况考虑；结果是“商+1”，不是商；整除与有余数要分清；答案要结合实际情境检验。</div>'
      },
      {
        id: 'g6k14',
        title: '14. 整理与复习',
        html: '<p>小学阶段数学知识可整理为四大板块：<b>数与代数、图形与几何、统计与概率、综合与实践</b>。复习时要抓联系、辨异同、建网络。</p><div class="formula">数与代数：数的认识 → 运算 → 式与方程 → 比和比例 → 常见量<br>图形与几何：图形认识 → 测量 → 图形运动 → 位置与方向<br>统计与概率：统计图表 → 可能性<br>综合与实践：数与形、鸽巢问题、植树问题等</div><ol><li><b>易混概念</b>：分数与百分数、比与比值、周长与面积、体积与容积，要对比着记；</li><li><b>计算底线</b>：分数运算先约分，四则混合先乘除后加减，有括号先算括号；</li><li><b>解决问题</b>：先读清题意，找准单位“1”或标准量，再决定用乘法、除法还是方程。</li></ol><p>复习建议：建立错题本，按“概念混淆、计算失误、审题不清、方法不会”四类归因，同类题反复练，考前重点回看易错点。</p><div class="tip-box"><b>易错点：</b>单位名称要统一（如米与厘米、升与毫升）；π取3.14时按题目要求；注意区分“提高到”与“提高了”、“增加了”与“增加到”；答语要写完整并带单位。</div>'
      }
    ],
    questions: [
      {
        id: 'g6q1',
        type: 'fill',
        stem: '计算：2/3 × 6/5 = ___。（填最简分数）',
        answer: ['4/5'],
        analysis: '思路点拨：分数乘分数，分子乘分子、分母乘分母，先交叉约分：2与5不约，3与6约成1和2，得 (2×2)/(1×5) = 4/5。易错提醒：约分只能在分子与分母之间进行，结果必须化成最简分数。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q2',
        type: 'single',
        stem: '在“位置与方向（二）”中，要准确确定一个物体的位置，需要知道（　）。',
        options: ['A. 只要方向', 'B. 只要距离', 'C. 方向和距离', 'D. 只要角度'],
        answer: 2,
        analysis: '思路点拨：在平面上确定位置必须同时知道相对于观测点的方向（角度）和距离，缺一不可，所以选C。易错提醒：只有方向无法定点的远近，只有距离无法确定朝哪个方向。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q3',
        type: 'fill',
        stem: '计算：3/5 ÷ 6 = ___。（填最简分数）',
        answer: ['1/10'],
        analysis: '思路点拨：除以6等于乘6的倒数1/6，即 3/5 × 1/6 = 3/30 = 1/10。易错提醒：整数6的倒数是1/6，不能写成6/1后直接把分子分母相除。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q4',
        type: 'single',
        stem: '把比 6:9 化成最简整数比是（　）。',
        options: ['A. 2:3', 'B. 3:2', 'C. 6:9', 'D. 2:9'],
        answer: 0,
        analysis: '思路点拨：6和9的最大公因数是3，前项后项同时除以3，得 6:9 = 2:3，选A。易错提醒：化简比的结果仍是一个比，前后项要互质；求比值的结果才是一个数。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q5',
        type: 'fill',
        stem: '一个圆的半径是3厘米，它的周长是___厘米。（π取3.14）',
        answer: ['18.84'],
        analysis: '思路点拨：圆的周长 C = 2πr = 2 × 3.14 × 3 = 18.84（厘米）。易错提醒：给的是半径就不要再除以2；周长用长度单位，不要写成平方厘米。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q6',
        type: 'judge',
        stem: '甲数是乙数的 1/4，那么甲数是乙数的25%。（判断对错）',
        answer: true,
        analysis: '思路点拨：1/4 = 1 ÷ 4 = 0.25 = 25%，所以甲数是乙数的25%，这句话是对的。易错提醒：分数化百分数先把分数化成小数，再把小数点右移两位添上百分号。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q7',
        type: 'single',
        stem: '要清楚地表示出各部分数量与总数之间的关系，应选用（　）。',
        options: ['A. 条形统计图', 'B. 折线统计图', 'C. 扇形统计图', 'D. 统计表'],
        answer: 2,
        analysis: '思路点拨：扇形统计图用整个圆表示总数、各扇形表示各部分所占百分比，最能反映部分与总数的关系，选C。易错提醒：条形统计图看重数量多少，折线统计图看变化趋势。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q8',
        type: 'fill',
        stem: '按规律填数：1，3，6，10，15，___。',
        answer: ['21'],
        analysis: '思路点拨：相邻两数的差依次是2、3、4、5，所以下一个差是6，15 + 6 = 21。易错提醒：这是“数与形”中的三角数规律，第n个数等于 1+2+…+n，要多验证几项再下结论。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g6q9',
        type: 'single',
        stem: '某地某天最低气温是零下5℃，记作（　）。',
        options: ['A. +5℃', 'B. −5℃', 'C. 5℃', 'D. −5米'],
        answer: 1,
        analysis: '思路点拨：零上温度记为正、零下温度记为负，零下5℃记作 −5℃，选B。易错提醒：负号不能省略，单位要写“℃”，不能写成长度单位。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q10',
        type: 'fill',
        stem: '一件商品原价200元，打八折出售，现价是___元。',
        answer: ['160'],
        analysis: '思路点拨：打八折就是按原价的80%出售，现价 = 200 × 80% = 200 × 0.8 = 160（元）。易错提醒：八折是80%不是8%；求“便宜了多少”才用 200 × (1 − 80%)。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q11',
        type: 'single',
        stem: '六(1)班有50人，今天出勤48人，出勤率是（　）。',
        options: ['A. 96%', 'B. 4%', 'C. 48%', 'D. 98%'],
        answer: 0,
        analysis: '思路点拨：出勤率 = 出勤人数 ÷ 总人数 × 100% = 48 ÷ 50 × 100% = 0.96 × 100% = 96%，选A。易错提醒：别忘了乘100%化成百分数；出勤率最大是100%。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q12',
        type: 'fill',
        stem: '一根绳子长 5/6 米，用去它的 2/5，用去了___米。（填最简分数）',
        answer: ['1/3'],
        analysis: '思路点拨：求一个数的几分之几是多少用乘法，5/6 × 2/5 = 10/30 = 1/3（米）。易错提醒：“用去它的 2/5”是分率，乘的是全长；“用去 2/5 米”才是具体长度，两者不同。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g6q13',
        type: 'single',
        stem: '一桶油倒出它的 2/5 后，还剩18千克，这桶油原来有（　）千克。',
        options: ['A. 30', 'B. 45', 'C. 27', 'D. 36'],
        answer: 0,
        analysis: '思路点拨：把原来油的重量看作单位“1”，剩下 1 − 2/5 = 3/5，对应18千克，原有油 = 18 ÷ 3/5 = 18 × 5/3 = 30（千克），选A。易错提醒：已知一个数的几分之几是多少求这个数，用除法；也可设原有x千克列方程 (1 − 2/5)x = 18。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g6q14',
        type: 'fill',
        stem: '把60按 2:3 分配，其中较大的数是___。',
        answer: ['36'],
        analysis: '思路点拨：总份数 = 2 + 3 = 5，较大的数占3份，60 × 3/5 = 36。易错提醒：要先看清哪一份对应较大的数，别把 60 × 2/5 = 24 当成较大数。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q15',
        type: 'fill',
        stem: '一个圆的直径是4分米，它的面积是___平方分米。（π取3.14）',
        answer: ['12.56'],
        analysis: '思路点拨：半径 r = 4 ÷ 2 = 2（分米），面积 S = πr² = 3.14 × 2² = 3.14 × 4 = 12.56（平方分米）。易错提醒：给的是直径，必须先除以2求半径；r² 是 r × r，不是 r × 2。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q16',
        type: 'fill',
        stem: '一个圆柱的底面积是12平方厘米，高是5厘米，它的体积是___立方厘米。',
        answer: ['60'],
        analysis: '思路点拨：圆柱体积 = 底面积 × 高 = 12 × 5 = 60（立方厘米）。易错提醒：题目已给底面积，不要再乘 πr²；体积用立方单位。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q17',
        type: 'judge',
        stem: '如果 3a = 4b（a、b均不为0），那么 a:b = 3:4。（判断对错）',
        answer: false,
        analysis: '思路点拨：由 3a = 4b，根据比例基本性质可得 a:b = 4:3（内项之积等于外项之积：3×a = 4×b 对应 a:b = 4:3），不是 3:4，所以这句话是错的。易错提醒：可代入验证，如 a = 4、b = 3 时 3×4 = 4×3 成立，此时 a:b = 4:3。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q18',
        type: 'single',
        stem: '把5个苹果放进2个抽屉，至少有一个抽屉里放（　）个苹果。',
        options: ['A. 2', 'B. 3', 'C. 4', 'D. 5'],
        answer: 1,
        analysis: '思路点拨：5 ÷ 2 = 2 …… 1，按最平均的情况每个抽屉放2个，剩下的1个无论放进哪个抽屉，都会使该抽屉有 2 + 1 = 3（个），选B。易错提醒：结果是“商+1”，不是商2。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g6q19',
        type: 'fill',
        stem: '某水库水位上升3米记作+3米，那么水位下降2米记作___米。',
        answer: ['-2'],
        analysis: '思路点拨：上升与下降是一对相反意义的量，上升记为正，下降就记为负，下降2米记作 −2米。易错提醒：负号不能省略，单位仍然是“米”。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q20',
        type: 'fill',
        stem: '一家商店上个月的营业额是10万元，按5%的税率缴纳营业税，应缴税___万元。',
        answer: ['0.5'],
        analysis: '思路点拨：应纳税额 = 收入 × 税率 = 10 × 5% = 10 × 0.05 = 0.5（万元）。易错提醒：税率5%要化成0.05再乘；题目问的是税额，不是税后余额。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g6q21',
        type: 'single',
        stem: '在扇形统计图中，某部分占总数的25%，它所对应的扇形圆心角是（　）。',
        options: ['A. 25°', 'B. 90°', 'C. 60°', 'D. 45°'],
        answer: 1,
        analysis: '思路点拨：扇形圆心角 = 360° × 百分比 = 360° × 25% = 90°，选B。易错提醒：百分比不能直接当成度数，必须乘360°。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g6q22',
        type: 'fill',
        stem: '【难题】计算：3/4 ÷ (2/3 × 6/5) = ___。（填最简分数）',
        answer: ['15/16'],
        analysis: '思路点拨：先算括号里的乘法，2/3 × 6/5 = 12/15 = 4/5；再算除法，3/4 ÷ 4/5 = 3/4 × 5/4 = 15/16。易错提醒：有括号先算括号；除以一个分数要乘它的倒数，最后结果要约成最简分数。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g6q23',
        type: 'single',
        stem: '【难题】一个长方形的长与宽的比是 5:3，周长是64厘米，这个长方形的面积是（　）平方厘米。',
        options: ['A. 240', 'B. 200', 'C. 150', 'D. 320'],
        answer: 0,
        analysis: '思路点拨：长 + 宽 = 64 ÷ 2 = 32（厘米），总份数 5 + 3 = 8，长 = 32 × 5/8 = 20（厘米），宽 = 32 × 3/8 = 12（厘米），面积 = 20 × 12 = 240（平方厘米），选A。易错提醒：周长包含两条长和两条宽，必须先除以2；别把64直接按比分配。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g6q24',
        type: 'fill',
        stem: '【难题】一个半径是4厘米的圆，剪去一个圆心角是90°的扇形，剩下部分的面积是___平方厘米。（π取3.14）',
        answer: ['37.68'],
        analysis: '思路点拨：整个圆的面积 = 3.14 × 4² = 3.14 × 16 = 50.24（平方厘米）；剪去的扇形占 90° ÷ 360° = 1/4，剩下 1 − 1/4 = 3/4，所以剩下面积 = 50.24 × 3/4 = 37.68（平方厘米）。易错提醒：也可先算剩下扇形的圆心角 360° − 90° = 270°，再乘 270/360。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g6q25',
        type: 'single',
        stem: '【难题】把一个底面半径2分米、高5分米的圆柱侧面沿高展开，得到一个长方形，这个长方形的长是（　）分米。（π取3.14）',
        options: ['A. 6.28', 'B. 12.56', 'C. 10', 'D. 31.4'],
        answer: 1,
        analysis: '思路点拨：圆柱侧面沿高展开，长方形的长等于底面周长 2πr = 2 × 3.14 × 2 = 12.56（分米），宽等于高5分米，选B。易错提醒：长对应的是“底面周长”，不是半径也不是直径；侧面积 = 12.56 × 5 = 62.8（平方分米）。',
        mistakeType: 'concept',
        level: 'hard'
      },
      {
        id: 'g6q26',
        type: 'fill',
        stem: '【难题】把一个棱长6厘米的正方体木块削成一个最大的圆锥，这个圆锥的体积是___立方厘米。（π取3.14，结果保留两位小数）',
        answer: ['56.52'],
        analysis: '思路点拨：削成最大的圆锥，底面直径和高都等于正方体棱长6厘米，所以半径 r = 3厘米、高 h = 6厘米。V锥 = (1/3)πr²h = (1/3) × 3.14 × 3² × 6 = (1/3) × 3.14 × 9 × 6 = 3.14 × 18 = 56.52（立方厘米）。易错提醒：圆锥体积公式的 1/3 不能漏；要先由直径6求出半径3。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g6q27',
        type: 'fill',
        stem: '【难题】妈妈把5000元存入银行，定期2年，年利率是2.25%，到期时一共能取回___元。',
        answer: ['5225'],
        analysis: '思路点拨：利息 = 本金 × 年利率 × 时间 = 5000 × 2.25% × 2 = 5000 × 0.0225 × 2 = 225（元），本息 = 5000 + 225 = 5225（元）。易错提醒：年利率要乘存期2年；题目问“一共取回”要加上本金，不能只填利息225。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g6q28',
        type: 'judge',
        stem: '【难题】圆的面积和它的半径成正比例。（判断对错）',
        answer: false,
        analysis: '思路点拨：因为 S = πr²，所以 S ÷ r = πr，这个比值随着r变化，不是一个固定的值。正比例要求比值一定，因此圆的面积与半径不成正比例（面积与半径的平方也不成比例，因为 S ÷ r² = π 才是定值，严格说面积与半径的平方成正比例，与半径本身不成正比例），这句话是错的。易错提醒：判断正反比例必须看比值一定还是乘积一定；对比：圆的周长 C = 2πr，C ÷ r = 2π 是定值，周长与半径成正比例。',
        mistakeType: 'concept',
        level: 'hard'
      },
      {
        id: 'g6q29',
        type: 'fill',
        stem: '【难题】一个盒子里有红、黄、蓝三种颜色的球各10个，至少要摸出___个球，才能保证有4个球是同一种颜色的。',
        answer: ['10'],
        analysis: '思路点拨：用最不利原则，假设每种颜色都先摸出3个，共 3 × 3 = 9（个），此时还没有4个同色；再摸出1个，无论是什么颜色，都会使该颜色达到4个。所以至少要摸 9 + 1 = 10（个）。易错提醒：关键是“保证”，必须考虑最不利情况；这里抽屉是3种颜色，不是球的总个数30。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g6q30',
        type: 'single',
        stem: '【难题】一件商品先涨价10%，再降价10%，现价与原价相比（　）。',
        options: ['A. 现价高', 'B. 原价高', 'C. 一样高', 'D. 无法比较'],
        answer: 1,
        analysis: '思路点拨：设原价为1，涨价10%后是 1 × (1 + 10%) = 1.1，再降价10%后是 1.1 × (1 − 10%) = 1.1 × 0.9 = 0.99。0.99 ＜ 1，所以现价比原价低，即原价高，选B。易错提醒：涨价和降价的单位“1”不同（涨价以原价为基准，降价以涨价后的价格为基准），所以不能认为“涨10%再降10%”回到原价；也可用具体数验证：原价100元 → 110元 → 99元。',
        mistakeType: 'concept',
        level: 'hard'
      }
    ]
  }
]);
