window.ADD_CHAPTERS('primary', 'p-math', [
  {
    id: 'g1',
    name: '一年级数学',
    grade: '人教版·一年级上下册',
    desc: '20以内加减法 · 100以内数的认识 · 认识图形 · 人民币 · 找规律 等',
    knowledge: [
      {
        id: 'g1k1',
        title: '1. 数一数',
        html: '<p>数物体时，要<b>一个一个对着数</b>：手指点到哪个物体，就数到那个数。数完以后再从头检查一遍，做到不重复、不遗漏。</p><div class="formula">1　2　3　4　5　6　7　8　9　10</div><p>例：盘子里有3个苹果，又放进去2个。一个一个数：1、2、3、4、5，一共5个。</p><div class="tip-box"><b>易错点：</b>物体排得乱时容易漏数或重复数。可以数一个就在旁边画一个小记号，这样就不会数错啦。</div>'
      },
      {
        id: 'g1k2',
        title: '2. 比多少',
        html: '<p>比较两种物体谁多谁少，最方便的方法是<b>一一对应</b>：把一个苹果对着一个梨摆成两排，看哪排多出来。</p><div class="formula">多出来的个数 = 大数 - 小数</div><p>例：8个苹果和5个梨，一个对着一个摆，苹果多出3个，所以苹果比梨多3个，梨比苹果少3个。</p><div class="tip-box"><b>易错点：</b>问"A比B多几"要用大的数减小的数，别用小数减大数；"多几"和"少几"答案是同一个数。</div>'
      },
      {
        id: 'g1k3',
        title: '3. 位置',
        html: '<p>我们常用<b>前、后、左、右、上、下</b>来说物体的位置。说位置时，要先看清<b>以谁为标准</b>。</p><p>排队问题：从前面数小明是第6个，从后面数是第5个。小明被数了两次，所以：</p><div class="formula">总人数 = 从前数的序号 + 从后数的序号 - 1</div><p>例：6 + 5 - 1 = 10（人）。</p><div class="tip-box"><b>易错点：</b>面对面的两个人，左右是相反的；排队时别忘了减掉重复数到的"自己"。</div>'
      },
      {
        id: 'g1k4',
        title: '4. 1—5的认识和加减法',
        html: '<p>一个数可以<b>分成</b>两个数，两个数也可以<b>合成</b>一个数。合起来用加法，去掉一部分用减法。</p><div class="formula">5 可以分成 1 和 4，也可以分成 2 和 3</div><div class="formula">3 + 2 = 5　　5 - 2 = 3</div><p>例：手里有3颗糖，再拿2颗，一共3+2=5颗；吃掉2颗，还剩5-2=3颗。</p><div class="tip-box"><b>易错点：</b>0也是数，如3-3=0；减法要从总数里去掉，不是把两个数合并。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">把5个圆片分成两堆</div><p style="font-size:14px">5 可以分成 1 和 4</p><div style="font-size:30px;color:#dc2626;font-weight:700">5 → 1 + 4</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">换一种分法</div><p style="font-size:14px">5 还可以分成 2 和 3</p><div style="font-size:30px;color:#2563eb;font-weight:700">5 → 2 + 3</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">合起来用加法</div><div style="font-size:30px;color:#ea580c;font-weight:700">2 + 3 = 5</div>',
          '<div style="font-size:18px;color:#0891b2;font-weight:700">去掉用减法</div><div style="font-size:30px;color:#dc2626;font-weight:700">5 - 2 = 3</div>'
        ],
        animInterval: 2000
      },
      {
        id: 'g1k5',
        title: '5. 认识图形（一）',
        html: '<p>生活中常见的立体图形有<b>长方体、正方体、圆柱、球</b>。</p><ul><li>长方体：像牙膏盒，有6个面，相对的面一样大。</li><li>正方体：像魔方，6个面都是一样大的正方形。</li><li>圆柱：像易拉罐，上下两个圆面一样大，侧面弯曲。</li><li>球：像篮球，圆滚滚，可以向各个方向滚动。</li></ul><div class="tip-box"><b>易错点：</b>球和圆柱都会滚，但球能向各个方向滚，圆柱只能顺着侧面滚；不要把"正方体"和"正方形"混为一谈，一个是立体图形，一个是平面图形。</div>'
      },
      {
        id: 'g1k6',
        title: '6. 6—10的认识和加减法',
        html: '<p>6到10各数都可以分成两部分。<b>10的分与合</b>特别重要，它是后面"凑十法"的基础。</p><div class="formula">10 = 1+9 = 2+8 = 3+7 = 4+6 = 5+5</div><p>连加连减要按<b>从左往右</b>的顺序算：</p><div class="formula">3 + 4 + 2 = 7 + 2 = 9</div><div class="tip-box"><b>易错点：</b>连加时不要只算后两个数；算完第一步要把结果记清楚，再算第二步。</div>'
      },
      {
        id: 'g1k7',
        title: '7. 11—20各数的认识',
        html: '<p>11到20这些数，都是由<b>1个十</b>和<b>几个一</b>组成的。从右边起，第一位是<b>个位</b>，第二位是<b>十位</b>。</p><div class="formula">1个十 + 5个一 = 15</div><p>比较两位数的大小，先比十位上的数；十位相同，再比个位上的数。</p><div class="tip-box"><b>易错点：</b>11里的两个"1"意思不一样：十位上的1表示1个十，个位上的1表示1个一。20里有2个十，个位是0，不能写成2。</div>'
      },
      {
        id: 'g1k8',
        title: '8. 认识钟表',
        html: '<p>钟面上有12个数字，<b>短针是时针，长针是分针</b>。</p><ol><li>整时：分针指向12，时针指向几就是几时。</li><li>半时：分针指向6，时针在两个数字中间，走过几就是几时半。</li></ol><div class="formula">分针指12 → 8:00（8时）　　分针指6 → 8:30（8时半）</div><div class="tip-box"><b>易错点：</b>半时时时针不在数字上，而是在两个数字中间；走过8没到9，是8时半，不是9时半。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">第一步：先看分针（长针）</div><p style="font-size:14px">分针指向 12，说明是整时</p><div style="font-size:30px;color:#dc2626;font-weight:700">分针 → 12</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">第二步：再看时针（短针）</div><p style="font-size:14px">时针指向 8，就是 8 时</p><div style="font-size:30px;color:#2563eb;font-weight:700">8:00　8时</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">第三步：半时怎么认</div><p style="font-size:14px">分针指向 6，时针在两个数中间</p><div style="font-size:30px;color:#ea580c;font-weight:700">8:30　8时半</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g1k9',
        title: '9. 20以内的进位加法',
        html: '<p>当两个数相加满十时，用<b>凑十法</b>最方便。口诀是：<b>看大数，拆小数，凑成十，加剩数</b>。</p><p>例：9 + 6</p><ol><li>看大数9，想9再添1就凑成10。</li><li>把小数6分成1和5。</li><li>先算9+1=10，再算10+5=15。</li></ol><div class="formula">9 + 6 = 9 + 1 + 5 = 10 + 5 = 15</div><div class="tip-box"><b>易错点：</b>拆小数时，拆出的第一部分必须正好让大数凑成10；凑十后别忘了加剩下的那部分。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">看大数 9：它差几凑成10？</div><div style="font-size:30px;color:#dc2626;font-weight:700">9 + 1 = 10</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">拆小数 6</div><div style="font-size:30px;color:#2563eb;font-weight:700">6 → 1 + 5</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">凑成十，再加剩下的5</div><div style="font-size:30px;color:#ea580c;font-weight:700">10 + 5 = 15</div>'
        ],
        animInterval: 2000
      },
      {
        id: 'g1k10',
        title: '10. 认识图形（二）',
        html: '<p>这一册认识的是<b>平面图形</b>：长方形、正方形、平行四边形、三角形和圆。</p><ul><li>长方形：对边相等，有4个角。</li><li>正方形：4条边一样长，4个角一样大。</li><li>三角形：有3条边、3个角。</li><li>圆：弯弯的封闭曲线，没有角。</li></ul><p>两个完全一样的正方形并排可以拼成一个长方形；两个完全一样的三角形可以拼成一个正方形或平行四边形。</p><div class="tip-box"><b>易错点：</b>正方形是特殊的长方形，但它的4条边必须一样长；圆没有直直的边，不要画成多边形。</div>'
      },
      {
        id: 'g1k11',
        title: '11. 20以内的退位减法',
        html: '<p>个位不够减时，用<b>破十法</b>：把十几拆成10和几，先用10去减，再加上剩下的数。</p><p>例：13 - 8</p><ol><li>把13分成10和3。</li><li>先算10-8=2。</li><li>再算2+3=5。</li></ol><div class="formula">13 - 8 = 10 - 8 + 3 = 2 + 3 = 5</div><p>还可以<b>想加算减</b>：因为8+5=13，所以13-8=5。</p><div class="tip-box"><b>易错点：</b>破十法最后一步是"加"剩下的3，不是减；也可以用加法验算：差+减数=被减数。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">个位3减8不够减怎么办？</div><div style="font-size:30px;color:#dc2626;font-weight:700">13 → 10 + 3</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">用10去减8</div><div style="font-size:30px;color:#2563eb;font-weight:700">10 - 8 = 2</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">再加上剩下的3</div><div style="font-size:30px;color:#ea580c;font-weight:700">2 + 3 = 5</div>'
        ],
        animInterval: 2000
      },
      {
        id: 'g1k12',
        title: '12. 分类与整理',
        html: '<p>把具有相同特点的物体放在一起，叫做<b>分类</b>。分类要先定好<b>标准</b>，比如按颜色分、按形状分、按用途分。</p><p>整理时可以用画"正"字、画图形或打钩的方法记录，再数出每一类有多少个。</p><p>例：把苹果、香蕉、白菜、梨分类，按水果和蔬菜分，水果有苹果、香蕉、梨共3种，蔬菜有白菜1种。</p><div class="tip-box"><b>易错点：</b>一次分类只能用同一个标准，不能一会儿按颜色一会儿按形状；分类要做到不遗漏、不重复。</div>'
      },
      {
        id: 'g1k13',
        title: '13. 100以内数的认识',
        html: '<p>100以内的数可以一个一个地数，也可以<b>十个十个地数</b>：10、20、30……100。</p><div class="formula">68 = 6个十 + 8个一</div><p>从右边起：第一位是个位，第二位是十位，第三位是百位。比较大小先比十位，十位大的数就大；十位相同再比个位。</p><div class="tip-box"><b>易错点：</b>99添上1是100；读数时末尾的0不读，如70读作"七十"，不读"七零"。</div>'
      },
      {
        id: 'g1k14',
        title: '14. 认识人民币',
        html: '<p>人民币的单位有<b>元、角、分</b>，它们之间的进率是：</p><div class="formula">1元 = 10角　　1角 = 10分　　1元 = 100分</div><p>大单位换成小单位要乘10：2元=20角，3角=30分。购物找零时先统一单位再计算：</p><div class="formula">1元 - 6角 = 10角 - 6角 = 4角</div><div class="tip-box"><b>易错点：</b>元和角不能直接相减，必须先把1元换成10角；算找回多少钱用"付的钱 - 花的钱"。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">先记住进率</div><div style="font-size:30px;color:#dc2626;font-weight:700">1元 = 10角</div><div style="font-size:30px;color:#16a34a;font-weight:700">1角 = 10分</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">大单位换小单位：乘10</div><div style="font-size:26px;color:#2563eb;font-weight:700">2元 = 20角　　3角 = 30分</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">购物找零先统一单位</div><div style="font-size:26px;color:#ea580c;font-weight:700">1元 - 6角 = 10角 - 6角 = 4角</div>'
        ],
        animInterval: 2200
      },
      {
        id: 'g1k15',
        title: '15. 100以内的加法和减法（一）',
        html: '<p>这一单元主要学四类口算，关键是把相同数位上的数相加减：</p><ol><li>整十数加减整十数：30+40，想3个十加4个十是7个十，得70。</li><li>两位数加一位数：56+3，个位6+3=9，得59。</li><li>两位数减一位数：56-3，个位6-3=3，得53。</li><li>两位数加减整十数：56+20，十位5+2=7，得76。</li></ol><div class="formula">30 + 40 = 70　　56 + 3 = 59　　56 - 20 = 36</div><div class="tip-box"><b>易错点：</b>加一位数只动个位，加整十数只动十位；不要把30+40算成34，末尾的0不能丢。</div>'
      },
      {
        id: 'g1k16',
        title: '16. 找规律',
        html: '<p>找规律时先<b>观察一组重复出现的特点</b>，再看它是怎样变化的。</p><ol><li>图形规律：找出重复的一组，如△○ △○ △○……</li><li>数字规律：算一算相邻两个数相差多少，如2、4、6、8，每次多2。</li></ol><div class="formula">2　4　6　8　(10)　12　　规律：每次 +2</div><p>找到规律后，用规律往后接着画或接着写，再检查一遍是否符合题意。</p><div class="tip-box"><b>易错点：</b>不要只看一个两个数就下结论，至少看三组；数字规律既可能是越变越大，也可能是越变越小。</div>',
        animSteps: [
          '<div style="font-size:18px;color:#1e40af;font-weight:700">先找重复的一组</div><div style="font-size:28px;color:#dc2626;font-weight:700">△ ○　△ ○　△ ○ …</div>',
          '<div style="font-size:18px;color:#16a34a;font-weight:700">再看相邻两数差多少</div><div style="font-size:28px;color:#2563eb;font-weight:700">2 → 4 → 6 → 8　每次 +2</div>',
          '<div style="font-size:18px;color:#9333ea;font-weight:700">按规律接着填</div><div style="font-size:28px;color:#ea580c;font-weight:700">8 + 2 = 10</div>'
        ],
        animInterval: 2000
      }
    ],
    questions: [
      {
        id: 'g1q1',
        type: 'single',
        stem: '停车场里第一排停了6辆小汽车，第二排停了5辆小汽车。两排一共停了多少辆小汽车？',
        options: ['A. 10辆', 'B. 11辆', 'C. 12辆', 'D. 13辆'],
        answer: 1,
        analysis: '思路点拨：求“一共”要把两部分合起来，用加法。第一排6辆加上第二排5辆，列式为6+5。计算时先想6+4=10，再把剩下的1辆加上，得11辆，所以选B。易错提醒：看到“一共”就不要用减法，加法才是把两部分合并。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g1q2',
        type: 'fill',
        stem: '果园里有8棵苹果树和5棵梨树，苹果树比梨树多___棵。（填数字）',
        answer: ['3', '三'],
        analysis: '思路点拨：求苹果树比梨树多几棵，就是求8比5多多少，用减法：8-5=3（棵）。也可以把苹果树和梨树一个对着一个摆，苹果树多出来3棵。易错提醒：要用大数减小数，别算成5-8。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g1q3',
        type: 'single',
        stem: '小朋友们排队做操，小红排在第3个，她的前面有几个人？',
        options: ['A. 1个', 'B. 2个', 'C. 3个', 'D. 4个'],
        answer: 1,
        analysis: '思路点拨：“排在第3个”是把小红自己也算在内的。第1个、第2个在她前面，第3个是她自己，所以她前面有3-1=2（人），选B。易错提醒：不要看到“第3个”就直接选3，要减去自己。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g1q4',
        type: 'fill',
        stem: '文具盒里有4支铅笔，妈妈又放进去1支，现在文具盒里一共有几支铅笔？（填数字）',
        answer: ['5', '五'],
        analysis: '思路点拨：原来有4支，又放进1支，数量变多了，合起来用加法：4+1=5（支）。易错提醒：“又放进去”用加法，“拿走了”才用减法，先读懂题意再列式。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q5',
        type: 'judge',
        stem: '魔方的六个面都是大小相同的正方形，所以魔方的形状是正方体。（判断对错）',
        answer: true,
        analysis: '思路点拨：正方体有6个面，每个面都是一样大的正方形，魔方正好符合这个特点，所以这句话是对的。易错提醒：长方体也可能有两个面是正方形，但它的6个面不会都一样大，不要混为一谈。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q6',
        type: 'single',
        stem: '计算 7 + 2 = ？',
        options: ['A. 8', 'B. 9', 'C. 10', 'D. 11'],
        answer: 1,
        analysis: '思路点拨：从7往后数2个数：8、9，所以7+2=9，选B。也可以想数的组成：7和2合成9。易错提醒：往后数时从7后面第一个数8开始数，数两个数，别跳过8。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g1q7',
        type: 'fill',
        stem: '1个十和3个一合起来是多少？（填数字）',
        answer: ['13', '十三'],
        analysis: '思路点拨：1个十是10，3个一是3，合起来是10+3=13。写数时十位写1，个位写3。易错提醒：不要把“1个十和3个一”写成103，十位上只有1个十，不是1个百。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q8',
        type: 'judge',
        stem: '钟面上，分针指向12，时针指向8，这时的时刻是8时。（判断对错）',
        answer: true,
        analysis: '思路点拨：认整时的方法是“分针指12，时针指几就是几时”。分针指向12说明是整时，时针指向8，所以是8时，这句话是对的。易错提醒：时针短、分针长，认钟时先看分针再看时针，不要把两根针看反。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q9',
        type: 'single',
        stem: '用凑十法计算 9 + 6，正确的结果是？',
        options: ['A. 13', 'B. 14', 'C. 15', 'D. 16'],
        answer: 2,
        analysis: '思路点拨：看大数9，想9再添1正好凑成10；把小数6分成1和5，先算9+1=10，再算10+5=15，所以选C。易错提醒：拆6时第一部分必须是9需要的1，剩下的是5，凑十后别忘加5。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g1q10',
        type: 'single',
        stem: '把两个完全一样的正方形并排拼在一起，拼成的图形是？',
        options: ['A. 长方形', 'B. 正方形', 'C. 三角形', 'D. 圆'],
        answer: 0,
        analysis: '思路点拨：两个一样的正方形边长相同，并排拼成后，上下边是一条边长，左右边是两条边长，对边相等但四条边不全相等，所以是长方形，选A。易错提醒：只有把4个小正方形摆成2行2列，才能拼成一个大正方形。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q11',
        type: 'fill',
        stem: '树上有15只小鸟，飞走了7只，树上还剩几只小鸟？（填数字）',
        answer: ['8', '八'],
        analysis: '思路点拨：飞走了表示变少，用减法：15-7。用破十法，把15分成10和5，先算10-7=3，再算3+5=8（只）。易错提醒：破十法最后一步是“加”剩下的5，不是减；也可以用7+8=15来验算。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g1q12',
        type: 'judge',
        stem: '整理物品时，把苹果和白菜放在一起，算作同一类。（判断对错）',
        answer: false,
        analysis: '思路点拨：分类要按同一种标准。苹果是水果，白菜是蔬菜，它们不是同一类，所以这句话是错的。易错提醒：一次分类只能用一个标准，不能一会儿按种类、一会儿按颜色。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q13',
        type: 'fill',
        stem: '一个两位数，十位上的数字是6，个位上的数字是4，这个两位数是多少？（填数字）',
        answer: ['64', '六十四'],
        analysis: '思路点拨：两位数从右边起，第一位是个位，第二位是十位。十位是6表示6个十，个位是4表示4个一，合起来是64。易错提醒：十位写在左边、个位写在右边，别把两个数字写反成46。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q14',
        type: 'single',
        stem: '1元可以换成几张2角的人民币？',
        options: ['A. 2张', 'B. 5张', 'C. 10张', 'D. 4张'],
        answer: 1,
        analysis: '思路点拨：先统一单位，1元=10角。求10角里面有几个2角：2+2+2+2+2=10，一共5张，所以选B。易错提醒：元和角不能直接比较数字1和2，必须先把1元换成10角再想。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g1q15',
        type: 'single',
        stem: '计算 30 + 40 = ？',
        options: ['A. 60', 'B. 70', 'C. 80', 'D. 90'],
        answer: 1,
        analysis: '思路点拨：30是3个十，40是4个十，3个十加4个十等于7个十，也就是70，选B。易错提醒：整十数相加，先算3+4=7，再在末尾添一个0，别算成34或漏掉0。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g1q16',
        type: 'fill',
        stem: '按规律填数：2、4、6、8、___、12。（填数字）',
        answer: ['10', '十'],
        analysis: '思路点拨：算一算相邻两个数：4比2多2，6比4多2，8比6多2，规律是“每次加2”。所以8后面是8+2=10，再往后10+2=12，正好符合。易错提醒：先算相邻两数的差，再确定规律，不要凭感觉乱填。',
        mistakeType: 'method',
        level: 'basic'
      },
      {
        id: 'g1q17',
        type: 'single',
        stem: '公交车上原来有7名乘客，到站后上来3名，又下去2名。现在公交车上有多少名乘客？',
        options: ['A. 7名', 'B. 8名', 'C. 9名', 'D. 10名'],
        answer: 1,
        analysis: '思路点拨：上车人数变多用加法，下车人数变少用减法。按事情顺序算：7+3=10（名），10-2=8（名），选B。也可以想上车比下车多1人，7+1=8（名）。易错提醒：两步题要按顺序算，第一步的结果要记清楚。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g1q18',
        type: 'fill',
        stem: '一（1）班有9名男生，女生比男生少3名。女生有多少名？（填数字）',
        answer: ['6', '六'],
        analysis: '思路点拨：关键句“女生比男生少3名”说明女生人数少，用男生人数减去3：9-3=6（名）。易错提醒：看清是谁比谁少，女生少就从男生的9里减，不能算成9+3。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g1q19',
        type: 'judge',
        stem: '钟面上，时针在4和5之间，分针指向6，这时的时刻是4时半。（判断对错）',
        answer: true,
        analysis: '思路点拨：分针指向6表示30分，也就是“半时”；时针走过4、还没到5，说明是4时多，合起来就是4时半，这句话是对的。易错提醒：半时时时针在两个数字中间，走过4就是4时半，不是5时半。',
        mistakeType: 'concept',
        level: 'basic'
      },
      {
        id: 'g1q20',
        type: 'single',
        stem: '第一小组有8名男生和7名女生，这个小组一共有多少人？',
        options: ['A. 14人', 'B. 15人', 'C. 16人', 'D. 17人'],
        answer: 1,
        analysis: '思路点拨：求一共多少人，把男生和女生合起来，用加法：8+7。用凑十法，把7分成2和5，8+2=10，10+5=15（人），选B。易错提醒：8+7不是14，凑成十后别忘记加剩下的5。',
        mistakeType: 'calc',
        level: 'basic'
      },
      {
        id: 'g1q21',
        type: 'single',
        stem: '一（2）班同学最喜欢的水果统计如下：喜欢苹果的有6人，喜欢香蕉的有4人，喜欢橘子的有5人。喜欢苹果的比喜欢香蕉的多几人？',
        options: ['A. 1人', 'B. 2人', 'C. 3人', 'D. 4人'],
        answer: 1,
        analysis: '思路点拨：问题只问苹果和香蕉，喜欢橘子的5人是多余条件，不用管。用减法：6-4=2（人），选B。易错提醒：看统计表时先看清问题问的是哪两种，不要把所有数据都拿来算。',
        mistakeType: 'reading',
        level: 'basic'
      },
      {
        id: 'g1q22',
        type: 'single',
        stem: '【难题】小朋友们排队领礼物，从前面数小明排在第6个，从后面数小明排在第5个。这一队一共有多少个小朋友？',
        options: ['A. 9个', 'B. 10个', 'C. 11个', 'D. 12个'],
        answer: 1,
        analysis: '思路点拨：从前面数第6个，小明前面有6-1=5（人）；从后面数第5个，小明后面有5-1=4（人）。总人数=前面的人+小明自己+后面的人=5+1+4=10（个）。也可以用6+5-1=10，因为小明被数了两次。易错提醒：最容易错在直接算6+5=11，一定要减去重复数到的小明。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g1q23',
        type: 'fill',
        stem: '【难题】果园里有梨树12棵，桃树比梨树少5棵。桃树有多少棵？（填数字）',
        answer: ['7', '七'],
        analysis: '思路点拨：抓住关键句“桃树比梨树少5棵”，说明桃树少，用梨树的棵数减5：12-5。用破十法，10-5=5，5+2=7（棵）。易错提醒：不要算成5-12；求较小的数要用较大的数减去相差的数。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g1q24',
        type: 'single',
        stem: '【难题】用4个边长为2厘米的小正方形，拼成一个大正方形（摆成2行2列）。这个大正方形的边长是多少厘米？',
        options: ['A. 2厘米', 'B. 4厘米', 'C. 6厘米', 'D. 8厘米'],
        answer: 1,
        analysis: '思路点拨：摆成2行2列后，大正方形的一条边由2个小正方形的边拼成。每个小正方形边长2厘米，所以大正方形边长是2+2=4（厘米），也就是2×2=4（厘米），选B。易错提醒：大正方形每条边上只有2个小正方形，不要算成4×2=8。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g1q25',
        type: 'judge',
        stem: '【难题】钟面上，分针指向12、时针指向9，是9时；再过半小时，分针指向6，时针仍然指向9。（判断对错）',
        answer: false,
        analysis: '思路点拨：分针指向12、时针指向9，确实是9时。过了半小时，分针从12走到6，走了半圈；时针也会从9慢慢向10移动，走到9和10的中间，不会停在9上，所以这句话是错的。易错提醒：分针走的时候时针也在走，半时时时针一定在两个数字中间。',
        mistakeType: 'concept',
        level: 'hard'
      },
      {
        id: 'g1q26',
        type: 'single',
        stem: '【难题】一（1）班有8名男生和9名女生，其中已经有10名同学做完值日。还有多少名同学没有做值日？',
        options: ['A. 6名', 'B. 7名', 'C. 8名', 'D. 9名'],
        answer: 1,
        analysis: '思路点拨：第一步先求全班人数：8+9=17（名）。第二步用总人数减去做完值日的人数：17-10=7（名）。综合算式是8+9-10=7（名），选B。易错提醒：不能直接用9-10，也不要漏掉第一步；这类题要先求总数，再求部分。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g1q27',
        type: 'fill',
        stem: '【难题】小明有1元钱，买了一支6角的铅笔，应找回多少角？（填数字）',
        answer: ['4', '四'],
        analysis: '思路点拨：元和角单位不同，先换算：1元=10角。再用10角减去6角：10-6=4（角）。易错提醒：不能写成1-6；记住进率1元=10角、1角=10分，求找回的钱用“付的钱减花的钱”。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g1q28',
        type: 'single',
        stem: '【难题】用数字卡片3、7、8组成两位数（每张卡片用一次），最大的两位数与最小的两位数相差多少？',
        options: ['A. 40', 'B. 50', 'C. 58', 'D. 44'],
        answer: 1,
        analysis: '思路点拨：要组成最大的两位数，十位选最大的8，个位选剩下的较大数7，得87；要组成最小的两位数，十位选最小的3，个位选剩下的较小数7，得37。相差87-37=50，选B。易错提醒：十位决定数的大小，不能把个位摆大、十位摆小；最后问的是“相差”，别忘用减法。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g1q29',
        type: 'single',
        stem: '【难题】按规律排列图形：△○ △○○ △○○○ △○○○○ …… 照这样下去，第10个图形是什么？',
        options: ['A. △', 'B. ○', 'C. □', 'D. ☆'],
        answer: 0,
        analysis: '思路点拨：分组观察：第1组“△○”占第1~2个，第2组“△○○”占第3~5个，第3组“△○○○”占第6~9个，第4组“△○○○○”从第10个开始。每组的第一个图形都是△，所以第10个是△，选A。易错提醒：不要只看成两个图形简单交替，要按组数清每组占的位置。',
        mistakeType: 'method',
        level: 'hard'
      },
      {
        id: 'g1q30',
        type: 'fill',
        stem: '【难题】书架有两层书，上层放了20本，下层比上层少放8本。两层一共放了多少本书？（填数字）',
        answer: ['32', '三十二'],
        analysis: '思路点拨：第一步求下层：下层比上层少8本，20-8=12（本）。第二步求两层一共：20+12=32（本）。易错提醒：问题问的是“一共”，不能只算出下层12本就填；两步题做完要回头检查求的是不是题目要的量。',
        mistakeType: 'method',
        level: 'hard'
      }
    ]
  }
]);
