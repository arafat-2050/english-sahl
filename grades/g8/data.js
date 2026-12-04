window.GRADE_DATA = (() => {
/* ================= المحتوى: الصف الثامن ================= */
const STARTER = {
  title: "مراجعة الصف السابع",
  intro: "قبل البدء: راجع أهم ما تعلمته في الصف السابع، مثل أفعال الكينونة والملكية، والمضارع البسيط والمستمر، والماضي البسيط.",
  lessons: [
    { t: "am / is / are و have got", html: `
      <div class="scroll"><table class="tbl en"><tr><th>I</th><td>am</td><td>have got</td></tr><tr><th>You / We / They</th><td>are</td><td>have got</td></tr><tr><th>He / She / It</th><td>is</td><td>has got</td></tr></table></div>`,
      ex: [["I'm thirteen.","عمري ثلاثة عشر عاماً."],["I'm from England.","أنا من إنجلترا."],["How many brothers have you got? – One.","كم أخاً لديك؟ – واحد."],["She has got two sisters.","لديها أختان."]],
      mist: `مع <span class="en">he / she</span> نقول <span class="en">has got</span> وليس <span class="en">have got</span>.` },
    { t: "المضارع البسيط والروتين اليومي", html: `<p>للعادات والأشياء المتكررة. مع <span class="en">he / she</span> نضيف <b class="en">s</b> للفعل.</p>`,
      ex: [["I watch TV and I go swimming every Tuesday.","أشاهد التلفاز وأذهب للسباحة كل ثلاثاء."],["My family goes to the park every Thursday.","تذهب عائلتي إلى الحديقة كل خميس."],["Do you play football? – No, I don't.","هل تلعب كرة القدم؟ – لا."],["He walks to school.","هو يمشي إلى المدرسة."]],
      mist: `في السؤال والنفي مع <span class="en">does / doesn't</span> يرجع الفعل لأصله: <span class="en">Does he play?</span>` },
    { t: "المضارع المستمر", html: `<p><b class="en">am / is / are + ing</b> لما يحدث الآن.</p>`,
      ex: [["Is he sitting in the park?","هل هو جالس في الحديقة؟"],["Is he watching TV?","هل هو يشاهد التلفاز؟"],["It's getting dark.","الظلام يحلّ."]] },
    { t: "الماضي البسيط (مراجعة)", html: `<p>الأفعال المنتظمة تأخذ <span class="en">ed</span>، والشاذة نحفظها: <span class="en">go → went, come → came, run → ran, buy → bought, see → saw</span>.</p>`,
      ex: [["Yesterday I came to school by bus.","أمس جئت إلى المدرسة بالحافلة."],["I walked up the street.","مشيت في الشارع."],["Where did you buy it?","من أين اشتريته؟"]] },
    { t: "أدوات السؤال", html: `<div class="scroll"><table class="tbl"><tr><th class="en">What</th><td>ماذا / ما</td><th class="en">Where</th><td>أين</td></tr><tr><th class="en">When</th><td>متى</td><th class="en">Who</th><td>من</td></tr><tr><th class="en">How</th><td>كيف</td><th class="en">How old</th><td>كم العمر</td></tr><tr><th class="en">How many</th><td>كم (للمعدود)</td><th class="en">How much</th><td>كم (لغير المعدود / السعر)</td></tr><tr><th class="en">Whose</th><td>لمن</td><th class="en">How far</th><td>كم المسافة</td></tr></table></div>`,
      ex: [["What's your name?","ما اسمك؟"],["How old are you?","كم عمرك؟"],["Where are you from?","من أين أنت؟"],["What do you do after school?","ماذا تفعل بعد المدرسة؟"]] }
  ],
  vocab: [["after school","بعد المدرسة"],["every day","كل يوم"],["yesterday","أمس"],["house","بيت"],["bedroom","غرفة نوم"],["bathroom","حمّام"],["kitchen","مطبخ"],["living room","غرفة الجلوس"],["stairs","درج"],["hall","ممر / صالة"]],
  quiz: [
    ["How many brothers ___ you got?", ["have","has","are","do"], 0, "مع you: have got."],
    ["She ___ got two sisters.", ["has","have","is","does"], 0, "مع she: has got."],
    ["My family ___ to the park every Thursday.", ["goes","go","going","gone"], 0, "My family = it، فنضيف es."],
    ["Do you play football? – No, I ___.", ["don't","doesn't","am not","didn't"], 0, "الرد على Do you: I don't."],
    ["Yesterday I ___ to school by bus.", ["came","come","comes","coming"], 0, "yesterday: ماضٍ."],
    ["___ old are you?", ["How","What","Where","Who"], 0, "How old = كم العمر."]
  ]
};

const UNITS = [
{ n: 1, c: "#d94a4a", title: "التعارف والروتين اليومي", sub: "Personal details · Daily routine · Songs",
  lessons: [
    { t: "البيانات الشخصية", html: `<p>أسئلة التعارف الأساسية وإجاباتها القصيرة.</p>`,
      ex: [["What's your name? – Bill. B-I-L-L.","ما اسمك؟ – بيل، ويُكتب B-I-L-L."],["How old are you? – Thirteen.","كم عمرك؟ – ثلاثة عشر."],["Where are you from? – I'm from England.","من أين أنت؟ – أنا من إنجلترا."],["How many sisters have you got? – Two.","كم أختاً لديك؟ – اثنتان."]],
      tch: "نشاط: كل طالب يسأل زميله الأسئلة الخمسة ويكتب بطاقة تعريف له." },
    { t: "أين أسكن؟", html: `<p>نصف مكان البيت بحروف الجر: <span class="en">behind, next to, in front of, near, opposite</span>.</p>`,
      ex: [["I live in a house behind the Post Office.","أسكن في بيت خلف مكتب البريد."],["My house is next to the supermarket.","بيتي بجوار المتجر الكبير."],["My house has six rooms, some up, some down.","في بيتي ست غرف، بعضها فوق وبعضها تحت."]] },
    { t: "الهوايات والأوقات المفضلة", html: `<p>بعد <span class="en">like</span> وبعد <span class="en">My favourite pastime is</span> نستخدم الفعل مع <span class="en">-ing</span>.</p>`,
      ex: [["I like listening to cassettes.","أحب الاستماع إلى الأشرطة."],["My favourite pastime is playing football.","هوايتي المفضلة لعب كرة القدم."],["We go to the beach every Thursday.","نذهب إلى الشاطئ كل خميس."]],
      mist: `<span class="en">I like play football</span> خطأ. الصحيح <span class="en">I like playing football</span>.` },
    { t: "أغنية: Do you like…?", html: `<p>نسأل عن الحب والكره بـ <span class="en">Do you like…?</span> ونجيب <span class="en">I like… / I don't like…</span></p>`,
      ex: [["Do you like apples?","هل تحب التفاح؟"],["I like dates.","أحب التمر."],["I don't like bananas.","لا أحب الموز."],["Where's Hassan? Is he here, is he there?","أين حسن؟ هل هو هنا أم هناك؟"]] }
  ],
  vocab: [["name","اسم"],["England","إنجلترا"],["brother","أخ"],["sister","أخت"],["Post Office","مكتب البريد"],["supermarket","متجر كبير"],["behind","خلف"],["next to","بجوار"],["cassette","شريط"],["pastime","هواية"],["beach","شاطئ"],["park","حديقة عامة"],["dark","مظلم"],["late","متأخر"]],
  quiz: [
    ["I live in a house ___ the Post Office.", ["behind","on","at","to"], 0, "خلف = behind."],
    ["My favourite pastime is ___ football.", ["playing","play","plays","played"], 0, "بعد is هنا اسم فعل: playing."],
    ["I like ___ to cassettes.", ["listening","listen","listens","listened"], 0, "like + ing."],
    ["How ___ sisters have you got?", ["many","much","old","far"], 0, "للمعدود: How many."],
    ["Where ___ you from?", ["are","is","do","does"], 0, "Where are you from?"],
    ["My house is next ___ the supermarket.", ["to","of","at","in"], 0, "next to."],
    ["I ___ like bananas.", ["don't","doesn't","isn't","not"], 0, "نفي المضارع مع I: don't."],
    ["We go to the beach ___ Thursday.", ["every","in","at","the"], 0, "every Thursday = كل خميس."]
  ] },

{ n: 2, c: "#e08a1e", title: "الذهاب إلى المدرسة والتسوق", sub: "Past negative · Would like · Suggestions · Presents",
  lessons: [
    { t: "كيف تأتي إلى المدرسة؟", html: `<div class="scroll"><table class="tbl en"><tr><td>He walks to school.</td><td>He runs to school.</td></tr><tr><td>He drives to school.</td><td>He comes by bus / by bicycle / by car.</td></tr></table></div>`,
      ex: [["How does he come to school?","كيف يأتي إلى المدرسة؟"],["He comes to school by bus.","يأتي إلى المدرسة بالحافلة."],["She walks to school.","هي تمشي إلى المدرسة."]],
      mist: `نقول <span class="en">by bus</span> و <span class="en">by car</span> بدون <span class="en">a / the</span>، لكن نقول <span class="en">on foot</span> أو <span class="en">walk</span>.` },
    { t: "نفي الماضي: didn't", html: `<p><b class="en">didn't + الفعل في أصله</b>.</p>
      <div class="scroll"><table class="tbl en"><tr><th>+</th><td>Najeeb came to school by bus.</td></tr><tr><th>–</th><td>Hassan didn't walk. He ran.</td></tr><tr><th>–</th><td>Ali didn't come by car. He came by bicycle.</td></tr></table></div>`,
      ex: [["Aisha didn't come by bus. She walked.","عائشة لم تأتِ بالحافلة. مشت."],["Jack didn't come to school. He went fishing.","جاك لم يأتِ إلى المدرسة. ذهب للصيد."],["He didn't look left. He didn't look right.","لم ينظر يساراً، ولم ينظر يميناً."]],
      mist: `بعد <span class="en">didn't</span> لا نقول <span class="en">came</span>: الصحيح <span class="en">didn't come</span>.` },
    { t: "عبور الشارع بأمان", html: `<p>تعليمات السلامة بفعل الأمر: <span class="en">Stop, look and listen.</span></p>`,
      ex: [["Take care when you cross the street.","انتبه عندما تعبر الشارع."],["I looked left. I looked right. I looked left again.","نظرت يساراً، ثم يميناً، ثم يساراً مرة أخرى."],["Walk, don't run, when the road is clear.","امشِ ولا تركض عندما يكون الطريق خالياً."],["Yesterday Hassan had an accident.","أمس تعرّض حسن لحادث."]] },
    { t: "ماذا تحب أن تأكل؟ would like", html: `<p><b class="en">What would you like?</b> سؤال مهذب. ونجيب <b class="en">I'd like…, please.</b></p>`,
      ex: [["What would you like to eat?","ماذا تحب أن تأكل؟"],["I'd like a cheese sandwich, please.","أريد شطيرة جبن من فضلك."],["Would you like to come to my house some time?","هل تحبين أن تأتي إلى بيتي في وقت ما؟"],["I'd love to. When?","يسعدني ذلك. متى؟"]] },
    { t: "الاقتراحات: Let's / How about…?", html: `<div class="scroll"><table class="tbl en"><tr><th>Let's + verb</th><td>Let's watch TV.</td></tr><tr><th>How about + -ing?</th><td>How about going to the park?</td></tr><tr><th>How about + noun?</th><td>How about a football?</td></tr></table></div>`,
      ex: [["What can I buy for my little brother?","ماذا أشتري لأخي الصغير؟"],["How about a model boat? – That's a good idea.","ما رأيك في قارب صغير؟ – فكرة جيدة."],["No. I'm not hungry.","لا، لست جائعاً."],["Where did you buy it? – At the jewellery shop.","من أين اشتريتها؟ – من محل المجوهرات."]],
      mist: `بعد <span class="en">How about</span> يأتي <span class="en">-ing</span>: <span class="en">How about going</span>.` }
  ],
  vocab: [["walk","يمشي"],["run","يركض"],["drive","يقود"],["by bus","بالحافلة"],["bicycle","دراجة"],["cross","يعبر"],["street","شارع"],["take care","ينتبه / يحذر"],["accident","حادث"],["sandwich","شطيرة"],["orange juice","عصير برتقال"],["present","هدية"],["model boat","قارب صغير (مجسّم)"],["bracelet","سوار"],["earrings","أقراط"],["ring","خاتم"],["comic","مجلة مصورة"],["sandals","صندل"],["paintbrush","فرشاة رسم"],["jewellery shop","محل مجوهرات"],["shoe shop","محل أحذية"],["take-away","مطعم وجبات سريعة"],["watch","ساعة يد"],["hungry","جائع"]],
  quiz: [
    ["Hassan didn't walk. He ___.", ["ran","run","runs","running"], 0, "ماضٍ: ran."],
    ["Ali didn't ___ by car.", ["come","came","comes","coming"], 0, "بعد didn't أصل الفعل."],
    ["He comes to school ___ bus.", ["by","on","in","with"], 0, "by bus."],
    ["What would you like? – I'd ___ a sandwich, please.", ["like","likes","liking","to like"], 0, "I'd like."],
    ["How about ___ to the park?", ["going","go","goes","went"], 0, "How about + ing."],
    ["Let's ___ TV.", ["watch","watching","watches","to watch"], 0, "Let's + أصل الفعل."],
    ["Where can I buy a ring? – At the ___ shop.", ["jewellery","shoe","book","bread"], 0, "الخاتم من محل المجوهرات."],
    ["Take care when you ___ the street.", ["cross","crossing","crossed","crosses"], 0, "بعد you أصل الفعل."],
    ["Would you like to come to my house? – I'd ___ to.", ["love","loves","loving","loved"], 0, "I'd love to."],
    ["Where did you ___ it?", ["buy","bought","buys","buying"], 0, "بعد did أصل الفعل."]
  ] },

{ n: 3, c: "#2f8f5b", title: "الحفلة والمشاعر", sub: "some / any · I'll · Object pronouns · Feelings",
  lessons: [
    { t: "some و any", html: `<div class="scroll"><table class="tbl en"><tr><th>+</th><td>We need some bread and some eggs.</td></tr><tr><th>–</th><td>There isn't any bread. There aren't any eggs.</td></tr><tr><th>–</th><td>We haven't got any money.</td></tr><tr><th>?</th><td>Is there any milk?</td></tr></table></div>`,
      ex: [["Let's make an egg sandwich.","لنصنع شطيرة بيض."],["We need some bread and some eggs.","نحتاج بعض الخبز وبعض البيض."],["There aren't any eggs.","لا يوجد أي بيض."],["We haven't got any money.","ليس لدينا أي نقود."]],
      mist: `في النفي نستخدم <span class="en">any</span>: <span class="en">There isn't any bread</span>، وليس <span class="en">some</span>.` },
    { t: "العرض والوعد: I'll (will)", html: `<p>عندما نتطوع لفعل شيء فوراً نقول <b class="en">I'll…</b> (= <span class="en">I will</span>).</p>`,
      ex: [["It's Sam's birthday. Who'll help?","إنه عيد ميلاد سام. من سيساعد؟"],["I'll bring some orange juice.","سأحضر عصير برتقال."],["I'll make some sandwiches.","سأصنع بعض الشطائر."],["And I'll make a cake.","وأنا سأصنع كعكة."],["We need some music. – I'll bring some cassettes.","نحتاج موسيقى. – سأحضر بعض الأشرطة."]] },
    { t: "ضمائر الفاعل والمفعول", html: `<div class="scroll"><table class="tbl en"><tr><th>فاعل</th><td>I</td><td>you</td><td>he</td><td>she</td><td>it</td><td>we</td><td>they</td></tr><tr><th>مفعول</th><td>me</td><td>you</td><td>him</td><td>her</td><td>it</td><td>us</td><td>them</td></tr></table></div>`,
      ex: [["Let's buy him a present.","لنشترِ له هدية."],["Let's buy Nadia a ring.","لنشترِ لنادية خاتماً."],["I'd like to make Sam a cake.","أود أن أصنع لسام كعكة."],["Peter gave us these comics.","أعطانا بيتر هذه المجلات."]],
      mist: `بعد الفعل نستخدم ضمير المفعول: <span class="en">buy him</span> وليس <span class="en">buy he</span>.` },
    { t: "صفات المشاعر", html: `<div class="scroll"><table class="tbl en"><tr><td>happy سعيد</td><td>sad حزين</td><td>tired متعب</td></tr><tr><td>frightened خائف</td><td>angry غاضب</td><td>worried قلق</td></tr></table></div>`,
      ex: [["A little boy ran in front of our car. We were frightened.","ركض ولد صغير أمام سيارتنا. كنا خائفين."],["I walked all the way there and back. I was very tired.","مشيت الطريق كله ذهاباً وإياباً. كنت متعباً جداً."],["My little sister broke my new watch. I was angry.","كسرت أختي الصغيرة ساعتي الجديدة. كنت غاضباً."],["The string broke and the kite flew away. I was sad.","انقطع الخيط وطارت الطائرة الورقية. كنت حزيناً."]] },
    { t: "قصة: أسماء ومريم", html: `<p>قصة طفلة ضائعة في السوق. لاحظ الماضي البسيط و <span class="en">We'll</span>.</p>`,
      ex: [["What's the matter? Why are you crying?","ما الأمر؟ لماذا تبكين؟"],["I was with my mother. Now I can't find her.","كنت مع أمي. الآن لا أجدها."],["Don't worry. We'll look for your mother.","لا تقلقي. سنبحث عن أمك."],["Thank you very much.","شكراً جزيلاً."]] }
  ],
  vocab: [["olives","زيتون"],["tomatoes","طماطم"],["flour","دقيق"],["butter","زبدة"],["eggs","بيض"],["bread","خبز"],["birthday","عيد ميلاد"],["party","حفلة"],["glue","صمغ"],["string","خيط"],["wood","خشب"],["paint","طلاء / ألوان"],["scissors","مقص"],["cake","كعكة"],["kite","طائرة ورقية"],["happy","سعيد"],["sad","حزين"],["tired","متعب"],["frightened","خائف"],["angry","غاضب"],["market","سوق"],["crying","يبكي"]],
  quiz: [
    ["There isn't ___ bread.", ["any","some","a","many"], 0, "النفي: any."],
    ["We need ___ eggs.", ["some","any","a","much"], 0, "الإثبات: some."],
    ["Who'll help? – I ___ bring some juice.", ["'ll","am","do","did"], 0, "العرض الفوري: I'll."],
    ["Let's buy ___ a present. (Sam)", ["him","he","his","they"], 0, "مفعول: him."],
    ["Peter gave ___ these comics.", ["us","we","our","ours"], 0, "مفعول: us."],
    ["My sister broke my watch. I was ___.", ["angry","happy","hungry","tall"], 0, "شعور الغضب."],
    ["We haven't got ___ money.", ["any","some","a","many"], 0, "النفي: any."],
    ["Don't worry. We'll look ___ your mother.", ["for","at","to","on"], 0, "look for = يبحث عن."],
    ["A boy ran in front of our car. We were ___.", ["frightened","happy","hungry","fat"], 0, "خائفون."],
    ["I'd like to make ___ a cake.", ["her","she","hers","herself"], 0, "مفعول: her."]
  ] },

{ n: 4, c: "#7a4fc0", title: "المساعدة والرسائل", sub: "Offers · will/won't · Directions · Past continuous",
  lessons: [
    { t: "عرض المساعدة: Can I help you?", html: `<p>نعرض المساعدة بـ <span class="en">Can I help you?</span> ونقسم العمل بـ <span class="en">You … and I'll …</span></p>`,
      ex: [["Can I help you? – Yes, please. I can't reach it.","هل أساعدك؟ – نعم من فضلك. لا أستطيع الوصول إليه."],["OK. You hold this and I'll get it.","حسناً. أمسك هذا وأنا سأحضره."],["You push and I'll pull.","ادفع أنت وأنا سأسحب."],["You hold the nails and I'll hit them.","أمسك المسامير وأنا سأطرقها."]] },
    { t: "الرسائل والمستقبل: will / won't", html: `<div class="scroll"><table class="tbl en"><tr><th>will</th><td>He'll meet you in front of the supermarket at 4 o'clock.</td></tr><tr><th>won't (will not)</th><td>She won't be at school tomorrow. She's ill.</td></tr><tr><th>won't … until</th><td>He won't be home until 10 o'clock.</td></tr></table></div>`,
      ex: [["The match will start at 3 o'clock.","ستبدأ المباراة في الساعة الثالثة."],["He'll be late.","سيتأخر."],["She won't be back until next Friday.","لن تعود قبل الجمعة القادمة."],["We'll clean her house for her.","سننظف بيتها لها."]],
      mist: `<span class="en">won't</span> هي اختصار <span class="en">will not</span>، وليست <span class="en">want</span>.` },
    { t: "وصف الطريق", html: `<div class="scroll"><table class="tbl en"><tr><td>Go along this road.</td><td>سر في هذا الطريق.</td></tr><tr><td>Turn left / Turn right.</td><td>انعطف يساراً / يميناً.</td></tr><tr><td>Go straight on.</td><td>امشِ مباشرة.</td></tr><tr><td>Cross over.</td><td>اعبر.</td></tr><tr><td>at the roundabout</td><td>عند الدوّار</td></tr></table></div>`,
      ex: [["Can you tell me the way to the school?","هل تدلّني على طريق المدرسة؟"],["Go along this road. Turn left at the school.","سر في هذا الطريق. انعطف يساراً عند المدرسة."],["Then turn right at the roundabout.","ثم انعطف يميناً عند الدوّار."],["You'll see it on the left.","ستجده على اليسار."]] },
    { t: "الماضي المستمر: was / were + ing", html: `<p>لما كان يحدث في وقت معين في الماضي.</p>
      <div class="scroll"><table class="tbl en"><tr><th>I / He / She</th><td>was cooking</td></tr><tr><th>You / We / They</th><td>were painting</td></tr></table></div>`,
      ex: [["Jill was cooking lunch.","كانت جيل تطبخ الغداء."],["Mary was feeding the cat.","كانت ماري تطعم القطة."],["They were helping Mrs Evans.","كانوا يساعدون السيدة إيفانز."],["What were you doing at nine o'clock?","ماذا كنت تفعل في الساعة التاسعة؟"],["I was coming out of the bakery when a car hit an old man.","كنت أخرج من المخبز عندما صدمت سيارة رجلاً عجوزاً."]],
      mist: `مع <span class="en">they / we / you</span> نقول <span class="en">were</span>: <span class="en">They were painting</span>.` },
    { t: "قصة: الصقر الأبيض (1)", html: `<p>رشيد حزين لأن أباه غضب منه، ثم يرى صقراً أبيض في غرفته ليلاً.</p>`,
      ex: [["Why are you sad, Rashid?","لماذا أنت حزين يا رشيد؟"],["You don't help your mother. You're lazy.","أنت لا تساعد أمك. أنت كسول."],["I'm sorry, Father.","أنا آسف يا أبي."],["On his chair there was a beautiful falcon.","على كرسيه كان هناك صقر جميل."]] }
  ],
  vocab: [["help","يساعد"],["reach","يصل إلى"],["hold","يمسك"],["push","يدفع"],["pull","يسحب"],["hammer","مطرقة"],["nails","مسامير"],["tree house","بيت في شجرة"],["ladder","سلّم"],["message","رسالة"],["match","مباراة"],["ill","مريض"],["until","حتى"],["road","طريق"],["turn left","انعطف يساراً"],["turn right","انعطف يميناً"],["straight on","إلى الأمام مباشرة"],["roundabout","دوّار"],["feed","يطعم"],["bakery","مخبز"],["ambulance","سيارة إسعاف"],["police","الشرطة"],["falcon","صقر"],["lazy","كسول"]],
  quiz: [
    ["Can I help you? – Yes, please. I can't ___ it.", ["reach","reaches","reached","reaching"], 0, "بعد can't أصل الفعل."],
    ["You push and I'll ___.", ["pull","pulls","pulled","pulling"], 0, "بعد I'll أصل الفعل."],
    ["She ___ be at school tomorrow. She's ill.", ["won't","will","isn't","doesn't"], 0, "النفي في المستقبل: won't."],
    ["He won't be home ___ 10 o'clock.", ["until","at","on","in"], 0, "until = حتى."],
    ["Jill ___ cooking lunch.", ["was","were","is","did"], 0, "مفرد في الماضي: was."],
    ["They ___ helping Mrs Evans.", ["were","was","are been","did"], 0, "جمع: were."],
    ["Turn left ___ the school.", ["at","in","on","to"], 0, "at the school."],
    ["I was coming out of the bakery when a car ___ an old man.", ["hit","was hit","hits","hitting"], 0, "الحدث المفاجئ: ماضٍ بسيط."],
    ["What ___ you doing at nine o'clock?", ["were","was","did","are"], 0, "مع you: were."],
    ["Go ___ on to the supermarket.", ["straight","right","left","along"], 0, "go straight on."]
  ] }
];

UNITS.push(
{ n: 5, c: "#1f87b8", title: "التخييم والأنشطة", sub: "shall we · How far · Whose · Possessive pronouns · one/ones",
  lessons: [
    { t: "الاقتراح: Where shall we go?", html: `<p>نطلب اقتراحاً بـ <span class="en">What / Where shall we…?</span> ونقترح بـ <span class="en">Let's… / How about…?</span></p>`,
      ex: [["Where shall we go?","إلى أين نذهب؟"],["Let's go to the Black Mountains.","لنذهب إلى الجبال السوداء."],["No. We went there last year.","لا. ذهبنا إلى هناك العام الماضي."],["How about going to the Blue Pool? – OK.","ما رأيك في الذهاب إلى البركة الزرقاء؟ – حسناً."],["What shall we do now?","ماذا نفعل الآن؟"]] },
    { t: "المسافة: How far is it?", html: `<p>نسأل عن المسافة بـ <span class="en">How far is it from … to …?</span></p>`,
      ex: [["How far is it to the farm?","كم المسافة إلى المزرعة؟"],["It's about three kilometres.","حوالي ثلاثة كيلومترات."],["How far is it from Taiz to Ibb?","كم المسافة من تعز إلى إب؟"],["It's about four and a half kilometres.","حوالي أربعة كيلومترات ونصف."]] },
    { t: "لمن هذا؟ Whose + ضمائر الملكية", html: `<div class="scroll"><table class="tbl en"><tr><th>my</th><td>mine</td><th>our</th><td>ours</td></tr><tr><th>your</th><td>yours</td><th>their</th><td>theirs</td></tr><tr><th>his</th><td>his</td><th>her</th><td>hers</td></tr></table></div>
      <p>صفة الملكية يأتي بعدها اسم، والضمير الملكي يأتي وحده.</p>`,
      ex: [["Whose is the cucumber?","لمن الخيار؟"],["The potatoes are mine.","البطاطس لي."],["Whose car is this? – It's his.","لمن هذه السيارة؟ – إنها له."],["Uncle Ali! Is this yours? – No. It's not mine.","عمي علي! هل هذا لك؟ – لا. ليس لي."],["Yasmin's and Mariam's pictures are the best. We'll put theirs on the wall.","صورتا ياسمين ومريم الأفضل. سنعلّق صورتيهما على الحائط."]],
      mist: `لا نقول <span class="en">It's my</span>. الصحيح <span class="en">It's mine</span>.` },
    { t: "one / ones وتعليمات العمل", html: `<p>نستخدم <span class="en">one</span> للمفرد و <span class="en">ones</span> للجمع بدل تكرار الاسم. وللتعليمات: <span class="en">First… Next… After that… Then…</span></p>`,
      ex: [["Pick the big red ones, not the small red ones.","اقطف الحبات الحمراء الكبيرة، لا الصغيرة."],["I don't want a red apple. I want a green one.","لا أريد تفاحة حمراء. أريد واحدة خضراء."],["How do you make a salad? First you wash the vegetables.","كيف تصنع سلطة؟ أولاً تغسل الخضار."],["Next you cut them. After that you put them in a bowl.","بعد ذلك تقطعها، ثم تضعها في وعاء."]] },
    { t: "قصتان: كرة النار", html: `<p>قارن قصتي أحمد وحسن: كلاهما رأى كرة نار تسقط في البحر.</p>`,
      ex: [["The moon was shining and there were lots of stars.","كان القمر ساطعاً والنجوم كثيرة."],["We were sitting near the fire, eating meat and potatoes.","كنا جالسين قرب النار نأكل اللحم والبطاطس."],["Suddenly Father jumped up.","فجأة قفز أبي."],["There was a ball of fire in the sky.","كانت هناك كرة نار في السماء."],["I've got no idea.","ليست لدي أي فكرة."]] }
  ],
  vocab: [["camping","تخييم"],["tent","خيمة"],["map","خريطة"],["river","نهر"],["lake","بحيرة"],["mountains","جبال"],["path","ممر"],["farm","مزرعة"],["wood","غابة صغيرة"],["village","قرية"],["kilometre","كيلومتر"],["take photographs","يلتقط صوراً"],["go climbing","يتسلق"],["island","جزيرة"],["fire","نار"],["stars","نجوم"],["cucumber","خيار"],["potatoes","بطاطس"],["pick","يقطف"],["salad","سلطة"],["mine","لي"],["yours","لك"],["theirs","لهم"]],
  quiz: [
    ["Where ___ we go?", ["shall","will","do","are"], 0, "لطلب الاقتراح: shall we."],
    ["How ___ is it to the farm?", ["far","many","much","long"], 0, "المسافة: How far."],
    ["___ car is this?", ["Whose","Who","Which","What"], 0, "لمن: Whose."],
    ["The potatoes are ___.", ["mine","my","me","I"], 0, "بدون اسم بعدها: mine."],
    ["Is this ___? – No, it's not mine.", ["yours","your","you","yourself"], 0, "بدون اسم: yours."],
    ["Pick the big ___, not the small ones.", ["ones","one","once","some"], 0, "جمع: ones."],
    ["I don't want a red apple. I want a green ___.", ["one","ones","it","apple one"], 0, "مفرد: one."],
    ["How about ___ to the Blue Pool?", ["going","go","went","goes"], 0, "How about + ing."],
    ["We'll put ___ on the wall. (their pictures)", ["theirs","their","them","they"], 0, "بدون اسم: theirs."],
    ["It's ___ three kilometres.", ["about","around of","for","since"], 0, "about = حوالي."]
  ] },

{ n: 6, c: "#c2417a", title: "الحيوانات وحديقة الحيوان", sub: "Describing animals · Superlatives · have to · Pronoun reference",
  lessons: [
    { t: "وصف الحيوانات", html: `<p>نصف الحيوان: لونه، وشكله، وأين يعيش، وماذا يأكل.</p>`,
      ex: [["The long-eared owl is brown in colour.","البومة طويلة الأذنين لونها بني."],["It sleeps in the daytime and looks for food at night.","تنام في النهار وتبحث عن طعامها ليلاً."],["The Fennec Fox has got big ears.","لثعلب الفنك أذنان كبيرتان."],["It lives in the desert and eats small animals.","يعيش في الصحراء ويأكل الحيوانات الصغيرة."],["The rattlesnake lives in a hole in the ground.","الأفعى الجرسية تعيش في حفرة في الأرض."]] },
    { t: "التفضيل: the -est", html: `<div class="scroll"><table class="tbl en"><tr><td>tall → the tallest</td><td>small → the smallest</td></tr><tr><td>fast → the fastest</td><td>big → the biggest</td></tr><tr><td>long → the longest</td><td>short → the shortest</td></tr><tr><td>good → the best</td><td>bad → the worst</td></tr></table></div>`,
      ex: [["The giraffe is the tallest animal in the zoo.","الزرافة أطول حيوان في حديقة الحيوان."],["Mariam is the smallest girl in our class.","مريم أصغر بنت في صفنا."],["Sana'a is the biggest town in Yemen.","صنعاء أكبر مدينة في اليمن."],["We have to find the fastest animal.","يجب أن نجد أسرع حيوان."]],
      mist: `<span class="en">big</span> تصبح <span class="en">biggest</span> بمضاعفة الحرف الأخير.` },
    { t: "have to (يجب)", html: `<p><b class="en">have to / has to + فعل</b> = يجب عليّ.</p>`,
      ex: [["We have to be home at 3 o'clock.","يجب أن نكون في البيت الساعة الثالثة."],["We both have to paint a picture of our favourite animal.","يجب على كل واحدة منا أن ترسم حيوانها المفضل."],["I have to go now. I have to feed the monkeys.","يجب أن أذهب الآن. يجب أن أطعم القرود."],["He has to clean the cages.","يجب عليه تنظيف الأقفاص."]] },
    { t: "حارس حديقة الحيوان", html: `<p>نص عن عمل يومي بالمضارع البسيط.</p>`,
      ex: [["I take care of the lions and the monkeys.","أعتني بالأسود والقرود."],["In the morning I clean their cages.","في الصباح أنظف أقفاصها."],["The lions eat two or three times a week.","تأكل الأسود مرتين أو ثلاثاً في الأسبوع."],["Monkeys eat fruit and vegetables. Their favourite food is bananas.","القرود تأكل الفاكهة والخضار، وطعامها المفضل الموز."]] },
    { t: "قصة: الصقر الأبيض (النهاية)", html: `<p>رشيد يبحث عن صاحب الصقر.</p>`,
      ex: [["Rashid, you can't keep it.","يا رشيد، لا يمكنك الاحتفاظ به."],["We have a white falcon at home. Is it yours?","لدينا صقر أبيض في البيت. هل هو لك؟"],["I had a white falcon, but it flew away.","كان لدي صقر أبيض لكنه طار."],["You fed it and took care of it. Now it's yours.","أطعمته واعتنيت به. الآن هو لك."]] }
  ],
  vocab: [["owl","بومة"],["fox","ثعلب"],["zebra","حمار وحشي"],["rattlesnake","أفعى جرسية"],["giraffe","زرافة"],["monkey","قرد"],["lion","أسد"],["mouse","فأر"],["zoo","حديقة حيوان"],["cage","قفص"],["keeper","حارس"],["bowl","وعاء"],["daytime","النهار"],["at night","ليلاً"],["hole","حفرة"],["tallest","الأطول"],["fastest","الأسرع"],["smallest","الأصغر"],["feed","يطعم"],["dangerous","خطير"]],
  quiz: [
    ["The giraffe is ___ animal in the zoo.", ["the tallest","taller","tall","the most tall"], 0, "التفضيل: the tallest."],
    ["Sana'a is the ___ town in Yemen.", ["biggest","bigest","bigger","big"], 0, "big → biggest."],
    ["We have ___ be home at 3 o'clock.", ["to","for","at","in"], 0, "have to + فعل."],
    ["He ___ to feed the monkeys.", ["has","have","is","does"], 0, "مع he: has to."],
    ["The owl sleeps in the daytime and looks for food ___ night.", ["at","in","on","by"], 0, "at night."],
    ["Monkeys' favourite food is ___.", ["bananas","meat","fish","bread"], 0, "الموز."],
    ["The lions eat two or three times a ___.", ["week","day","hour","minute"], 0, "مرتين أو ثلاثاً في الأسبوع."],
    ["You fed it and took care of it. Now it's ___.", ["yours","your","you","yourself"], 0, "ضمير ملكية: yours."],
    ["The mouse is the ___ animal in the zoo.", ["smallest","small","smaller","most small"], 0, "التفضيل: the smallest."]
  ] },

{ n: 7, c: "#8a6a1f", title: "المهن والعائلة", sub: "Jobs · Family relationships · How much / How many",
  lessons: [
    { t: "المهن", html: `<div class="scroll"><table class="tbl en"><tr><td>builder بنّاء</td><td>carpenter نجار</td><td>potter فخّار</td></tr><tr><td>dressmaker خياطة</td><td>baker خباز</td><td>doctor طبيب</td></tr><tr><td>nurse ممرضة</td><td>taxi-driver سائق تاكسي</td><td>farmer مزارع</td></tr><tr><td>secretary سكرتيرة</td><td>air-hostess مضيفة</td><td>fisherman صياد</td></tr></table></div>`,
      ex: [["A carpenter works in a workshop. He makes tables and chairs.","النجار يعمل في ورشة. يصنع الطاولات والكراسي."],["A nurse works in a clinic or a hospital.","الممرضة تعمل في عيادة أو مستشفى."],["She takes care of sick people.","تعتني بالمرضى."],["A doctor takes care of other people.","الطبيب يعتني بالآخرين."]] },
    { t: "ماذا تريد أن تكون؟", html: `<p><span class="en">I want to be… · I would like to be… · She wants to be…</span></p>`,
      ex: [["I want to be a pilot.","أريد أن أكون طياراً."],["Khalid wants to be a farmer.","خالد يريد أن يكون مزارعاً."],["My aunt would like to be an air-hostess.","خالتي تود أن تكون مضيفة."],["Would you like to be a secretary?","هل تحبين أن تكوني سكرتيرة؟"]],
      mist: `مع <span class="en">he / she</span> نقول <span class="en">wants</span>: <span class="en">She wants to be a nurse</span>.` },
    { t: "صلة القرابة", html: `<div class="scroll"><table class="tbl en"><tr><td>uncle عم / خال</td><td>aunt عمة / خالة</td></tr><tr><td>cousin ابن العم أو الخال</td><td>son ابن · daughter ابنة</td></tr></table></div>`,
      ex: [["I am Abla's daughter.","أنا ابنة عبلة."],["Fuad is Abla's brother, so he is my uncle.","فؤاد أخو عبلة، لذلك هو خالي."],["Aisha is my aunt.","عائشة خالتي."],["Ali is their son, so he is my cousin.","علي ابنهما، لذلك هو ابن خالي."]] },
    { t: "How much / How many في المتجر", html: `<div class="scroll"><table class="tbl en"><tr><th>How much</th><td>sugar, butter, flour (غير معدود)</td><td>Half a kilo. · Two kilos.</td></tr><tr><th>How many</th><td>pencils, paintbrushes (معدود)</td><td>Five, please.</td></tr></table></div>`,
      ex: [["I'd like some butter, please. – How much?","أريد زبدة من فضلك. – كم تريدين؟"],["Half a kilo, please.","نصف كيلو من فضلك."],["I'd like some pencils. – How many?","أريد أقلاماً. – كم قلماً؟"],["Would you like anything else?","هل تريد شيئاً آخر؟"]],
      mist: `مع السكر والدقيق نقول <span class="en">How much</span> لأنها غير معدودة.` },
    { t: "الأزمنة في الحوار: الماضي والمستمر والمستقبل", html: `<p>بوب يساعد أباه في المتجر. لاحظ ثلاثة أزمنة في ثلاث إجابات.</p>`,
      ex: [["Bob, can you clean the floor, please? – I did that an hour ago.","يا بوب، هل تنظف الأرض؟ – فعلت ذلك قبل ساعة."],["Can you put some shirts on the shelf? – I'm doing that now.","هل تضع القمصان على الرف؟ – أفعل ذلك الآن."],["Can you help those people? – Yes, I'll do that in a minute.","هل تساعد أولئك الناس؟ – نعم، سأفعل ذلك بعد دقيقة."]] }
  ],
  vocab: [["job","مهنة"],["builder","بنّاء"],["carpenter","نجار"],["potter","فخّار"],["dressmaker","خياطة"],["baker","خباز"],["nurse","ممرضة"],["taxi-driver","سائق تاكسي"],["secretary","سكرتيرة"],["air-hostess","مضيفة طيران"],["pilot","طيار"],["painter","دهّان / رسام"],["workshop","ورشة"],["uncle","عم / خال"],["aunt","عمة / خالة"],["cousin","ابن العم أو الخال"],["daughter","ابنة"],["son","ابن"],["half a kilo","نصف كيلو"],["shelf","رف"],["floor","أرضية"],["passengers","ركاب"]],
  quiz: [
    ["A ___ makes tables and chairs.", ["carpenter","baker","nurse","pilot"], 0, "النجار يصنع الأثاث الخشبي."],
    ["A nurse takes care of ___ people.", ["sick","happy","rich","young only"], 0, "المرضى."],
    ["Khalid ___ to be a farmer.", ["wants","want","wanting","is want"], 0, "مع he: wants."],
    ["Fuad is my mother's brother, so he is my ___.", ["uncle","cousin","aunt","son"], 0, "أخو الأم: خال (uncle)."],
    ["How ___ sugar would you like?", ["much","many","far","old"], 0, "غير معدود: much."],
    ["How ___ pencils do you want?", ["many","much","far","long"], 0, "معدود: many."],
    ["Can you clean the floor? – I did that an hour ___.", ["ago","before","since","for"], 0, "an hour ago."],
    ["Can you help those people? – Yes, I'll do that ___ a minute.", ["in","on","at","since"], 0, "in a minute."],
    ["An air-hostess works in a ___.", ["plane","boat","shop","farm"], 0, "المضيفة تعمل في الطائرة."]
  ] }
);

/* ================= المحادثات والقصص ================= */
const TALKS = {
s: [ { t: "التعارف", d: "توم يتعرف على بيل.", lines: [
  ["Tom","What's your name?","ما اسمك؟"],
  ["Bill","Bill.","بيل."],
  ["Tom","How old are you?","كم عمرك؟"],
  ["Bill","Thirteen.","ثلاثة عشر."],
  ["Tom","Where are you from?","من أين أنت؟"],
  ["Bill","I'm from England.","أنا من إنجلترا."],
  ["Tom","What do you do after school?","ماذا تفعل بعد المدرسة؟"],
  ["Bill","I watch TV and I go swimming every Tuesday.","أشاهد التلفاز وأذهب للسباحة كل ثلاثاء."],
  ["Tom","Do you play football?","هل تلعب كرة القدم؟"],
  ["Bill","No, I don't.","لا."] ] } ],
1: [ { t: "أين بيتك؟", d: "تِم وصالح يتحدثان عن بيتيهما.", lines: [
  ["Tim","I live in a house behind the Post Office.","أسكن في بيت خلف مكتب البريد."],
  ["Saleh","My house is next to the supermarket.","بيتي بجوار المتجر الكبير."],
  ["Tim","I've got two brothers and one sister.","لدي أخوان وأخت واحدة."],
  ["Saleh","I've got one brother and two sisters.","لدي أخ واحد وأختان."],
  ["Tim","I like listening to cassettes.","أحب الاستماع إلى الأشرطة."],
  ["Saleh","My favourite pastime is playing football.","هوايتي المفضلة لعب كرة القدم."] ] } ],
2: [ { t: "البنت من الكويت", d: "فاطمة تدعو أمينة إلى بيتها.", lines: [
  ["Aisha","This is Ameena. She's from Kuwait. She's here on holiday.","هذه أمينة. إنها من الكويت، وهي هنا في إجازة."],
  ["Nadia","Hello, Ameena. My name's Nadia.","مرحباً يا أمينة. اسمي نادية."],
  ["Fatma","And I'm Fatma. Ameena, would you like to come to my house some time?","وأنا فاطمة. يا أمينة، هل تحبين أن تأتي إلى بيتي في وقت ما؟"],
  ["Ameena","I'd love to, Fatma. When?","يسعدني ذلك يا فاطمة. متى؟"],
  ["Fatma","Tomorrow.","غداً."],
  ["Ameena","Fine. What time?","حسناً. في أي ساعة؟"],
  ["Fatma","Ten o'clock. We can listen to my cassettes.","الساعة العاشرة. يمكننا الاستماع إلى أشرطتي."],
  ["Ameena","Oh, Fatma, where do you live?","يا فاطمة، أين تسكنين؟"],
  ["Fatma","Next to the Post Office.","بجوار مكتب البريد."] ] },
  { t: "لنسأل حسن", d: "علي وطه يبحثان عن شيء يفعلانه.", lines: [
  ["Ali","What would you like to do now?","ماذا تحب أن تفعل الآن؟"],
  ["Taha","Let's watch TV.","لنشاهد التلفاز."],
  ["Ali","No. I don't like watching TV.","لا. لا أحب مشاهدة التلفاز."],
  ["Taha","How about going to the take-away?","ما رأيك في الذهاب إلى مطعم الوجبات السريعة؟"],
  ["Ali","No. I'm not hungry.","لا. لست جائعاً."],
  ["Taha","OK. Let's go to Fuad's house.","حسناً. لنذهب إلى بيت فؤاد."],
  ["Ali","No. He's not there. He's on holiday. Let's ask Hassan.","لا. ليس هناك، إنه في إجازة. لنسأل حسن."],
  ["Hassan","Let's play football.","لنلعب كرة القدم."] ] } ],
3: [ { t: "من سيساعد في الحفلة؟", d: "السيدة براون تجهز حفلة عيد ميلاد سام.", lines: [
  ["Mrs Brown","It's Sam's birthday. I want to have a party. Who'll help?","إنه عيد ميلاد سام. أريد أن أقيم حفلة. من سيساعد؟"],
  ["Peter","We need something to drink.","نحتاج شيئاً للشرب."],
  ["Simon","I'll bring some orange juice.","سأحضر عصير برتقال."],
  ["John","And we need something to eat.","ونحتاج شيئاً للأكل."],
  ["Peter","I'll make some sandwiches.","سأصنع بعض الشطائر."],
  ["Mrs Brown","And I'll make a cake. Anything else?","وأنا سأصنع كعكة. شيء آخر؟"],
  ["John","We need some music. I'll bring some cassettes.","نحتاج موسيقى. سأحضر بعض الأشرطة."] ] },
  { t: "كيف شعروا؟", d: "مواقف ومشاعر.", lines: [
  ["Ali","A little boy ran in front of our car last night.","ركض ولد صغير أمام سيارتنا البارحة."],
  ["Ahmed","Oh, no! Did you hit him?","لا! هل صدمتموه؟"],
  ["Ali","No. My father stopped the car in time. But I was very frightened.","لا. أوقف أبي السيارة في الوقت المناسب. لكنني كنت خائفاً جداً."],
  ["Nadia","Where's your watch?","أين ساعتك؟"],
  ["Aisha","My little sister broke it last night.","كسرتها أختي الصغيرة البارحة."],
  ["Nadia","But it was new.","لكنها كانت جديدة."],
  ["Aisha","I know. I was very angry.","أعرف. كنت غاضبة جداً."] ] } ],
4: [ { t: "جيم يساعد الشرطة", d: "جيم شاهد حادثاً.", lines: [
  ["Jim","Bill! Look! I saw that accident.","بيل! انظر! رأيت ذلك الحادث."],
  ["Bill","Really?","حقاً؟"],
  ["Jim","Yes. I was coming out of the bakery. Suddenly a big car came round the corner. It hit an old man and drove away.","نعم. كنت أخرج من المخبز. فجأة جاءت سيارة كبيرة من المنعطف، صدمت رجلاً عجوزاً وهربت."],
  ["Bill","Was the old man OK?","هل الرجل العجوز بخير؟"],
  ["Jim","No. An ambulance took him to hospital.","لا. أخذته سيارة الإسعاف إلى المستشفى."],
  ["Bill","Who was driving the car?","من كان يقود السيارة؟"],
  ["Jim","I don't know. A man. He was tall. His hair was white.","لا أعرف. رجل طويل شعره أبيض."],
  ["Bill","What was he wearing?","ماذا كان يرتدي؟"],
  ["Jim","He was wearing a black … Wait a minute! I'll phone the police.","كان يرتدي … انتظر لحظة! سأتصل بالشرطة."] ] },
  { t: "هل تدلني على الطريق؟", d: "زائر يسأل عن المتجر.", lines: [
  ["Tom","Excuse me. Can you tell me the way to the supermarket?","عذراً. هل تدلني على طريق المتجر الكبير؟"],
  ["Ali","Go along this road. Turn left at the school.","سر في هذا الطريق. انعطف يساراً عند المدرسة."],
  ["Ali","Then turn right at the roundabout. Go straight on.","ثم انعطف يميناً عند الدوّار. وامشِ مباشرة."],
  ["Ali","You'll see it on the left.","ستجده على اليسار."],
  ["Tom","Thank you very much.","شكراً جزيلاً."] ] } ],
5: [ { t: "إنها تمطر!", d: "أصدقاء في رحلة تخييم.", lines: [
  ["Peter","Oh, no! It's raining.","لا! إنها تمطر."],
  ["Simon","Never mind. We'll go swimming tomorrow.","لا بأس. سنذهب للسباحة غداً."],
  ["Peter","But what shall we do now?","لكن ماذا نفعل الآن؟"],
  ["John","Let's play some cassettes.","لنشغّل بعض الأشرطة."],
  ["Peter","We did that last night.","فعلنا ذلك البارحة."],
  ["Simon","I know! How about playing 'I spy'?","عرفت! ما رأيك أن نلعب «أنا أرى»؟"],
  ["John","OK. I'll start.","حسناً. سأبدأ أنا."] ] },
  { t: "مزرعة العم علي", d: "أحمد وصالح يجدان نقوداً في المزرعة.", lines: [
  ["Uncle Ali","Go and pick some tomatoes for me. Pick the big red ones, not the small red ones.","اذهبا واقطفا لي بعض الطماطم. اقطفا الحمراء الكبيرة، لا الصغيرة."],
  ["Saleh","Uncle Ali! Is this yours?","عمي علي! هل هذه لك؟"],
  ["Uncle Ali","No. It's not mine.","لا. ليست لي."],
  ["Ahmed","We'll take it to the police station.","سنأخذها إلى مركز الشرطة."],
  ["Saleh","We found this money on Uncle Ali's farm.","وجدنا هذه النقود في مزرعة العم علي."] ] } ],
6: [ { t: "في حديقة الحيوان", d: "طالبات لديهن واجب في الحديقة.", lines: [
  ["Kim","We have to find these animals.","يجب أن نجد هذه الحيوانات."],
  ["Pat","The tallest, the smallest and the fastest.","الأطول والأصغر والأسرع."],
  ["Sue","We have to be home at 3 o'clock.","يجب أن نكون في البيت الساعة الثالثة."],
  ["Anne","Right. We'll meet at half past two, here near the clock.","حسناً. سنلتقي الساعة الثانية والنصف هنا قرب الساعة."],
  ["Kim","Look! The giraffe is the tallest animal in the zoo.","انظري! الزرافة أطول حيوان في الحديقة."] ] },
  { t: "الصقر الأبيض: الشيخ عبدالله", d: "رشيد يجد صاحب الصقر.", lines: [
  ["Father","Rashid, you can't keep it. You know that.","يا رشيد، لا يمكنك الاحتفاظ به. أنت تعرف ذلك."],
  ["Rashid","Yes, Dad. But whose is it?","نعم يا أبي. لكن لمن هو؟"],
  ["Sheikh","I'm Sheikh Abdullah. Do you want to see me?","أنا الشيخ عبدالله. هل تريد رؤيتي؟"],
  ["Rashid","So it's yours.","إذن هو لك."],
  ["Sheikh","It isn't mine now. The falcon came to you. You fed it and took care of it. Now it's yours.","ليس لي الآن. الصقر جاء إليك. أطعمته واعتنيت به. الآن هو لك."] ] } ],
7: [ { t: "في المتجر", d: "بوب يساعد أباه في المتجر.", lines: [
  ["Father","Bob, can you clean the floor, please?","يا بوب، هل تنظف الأرض من فضلك؟"],
  ["Bob","I did that an hour ago.","فعلت ذلك قبل ساعة."],
  ["Father","Can you put some shirts on the shelf?","هل تضع بعض القمصان على الرف؟"],
  ["Bob","I'm doing that now.","أفعل ذلك الآن."],
  ["Bob","Can I help you?","هل أساعدك؟"],
  ["Housewife","Yes. I'd like some butter, please.","نعم. أريد زبدة من فضلك."],
  ["Bob","How much?","كم تريدين؟"],
  ["Housewife","Half a kilo, please.","نصف كيلو من فضلك."],
  ["Bob","Would you like anything else?","هل تريدين شيئاً آخر؟"],
  ["Housewife","Yes, please. Two kilos of sugar.","نعم من فضلك. كيلوين من السكر."] ] } ]
};

/* ================= تمارين النطق ================= */
const SPEAK = {
s: { say:["My name is Bill.","I'm thirteen.","I'm from Yemen.","I go swimming every Tuesday."],
     tr:[["اسأل: كم عمرك؟",["How old are you"]],["قل: لدي أخوان",["I have got two brothers","I've got two brothers"]],["اسأل: من أين أنت؟",["Where are you from"]]] },
1: { say:["I live in a house behind the Post Office.","My house is next to the supermarket.","I like listening to cassettes.","My favourite pastime is playing football."],
     tr:[["قل: بيتي بجوار المسجد",["My house is next to the mosque"]],["قل: أحب لعب كرة القدم",["I like playing football"]],["قل: نذهب إلى الشاطئ كل خميس",["We go to the beach every Thursday"]]] },
2: { say:["He comes to school by bus.","Hassan didn't walk. He ran.","I'd like a cheese sandwich, please.","How about going to the park?","Let's watch TV."],
     tr:[["قل: جئت إلى المدرسة بالحافلة",["I came to school by bus"]],["قل: لم أمشِ",["I didn't walk","I did not walk"]],["قل: لنذهب إلى الحديقة",["Let's go to the park","Let us go to the park"]]] },
3: { say:["We need some bread and some eggs.","There aren't any eggs.","I'll make a cake.","Let's buy him a present.","I was very tired."],
     tr:[["قل: لا يوجد أي خبز",["There isn't any bread","There is not any bread"]],["قل: سأحضر بعض العصير",["I will bring some juice","I'll bring some juice"]],["قل: كنت خائفاً",["I was frightened"]]] },
4: { say:["Can I help you?","You push and I'll pull.","He won't be home until 10 o'clock.","Turn left at the school.","Jill was cooking lunch."],
     tr:[["قل: انعطف يميناً",["Turn right"]],["قل: لن أكون في البيت",["I won't be at home","I will not be at home","I won't be home"]],["قل: كنت أقرأ كتاباً",["I was reading a book"]]] },
5: { say:["Where shall we go?","How far is it to the farm?","It's about three kilometres.","Whose car is this?","The potatoes are mine."],
     tr:[["اسأل: ماذا نفعل الآن؟",["What shall we do now"]],["اسأل: لمن هذا الكتاب؟",["Whose book is this"]],["قل: هذا ليس لي",["It's not mine","It is not mine","This is not mine"]]] },
6: { say:["The giraffe is the tallest animal in the zoo.","Sana'a is the biggest town in Yemen.","We have to be home at three.","It lives in the desert.","Their favourite food is bananas."],
     tr:[["قل: الفهد أسرع حيوان",["The cheetah is the fastest animal"]],["قل: يجب أن أذهب الآن",["I have to go now"]],["قل: الأسد يأكل اللحم",["The lion eats meat","Lions eat meat"]]] },
7: { say:["A carpenter makes tables and chairs.","I want to be a pilot.","Ali is my cousin.","How much sugar would you like?","Half a kilo, please."],
     tr:[["قل: أريد أن أكون طبيباً",["I want to be a doctor"]],["اسأل: كم قلماً تريد؟",["How many pencils do you want"]],["قل: عمي مزارع",["My uncle is a farmer"]]] }
};

const CHAR = {"Tom":"boy2","Bill":"boy","Tim":"boy2","Saleh":"boy","Aisha":"girl","Nadia":"girl2","Fatma":"girl","Ameena":"girl2","Ali":"boy","Taha":"boy2","Hassan":"man2","Mrs Brown":"woman","Peter":"boy","Simon":"boy2","John":"man2","Ahmed":"boy2","Jim":"boy2","Uncle Ali":"man","Kim":"girl","Pat":"girl2","Sue":"girl","Anne":"girl2","Father":"man","Rashid":"boy","Sheikh":"man2","Bob":"boy","Housewife":"woman"};
const PEOPLE = Object.fromEntries(Object.entries(CHAR).map(([k, v]) => [k, /woman|girl/.test(v) ? "f" : "m"]));
const AR_NAME = {"Tom":"توم","Bill":"بيل","Tim":"تِم","Saleh":"صالح","Aisha":"عائشة","Nadia":"نادية","Fatma":"فاطمة","Ameena":"أمينة","Ali":"علي","Taha":"طه","Hassan":"حسن","Mrs Brown":"السيدة براون","Peter":"بيتر","Simon":"سايمون","John":"جون","Ahmed":"أحمد","Jim":"جيم","Uncle Ali":"العم علي","Kim":"كيم","Pat":"بات","Sue":"سو","Anne":"آن","Father":"الأب","Rashid":"رشيد","Sheikh":"الشيخ عبدالله","Bob":"بوب","Housewife":"ربة البيت"};
const EXAMS = null;
return { STARTER, UNITS, TALKS, SPEAK, PEOPLE, AR_NAME, CHAR, EXAMS };
})();
