window.ADD_CHAPTERS('primary', 'p-math', [
  {
    id: 'g5', name: '五年级数学', grade: '人教版·五年级上下册',
    desc: '小数乘除法 · 位置 · 可能性 · 简易方程 · 多边形面积 · 植树问题 · 观察物体 · 因数倍数 · 长方体正方体 · 分数意义与性质 · 图形运动 · 分数加减法 · 折线统计图 · 找次品',
    knowledge: [
      {
        id: 'g5k1',
        title: '1. 小数乘法',
        html: '<p>小数乘法的计算方法：<b>先按整数乘法算出积</b>，再看两个因数中一共有几位小数，就从积的<b>右边</b>起数出几位，点上小数点。如果积的小数位数不够，要在前面用0补足，再点小数点；积的末尾有0时，要先点小数点，再化简去掉末尾的0。</p><div class="formula">小数乘法 → 按整数乘法算 → 数因数中的小数位数 → 从右往左点小数点</div><ol><li>小数乘整数：如 1.2 × 3，先算 12 × 3 = 36，一位小数 → 3.6；</li><li>小数乘小数：如 1.2 × 0.8，先算 12 × 8 = 96，两位小数 → 0.96；</li><li>位数不够补0：0.25 × 0.4，25 × 4 = 100，三位小数 → 0.100 = 0.1。</li></ol><p>求积的近似数：保留一位小数看百分位，保留两位小数看千分位，用“四舍五入”法。</p><div class="tip-box"><b>易错点：</b>一定要先点小数点再去掉末尾的0，顺序不能反；积的位数不够时要在前面补0，不能数错小数位数；小数乘小于1的数，积比原数小。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：先按整数乘法算出积</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">1.2 × 0.8 → 12 × 8 = 96</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：数一数因数中共有几位小数</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">1位 + 1位 = 2位小数</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：从积的右边数2位点小数点</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">96 → 0.96</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：位数不够时前面补0再化简</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">0.25 × 0.4 = 0.100 = 0.1</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g5k2',
        title: '2. 位置',
        html: '<p>在平面中确定位置，常用<b>数对</b>表示。数对是<b>有顺序的两个数</b>，先写<b>列数</b>，再写<b>行数</b>，中间用逗号隔开，外面加小括号，如 (3, 2)。</p><div class="formula">数对（列，行）：先列后行，列从左往右数，行从前往后数</div><p>列是竖着的，从左往右数是第1列、第2列……；行是横着的，从前往后数是第1行、第2行……</p><p>例题：小明坐在教室的第3列、第2行，用数对表示是<b>(3, 2)</b>；数对 (5, 4) 表示第5列、第4行。</p><div class="tip-box"><b>易错点：</b>数对必须先写列再写行，顺序写反位置就变了；(3, 2) 和 (2, 3) 表示两个不同的位置，不能混淆。</div>'
      },
      {
        id: 'g5k3',
        title: '3. 小数除法',
        html: '<p><b>小数除以整数</b>：按整数除法的方法计算，商的小数点要和被除数的小数点<b>对齐</b>；整数部分不够商1时要商0；除到被除数末尾还有余数，就在余数后面添0继续除。</p><p><b>除数是小数的除法</b>：先移动除数的小数点，使它变成整数；除数的小数点向右移动几位，被除数的小数点也向右移动几位（位数不够的，在被除数末尾用0补足），然后按“小数除以整数”的方法计算。</p><div class="formula">7.2 ÷ 0.8 = 72 ÷ 8 = 9　　1.5 ÷ 0.5 = 15 ÷ 5 = 3</div><ol><li>看清除数有几位小数；</li><li>除数、被除数的小数点同时向右移动相同位数；</li><li>按整数除法计算，商的小数点与被除数对齐。</li></ol><p>例题：0.45 ÷ 0.5 = 4.5 ÷ 5 = 0.9；商按“四舍五入”取近似值。</p><div class="tip-box"><b>易错点：</b>商的小数点要和移动后被除数的小数点对齐；被除数位数不够要补0；余数必须比除数小；一个数除以小于1的数（0除外），商比被除数大。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：观察除数 0.8 有一位小数</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">7.2 ÷ 0.8</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：除数、被除数小数点同时右移一位</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">72 ÷ 8</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：按整数除法计算</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">72 ÷ 8 = 9</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：商的小数点与移动后的被除数对齐</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">7.2 ÷ 0.8 = 9</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g5k4',
        title: '4. 可能性',
        html: '<p>事件的发生分两种情况：<b>确定事件</b>（一定发生或不可能发生）和<b>不确定事件</b>（可能发生，也可能不发生）。</p><div class="formula">可能性大 → 数量多　　可能性小 → 数量少　　可能性相等 → 数量相同</div><p>可能性的大小与各种结果<b>数量的多少</b>有关：在总数中所占数量越多，发生的可能性越大；数量相同，可能性就相等，游戏才公平。</p><p>例题：盒子里有5个红球、1个黄球，任意摸一个，摸到<b>红球的可能性大</b>，摸到黄球的可能性小；摸到白球是<b>不可能</b>的。</p><div class="tip-box"><b>易错点：</b>“可能”不等于“一定”；可能性大小看的是各类数量的多少，不能只看种类数；判断游戏是否公平，要看双方获胜的可能性是否相等。</div>'
      },
      {
        id: 'g5k5',
        title: '5. 简易方程',
        html: '<p>用字母表示数：a × b 可以写成 a·b 或 ab；1 × a 写成 a；a × a 写成 a²，读作“a的平方”。</p><p><b>方程</b>是含有未知数的等式。方程一定是等式，但等式不一定是方程。</p><div class="formula">等式性质1：两边同时加（或减）同一个数，等式仍成立<br>等式性质2：两边同时乘（或除以）同一个不为0的数，等式仍成立</div><ol><li>使方程左右两边相等的未知数的值，叫<b>方程的解</b>；</li><li>求方程的解的过程叫<b>解方程</b>；</li><li>解完方程要<b>检验</b>：把求出的值代入原方程，看左右两边是否相等。</li></ol><p>例题：解 x + 3.5 = 10，两边同时减3.5，得 x = 6.5。检验：6.5 + 3.5 = 10，正确。</p><div class="tip-box"><b>易错点：</b>解方程要先写“解”字，等号要对齐；等式性质中同时乘或除以的数不能为0；移项时符号要改变；“方程的解”是一个数值，“解方程”是求值的过程，两者不同。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：解方程 3x + 2.4 = 9.9</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">先看清未知数在哪一步</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：两边同时减去 2.4</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">3x = 9.9 − 2.4 = 7.5</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：两边同时除以 3</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">x = 7.5 ÷ 3 = 2.5</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：代入原方程检验</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">3×2.5+2.4=9.9　✓</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g5k6',
        title: '6. 多边形的面积',
        html: '<p>推导多边形面积用的是<b>转化</b>的思想，把没学过的图形转化成学过的图形。</p><div class="formula">平行四边形：S = ah（底 × 高）<br>三角形：S = ah ÷ 2（底 × 高 ÷ 2）<br>梯形：S = (a + b)h ÷ 2（(上底 + 下底) × 高 ÷ 2）</div><ol><li><b>平行四边形</b>：沿高剪开，平移后拼成长方形。长方形的长等于平行四边形的底，宽等于高，所以面积 = 底 × 高。</li><li><b>三角形</b>：两个完全一样的三角形可以拼成一个平行四边形，所以一个三角形的面积是拼成的平行四边形面积的一半，要除以2。</li><li><b>梯形</b>：两个完全一样的梯形可以拼成一个平行四边形，拼成的平行四边形的底等于梯形的上底加下底，高等于梯形的高，所以要除以2。</li></ol><p>例题：平行四边形底6厘米、高4厘米，面积=6×4=24（平方厘米）；梯形上底4、下底8、高5，面积=(4+8)×5÷2=30（平方厘米）。</p><div class="tip-box"><b>易错点：</b>高必须是对应底边上的垂直距离；三角形和梯形面积公式里的“÷2”千万别漏掉；等底等高的平行四边形面积是三角形面积的2倍。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：平行四边形沿高剪开，拼成长方形</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">长 = 底，宽 = 高</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：得出平行四边形面积公式</div><div style="font-size:28px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">S = 底 × 高 = ah</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：两个完全一样的三角形拼成平行四边形</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">三角形面积是它的一半 → ÷2</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：三角形、梯形面积公式</div><div style="font-size:24px;color:#059669;font-weight:700;text-align:center;margin-top:8px">S三角形=ah÷2　S梯形=(a+b)h÷2</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g5k7',
        title: '7. 数学广角——植树问题',
        html: '<p>植树问题的关键是先求出<b>间隔数</b>：间隔数 = 全长 ÷ 间距，再根据栽树方式确定棵数。</p><div class="formula">两端都栽：棵数 = 间隔数 + 1<br>一端栽一端不栽：棵数 = 间隔数<br>两端都不栽：棵数 = 间隔数 − 1<br>封闭图形（如圆形池塘）：棵数 = 间隔数</div><p>例题：一条20米长的小路，每隔5米栽一棵树，两端都栽。间隔数 = 20 ÷ 5 = 4（个），棵数 = 4 + 1 = <b>5（棵）</b>；若两端都不栽，棵数 = 4 − 1 = 3（棵）。</p><p>生活中的锯木头、爬楼梯、敲钟等问题也都是植树问题：锯成n段要锯n−1次，爬到第n层要走n−1层楼梯。</p><div class="tip-box"><b>易错点：</b>先算间隔数，再看题目属于哪种情况，别一上来就用全长÷间距当棵数；“两端都栽”加1，“两端都不栽”减1，封闭图形不加不减。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：先求间隔数</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">20 ÷ 5 = 4（个间隔）</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：两端都栽 → 棵数 = 间隔数 + 1</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">4 + 1 = 5（棵）</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：两端都不栽 → 棵数 = 间隔数 − 1</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">4 − 1 = 3（棵）</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：封闭图形 → 棵数 = 间隔数</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">棵数 = 4（棵）</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g5k8',
        title: '8. 观察物体（三）',
        html: '<p>根据从<b>前面、左面、上面</b>看到的图形（三视图），可以摆出用小正方体搭成的立体图形。</p><div class="formula">从前面看 → 看到列数和层数<br>从左面看 → 看到行数和层数<br>从上面看 → 看到底面的排列形状</div><p>关键结论：<b>只根据从一个方向看到的图形，不能唯一确定</b>立体图形的形状；必须综合多个方向的信息才能确定。</p><p>例题：从上面看是2个横向并排的正方形，从前面看也是2个横向并排的正方形，从左面看是1个正方形，那么这4个小正方体摆成了2×2的一层。</p><div class="tip-box"><b>易错点：</b>从某个方向观察时，前后（或左右）的小正方体会互相遮挡，只能看到最前面的一个；画看到的图形要按方格画，不能凭想象添格子。</div>'
      },
      {
        id: 'g5k9',
        title: '9. 因数与倍数',
        html: '<p>在非零自然数范围内，如果 a ÷ b = c 且没有余数，那么<b>b和c是a的因数</b>，<b>a是b和c的倍数</b>。因数和倍数是相互依存的两个概念，不能单独说谁是因数、谁是倍数。</p><div class="formula">一个数的因数：个数有限，最小是1，最大是它本身<br>一个数的倍数：个数无限，最小是它本身，没有最大</div><ul><li><b>2的倍数</b>特征：个位是0、2、4、6、8（叫偶数）；</li><li><b>5的倍数</b>特征：个位是0或5；</li><li><b>3的倍数</b>特征：各位上的数字之和是3的倍数；</li><li><b>质数</b>：只有1和它本身两个因数；<b>合数</b>：有两个以上的因数；1既不是质数也不是合数。</li></ul><p>例题：12的因数有1、2、3、4、6、12，共6个；12的倍数有12、24、36……有无数个。</p><div class="tip-box"><b>易错点：</b>因数和倍数只在非零自然数范围内讨论；1是所有非零自然数的因数；2是唯一的偶数质数；不要把“倍数”和“因数”说反。</div>'
      },
      {
        id: 'g5k10',
        title: '10. 长方体和正方体',
        html: '<p>长方体有6个面（相对的面完全相同）、12条棱（相对的4条棱长度相等）、8个顶点。正方体是特殊的长方体，6个面都是正方形，12条棱长度都相等。</p><div class="formula">长方体表面积 S = 2(ab + ah + bh)<br>长方体体积 V = abh = 底面积 × 高<br>正方体表面积 S = 6a²，体积 V = a³</div><p>常用单位换算：1立方分米 = 1000立方厘米，1立方米 = 1000立方分米；1升 = 1000毫升，1立方分米 = 1升，1立方厘米 = 1毫升。</p><p>例题：长方体长5、宽4、高3（厘米），表面积 = 2×(5×4+5×3+4×3) = 2×47 = 94（平方厘米），体积 = 5×4×3 = 60（立方厘米）。</p><p><b>无盖</b>的长方体（如鱼缸）只有5个面，要少算一个面；<b>挖去</b>一部分时，用原来的体积减去挖去部分的体积。</p><div class="tip-box"><b>易错点：</b>表面积用面积单位、体积用体积单位，不能混用；无盖鱼缸少算的是“上面”；挖去部分的体积要减去，不能加上；棱长总和 = 4×(长+宽+高)。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：长方体长5、宽4、高3，6个面分成3组</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">上下面、前后面、左右面</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：计算表面积</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">2×(5×4+5×3+4×3)=94</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：计算体积</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">V = 5×4×3 = 60</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：无盖时去掉一个上面</div><div style="font-size:26px;color:#059669;font-weight:700;text-align:center;margin-top:8px">94 − 5×4 = 74</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g5k11',
        title: '11. 分数的意义和性质',
        html: '<p>把单位“1”<b>平均分成</b>若干份，表示这样一份或几份的数叫<b>分数</b>。分母表示平均分成几份，分子表示取了几份；表示其中一份的数叫<b>分数单位</b>。</p><div class="formula">分数与除法：a ÷ b = a/b （b ≠ 0）<br>真分数 ＜ 1，假分数 ≥ 1<br>分数的基本性质：分子分母同时乘或除以相同的数（0除外），分数大小不变</div><ol><li><b>约分</b>：把一个分数化成和它相等、但分子分母都比较小的分数，通常约成最简分数；</li><li><b>通分</b>：把几个分数化成分母相同而与原来相等的分数；</li><li>分子和分母只有公因数1的分数叫<b>最简分数</b>。</li></ol><p>例题：3/4 的分子分母同时乘2得 6/8，同时乘4得 12/16，大小不变，即 3/4 = 6/8 = 12/16。</p><div class="tip-box"><b>易错点：</b>分数的基本性质中同时乘或除以的数不能为0；约分要除到分子分母互质为止；分数单位由分母决定，分母是几，分数单位就是几分之一；假分数可以化成整数或带分数。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：分数的基本性质</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">分子分母同时乘或除以相同的数（0除外）</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：3/4 的分子分母同时乘 2</div><div style="font-size:28px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">3/4 = 6/8</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：同时乘 4</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">3/4 = 12/16</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：分数大小不变</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">3/4 = 6/8 = 12/16</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g5k12',
        title: '12. 图形的运动（三）',
        html: '<p><b>旋转</b>：图形绕某一点按某个方向转动一定角度。旋转的三要素是<b>旋转中心、旋转方向（顺时针或逆时针）、旋转角度</b>。旋转只改变图形的位置，不改变图形的形状和大小。</p><div class="formula">旋转三要素：绕哪个点 + 朝哪个方向 + 转多少度</div><p><b>平移</b>：图形沿某一方向移动一定的距离，形状、大小都不变，只是位置变了。平移时要选准一个对应点，数清它移动了几格，其他点跟着同样移动。</p><p>例题：钟面上的分针从“3”转到“6”，是绕中心点<b>顺时针</b>旋转了<b>90°</b>。</p><div class="tip-box"><b>易错点：</b>描述旋转必须说清三要素，缺一不可；旋转和平移都不改变图形的形状和大小；数平移格数要数对应点之间移动了几格，不要数两个图形之间的空格。</div>'
      },
      {
        id: 'g5k13',
        title: '13. 分数的加法和减法',
        html: '<p><b>同分母分数</b>相加减：分母不变，只把分子相加减，结果能约分的要约成最简分数。</p><div class="formula">同分母：a/c ± b/c = (a ± b)/c<br>异分母：先通分 → 化成同分母 → 再相加减</div><p><b>异分母分数</b>相加减：先通分，化成同分母分数，再按同分母分数加减法计算。因为分数单位不同，不能直接把分子、分母相加减。</p><p>分数加减混合运算：没有括号的从左往右依次计算，有括号的先算括号里面的；整数加法的交换律、结合律对分数同样适用，可以简便计算。</p><p>例题：1/5 + 2/5 = 3/5；1/2 + 1/3 = 3/6 + 2/6 = 5/6。</p><div class="tip-box"><b>易错点：</b>异分母分数必须先通分再计算，千万别把分母直接相加；计算结果要化成最简分数；1 − 3/8 要把1看成 8/8 再减。</div>'
      },
      {
        id: 'g5k14',
        title: '14. 折线统计图',
        html: '<p><b>折线统计图</b>用点的位置表示数量的多少，用折线的上升或下降表示数量的增减变化。它既能清楚地看出<b>数量的多少</b>，又能看出数量的<b>增减变化趋势</b>。</p><div class="formula">点的高低 → 数量的多少<br>折线的陡缓 → 变化的快慢（越陡变化越快）</div><p><b>复式折线统计图</b>可以同时表示两组数据，用不同的图例区分，便于比较两组数据的变化情况。</p><p>例题：某地区月平均气温用折线统计图表示，从1月到7月折线逐渐上升，说明气温逐渐升高；看图的起伏就能比较哪段时间变化最快。</p><div class="tip-box"><b>易错点：</b>读图要先看清横轴、纵轴各表示什么以及每一格代表多少；折线的陡缓反映变化快慢；看复式折线统计图一定要看清图例，别把两组数据看混。</div>'
      },
      {
        id: 'g5k15',
        title: '15. 数学广角——找次品',
        html: '<p>用天平找次品（次品比正品稍轻或稍重）的最优策略：把待测物品<b>尽量平均分成3份</b>，先称其中两份。</p><div class="formula">2～3个物品：至少称1次<br>4～9个物品：至少称2次<br>10～27个物品：至少称3次<br>28～81个物品：至少称4次</div><ol><li>把物品尽量平均分成3份，任取两份放在天平两端；</li><li>若天平平衡，次品在没称的那一份里；若不平衡，次品在轻（或重）的那一份里；</li><li>对含次品的那一份继续分成3份再称，直到找出次品。</li></ol><p>例题：9个零件中有1个较轻的次品。分成3、3、3三份，第一次称其中两份：平衡则次品在未称的3个中，不平衡则在轻的3个中；第二次从这3个中取2个称，即可找出次品。共需<b>2次</b>。</p><div class="tip-box"><b>易错点：</b>尽量平均分成3份，不能分成2份；要知道次品是轻还是重，否则策略不同；问的是“至少称几次能保证找到”，要考虑最不利的情况。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：9个零件尽量平均分成3份</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">3　3　3</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：第一次称，天平两端各放3个</div><div style="font-size:24px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">平衡 → 次品在未称的3个中</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：不平衡 → 次品在轻的那3个中</div><div style="font-size:24px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">范围缩小到3个</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：第二次从3个中取2个称</div><div style="font-size:28px;color:#059669;font-weight:700;text-align:center;margin-top:8px">找出次品，共称2次</div>'
        ],
        animInterval: 2200
      }
    ],
    questions: [
      {
        id: 'g5q1',
        type: 'fill',
        stem: '计算：0.8 × 0.7 = ___。（填小数）',
        answer: ['0.56'],
        analysis: '思路点拨：先按整数乘法算 8×7=56，两个因数中一共有两位小数，就从积的右边起数出两位点上小数点，得0.56。易错提醒：小数位数要数准，积是两位小数，不要写成5.6。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q2',
        type: 'single',
        stem: '小明坐在教室的第3列、第2行，用数对表示是（　）。',
        options: ['A. (2, 3)', 'B. (3, 2)', 'C. (3, 3)', 'D. (2, 2)'],
        answer: 1,
        analysis: '思路点拨：数对表示位置时先写列数、再写行数。第3列第2行就是 (3, 2)，选B。易错提醒：数对中两个数的顺序不能颠倒，(2, 3) 表示第2列第3行，是另一个位置。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q3',
        type: 'fill',
        stem: '计算：7.2 ÷ 0.8 = ___。（填数字）',
        answer: ['9'],
        analysis: '思路点拨：除数0.8有一位小数，把除数和被除数的小数点同时向右移动一位，变成 72 ÷ 8 = 9。易错提醒：被除数的小数点要和除数同时移动相同的位数，商不变。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q4',
        type: 'judge',
        stem: '抛一枚硬币，正面朝上和反面朝上的可能性相等。（判断对错）',
        answer: true,
        analysis: '思路点拨：硬币只有正、反两面，出现的结果各占一半，所以正面朝上和反面朝上的可能性相等，都是1/2，这句话是对的。易错提醒：可能性相等说明游戏公平，但每次抛的结果仍是不确定的。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q5',
        type: 'fill',
        stem: '解方程：x + 3.5 = 10，x = ___。（填小数）',
        answer: ['6.5'],
        analysis: '思路点拨：根据等式的性质，方程两边同时减去3.5，得 x = 10 − 3.5 = 6.5。易错提醒：解方程要写“解”字，等号对齐；求出后要把 x 的值代入原方程检验。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q6',
        type: 'fill',
        stem: '一个平行四边形的底是6厘米，高是4厘米，它的面积是___平方厘米。（填数字）',
        answer: ['24'],
        analysis: '思路点拨：平行四边形的面积 = 底 × 高 = 6 × 4 = 24（平方厘米）。易错提醒：高必须是底边上的垂直距离；面积要用面积单位“平方厘米”。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q7',
        type: 'fill',
        stem: '一条长20米的小路，每隔5米栽一棵树，两端都栽，一共要栽___棵树。（填数字）',
        answer: ['5'],
        analysis: '思路点拨：先求间隔数，20 ÷ 5 = 4（个）；两端都栽，棵数 = 间隔数 + 1 = 4 + 1 = 5（棵）。易错提醒：不要用20÷5直接当棵数，两端都栽时必须加1。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g5q8',
        type: 'judge',
        stem: '只根据从一个方向看到的图形，就能唯一确定立体图形的形状。（判断对错）',
        answer: false,
        analysis: '思路点拨：从一个方向看到的图形只能反映一个侧面的情况，背面可能被遮挡，不能唯一确定立体图形的形状，必须综合多个方向的信息，所以这句话是错的。易错提醒：观察物体要结合前面、左面、上面等多个方向来判断。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q9',
        type: 'single',
        stem: '下面各数中，是12的因数的是（　）。',
        options: ['A. 5', 'B. 4', 'C. 7', 'D. 8'],
        answer: 1,
        analysis: '思路点拨：12的因数有1、2、3、4、6、12，四个选项中只有4是12的因数，选B。易错提醒：因数是能整除这个数的数，5、7、8都不能整除12。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q10',
        type: 'fill',
        stem: '一个正方体的棱长是2厘米，它的体积是___立方厘米。（填数字）',
        answer: ['8'],
        analysis: '思路点拨：正方体的体积 = 棱长 × 棱长 × 棱长 = 2 × 2 × 2 = 8（立方厘米）。易错提醒：体积是8立方厘米，而表面积是 6×2²=24平方厘米，两者不要混淆。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q11',
        type: 'fill',
        stem: '把分数 3/4 化成分子是12的分数，3/4 = 12/___。（填数字）',
        answer: ['16'],
        analysis: '思路点拨：分子从3变成12，乘了4；根据分数的基本性质，分母也要乘4，4×4=16，所以填16。易错提醒：分子分母必须同时乘或除以相同的数（0除外），分数大小才不变。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q12',
        type: 'judge',
        stem: '图形旋转后，形状和大小都不变，只是位置变了。（判断对错）',
        answer: true,
        analysis: '思路点拨：旋转只改变图形的位置和方向，不改变图形的形状和大小，这句话是对的。易错提醒：描述旋转要说清旋转中心、旋转方向和旋转角度这三个要素。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q13',
        type: 'fill',
        stem: '计算：1/5 + 2/5 = ___。（填最简分数，如 3/4）',
        answer: ['3/5'],
        analysis: '思路点拨：同分母分数相加，分母不变，分子相加：1/5 + 2/5 = (1+2)/5 = 3/5。易错提醒：同分母分数相加减时分母不变，不能把分母也加起来变成2/10。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q14',
        type: 'single',
        stem: '折线统计图最主要的优点是（　）。',
        options: ['A. 能清楚看出数量的多少', 'B. 能清楚看出数量的增减变化趋势', 'C. 能看出各部分与总数的关系', 'D. 只能表示整数数据'],
        answer: 1,
        analysis: '思路点拨：折线统计图用点的位置表示数量多少，用折线的起伏表示增减变化，最主要的优点是能清楚看出数量的增减变化趋势，选B。易错提醒：看出部分与整体关系是扇形统计图的特点。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q15',
        type: 'fill',
        stem: '9个外观相同的零件中有1个次品（比正品轻），用天平至少称___次能保证找到这个次品。（填数字）',
        answer: ['2'],
        analysis: '思路点拨：把9个零件分成3、3、3三份，第一次称其中两份可把范围缩小到3个；第二次从这3个中取2个称，就能找出次品，共2次。易错提醒：尽量平均分成3份，考虑“保证找到”的最不利情况。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g5q16',
        type: 'fill',
        stem: '计算：1.25 × 8 = ___。（填数字）',
        answer: ['10'],
        analysis: '思路点拨：125 × 8 = 1000，因数中共有两位小数，从积的右边数两位点上小数点，得10.00，化简为10。易错提醒：1.25里有两位小数，点小数点后再去掉末尾的0。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q17',
        type: 'fill',
        stem: '计算：0.45 ÷ 0.5 = ___。（填小数）',
        answer: ['0.9'],
        analysis: '思路点拨：除数和被除数的小数点同时向右移动一位，变成 4.5 ÷ 5 = 0.9。易错提醒：商的小数点要和移动后被除数的小数点对齐，0.45÷0.5 的商是0.9，不是9。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q18',
        type: 'single',
        stem: '方程 2x − 4 = 10 的解是（　）。',
        options: ['A. x = 3', 'B. x = 7', 'C. x = 6', 'D. x = 14'],
        answer: 1,
        analysis: '思路点拨：方程两边同时加4，得 2x = 14；两边再同时除以2，得 x = 7，选B。检验：2×7−4=10，正确。易错提醒：解完方程要代入原方程检验。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q19',
        type: 'fill',
        stem: '一个三角形的底是8厘米，高是5厘米，它的面积是___平方厘米。（填数字）',
        answer: ['20'],
        analysis: '思路点拨：三角形的面积 = 底 × 高 ÷ 2 = 8 × 5 ÷ 2 = 40 ÷ 2 = 20（平方厘米）。易错提醒：三角形面积公式里的“÷2”不能漏掉，忘记除以2就会错算成40。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q20',
        type: 'fill',
        stem: '一个长方体长5厘米、宽4厘米、高3厘米，它的表面积是___平方厘米。（填数字）',
        answer: ['94'],
        analysis: '思路点拨：表面积 = 2×(长×宽 + 长×高 + 宽×高) = 2×(5×4 + 5×3 + 4×3) = 2×(20+15+12) = 2×47 = 94（平方厘米）。易错提醒：长方体有6个面，相对的面面积相等，要算三组面的面积再乘2。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g5q21',
        type: 'judge',
        stem: '一个数的因数的个数是有限的，倍数的个数是无限的。（判断对错）',
        answer: true,
        analysis: '思路点拨：一个数的因数最小是1，最大是它本身，个数有限；一个数的倍数最小是它本身，没有最大，个数无限。所以这句话是对的。易错提醒：因数和倍数都在非零自然数范围内讨论。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g5q22',
        type: 'fill',
        stem: '【难题】用简便方法计算：2.5 × 3.2 × 1.25 = ___。（填数字）',
        answer: ['10'],
        analysis: '思路点拨：把3.2拆成4×0.8，利用乘法结合律：(2.5×4)×(1.25×0.8)=10×1=10。易错提醒：看到2.5想4、看到1.25想8（或0.8），凑整计算；不能从左往右硬算。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g5q23',
        type: 'fill',
        stem: '【难题】用简便方法计算：4.8 × 9.9 = ___。（填小数）',
        answer: ['47.52'],
        analysis: '思路点拨：把9.9看成10−0.1，用乘法分配律：4.8×9.9 = 4.8×10 − 4.8×0.1 = 48 − 0.48 = 47.52。易错提醒：4.8×0.1=0.48，小数点位置要找准；分配律要使每一项都乘到。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g5q24',
        type: 'fill',
        stem: '【难题】解方程：3x + 2.4 = 4.5x，x = ___。（填小数）',
        answer: ['1.6'],
        analysis: '思路点拨：两边同时减3x，得 2.4 = 1.5x，即 1.5x = 2.4；两边同时除以1.5，得 x = 1.6。检验：3×1.6+2.4=7.2，4.5×1.6=7.2，相等。易错提醒：未知数在两边时，先通过等式性质把含x的项移到一边。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g5q25',
        type: 'fill',
        stem: '【难题】一个三角形和一个平行四边形等底等高，它们的面积之和是36平方厘米。平行四边形的面积是___平方厘米。（填数字）',
        answer: ['24'],
        analysis: '思路点拨：等底等高时，平行四边形的面积是三角形的2倍。设三角形面积为x，则平行四边形为2x，x+2x=36，3x=36，x=12，平行四边形面积=2×12=24（平方厘米）。易错提醒：先利用“2倍关系”设未知数，别把两者面积当成相等。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g5q26',
        type: 'fill',
        stem: '【难题】做一个无盖的长方体玻璃鱼缸，长5分米、宽4分米、高3分米，至少需要玻璃___平方分米。（填数字）',
        answer: ['74'],
        analysis: '思路点拨：无盖鱼缸只有5个面：底面 5×4=20，前后两面 2×(5×3)=30，左右两面 2×(4×3)=24，合计 20+30+24=74（平方分米）。易错提醒：无盖表示少算一个“上面”，不能按完整表面积94计算。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g5q27',
        type: 'fill',
        stem: '【难题】一个棱长6厘米的正方体木块，从上面挖去一个棱长2厘米的小正方体，剩下部分的体积是___立方厘米。（填数字）',
        answer: ['208'],
        analysis: '思路点拨：原正方体体积 = 6×6×6 = 216（立方厘米），挖去的小正方体体积 = 2×2×2 = 8（立方厘米），剩下 216 − 8 = 208（立方厘米）。易错提醒：挖去部分要用减法；“挖去”求体积，“挖穿”求表面积时情况不同，要认真读题。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g5q28',
        type: 'fill',
        stem: '【难题】一个分数，分子与分母的和是28，约分后是 2/5，原来的分数是___。（填如 8/20 的形式）',
        answer: ['8/20'],
        analysis: '思路点拨：约分后是2/5，说明原分数分子、分母分别是2和5的同一倍数k，即 2k/5k。由 2k+5k=28 得 7k=28，k=4，所以原分数是 8/20。易错提醒：约分前后分子分母同时缩小了相同的倍数，要用和（28）除以份数和（2+5=7）求出每份。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g5q29',
        type: 'fill',
        stem: '【难题】一条路长180米，每隔6米栽一棵树。若两端都栽，需要栽___棵；若两端都不栽，需要栽___棵。（两空答案用英文逗号分隔，如 10,8）',
        answer: ['31', '29'],
        analysis: '思路点拨：间隔数 = 180 ÷ 6 = 30（个）。两端都栽：棵数 = 间隔数 + 1 = 31（棵）；两端都不栽：棵数 = 间隔数 − 1 = 29（棵）。易错提醒：先求间隔数，再分清是“两端都栽”还是“两端都不栽”，一个加1、一个减1。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g5q30',
        type: 'fill',
        stem: '【难题】有27个外观相同的乒乓球，其中1个是次品（质量稍轻）。用天平至少称___次能保证找出这个次品。（填数字）',
        answer: ['3'],
        analysis: '思路点拨：每次称量有三种结果（左轻、平衡、右轻），称n次最多能从3ⁿ个物品中找出次品。因为 3³ = 27，所以至少称3次。具体做法：每次把待测物品尽量平均分成3份，称其中两份，逐步缩小范围。易错提醒：9个物品称2次，27个物品称3次，记住 3ⁿ 的规律。',
        mistakeType: 'method',
        level: 'hard'
      }
    ]
  }
]);
