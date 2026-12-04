window.ADD_CHAPTERS('primary', 'p-math', [
  {
    id: 'g3', name: '三年级数学', grade: '人教版·三年级上下册',
    desc: '时分秒 · 万以内加减法 · 多位数乘一位数 · 长方形正方形 · 分数初步 · 除数是一位数的除法 · 面积 · 年月日 · 小数初步',
    knowledge: [
      {
        id: 'g3k1',
        title: '1. 时、分、秒',
        html: '<p>时间单位有<b>时、分、秒</b>。钟面上有12个大格、60个小格：时针走1大格是1小时，分针走1小格是1分，秒针走1小格是1秒。</p><div class="formula">1时 = 60分　　1分 = 60秒　　1时 = 3600秒</div><p>秒针走一圈共60小格，就是60秒，也就是1分；分针走一圈是60分，也就是1时。</p><ol><li>先看时针，确定是几时多；</li><li>再看分针，确定是多少分；</li><li>最后看秒针，确定是多少秒。</li></ol><p>例题：从7:40经过15分钟是几时几分？40+15=55（分），不满60分，所以是7:55。</p><div class="tip-box"><b>易错点：</b>1时=60分，不是100分；计算经过时间时，满60分要向前进1时，例如8:50再过20分是9:10，不是8:70。</div>'
      },
      {
        id: 'g3k2',
        title: '2. 万以内的加法和减法（一）（二）',
        html: '<p>万以内加减法是重要的计算基础。口算整百、整十数可以先把整百、整十数的首位相加；笔算一定要做到<b>相同数位对齐，从个位算起</b>。</p><div class="formula">加法：满十向前一位进1　　减法：不够减向前一位借1当10</div><ol><li>列竖式，相同数位对齐；</li><li>从个位开始计算；</li><li>加法哪一位满十就向前一位进1；减法哪一位不够减，就从前一位退1当10再减。</li></ol><p>例题：345+278，个位5+8=13写3进1；十位4+7+1=12写2进1；百位3+2+1=6，得623。</p><p>估算时可以把数看成接近的整百数：397≈400，204≈200，397+204≈600。</p><div class="tip-box"><b>易错点：</b>进位加别忘了加进位的1；退位减时，退位后的那一位要先减去1再计算。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：相同数位对齐，列竖式</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">　3 4 5<br>+ 2 7 8<br>——————</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：从个位算起，5+8=13</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">个位写3，向十位进1</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：十位 4+7+1=12</div><div style="font-size:26px;color:#ea580c;font-weight:700;text-align:center;margin-top:8px">十位写2，向百位进1</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：百位 3+2+1=6</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">345 + 278 = 623</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g3k3',
        title: '3. 测量',
        html: '<p>长度单位有<b>毫米、厘米、分米、米、千米</b>，质量单位有<b>克、千克、吨</b>。量较短的物体用毫米、厘米，量较长的路程用千米，称很重的物体用吨。</p><div class="formula">1千米 = 1000米　1米 = 10分米　1分米 = 10厘米　1厘米 = 10毫米<br>1吨 = 1000千克　1千克 = 1000克</div><ul><li>身份证的厚度约1毫米；</li><li>课桌高约7分米；</li><li>操场跑道一圈约400米；</li><li>一头大象约重4吨。</li></ul><div class="tip-box"><b>易错点：</b>相邻长度单位的进率是10，但千米和米之间的进率是1000；"吨"是质量单位，不是长度单位。</div>'
      },
      {
        id: 'g3k4',
        title: '4. 倍的认识',
        html: '<p>"倍"表示两个数之间的比较关系。求<b>一个数是另一个数的几倍</b>，用除法；求<b>一个数的几倍是多少</b>，用乘法。</p><div class="formula">几倍数 ÷ 1倍数 = 倍数　　1倍数 × 倍数 = 几倍数</div><p>例题：红花有4朵，黄花有12朵，黄花是红花的几倍？12÷4=3，黄花是红花的3倍。</p><p>画一画更清楚：把4朵红花看作1份，黄花有这样的3份，所以是3倍。</p><div class="tip-box"><b>易错点：</b>"是3倍"和"多3"意思完全不同；求几倍用除法，不要看到"倍"字就乘。</div>'
      },
      {
        id: 'g3k5',
        title: '5. 多位数乘一位数',
        html: '<p>多位数乘一位数用竖式计算：<b>从个位乘起，哪一位相乘满几十，就向前一位进几</b>。</p><div class="formula">从个位乘起　满几十向前一位进几</div><ol><li>相同数位对齐，从个位乘起；</li><li>用一位数依次去乘多位数每一位上的数；</li><li>哪一位乘得的积满几十，就向前一位进几。</li></ol><p>例题：213×3，个位3×3=9，十位1×3=3，百位2×3=6，得639。</p><p>0乘任何数都得0，中间的0也要乘，不能漏掉。</p><div class="tip-box"><b>易错点：</b>进位的数要加到下一位的乘积里，别忘记加；因数中间有0时，这一位也要乘，不能跳过。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：列出竖式，数位对齐</div><div style="font-size:26px;color:#334155;font-weight:700;text-align:center;margin-top:8px">　2 1 3<br>×　　3<br>——————</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：个位 3×3=9</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">个位写9</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：十位 1×3=3，百位 2×3=6</div><div style="font-size:26px;color:#7c3aed;font-weight:700;text-align:center;margin-top:8px">十位写3，百位写6</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：写出结果</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">213 × 3 = 639</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g3k6',
        title: '6. 长方形和正方形',
        html: '<p>长方形有4条边，<b>对边相等</b>，4个角都是直角；正方形<b>4条边都相等</b>，4个角也都是直角。封闭图形一周的长度叫做它的<b>周长</b>。</p><div class="formula">长方形周长 =（长 + 宽）× 2　　正方形周长 = 边长 × 4</div><p>例题：一个长方形长8厘米、宽5厘米，周长=(8+5)×2=13×2=26（厘米）。</p><p>用一根铁丝围成长方形再改围成正方形，铁丝长度不变，所以两个图形的周长相等。</p><div class="tip-box"><b>易错点：</b>周长是一周4条边的总长，别只算"长+宽"；周长用长度单位（厘米、米），不要写成面积单位。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：认清长和宽</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">长8厘米，宽5厘米</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：记住周长公式</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">周长 =（长 + 宽）× 2</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：代入计算</div><div style="font-size:28px;color:#ea580c;font-weight:700;text-align:center;margin-top:8px">(8 + 5) × 2 = 13 × 2 = 26</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：写出答案和单位</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">周长是26厘米</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g3k7',
        title: '7. 分数的初步认识',
        html: '<p>把一个整体<b>平均分</b>成若干份，这样的一份或几份可以用分数表示。分数线下面的数叫<b>分母</b>，表示平均分成几份；上面的数叫<b>分子</b>，表示取了几份。</p><div class="formula">1/2　1/3　3/4　（分母：平均分的份数　分子：取的份数）</div><p>例题：把一张纸平均分成4份，取其中3份，就是这张纸的3/4。</p><p>同分母分数相加减，<b>分母不变，只把分子相加减</b>：3/8+2/8=5/8。</p><div class="tip-box"><b>易错点：</b>不平均分不能用分数表示；比较同分子分数时，分母越大，每一份反而越小。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：先确认是不是平均分</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">平均分成4份</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：分母写总份数</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">分母是4</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：分子写取的份数</div><div style="font-size:26px;color:#7c3aed;font-weight:700;text-align:center;margin-top:8px">取3份，分子是3</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：写出分数</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">这个分数是 3/4</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g3k8',
        title: '8. 数学广角——集合',
        html: '<p>解决"重复计数"的问题，可以用<b>韦恩图（圈图）</b>来帮助思考。两个圈重叠的部分表示"两样都参加"的人，算总人数时这部分不能重复算。</p><div class="formula">总人数 = 参加A的 + 参加B的 − 两项都参加的</div><p>例题：参加语文小组12人，参加数学小组15人，两个小组都参加的有4人，总人数=12+15−4=23（人）。</p><div class="tip-box"><b>易错点：</b>直接把两组人数相加会把重叠的人算两次，一定要减去重复的人数。</div>'
      },
      {
        id: 'g3k9',
        title: '9. 位置与方向（一）',
        html: '<p>方向有<b>东、南、西、北</b>。地图通常按"上北下南、左西右东"绘制。看地图时先找到北方，再确定其他三个方向。</p><div class="formula">上北　下南　左西　右东</div><p>早上太阳从东方升起。面向太阳站立：前面是东，后面是西，左手边是北，右手边是南。中午太阳在南方，影子指向北方。</p><p>东北在东和北之间，东南在东和南之间，西南、西北依此类推。</p><div class="tip-box"><b>易错点：</b>确定方向要先找准参照标准，左右会随面向的方向改变；"东北"和"东南"容易混淆，要看清在两个方向的哪一侧。</div>'
      },
      {
        id: 'g3k10',
        title: '10. 除数是一位数的除法',
        html: '<p>除数是一位数的除法，<b>从被除数的最高位除起</b>，除到哪一位，就把商写在哪一位上面；每次除后余下的数必须比除数小。</p><div class="formula">被除数 ÷ 除数 = 商 …… 余数（余数要比除数小）</div><ol><li>从最高位除起，看够不够除；</li><li>除到哪一位，商就写在哪一位上；</li><li>每一步的余数必须比除数小。</li></ol><p>例题：84÷4，十位8÷4=2，个位4÷4=1，商是21。</p><p>有余数的除法可以用来解决"分组""平均分"的实际问题，如96支铅笔平均分给6个班，每班96÷6=16支。</p><div class="tip-box"><b>易错点：</b>除到某一位不够商1时要商0占位；余数一定要比除数小，如果余数比除数大，说明还可以再除。</div>'
      },
      {
        id: 'g3k11',
        title: '11. 复式统计表',
        html: '<p>把几个有联系的<b>单式统计表</b>合起来，就是<b>复式统计表</b>。它能同时统计几组数据，便于观察和比较。</p><div class="formula">复式统计表 = 几个单式统计表合并（能看出多组数据并比较）</div><p>看统计表时，先看清表头、横栏和竖栏各表示什么，再根据项目找到对应的数据。</p><p>例如统计男生、女生喜欢的运动，复式统计表能在一张表里同时看出两组人数，方便比较。</p><div class="tip-box"><b>易错点：</b>查找数据要先看清行标题和列标题，别把不同组的数据看混；合计是一行（列）数据的总和。</div>'
      },
      {
        id: 'g3k12',
        title: '12. 两位数乘两位数',
        html: '<p>两位数乘两位数：<b>先用第二个因数的个位去乘第一个因数，再用十位去乘，最后把两次乘得的积相加</b>。</p><div class="formula">先用个位乘 → 再用十位乘（末位对齐十位）→ 两次积相加</div><p>例题：23×12，先算23×2=46，再算23×10=230，最后46+230=276。</p><p>用十位上的1去乘23，得到的是23个十，也就是230，所以得数的末位要和十位对齐。</p><div class="tip-box"><b>易错点：</b>用十位上的数去乘时，得数末位要和十位对齐，不能和个位对齐；别把两次乘得的积直接写成相加的和而漏乘。</div>'
      },
      {
        id: 'g3k13',
        title: '13. 面积',
        html: '<p>物体表面或封闭图形的<b>大小</b>就是它们的面积。常用的面积单位有<b>平方厘米、平方分米、平方米</b>。</p><div class="formula">长方形面积 = 长 × 宽　　正方形面积 = 边长 × 边长</div><p>1平方分米=100平方厘米，1平方米=100平方分米。</p><p>例题：长25米、宽16米的长方形操场，面积=25×16=400（平方米）。</p><p>如果两个长方形周长相等，它们的面积不一定相等；面积相等，周长也不一定相等。</p><div class="tip-box"><b>易错点：</b>面积单位要带"平方"二字；周长用长度单位、面积用面积单位，千万别混用；计算面积用"长×宽"，不是"(长+宽)×2"。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：分清面积和周长</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">面积表示表面的大小</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：记住面积公式</div><div style="font-size:26px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">长方形面积 = 长 × 宽</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：代入数据计算</div><div style="font-size:28px;color:#ea580c;font-weight:700;text-align:center;margin-top:8px">25 × 16 = 400</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：写对面积单位</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">面积是400平方米</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g3k14',
        title: '14. 年、月、日',
        html: '<p>一年有<b>12个月</b>。<b>大月31天</b>：1、3、5、7、8、10、12月；<b>小月30天</b>：4、6、9、11月；2月平年28天、闰年29天。</p><div class="formula">平年365天　闰年366天<br>四年一闰：年份÷4能整除的是闰年（整百年要÷400）</div><p>例题：2024÷4=506，能被4整除，所以2024年是闰年，全年366天；2023不能被4整除，是平年，全年365天。</p><p>还可以用口诀"一三五七八十腊，三十一天永不差"记住大月。</p><div class="tip-box"><b>易错点：</b>判断闰年不能只看是不是2的倍数；整百年必须是400的倍数才是闰年，如1900年不是闰年，2000年是闰年。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">步骤1：一年12个月</div><div style="font-size:24px;color:#334155;font-weight:700;text-align:center;margin-top:8px">大月31天，小月30天</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">步骤2：看2月的天数</div><div style="font-size:26px;color:#2563eb;font-weight:700;text-align:center;margin-top:8px">平年28天，闰年29天</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">步骤3：判断是不是闰年</div><div style="font-size:28px;color:#dc2626;font-weight:700;text-align:center;margin-top:8px">2024 ÷ 4 = 506（整除）</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">步骤4：得出结论</div><div style="font-size:30px;color:#059669;font-weight:700;text-align:center;margin-top:8px">2024是闰年，全年366天</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g3k15',
        title: '15. 小数的初步认识',
        html: '<p>像0.5、3.8、12.5这样的数叫<b>小数</b>。中间的小圆点叫<b>小数点</b>，左边是整数部分，右边是小数部分。0.1表示十分之一，0.01表示百分之一。</p><div class="formula">0.1 = 1/10　　0.01 = 1/100　　小数末尾添0，大小不变</div><p>比较小数大小：先比整数部分，整数部分相同，再依次比较十分位、百分位。如0.8&gt;0.78，因为十分位8大于7。</p><p>小数加减法：小数点对齐，按整数加减法计算，得数里点上小数点。</p><div class="tip-box"><b>易错点：</b>0.5和0.50的大小相等；比较0.8和0.78时，不能只看后面的数78比8大。</div>'
      },
      {
        id: 'g3k16',
        title: '16. 数学广角——搭配（二）',
        html: '<p>搭配问题要<b>有顺序地思考</b>，做到不重复、不遗漏。可以用连线或一一列举的方法。</p><div class="formula">m种上衣 × n种下装 = m × n 种不同搭配</div><p>例题：3件上衣配2条裤子，每件上衣都有2种配法，共3×2=6（种）不同穿法。</p><p>如果是从几种颜色中选2种不同颜色，第一个位置有m种选法，第二个位置少1种，共m×(m−1)种。</p><div class="tip-box"><b>易错点：</b>列举时要按固定顺序，否则容易重复或遗漏；注意题目中"每个只能选一次"这样的限制条件。</div>'
      }
    ],
    questions: [
      {
        id: 'g3q1',
        type: 'single',
        stem: '秒针走一圈是（　）。',
        options: ['A. 60秒', 'B. 60分', 'C. 1时', 'D. 12秒'],
        answer: 0,
        analysis: '思路点拨：钟面上一圈有60个小格，秒针走1小格是1秒，走一圈就是60秒，也就是1分。所以选A。易错提醒：秒针走一圈是60秒，不是60分，更不是1时。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q2',
        type: 'fill',
        stem: '计算：345 + 278 = ___。（填数字）',
        answer: ['623'],
        analysis: '思路点拨：列竖式，相同数位对齐，从个位算起。个位5+8=13，写3进1；十位4+7+1=12，写2进1；百位3+2+1=6。所以345+278=623。易错提醒：十位、百位都要加上进位的1。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g3q3',
        type: 'fill',
        stem: '1千米 = ___米，1吨 = ___千克。（依次填数字）',
        answer: ['1000', '1000'],
        analysis: '思路点拨：千米和米之间的进率是1000，所以1千米=1000米；吨和千克之间的进率也是1000，所以1吨=1000千克。易错提醒：相邻长度单位（米、分米、厘米、毫米）的进率是10，但千米和米的进率是1000。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q4',
        type: 'single',
        stem: '8是2的（　）倍。',
        options: ['A. 2', 'B. 4', 'C. 6', 'D. 16'],
        answer: 1,
        analysis: '思路点拨：求8是2的几倍，用除法计算：8÷2=4，所以8是2的4倍，选B。易错提醒：求"几倍"用除法，不要看到"倍"字就用乘法。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g3q5',
        type: 'judge',
        stem: '面向东面站立时，你的右手边是南方。（判断对错）',
        answer: true,
        analysis: '思路点拨：面向东站立，前面是东，后面是西，伸开双手，左手边是北，右手边是南。所以这句话是对的。易错提醒：左右方向会随面向的方向改变，可以先记住"上北下南、左西右东"再转身想。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g3q6',
        type: 'judge',
        stem: '复式统计表只能统计一组数据。（判断对错）',
        answer: false,
        analysis: '思路点拨：单式统计表只统计一组数据，复式统计表是把几个有联系的单式统计表合起来，能同时统计几组数据并便于比较。所以这句话是错的。易错提醒："复式"就是"多组"的意思。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q7',
        type: 'fill',
        stem: '一年有___个月，其中大月有___个。（依次填数字）',
        answer: ['12', '7'],
        analysis: '思路点拨：一年有12个月；大月是1、3、5、7、8、10、12月，共7个，每月31天。易错提醒：8月是大月，别数漏；小月是4、6、9、11月，共4个。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q8',
        type: 'single',
        stem: '0.5和0.50的大小关系是（　）。',
        options: ['A. 0.5＞0.50', 'B. 0.5＜0.50', 'C. 0.5＝0.50', 'D. 无法比较'],
        answer: 2,
        analysis: '思路点拨：小数的末尾添上0或去掉0，小数的大小不变。0.50就是把0.5的末尾添了一个0，两者相等，选C。易错提醒：小数末尾的0不改变大小，但小数中间的0不能随便去掉。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q9',
        type: 'fill',
        stem: '用红、黄、蓝3种颜色给2个不同的盒子涂色，要求两个盒子颜色不同，一共有___种不同的涂法。（填数字）',
        answer: ['6'],
        analysis: '思路点拨：第一个盒子有3种颜色可选，第二个盒子不能用同色，只剩2种，所以共有3×2=6（种）不同涂法。易错提醒：两个盒子是不同的，交换颜色算不同的涂法；必须有顺序地列举，做到不重不漏。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g3q10',
        type: 'fill',
        stem: '2时 = ___分，120秒 = ___分。（依次填数字）',
        answer: ['120', '2'],
        analysis: '思路点拨：1时=60分，2时=2×60=120分；60秒=1分，120秒里有2个60秒，所以120秒=2分。易错提醒：时化分乘60，秒化分除以60，别把进率记成100。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g3q11',
        type: 'single',
        stem: '估算397 + 204的和，大约是（　）。',
        options: ['A. 500', 'B. 600', 'C. 700', 'D. 400'],
        answer: 1,
        analysis: '思路点拨：397接近400，204接近200，400+200=600，所以和大约是600，选B。易错提醒：估算是把数看成接近的整百数，再计算，不是精确计算。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g3q12',
        type: 'judge',
        stem: '一支铅笔长约18分米。（判断对错）',
        answer: false,
        analysis: '思路点拨：1分米=10厘米，18分米=180厘米，比课桌还高得多，不可能是铅笔的长度。一支铅笔应约18厘米。所以这句话是错的。易错提醒：估计长度要结合生活经验，先想清楚单位的大小。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q13',
        type: 'fill',
        stem: '计算：213 × 3 = ___。（填数字）',
        answer: ['639'],
        analysis: '思路点拨：从个位乘起：个位3×3=9，十位1×3=3，百位2×3=6，所以213×3=639。易错提醒：从个位开始依次乘每一位，别漏乘中间的0。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g3q14',
        type: 'fill',
        stem: '一个长方形长8厘米，宽5厘米，它的周长是___厘米。（填数字）',
        answer: ['26'],
        analysis: '思路点拨：长方形周长=(长+宽)×2=(8+5)×2=13×2=26（厘米）。易错提醒：周长是一周4条边的总长，别只算8+5=13。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g3q15',
        type: 'single',
        stem: '把一张纸平均分成4份，其中3份是这张纸的（　）。',
        options: ['A. 1/4', 'B. 3/4', 'C. 4/3', 'D. 1/3'],
        answer: 1,
        analysis: '思路点拨：平均分成4份，分母就是4；取了其中3份，分子就是3，所以是这张纸的3/4，选B。易错提醒：分母表示平均分的份数，分子表示取的份数，位置不能颠倒。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q16',
        type: 'fill',
        stem: '计算：84 ÷ 4 = ___。（填数字）',
        answer: ['21'],
        analysis: '思路点拨：从最高位除起：十位8÷4=2，商2写在十位上；个位4÷4=1，商1写在个位上，所以84÷4=21。易错提醒：除到哪一位，商就写在哪一位上面。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g3q17',
        type: 'fill',
        stem: '计算：23 × 12 = ___。（填数字）',
        answer: ['276'],
        analysis: '思路点拨：先用个位乘：23×2=46；再用十位乘：23×10=230；最后相加：46+230=276。易错提醒：用十位上的1去乘，得到的是23个十，得数末位要和十位对齐。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g3q18',
        type: 'single',
        stem: '一个正方形边长是4厘米，它的面积是（　）平方厘米。',
        options: ['A. 8', 'B. 16', 'C. 12', 'D. 20'],
        answer: 1,
        analysis: '思路点拨：正方形面积=边长×边长=4×4=16（平方厘米），选B。易错提醒：4×4是面积16平方厘米，而4×4若算周长则是边长×4=16厘米，数值虽同但意义和单位不同，要看清求的是什么。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g3q19',
        type: 'judge',
        stem: '2024年是闰年，全年有366天。（判断对错）',
        answer: true,
        analysis: '思路点拨：2024÷4=506，能被4整除，所以2024年是闰年，2月有29天，全年366天。这句话是对的。易错提醒：判断闰年用年份除以4，整百年要除以400。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g3q20',
        type: 'fill',
        stem: '比较大小：0.8 ___ 0.78。（填“＞”或“＜”）',
        answer: ['＞'],
        analysis: '思路点拨：两个数的整数部分都是0，接着比十分位：0.8的十分位是8，0.78的十分位是7，8大于7，所以0.8＞0.78。易错提醒：不要把0.78看成"78"就认为它比8大，要从高位依次比起。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g3q21',
        type: 'single',
        stem: '三（1）班参加语文小组的有12人，参加数学小组的有15人，两个小组都参加的有4人。参加小组的共有（　）人。',
        options: ['A. 27', 'B. 23', 'C. 31', 'D. 19'],
        answer: 1,
        analysis: '思路点拨：用韦恩图想，12+15会把两个都参加的4人算两次，所以要减去一次：12+15−4=23（人），选B。易错提醒：重叠部分只能算一次，必须减去重复的人数。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g3q22',
        type: 'fill',
        stem: '【难题】小明从家到学校要走15分钟，他早上7:40从家出发，到学校的时间是___。（用“时:分”表示）',
        answer: ['7:55'],
        analysis: '思路点拨：从7:40出发，经过15分钟，分钟数40+15=55（分），不满60分，不需要进位，所以到校时间是7:55。易错提醒：如果分钟数满60，要向"时"进1，例如7:50过20分是8:10。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g3q23',
        type: 'single',
        stem: '【难题】一本书有128页，小明每天读24页，读了5天后还剩（　）页没读。',
        options: ['A. 8', 'B. 16', 'C. 24', 'D. 120'],
        answer: 0,
        analysis: '思路点拨：先算5天读了多少页：24×5=120（页）；再算剩下多少页：128−120=8（页）。所以选A。易错提醒：这是两步应用题，要先求已读页数，再求剩余页数，别直接用128÷5。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g3q24',
        type: 'fill',
        stem: '【难题】一个长方形花坛长12米，宽8米。沿着花坛走一圈是___米；如果改成一个周长相等的正方形，正方形边长是___米。（依次填数字）',
        answer: ['40', '10'],
        analysis: '思路点拨：长方形周长=(12+8)×2=20×2=40（米）。改围成正方形后铁丝长度不变，周长仍是40米，所以正方形边长=40÷4=10（米）。易错提醒：周长相等的两个图形，形状可以不同；第二问要用周长除以4，不是除以2。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g3q25',
        type: 'single',
        stem: '【难题】一根绳子，第一次用去它的3/8，第二次用去它的2/8，两次一共用去这根绳子的（　）。',
        options: ['A. 5/8', 'B. 1/8', 'C. 5/16', 'D. 6/8'],
        answer: 0,
        analysis: '思路点拨：同分母分数相加，分母不变，分子相加：3/8+2/8=(3+2)/8=5/8。所以选A。易错提醒：不要把分母也相加变成5/16；求"一共用去"用加法，不是减法。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g3q26',
        type: 'fill',
        stem: '【难题】96支铅笔平均分给4个班，每班分得___支；如果平均分给6个班，每班分得___支。（依次填数字）',
        answer: ['24', '16'],
        analysis: '思路点拨：平均分给4个班：96÷4=24（支）；平均分给6个班：96÷6=16（支）。易错提醒：分的班数越多，每班分得的越少；计算除法时从最高位除起，商写在对应的数位上。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g3q27',
        type: 'single',
        stem: '【难题】一个长方形操场长25米，宽16米，它的面积是（　）平方米。',
        options: ['A. 41', 'B. 82', 'C. 400', 'D. 410'],
        answer: 2,
        analysis: '思路点拨：长方形面积=长×宽=25×16=400（平方米），选C。易错提醒：25+16=41是长与宽的和不是面积；(25+16)×2=82是周长，别把面积公式和周长公式混用。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g3q28',
        type: 'judge',
        stem: '【难题】2023年的2月有29天。（判断对错）',
        answer: false,
        analysis: '思路点拨：2023÷4余3，不能被4整除，所以2023年是平年，2月只有28天，全年365天。这句话是错的。易错提醒：只有闰年的2月才是29天；整百年还要除以400来判断。',
        mistakeType: 'concept',
        level: 'hard'
      },
      {
        id: 'g3q29',
        type: 'fill',
        stem: '【难题】一盒彩笔12.5元，一本笔记本3.8元，买这两样一共要___元；付出20元，应找回___元。（依次填小数）',
        answer: ['16.3', '3.7'],
        analysis: '思路点拨：一共要12.5+3.8=16.3（元）；应找回20−16.3=3.7（元）。易错提醒：小数加减法要把小数点对齐再计算；求"找回"用付出的钱减去花掉的钱。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g3q30',
        type: 'single',
        stem: '【难题】学校买了14盒粉笔，每盒有24支，一共买了（　）支。',
        options: ['A. 336', 'B. 326', 'C. 236', 'D. 346'],
        answer: 0,
        analysis: '思路点拨：14×24=14×20+14×4=280+56=336（支），选A。易错提醒：两位数乘两位数，先用个位乘、再用十位乘，最后把两次的积相加；用十位乘时得数末位要和十位对齐。',
        mistakeType: 'calc',
        level: 'hard'
      }
    ]
  }
]);
