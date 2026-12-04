window.ADD_CHAPTERS('primary', 'p-math', [
  {
    id: 'g2',
    name: '二年级数学',
    grade: '人教版·二年级上下册',
    desc: '100以内加减法 · 表内乘除法 · 有余数除法 · 万以内数的认识 · 克和千克 等',
    knowledge: [
      {
        id: 'g2k1',
        title: '1. 长度单位',
        html: '<p>量比较短的物体，用<b>厘米（cm）</b>作单位；量比较长的物体，用<b>米（m）</b>作单位。它们之间的关系是：</p><div class="formula">1米 = 100厘米　　3米 = 300厘米　　200厘米 = 2米</div><p>用尺子量物体时，把物体的一端对着尺子的“0”刻度，另一端对着几，就是几厘米。画线段要从刻度0画起，画到要求的长度停笔，并标出两个端点。</p><p>例：量一根铅笔，一端对着0，另一端对着刻度12，铅笔就长12厘米。</p><div class="tip-box"><b>易错点：</b>1米=100厘米，不是10厘米；比较长短时一定要先统一单位，如1米和99厘米，1米=100厘米，所以1米更长。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">先记住进率</div><div style="font-size:30px;color:#dc2626;font-weight:700">1米 = 100厘米</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">米换成厘米：添两个0</div><div style="font-size:30px;color:#2563eb;font-weight:700">3米 = 300厘米</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">厘米换成米：去两个0</div><div style="font-size:30px;color:#ea580c;font-weight:700">500厘米 = 5米</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">比较长短先统一单位</div><div style="font-size:26px;color:#dc2626;font-weight:700">1米 = 100厘米 &gt; 99厘米</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g2k2',
        title: '2. 100以内的加法和减法（二）',
        html: '<p>笔算两位数加减法，要做到<b>相同数位对齐，从个位算起</b>。</p><ol><li>进位加法：个位相加满十，向十位进1。如48+27，个位8+7=15，写5进1；十位4+2+1=7，得75。</li><li>退位减法：个位不够减，从十位退1当10再减。如62-28，个位2减8不够，用12-8=4；十位6退1剩5，5-2=3，得34。</li></ol><div class="formula">48 + 27 = 75　　62 - 28 = 34</div><p>连加、连减和加减混合运算，按<b>从左往右</b>的顺序算；有小括号的要先算小括号里面的。</p><div class="tip-box"><b>易错点：</b>进位加法别忘把进位的1加到十位；退位减法中十位要先减去退走的1再计算；列竖式时数位一定要对齐。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">进位加法：48 + 27</div><p style="font-size:14px">相同数位对齐，从个位算起</p><div style="font-size:28px;color:#dc2626;font-weight:700">个位 8+7=15　写5进1</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">十位别忘加进位的1</div><div style="font-size:28px;color:#2563eb;font-weight:700">4+2+1=7　所以 48+27=75</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">退位减法：62 - 28</div><p style="font-size:14px">个位2减8不够，从十位退1当10</p><div style="font-size:28px;color:#ea580c;font-weight:700">12-8=4</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">十位先减去退走的1</div><div style="font-size:28px;color:#dc2626;font-weight:700">5-2=3　所以 62-28=34</div>'
        ],
        animInterval: 2300
      },
      {
        id: 'g2k3',
        title: '3. 角的初步认识',
        html: '<p>角有<b>一个顶点和两条边</b>。角的大小只和两条边<b>张开的大小</b>有关，张得越大角越大，和边的长短没有关系。</p><p>直角就像书本的角，可以用三角尺上的直角比一比：比直角小的是锐角，比直角大的是钝角。</p><div class="formula">锐角 &lt; 直角 &lt; 钝角</div><p>长方形和正方形都有4个直角；把一张纸对折再对折，可以折出一个直角。</p><div class="tip-box"><b>易错点：</b>把角的两条边画长或画短，角的大小不变；判断直角要用三角尺比一比，不能用眼睛估。</div>'
      },
      {
        id: 'g2k4',
        title: '4. 表内乘法（一）',
        html: '<p>乘法是<b>求几个相同加数的和</b>的简便运算。4个2相加：2+2+2+2=8，写成乘法算式是2×4=8或4×2=8。</p><div class="formula">2×4=8　　口诀：二四得八</div><p>算式中的“×”读作“乘”。例如5×3=15，读作“5乘3等于15”，用的是口诀“三五十五”。</p><p>一句口诀通常可以算两道乘法题，如“三四十二”既能算3×4=12，也能算4×3=12。</p><div class="tip-box"><b>易错点：</b>“3个4相加”是4×3，不是3+4；背口诀时一般把较小的数放在前面，如3×5用“三五十五”。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">3个4相加，用乘法更简便</div><div style="font-size:26px;color:#dc2626;font-weight:700">4+4+4 = 4×3 = 12</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">读一读乘法算式</div><div style="font-size:26px;color:#2563eb;font-weight:700">5×3=15　读作：5乘3等于15</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">用口诀算得快</div><div style="font-size:30px;color:#ea580c;font-weight:700">三四十二　　三五十五</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">一句口诀算两题</div><div style="font-size:26px;color:#dc2626;font-weight:700">3×5=15　　5×3=15</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g2k5',
        title: '5. 观察物体（一）',
        html: '<p>从<b>不同的位置</b>观察同一个物体，看到的形状可能不一样。</p><p>站在物体前面看到的是正面，站在侧面看到的是侧面，站在上面看到的是上面。例如观察一个长方体盒子，从正面看是长方形，从上面看也是长方形，但大小可能不同。</p><p>观察用几个小正方体搭成的立体图形时，可以先数一数看到的图形有几列、每列有几层，再画出平面图形。</p><div class="tip-box"><b>易错点：</b>看到的是平面图形，不要画成立体图形；判断是谁看到的，要先找准那个人站的位置。</div>'
      },
      {
        id: 'g2k6',
        title: '6. 表内乘法（二）',
        html: '<p>7、8、9的乘法口诀是表内乘法的最后一部分，要熟记并用它解决实际问题。</p><div class="formula">7×8=56（七八五十六）　　8×9=72（八九七十二）　　9×9=81（九九八十一）</div><p>9的口诀有个小规律：9×1=9，9×2=18，9×3=27……积的十位依次多1，个位依次少1，十位与个位上的数相加都等于9。</p><div class="tip-box"><b>易错点：</b>不要把“七八五十六”背成“七八五十四”；求“几个几”时，先用乘法算出得数，再按题意加减其他数量。</div>'
      },
      {
        id: 'g2k7',
        title: '7. 认识时间',
        html: '<p>钟面上有<b>12个大格、60个小格</b>。时针走1大格是1小时，分针走1小格是1分钟，走1大格是5分钟。</p><div class="formula">1时 = 60分　　分针走1大格 = 5分</div><p>读时间先看时针：走过几就是几时；再看分针：指向几就用5乘几得到几分。如时针走过8，分针指向6，就是8时30分，写作8:30。</p><div class="tip-box"><b>易错点：</b>分针指向6是30分，不是6分；计算经过时间时可以一小格一小格往后数，满60分要换成1小时。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">先看时针（短针）</div><p style="font-size:14px">时针走过8，就是8时</p><div style="font-size:30px;color:#dc2626;font-weight:700">8 时</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">再看分针（长针）</div><p style="font-size:14px">分针指向6，5×6=30分</p><div style="font-size:30px;color:#2563eb;font-weight:700">30 分</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">合起来读时间</div><div style="font-size:30px;color:#ea580c;font-weight:700">8:30　8时30分</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">记住进率</div><div style="font-size:28px;color:#dc2626;font-weight:700">1时 = 60分</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g2k8',
        title: '8. 数学广角——搭配（一）',
        html: '<p>搭配问题要<b>有顺序地思考</b>，做到不重复、不遗漏。</p><p>用3个不同的数字组成两位数：十位有3种选法，十位定好后个位还有2种选法，一共3×2=6（个）。</p><div class="formula">2件上衣 × 3条裤子 = 6种穿法</div><p>组数时要注意：0不能放在最高位（十位）上，否则就不是两位数了。</p><div class="tip-box"><b>易错点：</b>搭配时不要东一个西一个地乱数，要按顺序一个一个地配；组数时十位是0的数不算两位数。</div>'
      },
      {
        id: 'g2k9',
        title: '9. 数据收集整理',
        html: '<p>收集数据的方法有<b>调查、投票、测量、记录</b>等。记录时常用画“正”字的方法，一个“正”字表示5。</p><p>把整理好的数据填入统计表，就能一眼看出数量的多少，回答“最多”“最少”“相差几”等问题。</p><div class="formula">合计 = 各组数量相加　　相差 = 较多数 - 较少数</div><div class="tip-box"><b>易错点：</b>统计时别漏掉任何一个数据；求“一共”要把所有组都加起来，求“相差”要用减法。</div>'
      },
      {
        id: 'g2k10',
        title: '10. 表内除法（一）',
        html: '<p>把一些物品<b>平均分</b>，每份分得同样多，叫做平均分。平均分可以用除法计算。</p><div class="formula">12个苹果，每4个一份，可以分成 12÷4=3（份）</div><p>除法算式各部分的名称：12÷4=3中，12是<b>被除数</b>，4是<b>除数</b>，3是<b>商</b>。求商时可以想乘法口诀：想“四（三）十二”，所以12÷4=3。</p><div class="tip-box"><b>易错点：</b>“平均分给4人”和“每4个一份”都用除法；别把被除数和除数写反，除号后面的数是每份个数或份数。</div>'
      },
      {
        id: 'g2k11',
        title: '11. 图形的运动（一）',
        html: '<p>生活中常见的图形运动有<b>轴对称、平移和旋转</b>。</p><ul><li>轴对称：对折后两边能完全重合，如蝴蝶、正方形。</li><li>平移：物体沿着直线移动，方向不变，如电梯上下、推拉窗户。</li><li>旋转：物体绕着一个点转动，如钟面上的指针、风车。</li></ul><div class="tip-box"><b>易错点：</b>平移只改变位置，不改变方向和大小；旋转是绕着一个点转，不是直直地移动。</div>'
      },
      {
        id: 'g2k12',
        title: '12. 混合运算',
        html: '<p>混合运算要记住运算顺序：</p><ol><li>没有括号，只有加减或只有乘除，按<b>从左往右</b>的顺序算。</li><li>既有乘除又有加减，<b>先算乘除，后算加减</b>。</li><li>有括号，<b>先算括号里面的</b>。</li></ol><div class="formula">36 + 4×5 = 36 + 20 = 56　　(50 - 26)÷4 = 24÷4 = 6</div><div class="tip-box"><b>易错点：</b>不要看到算式就从左往右硬算，如36+4×5不能先算36+4；括号会改变运算顺序，必须先算括号里的。</div>'
      },
      {
        id: 'g2k13',
        title: '13. 有余数的除法',
        html: '<p>平均分一些物品，有时不能正好分完，剩下的不够再分一份，剩下的数叫做<b>余数</b>。</p><div class="formula">17 ÷ 5 = 3 …… 2</div><p>读作“17除以5等于3余2”，其中3是商，2是余数。<b>余数一定要比除数小</b>，这是检查有余数除法是否正确的重要方法。</p><p>用竖式计算分四步：一商（想最大能商几）、二乘（商和除数相乘）、三减（被减数减去乘积）、四比（看余数是不是比除数小）。</p><div class="tip-box"><b>易错点：</b>余数不能等于或大于除数，如果余数比除数大，说明商小了要调大；解决问题时要根据情况用“进一法”或“去尾法”。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">17个苹果，每5个装一袋</div><p style="font-size:14px">最多装满几袋？还剩几个？</p><div style="font-size:28px;color:#dc2626;font-weight:700">17 ÷ 5</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">想口诀：三五十五</div><div style="font-size:28px;color:#2563eb;font-weight:700">商 3　　3×5=15</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">减去分掉的，剩下的就是余数</div><div style="font-size:28px;color:#ea580c;font-weight:700">17-15=2　余 2</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">检查：余数必须比除数小</div><div style="font-size:26px;color:#dc2626;font-weight:700">2 &lt; 5　正确　17÷5=3……2</div>'
        ],
        animInterval: 2300
      },
      {
        id: 'g2k14',
        title: '14. 万以内数的认识',
        html: '<p>万以内的数，从右边起依次是<b>个位、十位、百位、千位</b>。10个一是十，10个十是百，10个百是千。</p><div class="formula">3652 = 3个千 + 6个百 + 5个十 + 2个一</div><p>读数从高位读起，中间有一个0或连续两个0都只读一个“零”，末尾的0不读。如3005读作“三千零五”，3650读作“三千六百五十”。</p><p>比较大小先看位数，位数多的数大；位数相同就从最高位开始一位一位地比。</p><div class="tip-box"><b>易错点：</b>读数时中间和末尾的0处理不一样；求近似数要用“≈”，如312≈300，不能写成等号。</div>'
      },
      {
        id: 'g2k15',
        title: '15. 克和千克',
        html: '<p>称比较轻的物品用<b>克（g）</b>作单位，称比较重的物品用<b>千克（kg，也叫公斤）</b>作单位。</p><div class="formula">1千克 = 1000克　　2千克 = 2000克　　3000克 = 3千克</div><p>一枚2分硬币约重1克，一袋食盐约重500克，两袋食盐正好重1千克。计算时先看清单位，不同单位要换算成同一单位后再算。</p><div class="tip-box"><b>易错点：</b>1千克=1000克，不是100克；比较1千克和900克时，1千克=1000克，所以1千克更重。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">先记住进率</div><div style="font-size:30px;color:#dc2626;font-weight:700">1千克 = 1000克</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">千克换成克：添三个0</div><div style="font-size:28px;color:#2563eb;font-weight:700">3千克 = 3000克</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">克换成千克：去三个0</div><div style="font-size:28px;color:#ea580c;font-weight:700">5000克 = 5千克</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">不同单位先统一再比较</div><div style="font-size:26px;color:#dc2626;font-weight:700">1千克 = 1000克 &gt; 900克</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g2k16',
        title: '16. 数学广角——推理',
        html: '<p>推理就是根据已知条件，一步一步推出结论。</p><p>常用方法有<b>排除法</b>：先确定“不是什么”，再确定“是什么”；还有<b>列表法</b>：把条件整理在表格里，打“√”或“×”，看得更清楚。</p><p>例：甲、乙、丙三人分别喜欢语文、数学、英语。乙不喜欢语文也不喜欢数学，所以乙喜欢英语；甲不喜欢语文，英语已被乙选走，所以甲喜欢数学；最后丙喜欢语文。</p><div class="tip-box"><b>易错点：</b>每次只确定一种情况，确定后要把它从其他人的可能中排除；条件要一条一条地用，不能凭感觉乱猜。</div>'
      }
    ],
    questions: [
      {
        id: 'g2q1',
        type: 'single',
        stem: '量数学课本的长边，用哪个单位比较合适？',
        options: ['A. 米', 'B. 厘米', 'C. 千克', 'D. 时'],
        answer: 1,
        analysis: '思路点拨：数学课本的长边大约二十几厘米，量比较短的物体用“厘米”作单位；米用来量较长的物体，千克是质量单位，时是时间单位，所以选B。易错提醒：先看清题目问的是长度、质量还是时间，再选择合适的单位。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q2',
        type: 'fill',
        stem: '用竖式计算：48 + 27 = ___。（填数字）',
        answer: ['75', '七十五'],
        analysis: '思路点拨：相同数位对齐，从个位算起。个位8+7=15，满十向十位进1，个位写5；十位4+2=6，再加进位的1得7，所以48+27=75。易错提醒：进位的“1”一定别忘加到十位上。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g2q3',
        type: 'judge',
        stem: '把角的两条边画得更长，这个角就变大了。（判断对错）',
        answer: false,
        analysis: '思路点拨：角的大小只和两条边张开的大小有关，和边的长短没有关系。边画得再长，张口大小不变，角的大小就不变，所以这句话是错的。易错提醒：判断角的大小看“张口”，不要看边的长短。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q4',
        type: 'single',
        stem: '4个2相加，写成乘法算式是（　）。',
        options: ['A. 4+2', 'B. 2×4', 'C. 4-2', 'D. 2+4'],
        answer: 1,
        analysis: '思路点拨：乘法是求几个相同加数的和的简便运算。4个2相加就是2+2+2+2，写成乘法算式是2×4（也可以写成4×2），所以选B。易错提醒：“4个2相加”不是“4加2”，不要把加法算式当成乘法算式。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q5',
        type: 'single',
        stem: '小明站在长方体盒子的正前方观察，他看到的图形是（　）。',
        options: ['A. 圆形', 'B. 三角形', 'C. 长方形', 'D. 球'],
        answer: 2,
        analysis: '思路点拨：从正面观察长方体盒子，看到的是它的一个面，长方体的面一般是长方形，所以选C。易错提醒：观察物体看到的是平面图形，不是立体图形；圆和球都不可能是长方体正面的形状。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q6',
        type: 'fill',
        stem: '计算：7×8 = ___。（填数字）',
        answer: ['56', '五十六'],
        analysis: '思路点拨：用乘法口诀“七八五十六”，所以7×8=56。易错提醒：可以想7×7=49，49+7=56来验算，别把口诀记成“七八五十四”。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g2q7',
        type: 'single',
        stem: '钟面上，分针指向6，时针走过8，这时的时间是（　）。',
        options: ['A. 8:06', 'B. 6:40', 'C. 8:30', 'D. 6:30'],
        answer: 2,
        analysis: '思路点拨：时针走过8是8时；分针走1大格是5分，指向6就是5×6=30分，合起来是8:30，所以选C。易错提醒：分针指向6表示30分，不是6分。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g2q8',
        type: 'single',
        stem: '衣柜里有2件不同的上衣和3条不同的裤子，一次选一件上衣和一条裤子，一共有多少种不同的穿法？',
        options: ['A. 5种', 'B. 6种', 'C. 8种', 'D. 9种'],
        answer: 1,
        analysis: '思路点拨：每件上衣都可以配3条裤子，2件上衣一共2×3=6（种）穿法，所以选B。易错提醒：搭配问题要用乘法，不是把2和3加起来。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g2q9',
        type: 'fill',
        stem: '二(1)班同学喜欢的运动统计如下：跳绳12人，跑步9人，踢毽子7人。喜欢跳绳的比喜欢跑步的多___人。（填数字）',
        answer: ['3', '三'],
        analysis: '思路点拨：求“多几”用减法，12-9=3（人）。易错提醒：先看清统计表中的数据，求相差要用大数减小数，别算成12-7。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g2q10',
        type: 'single',
        stem: '12个苹果平均分给4个小朋友，每个小朋友分到几个？正确算式是（　）。',
        options: ['A. 12-4', 'B. 12+4', 'C. 12÷4', 'D. 4×12'],
        answer: 2,
        analysis: '思路点拨：把12个苹果平均分给4人，求每份是多少，用除法：12÷4=3（个），所以选C。易错提醒：“平均分”用除法计算，别看到“一共”就急着用加法。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q11',
        type: 'single',
        stem: '下面哪一个长度最长？',
        options: ['A. 99厘米', 'B. 1米', 'C. 89厘米', 'D. 9厘米'],
        answer: 1,
        analysis: '思路点拨：先统一单位，1米=100厘米。比较99厘米、100厘米、89厘米、9厘米，100厘米最大，所以1米最长，选B。易错提醒：米和厘米单位不同，不能直接比数字大小，要先换算。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q12',
        type: 'single',
        stem: '计算 62 - 28，正确的结果是（　）。',
        options: ['A. 34', 'B. 44', 'C. 35', 'D. 24'],
        answer: 0,
        analysis: '思路点拨：竖式计算时，个位2减8不够，从十位退1当10，12-8=4；十位6退1剩5，5-2=3，结果是34，选A。验算：34+28=62，正确。易错提醒：十位要先减去退走的1，别直接用6-2=4。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g2q13',
        type: 'fill',
        stem: '6个5相加的和是多少？用乘法计算：5×6=___。（填数字）',
        answer: ['30', '三十'],
        analysis: '思路点拨：6个5相加，用乘法5×6计算，口诀“五六三十”，得30。易错提醒：5×6表示6个5相加，不要写成5+6=11。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g2q14',
        type: 'single',
        stem: '一盒彩笔有9支，8盒这样的彩笔一共有多少支？',
        options: ['A. 17支', 'B. 63支', 'C. 72支', 'D. 81支'],
        answer: 2,
        analysis: '思路点拨：求8个9是多少，用乘法9×8=72（支），口诀“八九七十二”，所以选C。易错提醒：9+8=17是错的，求几个相同加数的和要用乘法。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g2q15',
        type: 'judge',
        stem: '用两根小棒摆成一个角，把其中一根小棒加长，这个角就变大了。（判断对错）',
        answer: false,
        analysis: '思路点拨：角的大小和边的长短无关，只和两条边张开的大小有关。加长小棒只是边变长了，张口没有变，角的大小不变，所以这句话是错的。易错提醒：判断角的大小要看“张口”，不要看边的长短。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q16',
        type: 'fill',
        stem: '小明8时20分开始做作业，做了25分钟，做完时是8时___分。（填数字）',
        answer: ['45', '四十五'],
        analysis: '思路点拨：从8时20分往后数25分钟，20+25=45（分），45分小于60分，不用向时进位，所以做完时是8时45分。易错提醒：分钟数相加满60要向前进1小时，本题不满60不用进。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g2q17',
        type: 'single',
        stem: '用2、5、8三张数字卡片，能组成多少个不同的两位数？（每张卡片只能用一次）',
        options: ['A. 3个', 'B. 6个', 'C. 9个', 'D. 4个'],
        answer: 1,
        analysis: '思路点拨：十位是2时有25、28，十位是5时有52、58，十位是8时有82、85，一共3×2=6（个），所以选B。易错提醒：要按十位从小到大的顺序组数，才不会遗漏或重复。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g2q18',
        type: 'single',
        stem: '二(2)班投票选班长，得票情况：小明15票，小红18票，小刚11票。下面说法正确的是（　）。',
        options: ['A. 小明得票最多', 'B. 小红比小明多3票', 'C. 小刚比小红少8票', 'D. 三人一共34票'],
        answer: 1,
        analysis: '思路点拨：小红18票最多，A错；18-15=3（票），小红比小明多3票，B对；18-11=7（票），小刚比小红少7票，C错；15+18+11=44（票），D错。易错提醒：比较多少和求相差都要看清数据，算完再逐个选项判断。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g2q19',
        type: 'judge',
        stem: '电梯从一楼上升到五楼，电梯的运动是平移。（判断对错）',
        answer: true,
        analysis: '思路点拨：平移是物体沿着直线移动，方向不改变。电梯直直地上下移动，方向和大小都没变，是平移，所以这句话是对的。易错提醒：旋转是绕着一个点转动，如钟面上的指针，不要和平移混淆。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q20',
        type: 'fill',
        stem: '计算：36 + 4×5 = ___。（填数字）',
        answer: ['56', '五十六'],
        analysis: '思路点拨：算式里既有加法又有乘法，要先算乘法4×5=20，再算36+20=56。易错提醒：不要从左往右先算36+4=40；没有括号时，有乘除要先算乘除。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g2q21',
        type: 'single',
        stem: '17个苹果，每5个装一袋，最多能装满几袋？还剩几个？',
        options: ['A. 装3袋，剩2个', 'B. 装2袋，剩7个', 'C. 装4袋，剩2个', 'D. 装3袋，剩3个'],
        answer: 0,
        analysis: '思路点拨：17÷5=3（袋）……2（个），因为3×5=15，17-15=2，余数2比除数5小，所以装满3袋还剩2个，选A。易错提醒：余数一定要比除数小，B中余数7比5大，说明还能再装满一袋，肯定不对。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g2q22',
        type: 'fill',
        stem: '一袋盐重500克，两袋这样的盐一共重___克。（填数字）',
        answer: ['1000', '一千'],
        analysis: '思路点拨：500+500=1000（克），也就是1000克=1千克。易错提醒：1千克=1000克，不是100克；两袋500克的盐正好重1千克。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g2q23',
        type: 'fill',
        stem: '3652是由___个千、6个百、5个十和2个一组成的。（填数字）',
        answer: ['3', '三'],
        analysis: '思路点拨：3652从右往左依次是个位2、十位5、百位6、千位3，所以是由3个千、6个百、5个十和2个一组成的。易错提醒：要认清数位，千位上的3表示3个千，不是3个百。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g2q24',
        type: 'fill',
        stem: '【难题】图书角原来有52本书，第一天借出18本，第二天又还回25本。现在图书角有多少本书？（填数字）',
        answer: ['59', '五十九'],
        analysis: '思路点拨：第一步求借出后剩下的：52-18=34（本）；第二步求还回后的总数：34+25=59（本）。易错提醒：要按事情发生的先后顺序一步一步算，别用52-25；做完要回头检查求的是不是“现在”的数量。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g2q25',
        type: 'single',
        stem: '【难题】每个书架有4层，每层放8本书。3个这样的书架一共放多少本书？',
        options: ['A. 12本', 'B. 24本', 'C. 96本', 'D. 64本'],
        answer: 2,
        analysis: '思路点拨：先算一个书架放多少本：4×8=32（本）；再算3个书架一共多少本：32×3=96（本），所以选C。易错提醒：别用4+8+3，也别只算一个书架的32本；两步乘法要按顺序全部算完。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g2q26',
        type: 'single',
        stem: '【难题】过河时可以选A、B、C三座桥中的一座，再选甲、乙两条路中的一条。已知不能走“A桥配甲路”这种走法，那么一共有多少种不同的走法？',
        options: ['A. 6种', 'B. 5种', 'C. 4种', 'D. 3种'],
        answer: 1,
        analysis: '思路点拨：不加限制时共有3×2=6（种）走法；其中“A桥配甲路”这1种不能走，所以6-1=5（种），选B。易错提醒：先算出所有搭配，再去掉不符合条件的那一种；不要一上来就乱数。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g2q27',
        type: 'fill',
        stem: '【难题】48名同学平均分成6组做游戏，每组有多少人？（填数字）',
        answer: ['8', '八'],
        analysis: '思路点拨：求每组人数用除法，48÷6=8（人），想口诀“六八四十八”。易错提醒：如果改成每8人分一组，则列式为48÷8=6（组），两问的除数不同，别把答案写反。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g2q28',
        type: 'fill',
        stem: '【难题】计算：(50 - 26) ÷ 4 = ___。（填数字）',
        answer: ['6', '六'],
        analysis: '思路点拨：算式里有括号，要先算括号里面的：50-26=24，再算24÷4=6。易错提醒：如果先算26÷4就错了；括号的作用是改变运算顺序，必须先算括号里面的。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g2q29',
        type: 'single',
        stem: '【难题】有22名同学去划船，每条船最多坐4人，至少需要租多少条船？',
        options: ['A. 5条', 'B. 6条', 'C. 7条', 'D. 4条'],
        answer: 1,
        analysis: '思路点拨：22÷4=5（条）……2（人），坐满5条船后还剩2人，这2人也要坐船，所以要5+1=6（条），选B。易错提醒：这是“进一法”，有余数就要多加1条船；不能只算商5条而把剩下的2人丢下。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g2q30',
        type: 'fill',
        stem: '【难题】用2、0、5、8四张数字卡片，组成最大的四位数是___。（填数字）',
        answer: ['8520'],
        analysis: '思路点拨：要组成最大的四位数，把四个数字从大到小排列：8、5、2、0，得到8520。易错提醒：0不能放在最高位（千位）；如果改问最小的四位数，要把除0外最小的2放在千位，其余从小到大排，是2058。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g2q31',
        type: 'fill',
        stem: '【难题】一辆小车最多能装3千克货物，已经装了1200克，还能再装___克。（填数字）',
        answer: ['1800'],
        analysis: '思路点拨：先统一单位：3千克=3000克；再算还能装的质量：3000-1200=1800（克）。易错提醒：千克和克的进率是1000，别算成300-1200；不同单位必须先换算成同一单位再计算。',
        mistakeType: 'calc',
        level: 'hard'
      },
      {
        id: 'g2q32',
        type: 'single',
        stem: '【难题】甲、乙、丙三人分别喜欢语文、数学、英语中的一门。已知：乙不喜欢语文也不喜欢数学；甲不喜欢语文。那么丙喜欢的是（　）。',
        options: ['A. 语文', 'B. 数学', 'C. 英语', 'D. 无法确定'],
        answer: 0,
        analysis: '思路点拨：先看条件最多的乙：乙既不喜欢语文也不喜欢数学，那乙一定喜欢英语。剩下语文和数学，甲不喜欢语文，所以甲喜欢数学，最后丙只能喜欢语文，选A。易错提醒：推理要从条件最多的入手，每确定一种就把他从其他人的可能中排除掉。',
        mistakeType: 'method',
        level: 'hard'
      }
    ]
  }
]);
