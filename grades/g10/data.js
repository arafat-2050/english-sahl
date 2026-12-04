window.GRADE_DATA = (() => {
/* ================= المحتوى: الأول الثانوي ================= */
const STARTER = {
  title: "مراجعة الصفوف السابقة",
  intro: "قبل البدء: راجع الأزمنة الأساسية، والشرط الأول والثاني، والطلب المهذب. ستحتاجها في كل وحدة هذه السنة.",
  lessons: [
    { t: "مراجعة الأزمنة", html: `
      <div class="scroll"><table class="tbl"><tr><th>الزمن</th><th>مثال</th></tr>
      <tr><td>المضارع البسيط</td><td class="en">He lives in Taiz.</td></tr>
      <tr><td>المضارع المستمر</td><td class="en">I'm working in the garden at the moment.</td></tr>
      <tr><td>الماضي البسيط</td><td class="en">I saw him yesterday.</td></tr>
      <tr><td>الماضي المستمر</td><td class="en">She was working when I phoned.</td></tr>
      <tr><td>المضارع التام</td><td class="en">He has lived here for ten years.</td></tr>
      <tr><td>الماضي التام</td><td class="en">He had walked twenty kilometres.</td></tr></table></div>`,
      ex: [["I'm washing my hair at the moment.","أغسل شعري الآن."],["He has worked as a journalist for two years.","عمل صحفياً لمدة سنتين (وما زال)."],["Ahmed failed his exam because he hadn't worked hard enough.","رسب أحمد في الاختبار لأنه لم يكن قد اجتهد بما يكفي."]],
      mist: `بعد <span class="en">has / have / had</span> يأتي التصريف الثالث: <span class="en">has worked</span>، <span class="en">had walked</span>.` },
    { t: "There is / There are ووصف الأشخاص", html: `<p>نستخدم <span class="en">There is</span> للمفرد و <span class="en">There are</span> للجمع. ويمكن أن نحدد الشخص بالمكان أو الملابس بعد الاسم مباشرة.</p>`,
      ex: [["There is a woman in a yellow dress.","هناك امرأة ترتدي فستاناً أصفر."],["There are two girls outside the bank.","هناك بنتان خارج البنك."],["The woman in the yellow dress is getting into her car.","المرأة ذات الفستان الأصفر تركب سيارتها."],["The girls outside the bank are talking.","البنتان اللتان خارج البنك تتحدثان."]] },
    { t: "الشرط الأول والثاني", html: `
      <div class="scroll"><table class="tbl"><tr><th>الأول (محتمل)</th><td class="en">If I finish before seven, I'll ring him.</td></tr>
      <tr><th>الثاني (خيالي)</th><td class="en">If I had matches, I'd make a fire.</td></tr></table></div>`,
      ex: [["If I don't finish, I'll see him tomorrow.","إذا لم أنتهِ، سأراه غداً."],["Where would you go if somebody gave you four free air-tickets?","إلى أين كنت ستذهب لو أعطاك أحدهم أربع تذاكر طيران مجانية؟"],["I'd visit the Great Pyramids and go sailing on the Nile.","كنت سأزور الأهرامات الكبرى وأبحر في النيل."],["What would you do if you didn't have any bandages? – I would use a scarf.","ماذا كنت ستفعل لو لم تكن معك ضمادات؟ – كنت سأستخدم وشاحاً."]],
      mist: `لا نضع <span class="en">will</span> أو <span class="en">would</span> بعد <span class="en">if</span>.` },
    { t: "حروف الجر للزمن: at / in / on", html: `<div class="scroll"><table class="tbl"><tr><th class="en">at</th><td>الساعة والليل</td><td class="en">at ten o'clock · at night</td></tr><tr><th class="en">in</th><td>السنة والشهر وأجزاء اليوم</td><td class="en">in 1969 · in June · in the morning</td></tr><tr><th class="en">on</th><td>الأيام والتواريخ</td><td class="en">on Fridays · on 1st January</td></tr></table></div>`,
      ex: [["Neil Armstrong landed on the moon in 1969.","هبط نيل أرمسترونغ على القمر عام 1969."],["The flight to London leaves at ten o'clock in the morning.","تغادر رحلة لندن في العاشرة صباحاً."],["We don't go to school on Fridays.","لا نذهب إلى المدرسة أيام الجمعة."]] },
    { t: "الطلب المهذب", html: `<div class="scroll"><table class="tbl en"><tr><th>Would you mind + -ing?</th><td>Not at all.</td></tr><tr><th>Could you…, please?</th><td>Certainly.</td></tr><tr><th>May I…, please?</th><td>Certainly.</td></tr></table></div>`,
      ex: [["Would you mind opening the door?","هل تمانع أن تفتح الباب؟"],["Could you carry this for me, please?","هل يمكنك أن تحمل هذا عني من فضلك؟"],["May I have some tea, please?","هل لي ببعض الشاي من فضلك؟"]],
      mist: `بعد <span class="en">Would you mind</span> يأتي <span class="en">-ing</span>. والرد بالموافقة <span class="en">Not at all</span> (أي: لا أمانع).` }
  ],
  vocab: [["at the moment","الآن"],["message","رسالة"],["ring","يتصل هاتفياً"],["possibility","احتمال"],["bandage","ضمادة"],["scarf","وشاح"],["matches","كبريت"],["smoke","دخان"],["cylindrical","أسطواني"],["rubber","مطاط"]],
  quiz: [
    ["If I finish before seven, I ___ ring him.", ["'ll","'d","did","am"], 0, "الشرط الأول: will."],
    ["If I had matches, I ___ make a fire.", ["'d","'ll","have","do"], 0, "الشرط الثاني: would."],
    ["Would you mind ___ the door?", ["opening","open","to open","opened"], 0, "Would you mind + ing."],
    ["He has worked as a journalist ___ two years.", ["for","since","in","at"], 0, "مع المدة: for."],
    ["We don't go to school ___ Fridays.", ["on","in","at","by"], 0, "مع الأيام: on."],
    ["There ___ two girls outside the bank.", ["are","is","be","was"], 0, "جمع: There are."],
    ["Ahmed failed because he ___ worked hard enough.", ["hadn't","hasn't","didn't","wasn't"], 0, "حدث قبل حدث في الماضي: hadn't."]
  ]
};

const UNITS = [
{ n: 1, c: "#d94a4a", title: "ماذا تتذكر؟", sub: "Describing scenes · Guessing games · Messages · If (Type 1 & 2)",
  lessons: [
    { t: "وصف مشهد في الشارع", html: `<p>نصف ما نراه بـ <span class="en">There is / There are</span>، ثم نصف ما يفعله كل شخص بالمضارع المستمر.</p>`,
      ex: [["There is a woman in a yellow dress.","هناك امرأة ترتدي فستاناً أصفر."],["The woman in the yellow dress is getting into her car.","المرأة ذات الفستان الأصفر تركب سيارتها."],["There are two girls outside the bank.","هناك بنتان خارج البنك."],["The girls outside the bank are talking.","البنتان خارج البنك تتحدثان."]],
      tch: "نشاط: اعرض صورة شارع لدقيقة ثم أخفها، واطلب من الطلاب كتابة كل ما يتذكرونه." },
    { t: "لعبة: ما هذا الشيء؟", html: `<div class="scroll"><table class="tbl"><tr><th class="en">What shape is it?</th><td class="en">round · rectangular · square · cylindrical</td></tr><tr><th class="en">What size is it?</th><td class="en">big · small · long · short · thick · thin</td></tr><tr><th class="en">What is it made of?</th><td class="en">wood · metal · cloth · plastic · rubber</td></tr><tr><th class="en">What is it used for?</th><td class="en">writing on · cutting things · holding things</td></tr><tr><th class="en">Where is it found?</th><td class="en">in classrooms · houses · shops · gardens</td></tr></table></div>`,
      ex: [["What is it made of? – It's made of wood.","مِمّ هو مصنوع؟ – إنه مصنوع من الخشب."],["What is it used for? – It's used for cutting things.","فيمَ يُستخدم؟ – يُستخدم لقطع الأشياء."],["Is it the ruler? – Yes, it is.","هل هي المسطرة؟ – نعم."]] },
    { t: "لعبة: ما مهنتي؟", html: `<p>نسأل بـ <span class="en">Do you…?</span> لنخمّن المهنة.</p>`,
      ex: [["Do you work inside or outside?","هل تعمل في الداخل أم في الخارج؟"],["Do you work alone or with other people?","هل تعمل وحدك أم مع آخرين؟"],["Do you wear special clothes?","هل ترتدي ملابس خاصة؟"],["Do you make, grow, build or repair things?","هل تصنع أو تزرع أو تبني أو تصلح الأشياء؟"],["Are you a nurse?","هل أنتِ ممرضة؟"]] },
    { t: "نقل الرسائل", html: `<p>عندما ننقل رسالة نقول: <span class="en">He wants to know if you can…</span> أي: يريد أن يعرف هل تستطيع…</p>`,
      ex: [["Tariq asked me to ring you.","طلب مني طارق أن أتصل بك."],["He wants to know if you can meet him this evening.","يريد أن يعرف هل تستطيع مقابلته هذا المساء."],["I'm working in the garden at the moment. Then I have to paint the front door.","أعمل في الحديقة الآن. ثم يجب أن أطلي الباب الأمامي."],["If he finishes before seven, he'll ring you.","إذا انتهى قبل السابعة، سيتصل بك."]] },
    { t: "الاحتمالات: ماذا كنت ستفعل؟", html: `<p>الشرط الثاني للمواقف المتخيلة: <b class="en">If + past simple, would + verb</b>.</p>`,
      ex: [["Where would you go if somebody gave you four free air-tickets? – I'd go to Egypt.","إلى أين كنت ستذهب لو أعطاك أحدهم أربع تذاكر مجانية؟ – كنت سأذهب إلى مصر."],["If I could find two pieces of wood, I'd tie them to the leg.","لو وجدت قطعتين من الخشب، لربطتهما بالساق."],["If I had matches, I'd make a fire. Then people in the village would see the smoke.","لو كان معي كبريت، لأشعلت ناراً، فيرى أهل القرية الدخان."]] }
  ],
  vocab: [["bank","بنك"],["get into","يركب"],["shape","شكل"],["size","حجم"],["cylindrical","أسطواني"],["thick","سميك"],["thin","رقيق"],["made of","مصنوع من"],["used for","يُستخدم لـ"],["partner","زميل"],["inside","في الداخل"],["outside","في الخارج"],["repair","يصلح"],["transport","نقل / مواصلات"],["ring","يتصل"],["paint","يطلي"],["front door","الباب الأمامي"],["come round","يزور"],["free","مجاني"],["pyramids","الأهرامات"],["bandages","ضمادات"],["scarf","وشاح"]],
  quiz: [
    ["The woman ___ the yellow dress is getting into her car.", ["in","on","at","with"], 0, "in a yellow dress = ترتدي فستاناً أصفر."],
    ["What is it ___ of? – Wood.", ["made","make","making","makes"], 0, "made of."],
    ["What is it used ___? – Cutting things.", ["for","to","by","with"], 0, "used for."],
    ["He wants to know ___ you can meet him.", ["if","that","what","so"], 0, "سؤال منقول بنعم/لا: if."],
    ["If he finishes before seven, he ___ ring you.", ["will","would","did","is"], 0, "الشرط الأول."],
    ["Where would you go if somebody ___ you free tickets?", ["gave","gives","will give","give"], 0, "الشرط الثاني: ماضٍ بعد if."],
    ["If I had matches, I ___ make a fire.", ["would","will","can","am"], 0, "الشرط الثاني: would."],
    ["I'm working in the garden ___ the moment.", ["at","in","on","for"], 0, "at the moment."],
    ["Do you work ___ or with other people?", ["alone","lonely","only","one"], 0, "alone = وحدك."]
  ] },

{ n: 2, c: "#e08a1e", title: "السفر جواً", sub: "Airlines · Airport jobs · On the plane · Present perfect · Past perfect",
  lessons: [
    { t: "شركات الطيران العربية", html: `<p>نصوص تاريخية تستخدم الماضي البسيط مع التواريخ.</p>`,
      ex: [["Yemenia began flying on 1st January, 1961.","بدأت اليمنية رحلاتها في الأول من يناير 1961."],["In those days, it was a domestic airline. Its base was in Taiz.","في تلك الأيام كانت شركة طيران داخلية، ومقرها في تعز."],["Today, Yemenia is a modern international airline.","اليوم، اليمنية شركة طيران دولية حديثة."],["Gulf Air was started in 1950 with one small plane.","بدأ طيران الخليج عام 1950 بطائرة صغيرة واحدة."],["Emirates is now the fastest growing airline in the Gulf.","طيران الإمارات اليوم أسرع شركات الطيران نمواً في الخليج."]],
      mist: `<span class="en">domestic</span> تعني «داخلية» (داخل البلد)، و <span class="en">international</span> تعني «دولية».` },
    { t: "المهن في المطار والطائرة", html: `<p>كل موظف يقول ما يفعله بـ <span class="en">I make sure that…</span> أي «أتأكد من أن…».</p>`,
      ex: [["I'm an air-hostess. I look after the passengers on the plane.","أنا مضيفة. أعتني بالركاب في الطائرة."],["I'm a booking clerk. I use a computer to check the dates and times of our flights.","أنا موظف حجز. أستخدم الحاسوب للتحقق من مواعيد رحلاتنا."],["I'm a check-in clerk. I weigh the luggage and put labels on it.","أنا موظف تسجيل الوصول. أزن الأمتعة وألصق عليها البطاقات."],["I'm a chef. I work in the catering unit.","أنا طاهٍ. أعمل في قسم التموين."],["I'm an engineer. I make sure that the plane is safe and ready to go.","أنا مهندس. أتأكد من أن الطائرة آمنة وجاهزة للإقلاع."],["I'm a pilot. I make sure that the passengers arrive safely and on time.","أنا طيار. أتأكد من وصول الركاب بأمان وفي الموعد."]] },
    { t: "رحلة أحمد إلى لندن", html: `<p>عبارات شراء التذكرة وتسجيل الوصول وطلب الطعام في الطائرة.</p>`,
      ex: [["I'd like a ticket to London, please.","أريد تذكرة إلى لندن من فضلك."],["Smoking or non-smoking? – Non-smoking, please.","مدخنين أم غير مدخنين؟ – غير مدخنين من فضلك."],["Window or aisle? – I'd like a window seat, please.","بجانب النافذة أم الممر؟ – أريد مقعداً بجانب النافذة."],["Here's your boarding card, sir. Row 16, seat A.","هذه بطاقة صعودك يا سيدي. الصف 16، المقعد A."],["Would you mind having orange juice? – No, not at all.","هل تمانع أن تأخذ عصير برتقال؟ – لا، أبداً."],["Will you please fasten your seat belts?","من فضلكم اربطوا أحزمة الأمان."]] },
    { t: "المضارع التام: Have you ever…?", html: `<p>للتجارب في الحياة دون ذكر الوقت: <b class="en">have / has + V3</b>. وإذا ذكرنا الوقت (<span class="en">yesterday, last week</span>) نستخدم الماضي البسيط.</p>`,
      ex: [["Have you ever flown in a hot-air balloon?","هل سبق أن طرت في منطاد هوائي؟"],["He has driven a racing car.","لقد قاد سيارة سباق."],["He has walked through the jungle in Africa.","لقد مشى عبر الأدغال في أفريقيا."],["He has ridden across the Rub al Khali.","لقد عبر الربع الخالي راكباً."],["Nobody has ever found this treasure.","لم يجد أحد هذا الكنز قط."]],
      mist: `لا نقول <span class="en">He has driven a racing car last week</span>. مع <span class="en">last week</span> نقول <span class="en">He drove</span>.` },
    { t: "الماضي التام: حدثان في الماضي", html: `<p>الحدث الأسبق نضعه في <b class="en">had + V3</b>.</p>`,
      ex: [["It was five o'clock when we reached Dubai. We had left Bahrain three hours earlier.","كانت الساعة الخامسة حين وصلنا دبي. كنا قد غادرنا البحرين قبل ثلاث ساعات."],["I had spent a very short time in the country, but I had met some wonderful people.","كنت قد قضيت وقتاً قصيراً جداً في البلد، لكنني قابلت أناساً رائعين."],["Aisha could not do her homework because she had lost her book.","لم تستطع عائشة أداء واجبها لأنها كانت قد أضاعت كتابها."]] }
  ],
  vocab: [["airline","شركة طيران"],["domestic","داخلي"],["international","دولي"],["passenger","راكب"],["booking clerk","موظف حجز"],["check-in clerk","موظف تسجيل الوصول"],["luggage","أمتعة"],["label","بطاقة / ملصق"],["catering","تموين"],["maintenance","صيانة"],["destination","وجهة"],["degree","شهادة جامعية"],["journalism","صحافة"],["architect","مهندس معماري"],["restore","يرمّم"],["aisle","ممر"],["boarding card","بطاقة صعود"],["hand luggage","حقيبة يد"],["captain","قائد الطائرة"],["fasten","يربط"],["flying boat","طائرة مائية"],["courtyard","فناء"],["reporter","مراسل"],["treasure","كنز"],["trade route","طريق تجاري"]],
  quiz: [
    ["Yemenia began flying ___ 1st January, 1961.", ["on","in","at","since"], 0, "مع التاريخ الكامل: on."],
    ["A ___ weighs the luggage and puts labels on it.", ["check-in clerk","pilot","chef","booking clerk"], 0, "موظف تسجيل الوصول."],
    ["A chef works in the ___ unit.", ["catering","maintenance","booking","flying"], 0, "قسم التموين."],
    ["An engineer makes sure that the plane is ___.", ["safe","late","empty","full"], 0, "يتأكد أنها آمنة."],
    ["Window or ___? – I'd like a window seat.", ["aisle","door","row","floor"], 0, "aisle = الممر."],
    ["Have you ever ___ in a hot-air balloon?", ["flown","flew","fly","flying"], 0, "have + V3: flown."],
    ["He ___ across the Rub al Khali.", ["has ridden","has rode","have ridden","ridden"], 0, "has + ridden."],
    ["We had ___ Bahrain three hours earlier.", ["left","leave","leaving","leaves"], 0, "had + left."],
    ["Would you mind having orange juice? – No, not ___ all.", ["at","in","for","of"], 0, "Not at all."],
    ["'domestic airline' means an airline that flies ___.", ["inside the country","to Europe only","all over the world","only at night"], 0, "داخل البلد."]
  ] },

{ n: 3, c: "#2f8f5b", title: "العيش في الخارج", sub: "Houses · Household objects · Indirect questions · Directions · to + infinitive",
  lessons: [
    { t: "وصف البيت", html: `<p>نصف البيت بحروف الجر: <span class="en">on your right · opposite · at the end of · next to · to the right of</span>.</p>`,
      ex: [["You come in through the front door into a long, narrow hall.","تدخل من الباب الأمامي إلى ممر طويل ضيق."],["Immediately on your right is the living room.","مباشرة على يمينك غرفة الجلوس."],["The kitchen is across the hall, opposite the front door.","المطبخ في الجهة الأخرى من الممر، مقابل الباب الأمامي."],["At the end of the passage is the bathroom.","في نهاية الممر الحمّام."],["Both bedrooms look out onto the front garden.","تطل غرفتا النوم على الحديقة الأمامية."]],
      mist: `في <span class="en">At the end of the passage is the bathroom</span> قدّمنا المكان، فجاء الفعل قبل الفاعل.` },
    { t: "أدوات البيت", html: `<div class="scroll"><table class="tbl en"><tr><td>blanket بطانية</td><td>pillow وسادة</td><td>sheet ملاءة</td></tr><tr><td>towel منشفة</td><td>toothpaste معجون أسنان</td><td>soap صابون</td></tr><tr><td>iron مكواة</td><td>cooker موقد</td><td>frying pan مقلاة</td></tr><tr><td>cutlery أدوات المائدة</td><td>electric kettle غلاية كهربائية</td><td>tap صنبور</td></tr></table></div>`,
      ex: [["We need some sheets and towels.","نحتاج بعض الملاءات والمناشف."],["Where can I buy a lampshade? – In the Lighting department.","أين أشتري غطاء مصباح؟ – في قسم الإضاءة."],["The Pharmacy is on the ground floor.","الصيدلية في الطابق الأرضي."]] },
    { t: "الأسئلة غير المباشرة", html: `<p>بعد <span class="en">Can you tell me…? / Do you know…?</span> يأتي ترتيب <b>الجملة الخبرية</b> (الفاعل ثم الفعل) بدون <span class="en">do / does</span>.</p>
      <div class="scroll"><table class="tbl en"><tr><th>Direct</th><td>Where is the market?</td></tr><tr><th>Indirect</th><td>Can you tell me where the market is?</td></tr><tr><th>Direct</th><td>When does the class start?</td></tr><tr><th>Indirect</th><td>Do you know when the class starts?</td></tr></table></div>`,
      ex: [["Can you tell me where I can buy some sheets?","هل تخبرني أين أشتري بعض الملاءات؟"],["I'd like to know where the Pharmacy is.","أود أن أعرف أين الصيدلية."],["Do you know which shop sells English books?","هل تعرف أي متجر يبيع كتباً إنجليزية؟"],["Can you tell me what those are made of?","هل تخبرني مِمّ صُنعت هذه؟"]],
      mist: `<span class="en">Can you tell me where is the market?</span> خطأ. الصحيح <span class="en">where the market is</span>.`,
      tch: "اكتب سؤالاً مباشراً على السبورة واطلب تحويله، مع التركيز على حذف does وإرجاع الفعل." },
    { t: "وصف الطريق في السوق", html: `<p><span class="en">Go down this street. Take the second on the right. Walk as far as… Turn left.</span></p>`,
      ex: [["Can you tell us how to get to the Gold Souk?","هل تخبريننا كيف نصل إلى سوق الذهب؟"],["Go down this street. Take the second on the right.","انزلي في هذا الشارع، وخذي المنعطف الثاني على اليمين."],["Walk as far as the bank on the corner and turn left.","امشي حتى البنك عند الزاوية وانعطفي يساراً."],["The Gold Souk is on the left-hand side of the street.","سوق الذهب على الجانب الأيسر من الشارع."]] },
    { t: "الغرض: to + فعل، والضمير one", html: `<p>نعبّر عن الغرض بـ <b class="en">to + الفعل</b>. ونستخدم <span class="en">one / ones</span> لتجنب تكرار الاسم.</p>`,
      ex: [["Press the accelerator to increase speed.","اضغط دواسة الوقود لزيادة السرعة."],["He went to the airport to catch a plane.","ذهب إلى المطار ليلحق بالطائرة."],["I'd like three pencils, please – a blue one and two red ones.","أريد ثلاثة أقلام من فضلك: واحداً أزرق واثنين أحمرين."],["May I have some of those round ones too, please?","هل لي ببعض تلك المستديرة أيضاً من فضلك؟"]] },
    { t: "طريقة عمل الفلافل (الأمر وكلمات التسلسل)", html: `<p>الوصفة تُكتب بفعل الأمر: <span class="en">soak, crush, chop, mix, leave, form, fry, serve</span>.</p>`,
      ex: [["First, soak the beans overnight.","أولاً، انقع الفول طوال الليل."],["Then crush the beans and chop the onions finely.","ثم اهرس الفول وقطّع البصل ناعماً."],["Mix everything together and leave it for an hour.","اخلط كل شيء واتركه ساعة."],["Form small balls and fry them in hot oil.","شكّل كرات صغيرة واقلها في زيت ساخن."],["Finally, serve the falafel.","أخيراً، قدّم الفلافل."]] }
  ],
  vocab: [["villa","فيلا"],["hall","ممر / صالة"],["narrow","ضيق"],["arch","قوس"],["verandah","شرفة"],["opposite","مقابل"],["passage","ممر"],["guest room","غرفة ضيوف"],["study","غرفة مكتب"],["department store","متجر كبير متعدد الأقسام"],["ground floor","الطابق الأرضي"],["bedding","مفروشات"],["pharmacy","صيدلية"],["neighbour","جار"],["souk","سوق"],["bakery","مخبز"],["taste","يتذوق"],["ingredients","مكونات"],["soak","ينقع"],["crush","يهرس"],["chop","يقطّع"],["stuck","عالق"],["gear","ناقل الحركة"],["rev","يزيد سرعة المحرك"],["diver","غوّاص"],["wreck","حطام سفينة"],["shark","سمك القرش"]],
  quiz: [
    ["Can you tell me where the market ___?", ["is","does","be","is it"], 0, "ترتيب الجملة الخبرية: the market is."],
    ["Do you know when the class ___?", ["starts","does start","start","is start"], 0, "بدون does: the class starts."],
    ["I'd like to know where the Pharmacy ___.", ["is","are","does","do"], 0, "where the Pharmacy is."],
    ["He went to the airport ___ catch a plane.", ["to","for","so","because"], 0, "الغرض: to + فعل."],
    ["A blue pencil and two red ___.", ["ones","one","once","them"], 0, "جمع: ones."],
    ["The kitchen is ___ the front door.", ["opposite","between","among","across of"], 0, "opposite = مقابل."],
    ["Take the second ___ the right.", ["on","in","at","to"], 0, "on the right."],
    ["First, ___ the beans overnight.", ["soak","soaking","soaked","to soaking"], 0, "فعل أمر."],
    ["You dry yourself with a ___.", ["towel","pillow","kettle","tap"], 0, "المنشفة towel."],
    ["Can you tell me what those ___ made of?", ["are","is","does","do"], 0, "those are made of."]
  ] }
];

UNITS.push(
{ n: 4, c: "#7a4fc0", title: "الصحف", sub: "Headlines · Reported speech · Likes & preferences · Opinions · Future forms",
  lessons: [
    { t: "عناوين الصحف والأخبار المحلية", html: `<p>العنوان ليس جملة كاملة: تُحذف منه <span class="en">a / the / is / are</span>.</p>`,
      ex: [["Fisherman escapes drowning","صياد ينجو من الغرق"],["New ring road opens","افتتاح الطريق الدائري الجديد"],["A brave helicopter pilot nearly flew into the sea when saving the life of a fisherman.","كاد طيار مروحية شجاع يسقط في البحر وهو ينقذ حياة صياد."],["I'll never go fishing alone again.","لن أذهب للصيد وحدي مرة أخرى أبداً."],["Careful driving saves lives.","القيادة بحذر تنقذ الأرواح."]] },
    { t: "الكلام المنقول", html: `<p>عند نقل كلام قيل في الماضي نرجع الزمن خطوة للوراء:</p>
      <div class="scroll"><table class="tbl en"><tr><th>Direct</th><th>Reported</th></tr>
      <tr><td>"I am tired."</td><td>She said (that) she was tired.</td></tr>
      <tr><td>"I don't like TV."</td><td>She told me (that) she didn't like TV.</td></tr>
      <tr><td>"I can use a computer."</td><td>She said (that) she could use a computer.</td></tr>
      <tr><td>"I have been to Aden."</td><td>She told me (that) she had been to Aden.</td></tr>
      <tr><td>"I will go again soon."</td><td>She said (that) she would go again soon.</td></tr></table></div>`,
      ex: [["He said that the new road was very important for the city.","قال إن الطريق الجديد مهم جداً للمدينة."],["Sue told me that she had answered eighty-nine advertisements.","أخبرتني سو أنها ردّت على تسعة وثمانين إعلاناً."],["Len agreed that young people were lazy.","وافق لين على أن الشباب كسالى."],["Mark said that it was an old question.","قال مارك إنه سؤال قديم."]],
      mist: `بعد <span class="en">told</span> نذكر الشخص: <span class="en">She told me</span>. وبعد <span class="en">said</span> لا نذكره مباشرة: <span class="en">She said that…</span>`,
      tch: "نشاط: يقول طالب جملة، ويخبر زميله الصف بها: He said that…" },
    { t: "التفضيل: prefer / would rather", html: `<div class="scroll"><table class="tbl en"><tr><td>I like nature programmes very much.</td></tr><tr><td>I don't like nature programmes at all.</td></tr><tr><td>I prefer nature programmes to sport.</td></tr><tr><td>I'd rather watch TV than listen to the radio.</td></tr></table></div>`,
      ex: [["Let's go out this afternoon. – I'd rather stay in and watch TV.","لنخرج بعد الظهر. – أفضّل البقاء في البيت ومشاهدة التلفاز."],["I prefer tea to coffee.","أفضّل الشاي على القهوة."]],
      mist: `مع <span class="en">prefer</span> نستخدم <span class="en">to</span>، ومع <span class="en">would rather</span> نستخدم <span class="en">than</span>، وبعدها فعل بدون <span class="en">to</span>.` },
    { t: "التعبير عن الرأي", html: `<div class="scroll"><table class="tbl"><tr><th>تقديم الرأي</th><td class="en">In my opinion… · I think… · I believe…</td></tr><tr><th>الموافقة</th><td class="en">I (totally) agree. · You're right. · That's true.</td></tr><tr><th>الاعتراض</th><td class="en">I (completely) disagree. · You're wrong. · That's true, but…</td></tr></table></div>`,
      ex: [["I totally agree with your report.","أتفق تماماً مع تقريرك."],["In my opinion, we need TV. It teaches us a lot.","في رأيي، نحتاج التلفاز. إنه يعلّمنا الكثير."],["I cannot agree with the person who wrote this.","لا أستطيع أن أتفق مع من كتب هذا."],["There isn't an easy answer to that.","لا توجد إجابة سهلة لذلك."]] },
    { t: "ثلاث طرق للمستقبل", html: `<div class="scroll"><table class="tbl"><tr><th class="en">will + verb</th><td>محايد / توقع</td><td class="en">It will be hot and sunny tomorrow.</td></tr><tr><th class="en">present continuous</th><td>ترتيب مسبق</td><td class="en">My uncle is coming to our house on Friday.</td></tr><tr><th class="en">going to + verb</th><td>نية وخطة</td><td class="en">I'm going to be a pilot.</td></tr></table></div>`,
      ex: [["If you watch his programme next Saturday, you will find out.","إذا شاهدت برنامجه السبت القادم، فستعرف."],["We are flying to Aden on Thursday.","سنسافر جواً إلى عدن يوم الخميس (موعد مرتّب)."],["I'm going to study journalism.","سأدرس الصحافة."]] }
  ],
  vocab: [["headline","عنوان رئيسي"],["escape","ينجو"],["drown","يغرق"],["coastguard","خفر السواحل"],["life-belt","طوق نجاة"],["ring road","طريق دائري"],["ceremony","حفل / مراسم"],["ribbon","شريط"],["traffic jam","ازدحام مروري"],["fly-over","جسر علوي"],["performance","أداء"],["exhibition","معرض"],["serial","مسلسل"],["opinion","رأي"],["agree","يوافق"],["disagree","يعارض"],["selfish","أناني"],["generation","جيل"],["advertisement","إعلان"],["passer-by","عابر سبيل"],["anxiously","بقلق"],["bail","ينزح الماء"],["jewellery","مجوهرات"]],
  quiz: [
    ["\"I am tired.\" → She said that she ___ tired.", ["was","is","were","has been"], 0, "am → was."],
    ["\"I can use a computer.\" → She said she ___ use a computer.", ["could","can","will","may"], 0, "can → could."],
    ["\"I have been to Aden.\" → She told me she ___ been to Aden.", ["had","has","have","was"], 0, "have been → had been."],
    ["\"I will go soon.\" → She said she ___ go soon.", ["would","will","shall","is"], 0, "will → would."],
    ["She told ___ that she didn't like TV.", ["me","to me","for me","I"], 0, "told + شخص مباشرة."],
    ["I prefer nature programmes ___ sport.", ["to","than","from","over to"], 0, "prefer A to B."],
    ["I'd rather ___ in and watch TV.", ["stay","to stay","staying","stayed"], 0, "would rather + فعل بدون to."],
    ["My uncle ___ to our house on Friday. (arranged)", ["is coming","comes","came","has come"], 0, "الترتيب المسبق: المضارع المستمر."],
    ["In my ___, we need TV.", ["opinion","think","agree","believe"], 0, "In my opinion."],
    ["A ___ is a short title above a newspaper story.", ["headline","ribbon","serial","passer-by"], 0, "العنوان الرئيسي."]
  ] },

{ n: 5, c: "#1f87b8", title: "بلدان أخرى، عادات أخرى", sub: "Travel purposes · Invitations · Recommendations · Comparatives · Explorers",
  lessons: [
    { t: "المسافرون وأغراض السفر", html: `<p>نذكر الغرض بـ <span class="en">on business · on holiday · to study · to visit friends</span>.</p>`,
      ex: [["Kate is a teacher and is going to Australia on holiday.","كيت معلمة وهي ذاهبة إلى أستراليا في إجازة."],["Hassan is a businessman and is going to the UK on business.","حسن رجل أعمال وهو ذاهب إلى بريطانيا في عمل."],["John is a student and is going to the USA to study.","جون طالب وهو ذاهب إلى أمريكا للدراسة."]] },
    { t: "عبارات المناسبات", html: `<div class="scroll"><table class="tbl"><tr><th>عند المغادرة</th><td class="en">Thank you for inviting me / having me.</td></tr><tr><th>للعروسين</th><td class="en">Congratulations and best wishes for the future.</td></tr><tr><th>للنجاح</th><td class="en">Well done!</td></tr><tr><th>لعيد الميلاد</th><td class="en">Many happy returns.</td></tr><tr><th>عند التعارف</th><td class="en">How do you do?</td></tr><tr><th>عند عدم السماع</th><td class="en">Excuse me? / Sorry?</td></tr></table></div>`,
      ex: [["Thank you very much for coming. – Thank you for inviting me.","شكراً جزيلاً على حضورك. – شكراً على دعوتك لي."],["It was made in Sana'a a long time ago.","صُنعت في صنعاء منذ زمن بعيد."],["It's a censer for burning incense in.","إنها مبخرة لإحراق البخور."],["He's known me since I was eleven.","يعرفني منذ أن كنت في الحادية عشرة."]] },
    { t: "التوصية: You should / Why not…?", html: `<p>نوصي بمكان ونذكر السبب.</p>`,
      ex: [["I'd like to go climbing. – You should go to the Lake District.","أود أن أتسلق الجبال. – ينبغي أن تذهب إلى منطقة البحيرات."],["It's got the highest mountains in England.","فيها أعلى جبال إنجلترا."],["Why not visit the museum? It's very interesting.","لماذا لا تزور المتحف؟ إنه ممتع جداً."],["You should go to Taiz. It's a magnificent city.","ينبغي أن تذهب إلى تعز. إنها مدينة رائعة."]] },
    { t: "المقارنة: -er / more / the most", html: `<div class="scroll"><table class="tbl en"><tr><th>مقطع واحد</th><td>cold → colder → the coldest</td></tr><tr><th>مقطعان وينتهي بـ y</th><td>tidy → tidier → the tidiest</td></tr><tr><th>الباقي</th><td>famous → more famous → the most famous</td></tr><tr><th>شاذ</th><td>good → better → the best · bad → worse → the worst · far → farther / further</td></tr></table></div>`,
      ex: [["Hadrian's Wall is one of the oldest and most interesting sights in Britain.","سور هادريان من أقدم المعالم في بريطانيا وأكثرها إثارة."],["The Lake District is one of the most beautiful places in Britain.","منطقة البحيرات من أجمل الأماكن في بريطانيا."],["Some say Jibla is the most beautiful town in Yemen.","يقول بعضهم إن جبلة أجمل مدينة في اليمن."],["Travelling by air is more expensive than travelling by road.","السفر جواً أغلى من السفر براً."]],
      mist: `لا نقول <span class="en">more expensiver</span> ولا <span class="en">the most beautifulest</span>.` },
    { t: "اليمن والمستكشفون المشهورون", html: `<p>نصوص تاريخية بالماضي البسيط والمبني للمجهول.</p>`,
      ex: [["Shibam is famous for its tall houses, built of mud.","شبام مشهورة ببيوتها العالية المبنية من الطين."],["The Great Mosque in Jibla was built in 1088 by Queen Arwa.","بُني الجامع الكبير في جبلة عام 1088 على يد الملكة أروى."],["Ibn Battuta made the pilgrimage to Mecca in 1325.","أدّى ابن بطوطة فريضة الحج عام 1325."],["Columbus thought he had arrived in the Indies.","ظن كولومبوس أنه وصل إلى جزر الهند."],["Vasco da Gama made use of information provided by Ahmed Ibn Majid.","استفاد فاسكو دا غاما من معلومات قدّمها أحمد بن ماجد."]] }
  ],
  vocab: [["on business","في عمل"],["on holiday","في إجازة"],["invitation","دعوة"],["reception","حفل استقبال"],["censer","مبخرة"],["incense","بخور"],["congratulations","تهانينا"],["wedding","زفاف"],["sights","معالم"],["ruins","أطلال"],["border","حدود"],["scenery","مناظر طبيعية"],["castle","قلعة"],["festival","مهرجان"],["minaret","مئذنة"],["craftsmen","حرفيون"],["leather","جلد"],["magnificent","رائع / فخم"],["explorer","مستكشف"],["voyage","رحلة بحرية"],["navigator","ملّاح"],["continent","قارة"],["colony","مستعمرة"],["pilgrimage","حج"]],
  quiz: [
    ["Hassan is going to the UK ___ business.", ["on","in","for","at"], 0, "on business."],
    ["Someone has just got married. You say: ___", ["Congratulations and best wishes for the future.","Many happy returns.","How do you do?","Well done!"], 0, "للعروسين: Congratulations."],
    ["It's somebody's birthday. You say: ___", ["Many happy returns.","Congratulations on your wedding.","Excuse me.","How do you do?"], 0, "لعيد الميلاد."],
    ["Thank you for ___ me.", ["inviting","invite","invited","to invite"], 0, "thank you for + ing."],
    ["I'd like to go climbing. – You ___ go to the Lake District.", ["should","would","did","are"], 0, "التوصية: should."],
    ["Travelling by air is ___ than travelling by road.", ["more expensive","expensiver","most expensive","the more expensive"], 0, "صفة طويلة: more."],
    ["My room is ___ than my brother's.", ["tidier","tidyer","more tidy","tidiest"], 0, "tidy → tidier."],
    ["Edinburgh has the ___ castle in Britain.", ["most magnificent","magnificentest","more magnificent","magnificenter"], 0, "التفضيل: the most."],
    ["The Great Mosque in Jibla was built ___ Queen Arwa.", ["by","from","with","of"], 0, "المجهول: by."],
    ["He's known me ___ I was eleven.", ["since","for","from","ago"], 0, "since + بداية."]
  ] },

{ n: 6, c: "#c2417a", title: "الحفاظ على الصحة", sub: "Advice · Diet · too much/many · less/fewer · make · Passive forms",
  lessons: [
    { t: "الغذاء المتوازن", html: `<div class="scroll"><table class="tbl"><tr><th class="en">Proteins</th><td>تساعدك على النمو</td><td class="en">milk, eggs, meat, fish, beans, nuts</td></tr><tr><th class="en">Fats</th><td>تعطيك الطاقة</td><td class="en">cooking oil, meat, nuts, butter</td></tr><tr><th class="en">Carbohydrates</th><td>تعطيك الطاقة أيضاً</td><td class="en">bread, rice, potatoes, sugar</td></tr><tr><th class="en">Vitamins</th><td>تحفظ صحة الجسم</td><td class="en">fresh fruit and vegetables</td></tr></table></div>`,
      ex: [["Proteins help you grow.","البروتينات تساعدك على النمو."],["Vitamins keep your body healthy.","الفيتامينات تحفظ صحة جسمك."],["If you eat better, you'll be healthier.","إذا أكلت أفضل، ستكون أكثر صحة."],["Proteins are found in milk, eggs, meat and fish.","توجد البروتينات في الحليب والبيض واللحم والسمك."]] },
    { t: "too much / too many / less / fewer", html: `<div class="scroll"><table class="tbl"><tr><th>غير معدود</th><td class="en">Don't eat too much salt. Eat less salt.</td></tr><tr><th>معدود</th><td class="en">Don't eat too many sweets. Eat fewer sweets.</td></tr></table></div>`,
      ex: [["Don't eat too much sugar.","لا تأكل سكراً كثيراً."],["Eat fewer cakes.","كُل كعكاً أقل."],["I've eaten too many cakes. I feel ill.","أكلت كعكاً كثيراً جداً. أشعر بالمرض."],["There are too many cars in the town. They make the air dirty.","في المدينة سيارات كثيرة جداً. إنها تلوّث الهواء."]],
      mist: `<span class="en">fewer</span> مع المعدود (<span class="en">fewer eggs</span>)، و <span class="en">less</span> مع غير المعدود (<span class="en">less butter</span>).` },
    { t: "make بمعنى «يجعل»", html: `<p><b class="en">make + مفعول + فعل بدون to</b> أو <b class="en">+ صفة</b>.</p>`,
      ex: [["Smoking makes your breath smell.","التدخين يجعل رائحة نفَسك كريهة."],["Cigarettes make your teeth yellow.","السجائر تجعل أسنانك صفراء."],["Playing games makes me feel fit.","ممارسة الألعاب تجعلني أشعر باللياقة."],["Germs make you ill.","الجراثيم تجعلك مريضاً."]],
      mist: `لا نقول <span class="en">makes your breath to smell</span>. بعد <span class="en">make</span> + مفعول فعل بدون <span class="en">to</span>.` },
    { t: "المبني للمجهول في كل الأزمنة", html: `<div class="scroll"><table class="tbl en"><tr><th>Present simple</th><td>Patients are treated every day.</td></tr><tr><th>Past simple</th><td>They were treated last week.</td></tr><tr><th>Present continuous</th><td>They are being treated now.</td></tr><tr><th>Present perfect</th><td>They have been treated today.</td></tr><tr><th>Future</th><td>They will be treated next year.</td></tr><tr><th>Modals</th><td>They must be treated immediately.</td></tr></table></div>`,
      ex: [["Germs are carried by flies, so food must be covered.","الذباب ينقل الجراثيم، لذلك يجب تغطية الطعام."],["Water must be boiled if you think it isn't clean.","يجب غلي الماء إذا ظننت أنه غير نظيف."],["Germs can be seen only with a microscope.","لا يمكن رؤية الجراثيم إلا بالمجهر."],["Your kitchen must be kept clean.","يجب الحفاظ على نظافة مطبخك."],["We were shown how to give injections.","عُلّمنا كيف نعطي الحقن."]],
      mist: `بعد <span class="en">must / can / should</span> في المجهول نقول <span class="en">be + V3</span>: <span class="en">must be boiled</span>.` },
    { t: "عند الطبيب وفي قسم الطوارئ", html: `<p>عبارات الشكوى والنصيحة الطبية.</p>`,
      ex: [["What's the matter with you?","ما بك؟"],["I've got a pain in my stomach.","عندي ألم في معدتي."],["I've got a temperature of forty degrees and I ache all over.","حرارتي أربعون درجة وجسمي كله يؤلمني."],["Keep warm and have plenty to drink.","ابقَ دافئاً واشرب كثيراً."],["You must take your medicine three times a day after meals.","يجب أن تأخذ دواءك ثلاث مرات يومياً بعد الأكل."],["It's badly swollen. You'd better have an X-ray.","إنه متورم كثيراً. الأفضل أن تُجري صورة أشعة."]] },
    { t: "أعلام الطب", html: `<p>من الرازي إلى ليستر: اكتشافات غيّرت الطب.</p>`,
      ex: [["Al Rhaze produced the great medical work Al-Hawi.","ألّف الرازي كتابه الطبي العظيم «الحاوي»."],["Harvey discovered the circulation of the blood.","اكتشف هارفي الدورة الدموية."],["Jenner developed the first effective vaccine against smallpox.","طوّر جينر أول لقاح فعّال ضد الجدري."],["Pasteur proved that bacteria could cause disease.","أثبت باستور أن البكتيريا قد تسبب المرض."],["Lister became the father of antiseptics.","أصبح ليستر أبا المطهرات."],["Prevention is better than cure.","الوقاية خير من العلاج."]] }
  ],
  vocab: [["advice","نصيحة"],["diet","نظام غذائي"],["balanced","متوازن"],["proteins","بروتينات"],["fats","دهون"],["carbohydrates","نشويات"],["vitamins","فيتامينات"],["fit","لائق بدنياً"],["out of breath","لاهث"],["addicted","مدمن"],["germs","جراثيم"],["microscope","مجهر"],["disinfectant","مطهّر"],["immunized","محصّن"],["prevention","وقاية"],["cure","علاج / شفاء"],["stomach-ache","ألم المعدة"],["temperature","حرارة"],["flu","إنفلونزا"],["casualty unit","قسم الطوارئ"],["swollen","متورم"],["X-ray","صورة أشعة"],["sling","حمّالة ذراع"],["injection","حقنة"],["hygiene","النظافة الصحية"],["circulation","الدورة الدموية"],["antiseptics","مطهرات"]],
  quiz: [
    ["Don't eat too ___ salt.", ["much","many","few","fewer"], 0, "غير معدود: much."],
    ["Eat ___ sweets.", ["fewer","less","much","little"], 0, "معدود: fewer."],
    ["Eat ___ butter.", ["less","fewer","many","few"], 0, "غير معدود: less."],
    ["Smoking makes your breath ___.", ["smell","to smell","smelling","smells"], 0, "make + مفعول + فعل بدون to."],
    ["Water must ___ boiled.", ["be","is","been","being"], 0, "must be + V3."],
    ["Germs ___ carried by flies.", ["are","is","were being","be"], 0, "حقيقة عامة جمع: are."],
    ["They ___ treated at the moment.", ["are being","are been","being","were"], 0, "مضارع مستمر مجهول: are being."],
    ["Proteins help you ___.", ["grow","to growing","grew","grows"], 0, "help + فعل."],
    ["___ is better than cure.", ["Prevention","Medicine","Germ","Disease"], 0, "الوقاية خير من العلاج."],
    ["Harvey discovered the ___ of the blood.", ["circulation","vaccine","colour","germs"], 0, "الدورة الدموية."]
  ] }
);

/* ================= المحادثات والقصص ================= */
const TALKS = {
s: [ { t: "مراجعة: ماذا كنت ستفعل؟", d: "فؤاد وطلال يتخيلان رحلة.", lines: [
  ["Fuad","Where would you go if somebody gave you four free air-tickets?","إلى أين كنت ستذهب لو أعطاك أحدهم أربع تذاكر طيران مجانية؟"],
  ["Talal","I'd go to Egypt.","كنت سأذهب إلى مصر."],
  ["Fuad","Who would you go with?","مع من كنت ستذهب؟"],
  ["Talal","I'd go with my parents and brother.","كنت سأذهب مع والديّ وأخي."],
  ["Fuad","What would you do there?","ماذا كنت ستفعل هناك؟"],
  ["Talal","I'd visit the Great Pyramids and go sailing on the Nile.","كنت سأزور الأهرامات الكبرى وأبحر في النيل."] ] } ],
1: [ { t: "رسالة من طارق", d: "عارف ينقل رسالة إلى عزيز.", lines: [
  ["Aref","Hi, Aziz. This is Aref. Tariq asked me to ring you.","مرحباً يا عزيز. أنا عارف. طلب مني طارق أن أتصل بك."],
  ["Aref","He wants to know if you can meet him this evening.","يريد أن يعرف هل تستطيع مقابلته هذا المساء."],
  ["Aziz","This evening? What time?","هذا المساء؟ في أي ساعة؟"],
  ["Aref","About seven o'clock.","حوالي السابعة."],
  ["Aziz","Let's see. I'm working in the garden at the moment. Then I have to paint the front door.","لنرَ. أعمل في الحديقة الآن، ثم يجب أن أطلي الباب الأمامي."],
  ["Aref","How long will that take?","كم سيستغرق ذلك؟"],
  ["Aziz","I don't know. Maybe an hour, an hour and a half.","لا أعرف. ربما ساعة أو ساعة ونصف."],
  ["Aziz","Listen! If I finish before seven, I'll ring him.","اسمع! إذا انتهيت قبل السابعة، سأتصل به."],
  ["Aref","And if you don't?","وإذا لم تنتهِ؟"],
  ["Aziz","If I don't finish, I'll see him tomorrow.","إذا لم أنتهِ، سأراه غداً."] ] },
  { t: "دعوة من شريفة", d: "عبلة تنقل دعوة إلى منى.", lines: [
  ["Abla","Hi, Muna. This is Abla. Shareefa wants to know if you can come round this afternoon.","مرحباً يا منى. أنا عبلة. شريفة تريد أن تعرف هل تستطيعين زيارتها بعد الظهر."],
  ["Muna","This afternoon? I'm not sure. What time?","بعد الظهر؟ لست متأكدة. في أي ساعة؟"],
  ["Abla","About three o'clock.","حوالي الثالثة."],
  ["Muna","Well, I'm washing my hair at the moment. Then I have to help my brother with his homework.","أنا أغسل شعري الآن، ثم يجب أن أساعد أخي في واجبه."],
  ["Muna","If I finish before three, I'll come round.","إذا انتهيت قبل الثالثة، سأزورها."],
  ["Abla","And if you don't?","وإذا لم تنتهي؟"],
  ["Muna","If I don't finish, I'll come round on Thursday.","إذا لم أنتهِ، سأزورها يوم الخميس."],
  ["Abla","OK. I'll let Shareefa know.","حسناً. سأُعلم شريفة."] ] } ],
2: [ { t: "أحمد يشتري تذكرة ويسجّل الوصول", d: "رحلة أحمد سعيد إلى لندن.", lines: [
  ["Clerk","Good afternoon, sir.","مساء الخير يا سيدي."],
  ["Ahmed","Good afternoon. I'd like a ticket to London, please.","مساء الخير. أريد تذكرة إلى لندن من فضلك."],
  ["Clerk","We have a flight on Sunday at 08:15. It arrives in London Gatwick at 16:00.","لدينا رحلة يوم الأحد الساعة 8:15، تصل إلى مطار جاتويك في لندن الساعة 16:00."],
  ["Ahmed","That's fine. I'll take the Sunday flight.","ممتاز. سآخذ رحلة الأحد."],
  ["Clerk","Is this all your luggage, sir?","هل هذه كل أمتعتك يا سيدي؟"],
  ["Ahmed","Yes, just one suitcase and one piece of hand luggage.","نعم، حقيبة سفر واحدة وحقيبة يد واحدة."],
  ["Clerk","Smoking or non-smoking?","مدخنين أم غير مدخنين؟"],
  ["Ahmed","Non-smoking, please.","غير مدخنين من فضلك."],
  ["Clerk","Window or aisle?","بجانب النافذة أم الممر؟"],
  ["Ahmed","I'd like a window seat, please.","أريد مقعداً بجانب النافذة من فضلك."],
  ["Clerk","Here's your boarding card, sir. Row 16, seat A. Have a pleasant flight.","هذه بطاقة صعودك يا سيدي. الصف 16، المقعد A. رحلة سعيدة."] ] },
  { t: "على متن الطائرة", d: "أحمد مع المضيفة.", lines: [
  ["Air-hostess","What would you like to eat, sir?","ماذا تحب أن تأكل يا سيدي؟"],
  ["Ahmed","I'd like the chicken and some fruit, please.","أريد الدجاج وبعض الفاكهة من فضلك."],
  ["Air-hostess","Would you like tea or coffee?","هل تريد شاياً أم قهوة؟"],
  ["Ahmed","Coffee, please. May I have an apple juice, please?","قهوة من فضلك. هل لي بعصير تفاح من فضلك؟"],
  ["Air-hostess","I'm sorry, sir. We haven't got any apple juice. Would you mind having orange juice?","آسفة يا سيدي. ليس لدينا عصير تفاح. هل تمانع أن تأخذ عصير برتقال؟"],
  ["Ahmed","No, not at all.","لا، أبداً."],
  ["Air-hostess","Would you mind closing the blind? We're going to show the film now.","هل تمانع أن تغلق ستارة النافذة؟ سنعرض الفيلم الآن."],
  ["Ahmed","No, of course not.","لا، بالطبع لا."] ] } ],
3: [ { t: "جار طيب", d: "فؤاد حسن يرحب بعائلة آرتشر.", lines: [
  ["Mr Hassan","Hello. I'm Fuad Hassan. I live in the next house.","مرحباً. أنا فؤاد حسن. أسكن في البيت المجاور."],
  ["Paul","Hello, Mr Hassan. Nice to meet you. Please come in.","مرحباً يا سيد حسن. سعيد بلقائك. تفضل بالدخول."],
  ["Paul","This is my wife, Jill. He's our next-door neighbour.","هذه زوجتي جيل. إنه جارنا الملاصق."],
  ["Jill","How do you do?","تشرفت بمعرفتك."],
  ["Mr Hassan","How do you do? My son told me that you had just moved in. I came to see if I could help in any way.","تشرفت بمعرفتك. أخبرني ابني أنكم انتقلتم للتو، فجئت لأرى هل أستطيع المساعدة بأي شيء."],
  ["Paul","That's very kind of you.","هذا لطف كبير منك."],
  ["Mr Hassan","Now, is there anything that I can do for you?","والآن، هل هناك شيء أستطيع فعله لكم؟"],
  ["Paul","Yes, there is. There are lots of things that we'd like to know.","نعم. هناك أشياء كثيرة نود أن نعرفها."] ] },
  { t: "في المتجر الكبير", d: "أحمد يسأل عن الأقسام.", lines: [
  ["Ahmed","Excuse me. Can you tell me where I can buy some sheets?","عذراً. هل تخبرني أين أشتري بعض الملاءات؟"],
  ["Shop assistant","Yes, of course. In the Bedding department on the first floor.","نعم، بالطبع. في قسم المفروشات في الطابق الأول."],
  ["Ahmed","Thank you. I'd like to know where the Pharmacy is.","شكراً. وأود أن أعرف أين الصيدلية."],
  ["Shop assistant","It's on the ground floor.","إنها في الطابق الأرضي."],
  ["Ahmed","Do you know where I can buy a lampshade?","هل تعرف أين أشتري غطاء مصباح؟"],
  ["Shop assistant","In the Lighting department on the ground floor.","في قسم الإضاءة في الطابق الأرضي."],
  ["Ahmed","Thank you very much.","شكراً جزيلاً."] ] } ],
4: [ { t: "هل الشباب كسالى؟", d: "مراسل يسأل المارة في لندن.", lines: [
  ["Reporter","Young people today are lazy and selfish. What do you think?","شباب اليوم كسالى وأنانيون. ما رأيك؟"],
  ["Sue","What! Lazy and selfish? It's not true. I'm not lazy. We want work, but we can't get jobs.","ماذا! كسالى وأنانيون؟ هذا غير صحيح. لست كسولة. نحن نريد العمل لكننا لا نجد وظائف."],
  ["Len","Yes. I agree with you totally. There are plenty of jobs if they want them.","نعم. أتفق معك تماماً. هناك وظائف كثيرة إذا أرادوها."],
  ["Mrs Day","Oh no! I don't agree. You're wrong. Some young people help me all the time.","لا! لا أوافق. أنت مخطئ. بعض الشباب يساعدونني دائماً."],
  ["Mark","There isn't an easy answer to that. All young people are not the same.","لا توجد إجابة سهلة لذلك. ليس كل الشباب متشابهين."] ] },
  { t: "ماذا نفعل اليوم؟", d: "حوار عن التفضيل.", lines: [
  ["Ali","Let's go out this afternoon.","لنخرج بعد الظهر."],
  ["Fuad","I'd rather stay in and watch TV.","أفضّل البقاء في البيت ومشاهدة التلفاز."],
  ["Ali","What's on?","ماذا يُعرض؟"],
  ["Fuad","There's a film about Ibn Battuta. I prefer films to sport.","هناك فيلم عن ابن بطوطة. أفضّل الأفلام على الرياضة."],
  ["Ali","In my opinion, films about history are boring.","في رأيي، أفلام التاريخ مملة."],
  ["Fuad","That's true sometimes, but this one is very good.","هذا صحيح أحياناً، لكن هذا الفيلم جيد جداً."] ] } ],
5: [ { t: "في حفل الزفاف", d: "أحمد في حفل استقبال صديقته جيل.", lines: [
  ["Jill","Ahmed! Thank you very much for coming.","أحمد! شكراً جزيلاً على حضورك."],
  ["Ahmed","Thank you for inviting me.","شكراً على دعوتك لي."],
  ["Jill","And thank you very much for your present.","وشكراً جزيلاً على هديتك."],
  ["Ahmed","I'm glad you like it. It was made in Sana'a a long time ago. It's a censer for burning incense in.","يسعدني أنها أعجبتك. صُنعت في صنعاء منذ زمن بعيد. إنها مبخرة لإحراق البخور."],
  ["Jill","Oh, sorry. You haven't met my husband. Ahmed, this is Peter.","آه، عذراً. لم تقابل زوجي. أحمد، هذا بيتر."],
  ["Peter","How do you do?","تشرفت بمعرفتك."],
  ["Ahmed","How do you do?","تشرفت بمعرفتك."],
  ["Peter","I've heard a lot about you.","سمعت عنك الكثير."],
  ["Jill","He's known me since I was eleven.","إنه يعرفني منذ أن كنت في الحادية عشرة."],
  ["Ahmed","Congratulations and best wishes for the future.","تهانينا وأطيب التمنيات للمستقبل."] ] } ],
6: [ { t: "التدخين: الحقائق", d: "المراسل توني يحاور الدكتور كينغ.", lines: [
  ["Tony","Dr King, what kind of people do you see?","دكتور كينغ، ما نوع الناس الذين تراهم؟"],
  ["Dr King","Oh, all kinds of people. Teachers, taxi-drivers, nurses, young people.","كل أنواع الناس: معلمون، وسائقو سيارات أجرة، وممرضات، وشباب."],
  ["Tony","Young people? What do you mean? Teenagers?","شباب؟ ماذا تقصد؟ مراهقون؟"],
  ["Dr King","Yes. They start smoking young, then they can't stop. They get addicted.","نعم. يبدؤون التدخين صغاراً ثم لا يستطيعون التوقف. يصبحون مدمنين."],
  ["Tony","If they're addicted, it must be impossible for them to stop.","إذا كانوا مدمنين، فلا بد أن التوقف مستحيل عليهم."],
  ["Dr King","Not impossible. Difficult. You must be very strong to beat it.","ليس مستحيلاً، بل صعب. يجب أن تكون قوياً جداً لتتغلب عليه."],
  ["Tony","How do you help people to stop smoking?","كيف تساعد الناس على ترك التدخين؟"],
  ["Dr King","We show them films and talk to them about the dangers of smoking. Of course it's better if you don't start.","نعرض عليهم أفلاماً ونحدثهم عن مخاطر التدخين. وبالطبع الأفضل ألا تبدأ أصلاً."] ] },
  { t: "في قسم الطوارئ", d: "سيف سقط عن دراجته.", lines: [
  ["Clerk","Name, please.","الاسم من فضلك."],
  ["Saif","Saif Juma.","سيف جمعة."],
  ["Clerk","What's the matter?","ما المشكلة؟"],
  ["Saif","I've hurt my arm.","آذيت ذراعي."],
  ["Dr Saleh","Now, what's the matter?","والآن، ما بك؟"],
  ["Saif","I fell off my bicycle and hurt my arm.","سقطت عن دراجتي وآذيت ذراعي."],
  ["Dr Saleh","Let's see. Does this hurt?","لنرَ. هل يؤلمك هذا؟"],
  ["Saif","Yes, it does.","نعم."],
  ["Dr Saleh","Well, it's badly swollen. I don't think it's broken. But you'd better have an X-ray, to make sure.","إنه متورم كثيراً. لا أظنه مكسوراً، لكن الأفضل أن تُجري صورة أشعة للتأكد."],
  ["Dr Saleh","Keep that sling on, rest your arm and come back and see me next Sunday.","أبقِ الحمّالة، وأرِح ذراعك، وعد لرؤيتي الأحد القادم."],
  ["Saif","Thank you, Dr Saleh.","شكراً يا دكتور صالح."] ] } ]
};

/* ================= تمارين النطق ================= */
const SPEAK = {
s: { say:["I'm working in the garden at the moment.","If I had matches, I'd make a fire.","Would you mind opening the door?","We don't go to school on Fridays."],
     tr:[["قل: لو كان معي مال لسافرت",["If I had money I would travel","If I had money I'd travel"]],["اسأل: هل تمانع أن تغلق النافذة؟",["Would you mind closing the window"]],["قل: هل لي ببعض الشاي من فضلك؟",["May I have some tea please"]]] },
1: { say:["There is a woman in a yellow dress.","What is it made of?","He wants to know if you can meet him.","If I finish before seven, I'll ring him.","Where would you go?"],
     tr:[["قل: هناك بنتان خارج البنك",["There are two girls outside the bank"]],["اسأل: فيمَ يُستخدم؟",["What is it used for"]],["قل: إذا لم أنتهِ سأراه غداً",["If I don't finish I'll see him tomorrow","If I do not finish I will see him tomorrow"]]] },
2: { say:["I'd like a ticket to London, please.","I'd like a window seat, please.","Have you ever flown in a balloon?","He has driven a racing car.","We had left Bahrain three hours earlier."],
     tr:[["قل: أريد مقعداً بجانب الممر",["I'd like an aisle seat","I would like an aisle seat"]],["اسأل: هل سبق أن سافرت إلى لندن؟",["Have you ever been to London","Have you ever travelled to London"]],["قل: لا، أبداً",["No not at all"]]] },
3: { say:["Can you tell me where the market is?","Do you know when the class starts?","Take the second on the right.","He went to the airport to catch a plane.","I'd like a blue one and two red ones."],
     tr:[["اسأل: هل تعرف أين الصيدلية؟",["Do you know where the pharmacy is"]],["قل: انعطف يساراً",["Turn left"]],["قل: ذهبت إلى السوق لأشتري خبزاً",["I went to the market to buy bread","I went to the market to buy some bread"]]] },
4: { say:["She said that she was tired.","She told me that she had been to Aden.","I prefer nature programmes to sport.","I'd rather stay in and watch TV.","In my opinion, we need TV."],
     tr:[["قل: قال إنه جائع",["He said that he was hungry","He said he was hungry"]],["قل: أتفق معك تماماً",["I totally agree with you","I agree with you totally"]],["قل: أفضّل الشاي على القهوة",["I prefer tea to coffee"]]] },
5: { say:["Thank you for inviting me.","Congratulations and best wishes for the future.","You should go to the Lake District.","Jibla is the most beautiful town in Yemen.","Travelling by air is more expensive."],
     tr:[["قل: عيد ميلاد سعيد",["Many happy returns","Happy birthday"]],["قل: لماذا لا تزور المتحف؟",["Why not visit the museum","Why don't you visit the museum"]],["قل: شكراً على الهدية الجميلة",["Thank you for the lovely present","Thank you for the beautiful present"]]] },
6: { say:["Proteins help you grow.","Don't eat too much salt.","Eat fewer sweets.","Smoking makes your teeth yellow.","Water must be boiled."],
     tr:[["قل: عندي ألم في معدتي",["I've got a pain in my stomach","I have got a pain in my stomach","I have a pain in my stomach"]],["قل: الوقاية خير من العلاج",["Prevention is better than cure"]],["قل: يجب أن تأخذ دواءك",["You must take your medicine"]]] }
};

const CHAR = {"Mr Hassan":"man","Fuad":"boy2","Talal":"boy","Aref":"boy","Aziz":"man2","Abla":"girl","Muna":"girl2","Clerk":"woman","Ahmed":"man","Air-hostess":"girl2","Paul":"man2","Jill":"woman","Shop assistant":"woman","Reporter":"man","Sue":"girl","Len":"man2","Mrs Day":"woman","Mark":"boy","Ali":"boy","Peter":"man2","Tony":"man","Dr King":"man2","Saif":"boy","Dr Saleh":"man"};
const PEOPLE = Object.fromEntries(Object.entries(CHAR).map(([k, v]) => [k, /woman|girl/.test(v) ? "f" : "m"]));
const AR_NAME = {"Mr Hassan":"السيد فؤاد حسن","Fuad":"فؤاد","Talal":"طلال","Aref":"عارف","Aziz":"عزيز","Abla":"عبلة","Muna":"منى","Clerk":"الموظفة","Ahmed":"أحمد","Air-hostess":"المضيفة","Paul":"بول","Jill":"جيل","Shop assistant":"البائعة","Reporter":"المراسل","Sue":"سو","Len":"لين","Mrs Day":"السيدة داي","Mark":"مارك","Ali":"علي","Peter":"بيتر","Tony":"توني","Dr King":"الدكتور كينغ","Saif":"سيف","Dr Saleh":"الدكتور صالح"};
const EXAMS = null;
return { STARTER, UNITS, TALKS, SPEAK, PEOPLE, AR_NAME, CHAR, EXAMS };
})();
