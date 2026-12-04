window.GRADE_DATA = (() => {
/* ================= المحتوى: الثاني الثانوي ================= */
const STARTER = {
  title: "مراجعة: الوصف والأسئلة والأزمنة",
  intro: "قبل البدء: راجع وصف الأشخاص والأشياء، والأسئلة غير المباشرة، وأزمنة الماضي. ستحتاجها في كل وحدة هذه السنة.",
  lessons: [
    { t: "صفات لوصف حدث", html: `<p>عندما يسألك أحد <span class="en">What was your holiday like?</span> تجيب بصفة:</p>
      <div class="scroll"><table class="tbl"><tr><th>ممتاز</th><td class="en">great · fantastic · amazing · wonderful · marvellous · fabulous</td></tr><tr><th>متوسط</th><td class="en">OK · not bad · quite good</td></tr><tr><th>سيئ</th><td class="en">not very good · horrible · terrible</td></tr></table></div>`,
      ex: [["What was your holiday like? – Fantastic!","كيف كانت إجازتك؟ – رائعة!"],["How are you doing? – Oh, fine thanks.","كيف حالك؟ – بخير، شكراً."]],
      mist: `<span class="en">What was it like?</span> تسأل عن الوصف، وليس عن الإعجاب. لا تجب بـ <span class="en">Yes, I liked</span>.` },
    { t: "وصف الأشخاص والأشياء", html: `<div class="scroll"><table class="tbl"><tr><th>البنية</th><td class="en">short · tall · fat · plump · slim · thin</td></tr><tr><th>العمر</th><td class="en">young · old · sixteen-year-old · about thirty</td></tr><tr><th>الشعر</th><td class="en">long · short · dark · fair · straight · curly · bald</td></tr><tr><th>الشكل</th><td class="en">round · square · rectangular · cylindrical</td></tr><tr><th>المادة</th><td class="en">wooden · metal · plastic · leather · glass</td></tr></table></div>
      <p>ويمكن أن نضع قبل الصفة: <span class="en">(not) very · quite · rather</span>.</p>`,
      ex: [["He's about twenty-five and he's got short, fair hair.","عمره حوالي خمسة وعشرين عاماً وشعره قصير أشقر."],["He's wearing a brown and white striped shirt and tie.","يرتدي قميصاً مخططاً بالبني والأبيض وربطة عنق."],["He's bald, with a moustache.","إنه أصلع وله شارب."],["He's clean-shaven, with straight, fair hair.","إنه حليق الذقن وشعره ناعم أشقر."]] },
    { t: "ترتيب الصفات", html: `<p>رأي ← حجم ← عمر ← شكل ← لون ← جنسية ← مادة، ثم الاسم.</p>`,
      ex: [["It's an interesting old city.","إنها مدينة قديمة مثيرة للاهتمام."],["She has short, black, curly hair.","لها شعر أسود مجعّد قصير."],["He's a young Yemeni reporter.","إنه مراسل يمني شاب."]] },
    { t: "الأسئلة غير المباشرة", html: `<div class="scroll"><table class="tbl en"><tr><th>Direct</th><td>Where can I buy a spade?</td></tr><tr><th>Indirect</th><td>Do you know where I can buy a spade?</td></tr><tr><th>Direct</th><td>Where do you come from?</td></tr><tr><th>Indirect</th><td>I'd like to know where you come from.</td></tr></table></div>`,
      ex: [["Do you know where I can buy a spade? – In the Gardening department.","هل تعرف أين أشتري مجرفة؟ – في قسم الحدائق."],["Can you tell me why Shah Jahan built the Taj Mahal?","هل تخبرني لماذا بنى شاه جهان تاج محل؟"]],
      mist: `في السؤال غير المباشر لا نستخدم <span class="en">do / did</span>: <span class="en">where you come from</span>.` },
    { t: "أزمنة الماضي", html: `<div class="scroll"><table class="tbl"><tr><th>الماضي البسيط</th><td>لوقت محدد</td><td class="en">I went there last year.</td></tr><tr><th>الماضي المستمر</th><td>لحدث استمر مدة</td><td class="en">When I arrived, he was listening to the radio.</td></tr><tr><th>الماضي التام</th><td>لحدث أسبق</td><td class="en">The fire started because someone had dropped a cigarette.</td></tr></table></div>`,
      ex: [["My uncle was waiting for me in his car.","كان عمي ينتظرني في سيارته."],["She had put some trick soap in the bathroom before I went in.","كانت قد وضعت صابوناً مخادعاً في الحمّام قبل أن أدخل."]] },
    { t: "كيف تتعلم الكلمات؟", html: `<ol><li>اكتب الكلمات في دفتر، مرتبة أبجدياً أو في مجموعات.</li><li>اكتب نوع الكلمة: <span class="en">n, v, adj, adv, prep</span>.</li><li>اكتب المعنى بالعربية أو برسم أو في جملة.</li><li>راجع الكلمات كل مساء، واختبر نفسك.</li><li>اقرأ بالإنجليزية خارج الكتاب المدرسي.</li></ol>`, ex: [] }
  ],
  vocab: [["fantastic","رائع"],["marvellous","مدهش"],["horrible","فظيع"],["scar","ندبة"],["beard","لحية"],["moustache","شارب"],["bald","أصلع"],["curly","مجعّد"],["clean-shaven","حليق"],["striped","مخطط"],["plump","ممتلئ"],["giggle","يضحك ضحكة خفيفة"]],
  quiz: [
    ["What was your holiday ___? – Wonderful!", ["like","liked","likes","as"], 0, "What was it like? يسأل عن الوصف."],
    ["Do you know where I ___ buy a spade?", ["can","can I","do","does"], 0, "سؤال غير مباشر: I can."],
    ["I'd like to know where you ___ from.", ["come","do come","does come","came you"], 0, "بدون do."],
    ["She has ___ hair.", ["short, black, curly","black, short, curly","curly, black, short","black, curly, short"], 0, "حجم ← لون ← شكل/نوع."],
    ["When I arrived, he ___ to the radio.", ["was listening","listened","has listened","listens"], 0, "حدث مستمر: was listening."],
    ["The fire started because someone ___ a cigarette.", ["had dropped","has dropped","drops","dropping"], 0, "الحدث الأسبق: had dropped."]
  ]
};

const UNITS = [
{ n: 1, c: "#d94a4a", title: "ماذا تتذكر؟", sub: "Describing events, people & objects · Asking for information",
  lessons: [
    { t: "لقاء صديق بعد مدة طويلة", html: `<p>عبارات التحية والسؤال عن الأحوال والإجازة.</p>`,
      ex: [["Hi, Mahmoud. – Hello, Khalid. How are you doing?","مرحباً يا محمود. – أهلاً يا خالد. كيف حالك؟"],["Oh, fine thanks. What was your holiday like?","بخير، شكراً. كيف كانت إجازتك؟"],["Great! – Not very good. – Terrible!","رائعة! – ليست جيدة جداً. – فظيعة!"]] },
    { t: "صف الرجل", html: `<p>نصف العمر والشعر والوجه والملابس.</p>`,
      ex: [["He's about twenty-five and he's got short, fair hair. He's got a scar.","عمره حوالي خمسة وعشرين وشعره قصير أشقر، وعلى وجهه ندبة."],["He's got dark, curly hair.","شعره داكن مجعّد."],["He's bald, with a moustache.","إنه أصلع وله شارب."],["He's wearing an open-necked shirt.","يرتدي قميصاً مفتوح الياقة."]],
      tch: "نشاط: يصف طالب زميلاً في الصف دون ذكر اسمه، ويخمّن الآخرون." },
    { t: "صف شيئاً دون ذكر اسمه", html: `<p>نستخدم الحجم والشكل والمادة: <span class="en">It's quite small. It's cylindrical. It's made of plastic.</span></p>`,
      ex: [["It's rather long and thin. It's made of wood.","إنه طويل ورفيع نوعاً ما. مصنوع من الخشب."],["It's round and it's made of rubber.","إنه مستدير ومصنوع من المطاط."],["Is it a pencil? – Yes, it is.","هل هو قلم رصاص؟ – نعم."]] },
    { t: "طلب المعلومات في المتجر", html: `<p>طلب مباشر أو غير مباشر (أكثر تهذيباً).</p>`,
      ex: [["Excuse me. Where can I buy a spade?","عذراً. أين أشتري مجرفة؟"],["Excuse me. Do you know where I can buy a spade?","عذراً. هل تعرف أين أشتري مجرفة؟"],["In the Gardening department on the ground floor.","في قسم الحدائق في الطابق الأرضي."],["Thank you very much.","شكراً جزيلاً."]] },
    { t: "قصة: باري جونز – تلميذ في لندن", html: `<p>قصة مضحكة بالماضي البسيط والماضي التام: أخت باري وضعت له صابوناً يسوّد الوجه.</p>`,
      ex: [["Come on, Sue. Give me the cornflakes. I'm late.","هيا يا سو. أعطيني رقائق الذرة. تأخرت."],["Ten minutes later, I was sitting upstairs on the bus.","بعد عشر دقائق كنت جالساً في الطابق العلوي من الحافلة."],["Your face! It's all black. Don't you wash?","وجهك! إنه أسود تماماً. ألا تغتسل؟"],["She had put some trick soap in the bathroom.","كانت قد وضعت صابوناً مخادعاً في الحمّام."],["I'm sorry I'm late, sir.","آسف على التأخير يا أستاذ."]] }
  ],
  vocab: [["holiday","إجازة"],["amazing","مذهل"],["terrible","فظيع"],["describe","يصف"],["open-necked shirt","قميص مفتوح الياقة"],["tie","ربطة عنق"],["department store","متجر متعدد الأقسام"],["ground floor","الطابق الأرضي"],["spade","مجرفة"],["vocabulary","مفردات"],["notebook","دفتر"],["dictionary","قاموس"],["cornflakes","رقائق الذرة"],["upstairs","في الطابق العلوي"],["period","حصة"],["test","اختبار"],["pen-friend","صديق بالمراسلة"],["pant","يلهث"]],
  quiz: [
    ["How are you ___? – Oh, fine thanks.", ["doing","do","did","done"], 0, "How are you doing?"],
    ["He's about twenty-five and he's ___ short, fair hair.", ["got","get","getting","gets"], 0, "he's got = لديه."],
    ["A man with no hair is ___.", ["bald","curly","fair","plump"], 0, "أصلع."],
    ["Excuse me. Do you know where I ___ buy a spade?", ["can","can I","could I","do"], 0, "سؤال غير مباشر."],
    ["Ten minutes later, I ___ sitting on the bus.", ["was","were","am","did"], 0, "الماضي المستمر مع I: was."],
    ["She had ___ some trick soap in the bathroom.", ["put","putting","puts","to put"], 0, "had + V3: put."],
    ["The opposite of 'wonderful' is ___.", ["terrible","marvellous","fantastic","fabulous"], 0, "ضد رائع: فظيع."],
    ["It's made ___ rubber.", ["of","by","with","in"], 0, "made of."]
  ] },

{ n: 2, c: "#e08a1e", title: "في خدمة الناس", sub: "Public services · Conditionals 1 & 2 · Being polite · Past tenses",
  lessons: [
    { t: "أربع خدمات عامة", html: `<p>شرطي المرور، وموظف الجوازات، وطيار المروحية، ورجل الإطفاء. لاحظ الشرط الثاني في نهاية كل نص.</p>`,
      ex: [["My job is to make roads safe for all road users.","عملي أن أجعل الطرق آمنة لكل مستخدميها."],["If everybody obeyed the rules, our roads would be much safer.","لو التزم الجميع بالقواعد، لكانت طرقنا أكثر أماناً بكثير."],["My job is to check people entering and leaving the country.","عملي أن أفحص الداخلين إلى البلد والخارجين منه."],["I treat every person with respect.","أعامل كل شخص باحترام."],["If people were more careful, there would be fewer fires.","لو كان الناس أكثر حرصاً، لكانت الحرائق أقل."]] },
    { t: "الشرط الأول والثاني", html: `<div class="scroll"><table class="tbl"><tr><th>الأول (محتمل)</th><td class="en">If I work hard, I will pass the exam.</td></tr><tr><th>الثاني (غير محتمل)</th><td class="en">If I had a helicopter, I would fly over the mountains.</td></tr></table></div>`,
      ex: [["If they didn't fill in this card, we wouldn't know who was in the country.","لو لم يملؤوا هذه البطاقة، لما عرفنا من في البلد."],["If I left the police, I wouldn't be happy.","لو تركت الشرطة، لما كنت سعيدة."],["If things like these didn't happen, I'd be out of a job.","لو لم تحدث مثل هذه الأمور، لكنت بلا عمل."]],
      mist: `في الشرط الثاني نستخدم <span class="en">were</span> مع كل الضمائر في الكتابة الرسمية: <span class="en">If I were you</span>.` },
    { t: "التهذيب في الكلام", html: `<div class="scroll"><table class="tbl en"><tr><th>غير مهذب</th><td>You. Come here. Give me your passport.</td></tr><tr><th>مهذب</th><td>Excuse me, sir. Over here, please. May I have your passport?</td></tr></table></div>
      <div class="scroll"><table class="tbl en"><tr><td>Come with me, please.</td></tr><tr><td>Can / Could / Would you come with me, please?</td></tr><tr><td>Would you mind coming with me?</td></tr><tr><td>I'm afraid you'll have to come with me.</td></tr><tr><td>I'm sorry, but you'll have to come with me.</td></tr></table></div>`,
      ex: [["I'm afraid I can't read your name.","أخشى أنني لا أستطيع قراءة اسمك."],["Can you spell that, please?","هل تتهجّاه من فضلك؟"],["What's the reason for your visit?","ما سبب زيارتك؟"],["I'm sorry, sir, but I think your visa is out of date.","آسف يا سيدي، لكن أظن أن تأشيرتك منتهية."],["Thank you, sir. Welcome back.","شكراً يا سيدي. مرحباً بعودتك."]],
      tch: "نشاط تمثيل: طالب موظف جوازات وآخر مسافر، مرة بأسلوب غير مهذب ومرة بأسلوب مهذب." },
    { t: "عمل رجل الإطفاء", html: `<p>الإطفاء ليس عمله الوحيد: يقدم النصائح ويساعد في حوادث السير.</p>`,
      ex: [["We give advice on fire prevention.","نقدم النصائح للوقاية من الحرائق."],["We make sure that there are enough fire-extinguishers.","نتأكد من وجود طفايات حريق كافية."],["In a burning building, smoke can be as dangerous as fire.","في المبنى المحترق قد يكون الدخان خطيراً مثل النار."],["In the fire brigade, we have to be ready for the unexpected.","في فرقة الإطفاء يجب أن نكون مستعدين لما هو غير متوقع."]] },
    { t: "قصة الصيادين المفقودين", html: `<p>تقرير صحفي بالماضي البسيط والمستمر والتام.</p>`,
      ex: [["We were about fifteen kilometres south-west of Shuqrah when the engine stopped.","كنا على بعد نحو خمسة عشر كيلومتراً جنوب غرب شقرة عندما توقف المحرك."],["The wind was blowing from the north-east.","كانت الريح تهب من الشمال الشرقي."],["When this had happened before, Kamal had always been able to repair it.","عندما حدث ذلك من قبل، كان كمال قادراً دائماً على إصلاحه."],["A police helicopter joined the search.","انضمت مروحية للشرطة إلى البحث."],["We knew that somebody would be looking for us.","كنا نعرف أن أحداً سيبحث عنا."]] }
  ],
  vocab: [["traffic policeman","شرطي مرور"],["motorist","سائق سيارة"],["obey","يطيع"],["pedestrian","ماشٍ / راجل"],["immigration officer","موظف الجوازات"],["passport","جواز سفر"],["regulations","أنظمة"],["respect","احترام"],["air-wing","الجناح الجوي"],["citizen","مواطن"],["landing card","بطاقة الوصول"],["visa","تأشيرة"],["permission","إذن"],["stamp","يختم"],["out of date","منتهي الصلاحية"],["occupation","مهنة"],["security","الأمن"],["responsible","مسؤول"],["tease","يمازح / يضايق"],["fire prevention","الوقاية من الحرائق"],["trapped","محاصر"],["fire-extinguisher","طفاية حريق"],["smoke-alarm","جهاز إنذار الدخان"],["blazing","مشتعل بشدة"],["caretaker","حارس المبنى"],["electrical fault","عطل كهربائي"],["rescue","ينقذ"],["tow","يسحب"]],
  quiz: [
    ["If everybody obeyed the rules, our roads ___ much safer.", ["would be","will be","are","were"], 0, "الشرط الثاني: would."],
    ["If I work hard, I ___ pass the exam.", ["will","would","did","had"], 0, "الشرط الأول: will."],
    ["If people ___ more careful, there would be fewer fires.", ["were","are","will be","be"], 0, "الشرط الثاني: were."],
    ["The polite way: ___", ["May I have your passport?","Give me your passport.","Passport!","You. Come here."], 0, "المهذب: May I…?"],
    ["Would you mind ___ with me?", ["coming","come","to come","came"], 0, "Would you mind + ing."],
    ["Your visa is out of ___.", ["date","time","order","work"], 0, "out of date = منتهية."],
    ["An immigration officer checks people's ___.", ["passports","teeth","cars","houses"], 0, "جوازات السفر."],
    ["We were fishing when the engine ___.", ["stopped","was stopping","stops","had stop"], 0, "الحدث المفاجئ: ماضٍ بسيط."],
    ["The fire was probably started by an electrical ___.", ["fault","fire","alarm","hose"], 0, "عطل كهربائي."],
    ["If I ___ the police, I wouldn't be happy.", ["left","leave","will leave","had leave"], 0, "الشرط الثاني: ماضٍ بعد if."]
  ] },

{ n: 3, c: "#2f8f5b", title: "المملكة المتحدة", sub: "Facts · Passive · used to · will be able to / will have to · Relative clauses",
  lessons: [
    { t: "حقائق عن المملكة المتحدة", html: `<p>أربع دول: إنجلترا، واسكتلندا، وويلز، وأيرلندا الشمالية. العواصم: لندن، وإدنبرة، وكارديف، وبلفاست.</p>`,
      ex: [["There are four separate countries in the United Kingdom.","هناك أربع دول منفصلة في المملكة المتحدة."],["Belfast is the capital of Northern Ireland.","بلفاست عاصمة أيرلندا الشمالية."],["Welsh is the second official language in Wales.","الويلزية اللغة الرسمية الثانية في ويلز."],["The king or queen reigns, but does not rule.","الملك أو الملكة يملك ولا يحكم."],["The country is ruled by a parliament.","يُحكم البلد بواسطة برلمان."]],
      tch: "مهارة القراءة: انظر أولاً إلى الصور والعناوين لتعرف موضوع النص، ثم اقرأ بسرعة." },
    { t: "الملكة فكتوريا والجملة الرئيسية في الفقرة", html: `<p>كل فقرة لها فكرة رئيسية، وغالباً تكون في الجملة الأولى (<span class="en">topic sentence</span>).</p>`,
      ex: [["She became Queen of the United Kingdom in 1837 when she was only 18 years old.","أصبحت ملكة المملكة المتحدة عام 1837 وعمرها 18 عاماً فقط."],["People's daily life changed greatly during Victoria's reign.","تغيرت حياة الناس اليومية كثيراً في عهد فكتوريا."],["By 1901 education was free for everybody up to the age of twelve.","بحلول 1901 أصبح التعليم مجانياً للجميع حتى سن الثانية عشرة."],["Children should be seen and not heard.","يجب أن يُرى الأطفال ولا يُسمعوا. (قول من العصر الفكتوري)"]] },
    { t: "المبني للمجهول", html: `<div class="scroll"><table class="tbl en"><tr><th>Past</th><td>The central tower was built by King William.</td></tr><tr><th>Present</th><td>The country is governed by a parliament.</td></tr><tr><th>Present perfect</th><td>Since then it has been called The White Tower.</td></tr><tr><th>Modals</th><td>A new airport will be opened next year.</td></tr></table></div>`,
      ex: [["Railways were built to every part of the kingdom.","بُنيت السكك الحديدية إلى كل أنحاء المملكة."],["Prisoners were brought into the tower from the river.","كان السجناء يُجلبون إلى البرج من النهر."],["The feathers on the ravens' wings are cut.","يُقص ريش أجنحة الغربان."],["It must be organized better.","يجب أن يُنظَّم بشكل أفضل."]],
      mist: `في المضارع التام المجهول: <span class="en">has been + V3</span>، وليس <span class="en">has be called</span>.` },
    { t: "used to والمستقبل: will be able to / will have to", html: `<div class="scroll"><table class="tbl"><tr><th class="en">used to + verb</th><td>كان يحدث ولم يعد</td><td class="en">There used to be a market here.</td></tr><tr><th class="en">will be able to</th><td>مستقبل can</td><td class="en">We'll be able to shop from home.</td></tr><tr><th class="en">will have to</th><td>مستقبل must</td><td class="en">I'll have to find another job.</td></tr><tr><th class="en">be + to</th><td>حدث مستقبلي رسمي</td><td class="en">The factory is to close.</td></tr></table></div>`,
      ex: [["That shop used to be a baker's.","ذلك المتجر كان مخبزاً (ولم يعد)."],["We're going to have to move to another town.","سنضطر للانتقال إلى مدينة أخرى."],["I'm in favour of it closing.","أنا مؤيد لإغلاقه."],["I'm completely against the idea.","أنا ضد الفكرة تماماً."],["I can't wait for the new supermarket!","لا أطيق صبراً على افتتاح المتجر الجديد!"]],
      mist: `<span class="en">will can</span> خطأ. الصحيح <span class="en">will be able to</span>.` },
    { t: "جمل الصلة غير المحددة (بين فاصلتين)", html: `<p>نضيف معلومة إضافية بين فاصلتين: <span class="en">who</span> للأشخاص و <span class="en">which</span> للأشياء.</p>`,
      ex: [["Queen Victoria, who reigned from 1837 to 1901, had nine children.","الملكة فكتوريا، التي حكمت من 1837 إلى 1901، أنجبت تسعة أطفال."],["The cheeses, which weigh about three kilos, go downhill very fast.","أقراص الجبن، التي تزن نحو ثلاثة كيلوغرامات، تنحدر بسرعة كبيرة."],["The Tower of London is one of the oldest buildings in the United Kingdom.","برج لندن من أقدم المباني في المملكة المتحدة."]] },
    { t: "اسكتلندا: صفات من الأسماء", html: `<p>نضيف <span class="en">-ous</span> أو <span class="en">-al</span> لصنع صفة: <span class="en">fame → famous · education → educational</span>.</p>`,
      ex: [["Scotland is the most northern country in the United Kingdom.","اسكتلندا أقصى دول المملكة المتحدة شمالاً."],["Ben Nevis is the highest mountain in the UK.","بن نفيس أعلى جبل في المملكة المتحدة."],["James Watt, the inventor of the steam engine, was Scottish.","جيمس وات، مخترع المحرك البخاري، كان اسكتلندياً."],["Alexander Fleming discovered penicillin in 1928.","اكتشف ألكسندر فليمنغ البنسلين عام 1928."]] }
  ],
  vocab: [["kingdom","مملكة"],["principality","إمارة"],["province","مقاطعة"],["capital","عاصمة"],["official language","لغة رسمية"],["monarch","ملك / ملكة"],["reign","يملك / فترة الحكم"],["parliament","برلمان"],["republic","جمهورية"],["empire","إمبراطورية"],["Commonwealth","الكومنولث"],["topic sentence","الجملة الرئيسية"],["sewers","مجاري الصرف"],["arcade","سوق مسقوف"],["values","قيم"],["discipline","انضباط"],["in favour of","مؤيد لـ"],["against","ضد"],["convenient","مريح / ملائم"],["prison","سجن"],["traitor","خائن"],["Crown Jewels","جواهر التاج"],["coronation","تتويج"],["raven","غراب"],["superstition","خرافة"],["spectators","متفرجون"],["tradition","تقليد"],["steam engine","المحرك البخاري"],["penicillin","البنسلين"]],
  quiz: [
    ["The central tower ___ built by King William.", ["was","were","is","has"], 0, "ماضٍ مجهول مفرد: was built."],
    ["Since then it has ___ called The White Tower.", ["been","be","being","was"], 0, "has been + V3."],
    ["There ___ to be a market here.", ["used","use","using","uses"], 0, "used to."],
    ["We'll ___ to shop from home soon.", ["be able","can","could","able"], 0, "will be able to."],
    ["I'll ___ to find another job.", ["have","must","had","has"], 0, "will have to."],
    ["Queen Victoria, ___ reigned from 1837 to 1901, had nine children.", ["who","which","where","what"], 0, "للشخص: who."],
    ["The cheeses, ___ weigh about three kilos, go very fast.", ["which","who","whom","whose"], 0, "للأشياء: which."],
    ["Are you in ___ of the new road?", ["favour","for","against","agree"], 0, "in favour of = مؤيد."],
    ["fame → ___", ["famous","fameful","famal","famely"], 0, "fame + ous."],
    ["The king or queen reigns, but does not ___.", ["rule","reign","live","speak"], 0, "يملك ولا يحكم."]
  ] }
];

UNITS.push(
{ n: 4, c: "#7a4fc0", title: "البلدان الناطقة بالإنجليزية", sub: "World English · Australia · India · Canada · USA · Question tags · -ing clauses",
  lessons: [
    { t: "الإنجليزية لغة عالمية", html: `<p>أسباب تعلّم الإنجليزية: التجارة، والحاسوب، والعلوم، والسياحة، والطيران.</p>`,
      ex: [["English has the largest vocabulary of any language in the world.","للإنجليزية أكبر مفردات بين لغات العالم."],["English has become the language of international trade.","أصبحت الإنجليزية لغة التجارة الدولية."],["English is the main language of computing worldwide.","الإنجليزية اللغة الرئيسية للحوسبة في العالم."],["Pilots must use English when they talk to traffic controllers.","يجب على الطيارين استخدام الإنجليزية عند التحدث مع المراقبين الجويين."],["If you intend to follow a career in science, English is essential.","إذا كنت تنوي العمل في مجال علمي، فالإنجليزية ضرورية."]] },
    { t: "أستراليا والهند", html: `<p>نصوص معلومات: المساحة، والسكان، واللغات، والتاريخ.</p>`,
      ex: [["Australia is the smallest of the continents.","أستراليا أصغر القارات."],["The Aborigines were the first people to live in Australia.","السكان الأصليون (الأبوريجين) أول من سكن أستراليا."],["For every person in Australia there are ten sheep.","مقابل كل شخص في أستراليا هناك عشرة خراف."],["Hindi and English are the official languages of India.","الهندية والإنجليزية اللغتان الرسميتان في الهند."],["India is the world's largest producer of tea.","الهند أكبر منتج للشاي في العالم."],["Shah Jahan built the Taj Mahal for his wife, Mumtaz Mahal.","بنى شاه جهان تاج محل لزوجته ممتاز محل."]] },
    { t: "أسئلة التذييل (Question tags)", html: `<p>نضيف سؤالاً قصيراً في آخر الجملة لطلب الموافقة: الجملة المثبتة يتبعها ذيل منفي، والمنفية يتبعها ذيل مثبت.</p>
      <div class="scroll"><table class="tbl en"><tr><td>The petrol station is next to the bank,</td><td>isn't it?</td></tr><tr><td>Amna won't be late,</td><td>will she?</td></tr><tr><td>You've been to India,</td><td>haven't you?</td></tr><tr><td>She likes reading,</td><td>doesn't she?</td></tr><tr><td>You didn't bring one back,</td><td>did you?</td></tr></table></div>`,
      ex: [["That's Kenya, isn't it?","هذه كينيا، أليس كذلك؟"],["It's full of wild animals, isn't it?","إنها مليئة بالحيوانات البرية، أليس كذلك؟"],["They're nomads, aren't they?","إنهم رُحّل، أليس كذلك؟"],["And they have those long spears, don't they?","ولديهم تلك الرماح الطويلة، أليس كذلك؟"],["But all this would cost a lot of money, wouldn't it?","لكن كل هذا سيكلّف مالاً كثيراً، أليس كذلك؟"]],
      mist: `مع فعل عادي مثبت نستخدم <span class="en">doesn't / don't / didn't</span> في الذيل: <span class="en">She likes reading, doesn't she?</span>`,
      tch: "الذيل يأخذ الفعل المساعد نفسه: is → isn't، will → won't، have → haven't، وإن لم يوجد مساعد فـ do/does/did." },
    { t: "كندا ونيويورك", html: `<p>أرقام ونسب ومقارنات.</p>`,
      ex: [["Canada is the second largest country in the world.","كندا ثاني أكبر دولة في العالم."],["Canada has two official languages, English and French.","لكندا لغتان رسميتان: الإنجليزية والفرنسية."],["New York is the largest city in the United States of America.","نيويورك أكبر مدينة في الولايات المتحدة."],["They had to build upwards instead of outwards.","اضطروا إلى البناء نحو الأعلى بدلاً من التوسع أفقياً."],["The Statue of Liberty was given to the United States by the people of France.","أهدى شعب فرنسا تمثال الحرية إلى الولايات المتحدة."]] },
    { t: "ربط الأحداث بـ -ing", html: `<p>عندما يحدث فعلان في الوقت نفسه تقريباً، نربطهما باسم الفاعل (<span class="en">verb + ing</span>).</p>
      <div class="scroll"><table class="tbl en"><tr><td>My father came in. He was smiling.</td></tr><tr><td>My father came in, smiling.</td></tr><tr><td>"I'll answer it," he said. He picked up the phone.</td></tr><tr><td>"I'll answer it," he said, picking up the phone.</td></tr></table></div>`,
      ex: [["'Here's your light,' she said, throwing it to the child.","«ها هو نورك»، قالت وهي ترميه إلى الطفل."],["'Here's your present,' said Sue, giving me a small parcel.","«هذه هديتك»، قالت سو وهي تعطيني طرداً صغيراً."],["Sue giggled.","ضحكت سو ضحكة خفيفة."]] },
    { t: "ترتيب الكلمات في السؤال", html: `<p>في السؤال يأتي الفعل المساعد قبل الفاعل، أما في السؤال غير المباشر فيعود الترتيب كالجملة الخبرية.</p>`,
      ex: [["Why did Shah Jahan build the Taj Mahal?","لماذا بنى شاه جهان تاج محل؟"],["Can you tell me why Shah Jahan built the Taj Mahal?","هل تخبرني لماذا بنى شاه جهان تاج محل؟"],["Where were you yesterday?","أين كنت أمس؟"],["I'd like to know where you were yesterday.","أود أن أعرف أين كنت أمس."]] }
  ],
  vocab: [["vocabulary","مفردات"],["trade","تجارة"],["literature","أدب"],["subtitles","ترجمة مكتوبة على الشاشة"],["essential","ضروري"],["continent","قارة"],["population density","الكثافة السكانية"],["urban","حضري"],["Aborigines","السكان الأصليون لأستراليا"],["nomads","رُحّل"],["spear","رمح"],["settlers","مستوطنون"],["ranch","مزرعة مواشٍ كبيرة"],["tea plant","نبات الشاي"],["emperor","إمبراطور"],["grief","حزن شديد"],["tomb","ضريح"],["marble","رخام"],["tribe","قبيلة"],["border","حدود"],["legend","أسطورة"],["rumour","إشاعة"],["eagle","نسر"],["skyscraper","ناطحة سحاب"],["statue","تمثال"],["immigrants","مهاجرون"],["multiracial","متعدد الأعراق"]],
  quiz: [
    ["The petrol station is next to the bank, ___?", ["isn't it","is it","doesn't it","wasn't it"], 0, "مثبت مع is → isn't it."],
    ["Amna won't be late, ___?", ["will she","won't she","is she","does she"], 0, "منفي مع won't → will she."],
    ["You've been to India, ___?", ["haven't you","have you","didn't you","don't you"], 0, "have → haven't."],
    ["She likes reading, ___?", ["doesn't she","isn't she","does she","don't she"], 0, "فعل عادي مثبت → doesn't."],
    ["You didn't bring one back, ___?", ["did you","didn't you","do you","were you"], 0, "منفي → ذيل مثبت."],
    ["My father came in, ___.", ["smiling","smiled","smile","to smile"], 0, "ربط بـ ing."],
    ["Can you tell me why he ___ the Taj Mahal?", ["built","did build","did he build","build"], 0, "سؤال غير مباشر بدون did."],
    ["India is the world's largest producer of ___.", ["tea","coffee","oil","sheep"], 0, "الشاي."],
    ["Canada has two official languages, English and ___.", ["French","Spanish","Hindi","Swahili"], 0, "الفرنسية."],
    ["Very tall buildings are called ___.", ["skyscrapers","statues","tombs","ranches"], 0, "ناطحات السحاب."]
  ] },

{ n: 5, c: "#1f87b8", title: "اليمن: تطلعات المستقبل", sub: "Tourism · Opinions · Dreams · must / have to · Sense verbs · Signpost words",
  lessons: [
    { t: "السياحة في اليمن", html: `<p>مقابلة مع مسؤول في وزارة الثقافة والسياحة. لاحظ الشرط الثاني و <span class="en">have to</span>.</p>`,
      ex: [["Tourism brings foreign currencies into the country.","السياحة تجلب العملات الأجنبية إلى البلد."],["If they knew about Yemen, they would come here in their thousands.","لو عرفوا عن اليمن، لجاؤوا إليه بالآلاف."],["We have a very rich historical and cultural heritage.","لدينا تراث تاريخي وثقافي غني جداً."],["Our handicrafts are unique.","حِرَفنا اليدوية فريدة."],["If our environment is damaged, tourism will collapse.","إذا تضررت بيئتنا، ستنهار السياحة."]] },
    { t: "ما رأيك؟ (التعبير عن الرأي)", html: `<p>عائلة العودي تناقش السياحة: <span class="en">I'm for it. · I'm in favour of tourism. · I'm not sure. · I don't think it's a good idea.</span></p>`,
      ex: [["I think it's a great idea. I like it.","أظنها فكرة رائعة. تعجبني."],["I'm not sure. In fact, I don't think it's a good idea.","لست متأكداً. في الحقيقة، لا أظنها فكرة جيدة."],["I'm in favour of tourism. We need the hard currency it will bring in.","أنا مؤيدة للسياحة. نحتاج العملة الصعبة التي ستجلبها."],["Our religion and our culture are strong.","ديننا وثقافتنا قويان."],["I'm proud of my country.","أنا فخورة ببلدي."]] },
    { t: "الإلزام: must / have to / mustn't / don't have to", html: `<div class="scroll"><table class="tbl"><tr><th class="en">must / have to</th><td>يجب (حاضر ومستقبل)</td><td class="en">Drivers must stop when the lights are red.</td></tr><tr><th class="en">had to</th><td>كان يجب (ماضٍ)</td><td class="en">I had to walk to school this morning.</td></tr><tr><th class="en">mustn't</th><td>ممنوع</td><td class="en">You mustn't eat in class.</td></tr><tr><th class="en">don't have to</th><td>لست مضطراً</td><td class="en">You don't have to wear a uniform.</td></tr></table></div>`,
      ex: [["We have to promote the tourist industry.","يجب أن نروّج لصناعة السياحة."],["We have to build more hotels.","يجب أن نبني فنادق أكثر."],["You must stay in bed if you want to get well.","يجب أن تبقى في الفراش إذا أردت أن تتعافى."]],
      mist: `لا يوجد ماضٍ لـ <span class="en">must</span>. في الماضي نقول <span class="en">had to</span>.` },
    { t: "أفعال الحواس + صفة", html: `<p><span class="en">look, sound, taste, feel, smell</span> يأتي بعدها صفة لا ظرف.</p>`,
      ex: [["The old houses look wonderful.","البيوت القديمة تبدو رائعة."],["That word doesn't sound right.","تلك الكلمة لا تبدو صحيحة عند سماعها."],["This meat tastes very good.","طعم هذا اللحم جيد جداً."],["Don't you feel well?","ألا تشعر أنك بخير؟"],["It smells great!","رائحته رائعة!"]],
      mist: `<span class="en">It smells greatly</span> خطأ. بعد أفعال الحواس صفة: <span class="en">It smells great</span>.` },
    { t: "أحلام عمر ونادية: النصيحة وكلمات الربط", html: `<div class="scroll"><table class="tbl"><tr><th>نصيحة</th><td class="en">Aim for the best jobs. · Why not set up your own business? · You should… · You could…</td></tr><tr><th>تضاد</th><td class="en">However, · On the other hand,</td></tr><tr><th>نتيجة</th><td class="en">Therefore, · Because of this, · As a result,</td></tr></table></div>`,
      ex: [["My dream is to have my own boat. However, unlike my brother, I won't have a crew.","حلمي أن أملك قارباً. لكن بخلاف أخي، لن يكون لدي طاقم."],["Fishing is a hard life. On the other hand, if you take tourists fishing, you will get your money first.","الصيد حياة صعبة. من ناحية أخرى، إذا أخذت السياح للصيد فستحصل على مالك أولاً."],["Ants don't swim. Therefore I will put my beehives on small tables.","النمل لا يسبح، لذلك سأضع خلايا النحل على طاولات صغيرة."],["I want to be a beekeeper. That is my dream.","أريد أن أكون نحّالة. هذا حلمي."]] },
    { t: "نحو أرض أكثر خضرة", html: `<p>التشجير ومكافحة التصحر في اليمن.</p>`,
      ex: [["Desertification is the process by which fertile land is turned into desert.","التصحر هو العملية التي تتحول بها الأرض الخصبة إلى صحراء."],["Trees prevent the topsoil being washed away by heavy rains.","الأشجار تمنع جرف التربة السطحية بالأمطار الغزيرة."],["Trees also release oxygen into the atmosphere.","الأشجار تطلق الأكسجين في الجو أيضاً."],["If we drill wells too close together, the water will disappear.","إذا حفرنا الآبار متقاربة جداً، سيختفي الماء."]] }
  ],
  vocab: [["tourism","السياحة"],["foreign currency","عملة أجنبية"],["hard currency","عملة صعبة"],["promote","يروّج"],["advertise","يعلن"],["heritage","تراث"],["archaeological site","موقع أثري"],["handicrafts","حِرَف يدوية"],["unique","فريد"],["invest","يستثمر"],["profit","ربح"],["environment","بيئة"],["imports","واردات"],["customs","عادات"],["crew","طاقم"],["outboard motor","محرك خارجي للقارب"],["beekeeper","نحّال"],["beehive","خلية نحل"],["Royal Jelly","غذاء الملكات"],["honey","عسل"],["forestation","تشجير"],["desertification","تصحّر"],["soil erosion","انجراف التربة"],["fertile","خصب"],["wells","آبار"],["opportunity","فرصة"],["hang-gliding","الطيران الشراعي"],["bird-watcher","مراقب طيور"]],
  quiz: [
    ["I ___ walk to school yesterday because I missed the bus.", ["had to","must","have to","mustn't"], 0, "ماضي must: had to."],
    ["You ___ eat in class. It's not allowed.", ["mustn't","don't have to","had to","have to"], 0, "ممنوع: mustn't."],
    ["You ___ wear a uniform if you don't want to.", ["don't have to","mustn't","must","had to"], 0, "لست مضطراً."],
    ["This meat tastes very ___.", ["good","well","goodly","better than"], 0, "بعد taste صفة."],
    ["It smells ___!", ["great","greatly","greatness","greater than"], 0, "بعد smell صفة."],
    ["Rashid is very clever. On the other ___, he is very lazy.", ["hand","side","way","part"], 0, "On the other hand."],
    ["I don't have a car. ___, I'll have to travel by bus.", ["Therefore","However","Although","Unless"], 0, "نتيجة: Therefore."],
    ["If they knew about Yemen, they ___ come here in their thousands.", ["would","will","can","did"], 0, "الشرط الثاني."],
    ["___ is the process by which fertile land is turned into desert.", ["Desertification","Forestation","Erosion","Tourism"], 0, "التصحر."],
    ["Why not ___ your own business?", ["set up","to set up","setting up","sets up"], 0, "Why not + فعل بدون to."]
  ] },

{ n: 6, c: "#c2417a", title: "قراءات الآداب والعلوم", sub: "Crime & law · Olympics · Idioms · Skeleton · Tobacco · Earth · Malaria · Energy",
  lessons: [
    { t: "الجريمة والعقاب", html: `<div class="scroll"><table class="tbl"><tr><th class="en">commit a crime</th><td>يرتكب جريمة</td></tr><tr><th class="en">suspect</th><td>يشتبه في</td></tr><tr><th class="en">arrest</th><td>يعتقل</td></tr><tr><th class="en">charge somebody with</th><td>يوجّه تهمة إلى</td></tr><tr><th class="en">trial / court</th><td>محاكمة / محكمة</td></tr><tr><th class="en">judge / jury</th><td>قاضٍ / هيئة محلفين</td></tr><tr><th class="en">guilty</th><td>مذنب</td></tr><tr><th class="en">sentence</th><td>حكم</td></tr></table></div>`,
      ex: [["Laws are there to protect the people and punish those who break the laws.","القوانين موجودة لحماية الناس ومعاقبة من يخالفها."],["The Crippen case was the first in which radio was used to catch a criminal.","قضية كريبن أول قضية استُخدم فيها الراديو للقبض على مجرم."],["Everybody's fingerprints are different.","بصمات أصابع كل شخص مختلفة."],["Only a small drop of blood or a single hair is needed to make a DNA print.","لا يلزم إلا قطرة دم صغيرة أو شعرة واحدة لعمل بصمة وراثية."]] },
    { t: "الألعاب الأولمبية والقانون والشباب", html: `<p>بدأت الألعاب الأولمبية الحديثة في أثينا عام 1896 بفكرة من البارون بيير دي كوبرتان.</p>`,
      ex: [["Baron Pierre de Coubertin of France is the father of the modern Olympic Games.","البارون الفرنسي بيير دي كوبرتان أبو الألعاب الأولمبية الحديثة."],["Women were not allowed to take part in the early Games.","لم يكن يُسمح للنساء بالمشاركة في الألعاب القديمة."],["At eighteen, young people can vote in elections.","في الثامنة عشرة يستطيع الشباب التصويت في الانتخابات."],["At seventeen, young people are allowed to drive a car.","في السابعة عشرة يُسمح للشباب بقيادة السيارة."]] },
    { t: "تعبيرات اصطلاحية وأمثال", html: `<p>التعبير الاصطلاحي معناه مختلف عن معنى كلماته، ولا بد من حفظه.</p>`,
      ex: [["We see eye to eye.","نحن متفقان تماماً."],["It costs an arm and a leg.","إنه غالٍ جداً."],["I know it like the back of my hand.","أعرفه جيداً جداً (كظهر يدي)."],["I can do it standing on my head.","أستطيع فعله بسهولة تامة."],["Can you keep an eye on my bag?","هل تراقب حقيبتي؟"],["You took the words out of my mouth.","قلت ما كنت سأقوله تماماً."]] },
    { t: "الهيكل العظمي والتبغ ورياضة الرياضيين", html: `<p>جسم الإنسان البالغ فيه 206 عظام، والمولود الجديد فيه أكثر من ذلك ثم يلتحم بعضها.</p>`,
      ex: [["A newborn baby has 275 bones.","للمولود الجديد 275 عظمة."],["An adult has only 206 bones.","للبالغ 206 عظام فقط."],["Bones are the hardest tissues in the body.","العظام أصلب أنسجة الجسم."],["Nicotine is a drug and it is highly addictive.","النيكوتين مادة مخدرة وتسبب إدماناً شديداً."],["Carbon monoxide is a gas.","أول أكسيد الكربون غاز."]] },
    { t: "الأرض والملاريا والطاقة", html: `<p>الأرض تدور حول محورها مرة كل 24 ساعة. والملاريا ينقلها البعوض.</p>`,
      ex: [["The Earth turns on its own axis, each rotation taking 24 hours.","تدور الأرض حول محورها، وتستغرق كل دورة 24 ساعة."],["Malaria is caused by parasites carried by mosquitoes.","تسبب الملاريا طفيليات ينقلها البعوض."],["The Channel Tunnel is 50 kilometres long.","يبلغ طول نفق المانش 50 كيلومتراً."],["A modem is used to connect a computer to a telephone line.","يُستخدم المودم لوصل الحاسوب بخط الهاتف."],["A CD-ROM can only be read; it cannot be changed.","قرص CD-ROM يُقرأ فقط ولا يمكن تغييره."]] }
  ],
  vocab: [["crime","جريمة"],["criminal","مجرم"],["law","قانون"],["lawyer","محامٍ"],["arrest","يعتقل"],["suspect","مشتبه به"],["witness","شاهد"],["evidence","دليل"],["trial","محاكمة"],["court","محكمة"],["judge","قاضٍ"],["jury","هيئة محلفين"],["guilty","مذنب"],["sentence","حكم"],["prison","سجن"],["fingerprint","بصمة إصبع"],["detective","محقق"],["deduction","استنتاج"],["amateur","هاوٍ"],["professional","محترف"],["idiom","تعبير اصطلاحي"],["skeleton","هيكل عظمي"],["bones","عظام"],["nicotine","النيكوتين"],["addictive","يسبب الإدمان"],["axis","محور"],["mosquito","بعوضة"],["parasite","طفيلي"],["tunnel","نفق"]],
  quiz: [
    ["Someone who sees a crime is a ___.", ["witness","judge","lawyer","jury"], 0, "الشاهد."],
    ["Responsible for committing a crime = ___", ["guilty","innocent","suspect","arrest"], 0, "مذنب."],
    ["The place where trials take place is a ___.", ["court","prison","police station","bank"], 0, "المحكمة."],
    ["Everybody's fingerprints are ___.", ["different","the same","similar","alike"], 0, "مختلفة."],
    ["An adult has ___ bones.", ["206","275","200","300"], 0, "206 عظام."],
    ["Nicotine is highly ___.", ["addictive","healthy","harmless","useful"], 0, "يسبب الإدمان."],
    ["Malaria is carried by ___.", ["mosquitoes","flies","bees","rats"], 0, "البعوض."],
    ["'It costs an arm and a leg' means it is ___.", ["very expensive","very cheap","very painful","very easy"], 0, "غالٍ جداً."],
    ["'We see eye to eye' means we ___.", ["agree","disagree","look at each other","are friends since childhood"], 0, "متفقان."],
    ["The Earth turns on its axis once every ___.", ["24 hours","365 days","12 hours","month"], 0, "كل 24 ساعة."]
  ] }
);

/* ================= المحادثات والقصص ================= */
const TALKS = {
s: [ { t: "لقاء صديق بعد مدة", d: "خالد ومحمود يلتقيان بعد الإجازة.", lines: [
  ["Khalid","Hi, Mahmoud.","مرحباً يا محمود."],
  ["Mahmoud","Hello, Khalid. How are you doing?","أهلاً يا خالد. كيف حالك؟"],
  ["Khalid","Oh, fine thanks. What was your holiday like?","بخير، شكراً. كيف كانت إجازتك؟"],
  ["Mahmoud","Fantastic! We went to Aden and swam every day.","رائعة! ذهبنا إلى عدن وسبحنا كل يوم."],
  ["Khalid","That sounds great!","يبدو ذلك رائعاً!"] ] } ],
1: [ { t: "في المتجر الكبير", d: "زبون يسأل عن قسم الحدائق.", lines: [
  ["Customer","Excuse me. Do you know where I can buy a spade?","عذراً. هل تعرف أين أشتري مجرفة؟"],
  ["Assistant","Yes. In the Gardening department on the ground floor.","نعم. في قسم الحدائق في الطابق الأرضي."],
  ["Customer","Thank you very much.","شكراً جزيلاً."] ] },
  { t: "صباح باري", d: "باري متأخر وأخته سو تضحك.", lines: [
  ["Barry","Come on, Sue. Give me the cornflakes. I'm late.","هيا يا سو. أعطيني رقائق الذرة. تأخرت."],
  ["Sue","Say please.","قل من فضلك."],
  ["Barry","Please. And hurry up! It's half past eight!","من فضلك. وأسرعي! الساعة الثامنة والنصف!"],
  ["Mum","Do you want an egg, dear?","هل تريد بيضة يا عزيزي؟"],
  ["Barry","No thanks, Mum. I'm late. What are you laughing at, Sue?","لا شكراً يا أمي. تأخرت. على ماذا تضحكين يا سو؟"],
  ["Sue","Nothing.","لا شيء."],
  ["Kevin","Hi, Barry. Your face! It's all black. Don't you wash?","مرحباً يا باري. وجهك! إنه أسود تماماً. ألا تغتسل؟"] ] } ],
2: [ { t: "التهذيب في المطار", d: "خالد يتدرب على عمل موظف الجوازات.", lines: [
  ["Khalid","Excuse me, sir. Over here, please. May I have your passport? Thank you.","عذراً يا سيدي. من هنا من فضلك. هل لي بجواز سفرك؟ شكراً."],
  ["Khalid","I'm afraid I can't read your name.","أخشى أنني لا أستطيع قراءة اسمك."],
  ["Nasser","Ward.","وارد."],
  ["Khalid","Can you spell that, please?","هل تتهجّاه من فضلك؟"],
  ["Nasser","W-a-r-d. Ward.","W-a-r-d. وارد."],
  ["Khalid","Thank you. What's the reason for your visit?","شكراً. ما سبب زيارتك؟"],
  ["Nasser","I work here. I'm an engineer.","أعمل هنا. أنا مهندس."],
  ["Khalid","I'm sorry, sir, but I think your visa is out of date.","آسف يا سيدي، لكن أظن أن تأشيرتك منتهية."],
  ["Nasser","There's a new visa on the next page.","هناك تأشيرة جديدة في الصفحة التالية."],
  ["Khalid","Oh, yes. So there is. Thank you, sir. Welcome back.","آه، نعم. هذا صحيح. شكراً يا سيدي. مرحباً بعودتك."] ] },
  { t: "عمل مسؤول", d: "مراسل يحاور الشرطية عبلة.", lines: [
  ["Reporter","You work at the airport, Abla, don't you?","تعملين في المطار يا عبلة، أليس كذلك؟"],
  ["Abla","That's right. I work in security.","هذا صحيح. أعمل في الأمن."],
  ["Reporter","What exactly do you do?","ماذا تفعلين بالضبط؟"],
  ["Abla","It's my job to search ladies' hand luggage. All the bags are X-rayed.","عملي تفتيش حقائب يد السيدات. كل الحقائب تُفحص بالأشعة."],
  ["Reporter","So, it's a very responsible job?","إذن هو عمل مسؤول جداً؟"],
  ["Abla","Yes, it is. You have to be very careful all the time.","نعم. يجب أن تكون حذراً جداً طوال الوقت."],
  ["Reporter","So you'll stay in the police?","إذن ستبقين في الشرطة؟"],
  ["Abla","Definitely. If I left the police, I wouldn't be happy.","بالتأكيد. لو تركت الشرطة، لما كنت سعيدة."] ] },
  { t: "قصة يوسف", d: "صياد يروي ما حدث في البحر.", lines: [
  ["Yousif","We left on Tuesday morning. About five o'clock.","غادرنا صباح الثلاثاء، حوالي الخامسة."],
  ["Reporter","What happened this time? What went wrong?","ماذا حدث هذه المرة؟ ما الذي حدث خطأ؟"],
  ["Yousif","We were about fifteen kilometres south-west of Shuqrah when the engine stopped.","كنا على بعد نحو خمسة عشر كيلومتراً جنوب غرب شقرة عندما توقف المحرك."],
  ["Reporter","Were you worried?","هل كنتم قلقين؟"],
  ["Yousif","Of course we were worried. But we knew that somebody would be looking for us.","بالطبع كنا قلقين. لكننا كنا نعرف أن أحداً سيبحث عنا."],
  ["Reporter","Did you have any food in the boat?","هل كان معكم طعام في القارب؟"],
  ["Yousif","Yes. We had some coffee, some bread and some dates.","نعم. كان معنا بعض القهوة والخبز والتمر."] ] } ],
3: [ { t: "سباق دحرجة الجبن", d: "نقاش تلفزيوني حول تقليد إنجليزي.", lines: [
  ["Presenter","Mr Shepherd, what is the cheese rolling race?","سيد شيبرد، ما سباق دحرجة الجبن؟"],
  ["Mr Shepherd","We roll wheel-shaped cheeses down a hill and about 30 people run down after them.","ندحرج أقراص جبن على شكل عجلات من أعلى تل، ويركض نحو ثلاثين شخصاً خلفها."],
  ["Presenter","And you want to stop this race, Sergeant Lewis. Why?","وأنت تريد إيقاف هذا السباق أيها الرقيب لويس. لماذا؟"],
  ["Sergeant Lewis","It's just too dangerous. Last year 35 people were injured.","إنه خطير جداً. أُصيب 35 شخصاً العام الماضي."],
  ["Mr Shepherd","I agree that it's dangerous, but nobody has ever been killed. It's tradition.","أوافق على أنه خطير، لكن لم يُقتل أحد قط. إنه تقليد."],
  ["Presenter","But if people are injured, it should be stopped, shouldn't it?","لكن إذا أُصيب الناس، فيجب إيقافه، أليس كذلك؟"],
  ["Sergeant Lewis","We just want to protect the spectators. It must be organized better.","نريد فقط حماية المتفرجين. يجب أن يُنظَّم بشكل أفضل."] ] },
  { t: "باري المرشد السياحي", d: "باري يأخذ سو وآن في جولة في لندن.", lines: [
  ["Barry","The Queen lives here when she's in London.","تعيش الملكة هنا عندما تكون في لندن."],
  ["Anne","Is the Queen there now?","هل الملكة هناك الآن؟"],
  ["Barry","I don't know. That's the most famous clock in the world. It's called Big Ben.","لا أعرف. تلك أشهر ساعة في العالم. اسمها بيغ بن."],
  ["Anne","Why is it famous?","لماذا هي مشهورة؟"],
  ["Barry","I don't know.","لا أعرف."],
  ["Sue","You're not a very good guide.","لست مرشداً جيداً جداً."] ] } ],
4: [ { t: "إجازة في شرق أفريقيا", d: "مارك يحكي لجيم عن رحلته.", lines: [
  ["Jim","Mark! I haven't seen you for weeks. Where have you been?","مارك! لم أرك منذ أسابيع. أين كنت؟"],
  ["Mark","I've been on holiday. To East Africa.","كنت في إجازة، في شرق أفريقيا."],
  ["Jim","That's Kenya, isn't it?","هذه كينيا، أليس كذلك؟"],
  ["Mark","No, it's Kenya, Tanzania and Uganda.","لا، إنها كينيا وتنزانيا وأوغندا."],
  ["Jim","What were the local people like?","كيف كان السكان المحليون؟"],
  ["Mark","Very nice. Very friendly. Most of them speak English.","لطفاء جداً وودودون. معظمهم يتكلم الإنجليزية."],
  ["Jim","The Masai are nomads, aren't they?","الماساي رُحّل، أليس كذلك؟"],
  ["Mark","Yes. They have lots of cows, so they go where their cows can feed.","نعم. لديهم أبقار كثيرة، فيذهبون حيث تجد أبقارهم الطعام."],
  ["Jim","You didn't bring a spear back, did you?","لم تُحضر رمحاً معك، أليس كذلك؟"],
  ["Mark","No! How could I get one on a plane?","لا! كيف أُدخل رمحاً إلى الطائرة؟"] ] } ],
5: [ { t: "ما رأيكم في السياحة؟", d: "إخوة عائلة العودي يتناقشون.", lines: [
  ["Salma","Well, what do you think about all these tourists coming to Yemen?","ما رأيكم في كل هؤلاء السياح القادمين إلى اليمن؟"],
  ["Faysal","I think it's a great idea. I like it.","أظنها فكرة رائعة. تعجبني."],
  ["Saleh","I'm not sure. In fact, I don't think it's a good idea.","لست متأكداً. في الحقيقة، لا أظنها فكرة جيدة."],
  ["Salma","Why not?","لماذا لا؟"],
  ["Saleh","We have our own religion, our own customs and habits. I just worry a bit.","لدينا ديننا وعاداتنا وتقاليدنا الخاصة. أنا قلق قليلاً فقط."],
  ["Laila","You don't need to worry, Saleh. Our religion and our culture are strong.","لا داعي للقلق يا صالح. ديننا وثقافتنا قويان."],
  ["Laila","I'm in favour of tourism. We need the hard currency it will bring in.","أنا مؤيدة للسياحة. نحتاج العملة الصعبة التي ستجلبها."],
  ["Salma","I'm for it too. I'm proud of my country. I'd like them to come here and learn about us.","وأنا مؤيدة أيضاً. أنا فخورة ببلدي، وأود أن يأتوا ويتعرفوا علينا."] ] },
  { t: "مفاجأة عيد ميلاد باري", d: "الهاتف يرن بمفاجأة.", lines: [
  ["Mum","Happy birthday, dear. There's a nice surprise.","عيد ميلاد سعيد يا عزيزي. هناك مفاجأة جميلة."],
  ["Barry","What is it?","ما هي؟"],
  ["Mum","You'll find out tonight. At your party.","ستعرف الليلة، في حفلتك."],
  ["Dad","That's your surprise, Barry. Go on, it's for you.","هذه مفاجأتك يا باري. هيا، المكالمة لك."],
  ["Barry","Hello. Barry Jones speaking.","مرحباً. باري جونز يتكلم."],
  ["Uncle Tim","Barry! Happy birthday! Uncle Tim here! From America! I want to invite you and your friend Kevin over for the summer.","باري! عيد ميلاد سعيد! أنا عمك تِم من أمريكا! أريد أن أدعوك أنت وصديقك كيفن لقضاء الصيف عندي."] ] } ],
6: [ { t: "المحقق", d: "محقق يسأل شاهداً.", lines: [
  ["Detective","Did you see anything last night?","هل رأيت شيئاً الليلة الماضية؟"],
  ["Witness","Yes. I saw a man running out of the shop.","نعم. رأيت رجلاً يركض خارجاً من المتجر."],
  ["Detective","What did he look like?","كيف كان شكله؟"],
  ["Witness","He was tall, with short, dark hair and a beard.","كان طويلاً، شعره داكن قصير وله لحية."],
  ["Detective","Thank you. Your description will help us very much.","شكراً. وصفك سيساعدنا كثيراً."] ] } ]
};

/* ================= تمارين النطق ================= */
const SPEAK = {
s: { say:["What was your holiday like?","He's got short, fair hair.","Do you know where I can buy a spade?","When I arrived, he was listening to the radio."],
     tr:[["قل: كانت إجازتي رائعة",["My holiday was fantastic","My holiday was great","My holiday was wonderful"]],["اسأل: هل تعرف أين المكتبة؟",["Do you know where the library is"]],["قل: هو أصلع وله شارب",["He is bald with a moustache","He's bald with a moustache"]]] },
1: { say:["How are you doing?","He's about twenty-five.","It's made of plastic.","In the Gardening department on the ground floor.","I'm sorry I'm late, sir."],
     tr:[["قل: إنه مصنوع من الخشب",["It is made of wood","It's made of wood"]],["قل: آسف على التأخير",["I'm sorry I'm late","I am sorry I am late"]],["اسأل: أين أشتري مجرفة؟",["Where can I buy a spade"]]] },
2: { say:["If everybody obeyed the rules, our roads would be safer.","May I have your passport?","I'm afraid I can't read your name.","Would you mind coming with me?","We knew that somebody would be looking for us."],
     tr:[["قل: لو كان معي مروحية لطرت فوق الجبال",["If I had a helicopter I would fly over the mountains","If I had a helicopter I'd fly over the mountains"]],["اسأل: هل تتهجّاه من فضلك؟",["Can you spell that please","Could you spell that please"]],["قل: مرحباً بعودتك",["Welcome back"]]] },
3: { say:["The central tower was built by King William.","There used to be a market here.","We'll be able to shop from home.","I'm completely against the idea.","Queen Victoria, who reigned from 1837 to 1901, had nine children."],
     tr:[["قل: كان هذا المتجر مخبزاً",["This shop used to be a bakery","This shop used to be a baker's"]],["قل: سأضطر إلى إيجاد عمل آخر",["I will have to find another job","I'll have to find another job"]],["قل: أنا مؤيد للفكرة",["I am in favour of the idea","I'm in favour of the idea","I am for the idea","I'm for the idea"]]] },
4: { say:["English is the language of international trade.","That's Kenya, isn't it?","They're nomads, aren't they?","She likes reading, doesn't she?","My father came in, smiling."],
     tr:[["قل: أنت ذهبت إلى الهند، أليس كذلك؟",["You've been to India haven't you","You have been to India haven't you","You went to India didn't you"]],["قل: الهند أكبر منتج للشاي",["India is the largest producer of tea","India is the world's largest producer of tea"]],["قل: لكندا لغتان رسميتان",["Canada has two official languages"]]] },
5: { say:["Tourism brings foreign currencies into the country.","I'm in favour of tourism.","You mustn't eat in class.","This meat tastes very good.","However, I won't have a crew."],
     tr:[["قل: يجب أن نحمي بيئتنا",["We must protect our environment","We have to protect our environment"]],["قل: رائحته رائعة",["It smells great","It smells wonderful"]],["قل: أنا فخور ببلدي",["I am proud of my country","I'm proud of my country"]]] },
6: { say:["Everybody's fingerprints are different.","The jury found him guilty.","It costs an arm and a leg.","An adult has 206 bones.","Malaria is carried by mosquitoes."],
     tr:[["قل: الشاهد رأى الرجل",["The witness saw the man"]],["قل: نحن متفقان تماماً",["We see eye to eye"]],["قل: النيكوتين يسبب الإدمان",["Nicotine is addictive","Nicotine is highly addictive"]]] }
};

const CHAR = {"Khalid":"boy2","Mahmoud":"boy","Customer":"man","Assistant":"woman","Barry":"boy","Sue":"girl","Mum":"woman","Kevin":"boy2","Nasser":"man2","Reporter":"man","Abla":"girl2","Yousif":"man2","Presenter":"woman","Mr Shepherd":"man","Sergeant Lewis":"man2","Anne":"girl2","Jim":"boy2","Mark":"boy","Salma":"girl","Faysal":"boy","Saleh":"boy2","Laila":"girl2","Dad":"man","Uncle Tim":"man2","Detective":"man","Witness":"woman"};
const PEOPLE = Object.fromEntries(Object.entries(CHAR).map(([k, v]) => [k, /woman|girl/.test(v) ? "f" : "m"]));
const AR_NAME = {"Khalid":"خالد","Mahmoud":"محمود","Customer":"الزبون","Assistant":"البائعة","Barry":"باري","Sue":"سو","Mum":"الأم","Kevin":"كيفن","Nasser":"ناصر","Reporter":"المراسل","Abla":"عبلة","Yousif":"يوسف","Presenter":"المذيعة","Mr Shepherd":"السيد شيبرد","Sergeant Lewis":"الرقيب لويس","Anne":"آن","Jim":"جيم","Mark":"مارك","Salma":"سلمى","Faysal":"فيصل","Saleh":"صالح","Laila":"ليلى","Dad":"الأب","Uncle Tim":"العم تِم","Detective":"المحقق","Witness":"الشاهدة"};
const EXAMS = null;
return { STARTER, UNITS, TALKS, SPEAK, PEOPLE, AR_NAME, CHAR, EXAMS };
})();
