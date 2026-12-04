window.GRADE_DATA = (() => {
/* ================= المحتوى ================= */
const SAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

const STARTER = {
  title: "مدخل سريع للغة الإنجليزية",
  lessons: [
    { t: "كيف تنبني الجملة؟", html: `
      <p>الجملة الإنجليزية ترتيبها ثابت: <b>الفاعل ← الفعل ← الباقي</b>. بخلاف العربية التي يمكن أن نبدأ فيها الجملة بالفعل.</p>
      <div class="scroll"><table class="tbl en"><tr><th>Subject</th><th>Verb</th><th>Rest</th></tr>
      <tr><td>I</td><td>like</td><td>dates.</td></tr><tr><td>Ali</td><td>plays</td><td>football.</td></tr><tr><td>The girls</td><td>are</td><td>in the park.</td></tr></table></div>`,
      ex: [["I like dates.","أنا أحب التمر."],["Ali plays football.","علي يلعب كرة القدم."]],
      mist: `لا تقل <span class="en">Like I dates</span>. الفاعل أول دائماً.` },
    { t: "الضمائر", html: `
      <div class="scroll"><table class="tbl"><tr><th class="en">I</th><td>أنا</td><th class="en">we</th><td>نحن</td></tr>
      <tr><th class="en">you</th><td>أنت / أنتِ / أنتم</td><th class="en">they</th><td>هم / هن</td></tr>
      <tr><th class="en">he</th><td>هو (للولد والرجل)</td><th class="en">she</th><td>هي (للبنت والمرأة)</td></tr>
      <tr><th class="en">it</th><td colspan="3">هو / هي لغير العاقل (شيء أو حيوان)</td></tr></table></div>`,
      ex: [["It is a book.","هذا كتاب."],["She is my sister.","هي أختي."]],
      mist: `نقول للكتاب والقلم والقطة <span class="en">it</span>، وليس <span class="en">he</span> أو <span class="en">she</span>.` },
    { t: "a و an", html: `
      <p><b class="en">a</b> قبل الكلمة التي تبدأ بحرف ساكن، و <b class="en">an</b> قبل الكلمة التي تبدأ بصوت متحرك (<span class="en">a e i o u</span>).</p>`,
      ex: [["a book · a car · a date","كتاب · سيارة · تمرة"],["an apple · an orange · an egg","تفاحة · برتقالة · بيضة"]],
      mist: `<span class="en">a apple</span> خطأ، والصحيح <span class="en">an apple</span>.` },
    { t: "الجمع", html: `<p>غالباً نضيف <b class="en">s</b> في آخر الكلمة. وهناك كلمات شاذة يجب حفظها.</p>`,
      ex: [["book → books","كتاب ← كتب"],["box → boxes","صندوق ← صناديق (نضيف es)"],["man → men · woman → women","رجل ← رجال · امرأة ← نساء"],["fish → fish","سمكة ← سمك (لا تتغير)"]],
      mist: `بعد الأعداد من اثنين فما فوق تكون الكلمة جمعاً: <span class="en">two books</span>، وليس <span class="en">two book</span>.` },
    { t: "أصوات الحروف (Phonics)", html: `<p>كل حرف له <b>اسم</b> (مثل <span class="en">bee</span> لحرف B) وله <b>صوت</b> داخل الكلمة (مثل «بـ»). ولكي تقرأ يجب أن تعرف الصوت.</p>
      <div class="scroll"><table class="tbl"><tr><th>الحرف</th><th>صوته القصير</th><th>كلمة</th></tr>
      <tr><td class="en">a</td><td>«اَ» مفتوحة</td><td class="en">cat · bag · man</td></tr>
      <tr><td class="en">e</td><td>«إِ» قصيرة</td><td class="en">hen · bed · pen</td></tr>
      <tr><td class="en">i</td><td>«ِ» كسرة</td><td class="en">sit · six · big</td></tr>
      <tr><td class="en">o</td><td>«ُو» قصيرة مفتوحة</td><td class="en">hot · shop · dog</td></tr>
      <tr><td class="en">u</td><td>«أَ» مثل «بَص»</td><td class="en">bus · sun · run · up</td></tr></table></div>
      <p>حرف <b class="en">e</b> في آخر الكلمة غالباً لا يُنطق، لكنه يجعل الحرف المتحرك الذي قبله يُنطق باسمه: <span class="en">bit → bite</span>، <span class="en">hop → hope</span>.</p>`,
      ex: [["cat","قطة"],["hen","دجاجة"],["sit","يجلس"],["shop","متجر"],["bus","حافلة"],["bite","يعض"]],
      mist: `لا تقرأ الكلمة بأسماء الحروف: <span class="en">cat</span> تُقرأ «كات»، وليس «سي-اي-تي».`,
      tch: "الهدف: الربط بين الحرف وصوته. نشاط: انطق صوتاً ويكتب الطلاب الحرف، أو اعرض صورة ويقول الطلاب أول صوت فيها." },
    { t: "لغة الفصل", html: `<p>جمل يقولها المعلم كل يوم. احفظها لكي تفهم الحصة.</p>`,
      ex: [["Stand up, please.","قوموا لو سمحتم."],["Sit down, please.","اجلسوا لو سمحتم."],["Open your books.","افتحوا كتبكم."],["Close your books.","أغلقوا كتبكم."],["Listen.","اسمعوا."],["Repeat.","كرّروا."],["Look at the board.","انظروا إلى السبورة."],["Read and write.","اقرأوا واكتبوا."],["Can you help me, please?","هل يمكنك مساعدتي من فضلك؟"],["I don't understand.","لم أفهم."]],
      tch: "استخدم هذه الجمل بالإنجليزية من أول حصة، وأشر بيدك وأنت تقولها ليفهم الطلاب." },
    { t: "الأرقام 11–20 والعشرات", html: `<div class="scroll"><table class="tbl en"><tr><td>11 eleven</td><td>12 twelve</td><td>13 thirteen</td><td>14 fourteen</td><td>15 fifteen</td></tr><tr><td>16 sixteen</td><td>17 seventeen</td><td>18 eighteen</td><td>19 nineteen</td><td>20 twenty</td></tr><tr><td>30 thirty</td><td>40 forty</td><td>50 fifty</td><td>60 sixty</td><td>100 a hundred</td></tr></table></div>
      <p>من 13 إلى 19 تنتهي بـ <b class="en">teen</b>، والعشرات تنتهي بـ <b class="en">ty</b>. انتبه للفرق في النطق: <span class="en">thirteen</span> (13) و <span class="en">thirty</span> (30).</p>`,
      ex: [["eleven","11"],["twelve","12"],["thirteen","13"],["fifteen","15"],["twenty","20"],["thirty","30"],["a hundred","100"]],
      mist: `<span class="en">fourty</span> خطأ، والصحيح <span class="en">forty</span> (40) بدون u.` },
    { t: "the", html: `<p><b class="en">a / an</b> لشيء نذكره أول مرة أو لأي واحد. <b class="en">the</b> لشيء معروف أو ذكرناه من قبل، وتأتي مع المفرد والجمع.</p>`,
      ex: [["I have got a cat. The cat is black.","عندي قطة. القطة سودا."],["Open the door, please.","افتح الباب لو سمحت."],["The books are on the table.","الكتب على الطاولة."]],
      mist: `لا نضع <span class="en">the</span> قبل أسماء الأشخاص والبلدان: <span class="en">Ali</span>، <span class="en">Yemen</span>، وليس <span class="en">the Ali</span>.` },
    { t: "this / that / these / those", html: `<div class="scroll"><table class="tbl"><tr><th></th><th>قريب</th><th>بعيد</th></tr><tr><th>مفرد</th><td class="en">this (هذا/هذه)</td><td class="en">that (ذاك/تلك)</td></tr><tr><th>جمع</th><td class="en">these (هؤلاء القريبين)</td><td class="en">those (أولئك البعيدين)</td></tr></table></div>`,
      ex: [["This is my pen.","هذا قلمي."],["That is a bus.","تلك حافلة."],["These are my books.","هذه كتبي."],["Those are camels.","تلك جمال."]],
      mist: `مع الجمع نقول <span class="en">These are</span>، وليس <span class="en">These is</span>.` },
    { t: "الحروف الكبيرة والترقيم", html: `<ul>
      <li>أول كلمة في الجملة تبدأ بحرف كبير: <span class="en">My name is Ali.</span></li>
      <li><span class="en">I</span> (أنا) دائماً كبير، حتى في وسط الجملة.</li>
      <li>أسماء الناس والمدن والبلدان والأيام: <span class="en">Fatma, Aden, Yemen, Friday</span>.</li>
      <li>الجملة العادية تنتهي بنقطة <b>.</b> والسؤال بعلامة <b>?</b></li></ul>`,
      ex: [["My name is Fatma and I am from Taiz.","اسمي فاطمة وأنا من تعز."],["Where do you live?","أين تسكن؟"]] },
    { t: "كيف نسأل؟ (ترتيب السؤال)", html: `<p>في الإنجليزية لا نكتفي بتغيير نبرة الصوت، بل يجب أن نغيّر <b>ترتيب الكلمات</b>.</p>
      <div class="scroll"><table class="tbl en"><tr><th>نوع الفعل</th><th>الجملة</th><th>السؤال</th></tr>
      <tr><td>am / is / are</td><td>He is from Yemen.</td><td><b>Is</b> he from Yemen?</td></tr>
      <tr><td>can</td><td>She can swim.</td><td><b>Can</b> she swim?</td></tr>
      <tr><td>have got</td><td>You have got a pen.</td><td><b>Have</b> you got a pen?</td></tr>
      <tr><td>فعل عادي</td><td>You like dates.</td><td><b>Do</b> you like dates?</td></tr>
      <tr><td>فعل عادي (he/she)</td><td>Ali likes tea.</td><td><b>Does</b> Ali like tea?</td></tr></table></div>
      <p>ومع أدوات الاستفهام نضعها في البداية: <span class="en"><b>Where</b> is he from?</span></p>`,
      ex: [["Is he from Yemen? – Yes, he is.",""],["Can she swim? – No, she can't.",""],["Do you like dates? – Yes, I do.",""]],
      mist: `<span class="en">You like dates?</span> مفهومة في الكلام، لكن الصحيح في الكتابة والاختبار <span class="en">Do you like dates?</span>` },
    { t: "خمس نصائح للبداية", html: `<ol>
      <li>استمع إلى الكلمة بزر السماعة وكرّرها بصوت عالٍ.</li>
      <li>احفظ 5 كلمات كل يوم، ولا تحاول تحفظ 50 مرة وحدة.</li>
      <li>اكتب جملة من عندك بكل قاعدة تتعلمها.</li>
      <li>حُلّ التمارين، وإذا أخطأت فاقرأ سبب الخطأ.</li>
      <li>ارجع للوحدة القديمة كل أسبوع وراجعها.</li></ol>`, ex: [] }
  ],
  vocab: [["I","أنا"],["you","أنت"],["he","هو"],["she","هي"],["it","هو/هي لغير العاقل"],["we","نحن"],["they","هم"],["yes","نعم"],["no","لا"],["and","و"],["or","أو"],["but","لكن"],["the","الـ (للتعريف)"],["this","هذا"],["that","ذاك"],["these","هؤلاء"],["those","أولئك"],["teacher","معلم"],["student","طالب"],["board","سبورة"],["eleven","11"],["twelve","12"],["twenty","20"],["hundred","مئة"]],
  quiz: [
    ["___ apple", ["a","an"], 1, "apple تبدأ بحرف a، فنستخدم an."],
    ["___ car", ["a","an"], 0, "car تبدأ بحرف ساكن، فنستخدم a."],
    ["Fatma is my sister. ___ is 11.", ["He","She","It"], 1, "فاطمة بنت، فنستخدم She."],
    ["This is my bag. ___ is red.", ["He","She","It"], 2, "الحقيبة شيء، فنستخدم It."],
    ["two ___", ["book","books"], 1, "بعد two تكون الكلمة جمعاً، فنضيف s."],
    ["أي جملة ترتيبها صحيح؟", ["Football plays Ali.","Ali plays football."], 1, "الفاعل (Ali) أولاً، ثم الفعل، ثم بقية الجملة."],
    ["___ are my books.", ["This","These"], 1, "books جمع، فنستخدم These."],
    ["I have got a cat. ___ cat is white.", ["A","The"], 1, "القطة ذكرناها قبل، فنستخدم The."],
    ["30 = ?", ["thirteen","thirty"], 1, "30 = thirty، و 13 = thirteen."],
    ["كيف نسأل: You like tea.", ["You like tea?","Do you like tea?","Like you tea?"], 1, "مع الفعل العادي نبدأ السؤال بـ Do."],
    ["أي كتابة صحيحة؟", ["my name is ali.","My name is Ali."], 1, "أول الجملة واسم الشخص بحرف كبير."],
    ["«افتحوا كتبكم» = ?", ["Close your books.","Open your books.","Sit down."], 1, "Open = افتح."]
  ]
};

const UNITS = [
{ n:1, c:"#d94a4a", title:"الحروف والأرقام", sub:"The alphabet · Numbers 1–10",
  lessons:[
    { t:"الحروف الإنجليزية", html:`<p>عددها <b>26 حرف</b>، ولكل حرف شكلان: كبير (<span class="en">capital</span>) وصغير (<span class="en">small</span>).</p>
      <p>اضغط على أي حرف لتسمع نطقه:</p><div class="abc en">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((L) => `<button class="key${"AEIOU".includes(L) ? " v" : ""}" data-say="${L}">${L}<small>${L.toLowerCase()}</small></button>`).join("")}</div>
      <p>الحروف المتحركة (<span class="en">vowels</span>) خمسة: <b class="en">a e i o u</b>، وهي الملوّنة بالأحمر فوق.</p>`,
      ex:[["Yemen","الجملة واسم البلد والاسم يبدأ بحرف كبير"],["My name is Ali.","اسمي علي."]],
      mist:`لا تكتب <span class="en">yemen</span> أو <span class="en">ali</span> بحرف صغير. أسماء الناس والبلدان تبدأ بحرف كبير.`,
      tch:"الهدف: يعرف الطالب الحروف بالترتيب، الكبير والصغير. نشاط: اكتب حرفاً كبيراً على السبورة ويكتب الطالب الحرف الصغير المقابل له." },
    { t:"الأرقام 1–10", html:`<p>اضغط على الرقم لتسمعه:</p><div class="abc en nums">${["one","two","three","four","five","six","seven","eight","nine","ten"].map((w, i) => `<button class="key" data-say="${w}">${i + 1}<small>${w}</small></button>`).join("")}</div>`,
      ex:[["What's number 1? – A bus.","ما رقم 1؟ – حافلة."]],
      mist:`انتبه للإملاء: <span class="en">eight</span> (ثمانية) و <span class="en">four</span> (أربعة).`,
      tch:"الهدف: العد ونطق الأرقام وكتابتها. نشاط: يعدّ الطالب أدوات الفصل بالإنجليزية." }
  ],
  vocab:[["one","واحد"],["two","اثنان"],["three","ثلاثة"],["four","أربعة"],["five","خمسة"],["six","ستة"],["seven","سبعة"],["eight","ثمانية"],["nine","تسعة"],["ten","عشرة"]],
  quiz:[
    ["ما الحرف الذي يأتي بعد <span class='en'>G</span>؟", ["F","H","J"], 1, "الترتيب: F G H."],
    ["كم عدد الحروف المتحركة (vowels)؟", ["3","5","7"], 1, "خمسة: a e i o u."],
    ["<span class='en'>seven</span> = ?", ["6","7","8"], 1, "seven يعني سبعة."],
    ["كيف تكتب 8؟", ["eigth","eight","eght"], 1, "الإملاء الصحيح eight."],
    ["أي كتابة صحيحة؟", ["i am from yemen.","I am from Yemen."], 1, "I دائماً كبير، واسم البلد يبدأ بحرف كبير."],
    ["<span class='en'>four + five = ?</span>", ["eight","nine","ten"], 1, "4 + 5 = 9 = nine."]
  ]},
{ n:2, c:"#e08a1e", title:"التحية والأشياء والمكان", sub:"Greetings · Colours · have got · in/on/under",
  lessons:[
    { t:"التحية", html:`<p>نستخدم هذه العبارات للتحية والوداع:</p>`,
      ex:[["Hello. / Hi.","مرحباً."],["Good morning.","صباح الخير."],["Goodbye. / Bye.","مع السلامة / إلى اللقاء."]],
      tch:"نشاط: الطلاب يتبادلون التحية في أزواج، وكل واحد يقول اسمه." },
    { t:"What's this? والألوان", html:`<p>نسأل عن الشيء بـ <b class="en">What's this?</b> ونجاوب <b class="en">It's a …</b></p>
      <p>وعن اللون نسأل <b class="en">Is this white?</b> ونجاوب <b class="en">Yes, it's white.</b> أو <b class="en">No, it's red.</b></p>`,
      ex:[["What's this? – It's a book.","ما هذا؟ – هذا كتاب."],["Is this blue? – No, it's green.","هل هذا أزرق؟ – لا، إنه أخضر."]],
      mist:`<span class="en">What's</span> هي اختصار <span class="en">What is</span>، و <span class="en">It's</span> اختصار <span class="en">It is</span>.` },
    { t:"have got / has got (الملكية)", html:`<div class="scroll"><table class="tbl en"><tr><th>I / You / We / They</th><td>have got</td><td>a bicycle.</td></tr><tr><th>He / She / It</th><td>has got</td><td>a radio.</td></tr></table></div>
      <p>معناها «لديه» أو «لديّ».</p>`,
      ex:[["The boy has got a bicycle.","الولد لديه دراجة."],["They have got a ball.","هم لديهم كرة."]],
      mist:`مع <span class="en">He / She</span> نستخدم <span class="en">has</span>. لا تقل <span class="en">She have got</span>.`,
      tch:"الهدف: التفريق بين have و has. نشاط: اعرض صور أشخاص، ويقول الطالب ماذا يملك كل واحد منهم." },
    { t:"المكان: in / on / under", html:`<div class="scroll"><table class="tbl"><tr><th class="en">in</th><td>داخل</td><td class="en">in the bag</td></tr><tr><th class="en">on</th><td>فوق (ملامس)</td><td class="en">on the table</td></tr><tr><th class="en">under</th><td>تحت</td><td class="en">under the chair</td></tr></table></div>
      <p>نسأل: <b class="en">Where is it?</b> ونجاوب <b class="en">It's on the table.</b></p>`,
      ex:[["Where is the car? – It's under the table.","أين السيارة؟ – إنها تحت الطاولة."]],
      tch:"نشاط: ضع قلماً في أماكن مختلفة واسأل Where is the pen?" }
  ],
  vocab:[["bus","حافلة"],["car","سيارة"],["plane","طائرة"],["pencil","قلم رصاص"],["book","كتاب"],["ruler","مسطرة"],["rubber","ممحاة"],["pen","قلم"],["desk","مكتب / طاولة"],["chair","كرسي"],["bag","حقيبة"],["red","أحمر"],["blue","أزرق"],["yellow","أصفر"],["green","أخضر"],["brown","بني"],["black","أسود"],["white","أبيض"],["head","رأس"],["eyes","عيون"],["ears","آذان"],["nose","أنف"],["mouth","فم"],["hands","أيدي"],["feet","أقدام"],["legs","سيقان"],["table","طاولة"],["door","باب"],["window","نافذة"]],
  quiz:[
    ["The man ___ got a radio.", ["have","has"], 1, "The man = He، ومعها has."],
    ["The girls ___ got a ball.", ["have","has"], 0, "The girls = They، ومعها have."],
    ["الكتاب داخل الحقيبة: The book is ___ the bag.", ["in","on","under"], 0, "داخل = in."],
    ["What's this? – ___ a pen.", ["It's","He's","She's"], 0, "للأشياء نقول It's."],
    ["Is this white? – No, it's ___.", ["yes","red","a red"], 1, "نجاوب باللون بدون a."],
    ["صباح الخير = ?", ["Goodbye.","Good morning.","Hello."], 1, "Good morning = صباح الخير."]
  ]},
{ n:3, c:"#2f8f5b", title:"أنا وعائلتي", sub:"be · have got · can · Possessives",
  lessons:[
    { t:"فعل الكون am / is / are", html:`<div class="scroll"><table class="tbl en"><tr><th>I</th><td>am (not)</td></tr><tr><th>You / We / They</th><td>are (not)</td></tr><tr><th>He / She / It</th><td>is (not)</td></tr></table></div>
      <p>السؤال: نقدّم الفعل على الفاعل: <b class="en">Are you 11?</b> · <b class="en">Is this white?</b></p>`,
      ex:[["I'm 12.","عمري 12 سنة."],["Tom isn't from Yemen.","توم ليس من اليمن."],["Fuad and Hassan are Fatma's brothers.","فؤاد وحسن أخوا فاطمة."],["Are the books on the table?","هل الكتب على الطاولة؟"]],
      mist:`لا تحذف الفعل كما في العربية: <span class="en">I 12</span> خطأ، والصحيح <span class="en">I am 12</span>.`,
      tch:"الهدف: am/is/are في الإثبات والنفي والسؤال. نشاط: كل طالب يعرّف بنفسه: I'm … I'm from …" },
    { t:"النفي والسؤال مع have got", html:`<div class="scroll"><table class="tbl en"><tr><th>I / You / We / They</th><td>have (not) got</td></tr><tr><th>He / She</th><td>has (not) got</td></tr></table></div>
      <p>السؤال: <b class="en">Have you got a pen?</b> · <b class="en">Has Tom got a sister?</b></p>`,
      ex:[["I've got 3 sisters.","لديّ ثلاث أخوات."],["Fuad hasn't got a bike.","فؤاد ليس لديه دراجة."],["Camels haven't got hands.","الجمال ليس لها أيدٍ."]],
      mist:`<span class="en">hasn't</span> = <span class="en">has not</span>، و <span class="en">haven't</span> = <span class="en">have not</span>.` },
    { t:"القدرة can / can't", html:`<p><b class="en">can</b> لا تتغير مع أي فاعل، ولا نضيف إليها s، ويأتي بعدها الفعل دون إضافات.</p>`,
      ex:[["I can run fast.","أستطيع أن أركض بسرعة."],["My sister can't swim.","أختي لا تستطيع السباحة."],["Can you ride a bike? – Yes, I can. / No, I can't.","هل تستطيع ركوب الدراجة؟ – نعم أستطيع. / لا، لا أستطيع."]],
      mist:`لا تقل <span class="en">He cans</span> ولا <span class="en">He can swims</span>. الصحيح <span class="en">He can swim</span>.`,
      tch:"نشاط: Can you hop? Can you touch your toes? ويجيب الطالب وينفّذ." },
    { t:"ضمائر الملكية", html:`<div class="scroll"><table class="tbl"><tr><th class="en">my</th><td>ـي</td><th class="en">our</th><td>ـنا</td></tr><tr><th class="en">your</th><td>ـك</td><th class="en">their</th><td>ـهم</td></tr><tr><th class="en">his</th><td>ـه (له)</td><th class="en">her</th><td>ـها (لها)</td></tr></table></div>`,
      ex:[["My name is Tom.","اسمي توم."],["Her name is Anne.","اسمها آن."],["His name is Bill.","اسمه بل."]],
      mist:`<span class="en">his</span> للولد و <span class="en">her</span> للبنت. لا تقل عن فاطمة <span class="en">his name</span>.` },
    { t:"كلمات السؤال", html:`<div class="scroll"><table class="tbl"><tr><th class="en">What…?</th><td>ماذا / ما</td><td class="en">What's your name?</td></tr><tr><th class="en">Where…?</th><td>أين</td><td class="en">Where are you from?</td></tr><tr><th class="en">How old…?</th><td>كم عمر</td><td class="en">How old are you?</td></tr><tr><th class="en">How many…?</th><td>كم عدد</td><td class="en">How many sisters have you got?</td></tr><tr><th class="en">Who…?</th><td>من</td><td class="en">Who has got Fatma's camera?</td></tr></table></div>`, ex:[] }
  ],
  vocab:[["father","أب"],["mother","أم"],["brother","أخ"],["sister","أخت"],["family","عائلة"],["friend","صديق"],["name","اسم"],["walk","يمشي"],["hop","يقفز على رجل"],["jump","يقفز"],["swim","يسبح"],["climb","يتسلق"],["run fast","يركض بسرعة"],["ride a bike","يركب دراجة"],["camel","جمل"],["fish","سمك"],["bird","طير"],["cat","قطة"]],
  quiz:[
    ["Ahmed ___ from Yemen.", ["am","is","are"], 1, "Ahmed = He، ومعها is."],
    ["___ you 12?", ["Is","Are","Am"], 1, "مع you نستخدم are، وفي السؤال تأتي في البداية."],
    ["Fatma is my sister. ___ name is Fatma.", ["His","Her","Their"], 1, "للبنت نستخدم her."],
    ["My brother can ___.", ["swim","swims","swimming"], 0, "بعد can الفعل بدون s."],
    ["___ sisters have you got? – Three.", ["How old","How many","Where"], 1, "السؤال عن العدد: How many."],
    ["Camels ___ got hands.", ["hasn't","haven't"], 1, "Camels جمع، ومعها haven't."],
    ["Where are you from? – ___", ["I'm 12.","I'm from Sana'a.","My name is Ali."], 1, "Where = أين، فالجواب مكان."]
  ]},
{ n:4, c:"#7a4fc0", title:"الأكل والشرب", sub:"like/likes · Do/Does · a/an/some · Can I have",
  lessons:[
    { t:"like و likes", html:`<div class="scroll"><table class="tbl en"><tr><th>I / You / We / They</th><td>like</td><td rowspan="2">apples. dates. coffee.</td></tr><tr><th>He / She / My friend</th><td>likes</td></tr></table></div>
      <p><b>القاعدة الذهبية:</b> مع <span class="en">he / she / it</span> نزيد <b class="en">s</b> على الفعل في المضارع.</p>`,
      ex:[["I like dates.","أحب التمر."],["My friend likes coffee.","صديقي يحب القهوة."]],
      mist:`<span class="en">She like apples</span> خطأ، والصحيح <span class="en">She likes apples</span>.`,
      tch:"أهم قاعدة في الكتاب: s الغائب. كرّرها في كل وحدة بعدها." },
    { t:"النفي: don't و doesn't", html:`<div class="scroll"><table class="tbl en"><tr><th>I / You / We / They</th><td>don't (do not)</td><td rowspan="2">like bananas.</td></tr><tr><th>He / She / Bob</th><td>doesn't (does not)</td></tr></table></div>
      <p>بعد <span class="en">doesn't</span> الفعل يرجع <b>بدون s</b>.</p>`,
      ex:[["I don't like cakes.","لا أحب الكعك."],["Bob doesn't like cheese.","بوب لا يحب الجبن."]],
      mist:`<span class="en">He doesn't likes</span> خطأ، والصحيح <span class="en">He doesn't like</span>، لأن الـ s انتقلت إلى <span class="en">does</span>.` },
    { t:"السؤال: Do و Does", html:`<div class="scroll"><table class="tbl en"><tr><th>Do</th><td>you / we / they</td><td rowspan="2">like oranges?</td></tr><tr><th>Does</th><td>he / she / your mother</td></tr></table></div>`,
      ex:[["Do you like eggs? – Yes, I do. / No, I don't.",""],["Does he like juice? – Yes, he does. / No, he doesn't.",""]],
      mist:`لا نكرر الفعل في الجواب القصير: نقول <span class="en">Yes, I do</span>، وليس <span class="en">Yes, I like</span>.` },
    { t:"المعدود وغير المعدود (a / an / some)", html:`<p><b>المعدود</b> هو ما يمكن عدّه: <span class="en">a date, an apple, 6 eggs</span>.<br><b>غير المعدود</b> لا يُعدّ: <span class="en">milk, water, rice, bread, tea</span>، ومعه نستخدم <b class="en">some</b>.</p>`,
      ex:[["Do you want a date?","هل تريد تمرة؟"],["Do you want some milk?","هل تريد بعض الحليب؟"],["Can I have an orange, please?","هل يمكنني الحصول على برتقالة من فضلك؟"],["Can I have some tea?","هل يمكنني الحصول على بعض الشاي؟"]],
      mist:`لا تقل <span class="en">a milk</span> ولا <span class="en">a rice</span>. نقول <span class="en">some milk</span> أو <span class="en">a glass of milk</span>.` },
    { t:"كلمات الأوعية", html:`<div class="scroll"><table class="tbl en"><tr><td>a glass of water</td><td>a cup of coffee</td></tr><tr><td>a bottle of Pepsi</td><td>a can of 7-up</td></tr><tr><td>a jar of coffee</td><td>a carton of milk</td></tr><tr><td>a packet of tea</td><td>a bag of rice</td></tr></table></div>`,
      ex:[["Can I have a glass of water, please? – Here you are.","هل يمكنني الحصول على كوب ماء من فضلك؟ – تفضّل."]] },
    { t:"الربط: and و or", html:`<p>في الإثبات نربط بـ <b class="en">and</b>، وفي النفي نربط بـ <b class="en">or</b>.</p>`,
      ex:[["I like milk and juice.","أحب الحليب والعصير."],["I don't like tea or coffee.","لا أحب الشاي ولا القهوة."],["Bill wants some bread, some rice and 6 eggs.","يريد بِل بعض الخبز وبعض الأرز وست بيضات."]] }
  ],
  vocab:[["apple","تفاحة"],["date","تمرة"],["banana","موزة"],["orange","برتقالة"],["cake","كعكة"],["coffee","قهوة"],["tea","شاي"],["juice","عصير"],["milk","حليب"],["water","ماء"],["rice","أرز"],["bread","خبز"],["cheese","جبن"],["chicken","دجاج"],["meat","لحم"],["lamb","لحم خروف"],["egg","بيضة"],["glass","كوب"],["cup","فنجان"],["bottle","قارورة"],["shop","متجر"],["please","من فضلك"],["Here you are.","تفضل"],["Thanks.","شكراً"]],
  quiz:[
    ["My mother ___ dates.", ["like","likes"], 1, "My mother = She، فنزيد s."],
    ["He doesn't ___ cheese.", ["like","likes"], 0, "بعد doesn't الفعل بدون s."],
    ["___ your brother like juice?", ["Do","Does"], 1, "your brother = he، ومعها Does."],
    ["Do you like eggs? – Yes, I ___.", ["do","like","does"], 0, "الجواب القصير: Yes, I do."],
    ["Do you want ___ milk?", ["a","an","some"], 2, "milk غير معدود، فنستخدم some."],
    ["Can I have ___ apple?", ["a","an","some"], 1, "apple تبدأ بحرف متحرك: an."],
    ["I don't like tea ___ coffee.", ["and","or"], 1, "في النفي نربط بـ or."],
    ["a ___ of water", ["glass","bag","packet"], 0, "الماء يكون في كوب: a glass of water."]
  ]},
{ n:5, c:"#1f87b8", title:"يومي والوقت", sub:"Present simple · Days · The time · When…?",
  lessons:[
    { t:"أيام الأسبوع", html:`<p class="en" style="font-size:17px">Saturday · Sunday · Monday · Tuesday · Wednesday · Thursday · Friday</p><p>أسماء الأيام تبدأ <b>دائماً بحرف كبير</b>، ونستخدم معها <b class="en">on</b>: <span class="en">on Friday</span>.</p>`,
      ex:[["Do you come to school on Friday? – No, I don't.","هل تأتي إلى المدرسة يوم الجمعة؟ – لا."]] },
    { t:"الروتين اليومي (المضارع البسيط)", html:`<p>نستخدم المضارع البسيط للأشياء التي نفعلها كل يوم أو بشكل متكرر.</p>`,
      ex:[["I get up at six.","أستيقظ الساعة السادسة."],["I have breakfast.","أتناول الفطور."],["I come to school at seven.","آتي إلى المدرسة الساعة السابعة."],["I go home at one.","أعود إلى البيت الساعة الواحدة."],["I go to bed at nine.","أنام الساعة التاسعة."]],
      tch:"نشاط: يرسم كل طالب ساعة ويكتب بجانبها ماذا يفعل في ذلك الوقت." },
    { t:"مع he / she نزيد s أو es", html:`<div class="scroll"><table class="tbl en"><tr><th>I / You / We / They</th><td>read books · watch TV · go swimming</td></tr><tr><th>He / She / Tom</th><td>reads books · watches TV · goes swimming</td></tr></table></div>
      <p>الفعل الذي ينتهي بـ <span class="en">ch, sh, s, x, o</span> نضيف إليه <b class="en">es</b>: <span class="en">watch → watches</span>، <span class="en">go → goes</span>.</p>`,
      ex:[["Ali gets up at six.","يستيقظ علي الساعة السادسة."],["Tom comes to school at nine.","يأتي توم إلى المدرسة الساعة التاسعة."]],
      mist:`<span class="en">He watchs TV</span> خطأ، والصحيح <span class="en">He watches TV</span>.` },
    { t:"الوقت", html:`<p>نسأل: <b class="en">What's the time, please?</b> ونجاوب: <b class="en">It's ten o'clock.</b></p><p>ونقول <span class="en">at</span> قبل الوقت: <span class="en">at seven o'clock</span>.</p>`,
      ex:[["What's the time? – It's three o'clock.","كم الساعة؟ – الساعة ثلاث."],["I go to bed at seven o'clock.","أنام الساعة سبع."]] },
    { t:"When…? و What…?", html:`<p><b class="en">When</b> = متى. <b class="en">What … do</b> = ماذا يفعل.</p>`,
      ex:[["When do you go to bed? – At seven o'clock.","متى تنام؟ – الساعة السابعة."],["When does your friend play football? – He plays football every Monday.","متى يلعب صديقك كرة القدم؟"],["What do you do after school? – I help my mother.","ماذا تفعل بعد المدرسة؟ – أساعد أمي."],["What does your friend do every Sunday? – He visits friends.","ماذا يفعل صديقك كل أحد؟ – يزور أصدقاءه."]],
      mist:`مع <span class="en">does</span> يأتي الفعل بدون s: <span class="en">When does he play?</span>، وليس <span class="en">When does he plays?</span>` }
  ],
  vocab:[["Saturday","السبت"],["Sunday","الأحد"],["Monday","الاثنين"],["Tuesday","الثلاثاء"],["Wednesday","الأربعاء"],["Thursday","الخميس"],["Friday","الجمعة"],["get up","يستيقظ"],["have breakfast","يتناول الفطور"],["go home","يعود إلى البيت"],["go to bed","ينام"],["read books","يقرأ الكتب"],["watch TV","يشاهد التلفاز"],["play football","يلعب كرة القدم"],["visit friends","يزور الأصدقاء"],["help my mother","أساعد أمي"],["do my homework","أؤدي واجبي"],["go to the park","يذهب إلى الحديقة"],["go shopping","يتسوّق"],["go swimming","يسبح"],["every day","كل يوم"],["o'clock","الساعة (تماماً)"]],
  quiz:[
    ["Ali ___ up at six.", ["get","gets"], 1, "Ali = he، فنضيف s."],
    ["She ___ TV every day.", ["watchs","watches","watch"], 1, "watch تنتهي بـ ch، فنضيف es."],
    ["My friend ___ swimming on Friday.", ["go","goes"], 1, "go مع he تصير goes."],
    ["___ does Tom go to bed? – At nine.", ["What","When","Where"], 1, "الجواب وقت، فالسؤال When."],
    ["What's the time? – ___", ["It's ten o'clock.","At ten.","Ten clock."], 0, "الجواب الكامل: It's ten o'clock."],
    ["I come to school ___ seven o'clock.", ["on","at","in"], 1, "قبل الساعة نستخدم at."],
    ["أي كتابة صحيحة؟", ["on friday","on Friday"], 1, "أيام الأسبوع تبدأ بحرف كبير."]
  ]},
{ n:6, c:"#c2417a", title:"ماذا تفعل الآن؟", sub:"Present continuous · Clothes · want to / like -ing",
  lessons:[
    { t:"المضارع المستمر (الآن)", html:`<p>نستخدمه للشيء الذي يحدث <b>الآن</b>. ويتكوّن من <b>am / is / are + الفعل + ing</b>.</p>
      <div class="scroll"><table class="tbl en"><tr><th>I</th><td>am (not)</td><td rowspan="3">watching TV. · running. · riding a bike.</td></tr><tr><th>You / We / They</th><td>are (not)</td></tr><tr><th>He / She</th><td>is (not)</td></tr></table></div>`,
      ex:[["What are you doing? – I'm watching TV.","ماذا تفعل؟ – أشاهد التلفاز."],["Where's Ali? – He's swimming.","أين علي؟ – إنه يسبح."],["Is he reading a book? – Yes, he is. / No, he isn't.","هل يقرأ كتاباً؟ – نعم. / لا."],["Are they playing football? – Yes, they are. / No, they aren't.","هل يلعبون كرة القدم؟ – نعم. / لا."]],
      mist:`لا تنسَ <span class="en">am/is/are</span>: <span class="en">He playing</span> خطأ، والصحيح <span class="en">He is playing</span>.`,
      tch:"قارن مع الوحدة 5: كل يوم = I play، الآن = I'm playing. نشاط: يمثّل طالب حركة ويخمّن الآخرون: Are you swimming?" },
    { t:"كيف نزيد ing؟", html:`<ul><li>أغلب الأفعال نضيف إليها ing مباشرة: <span class="en">read → reading</span>، <span class="en">play → playing</span></li><li>الفعل المنتهي بـ e نحذف منه الـ e: <span class="en">ride → riding</span>، <span class="en">come → coming</span></li><li>بعض الأفعال القصيرة نكرر حرفها الأخير: <span class="en">swim → swimming</span>، <span class="en">run → running</span>، <span class="en">shop → shopping</span></li></ul>`, ex:[] },
    { t:"want to و like + ing", html:`<div class="scroll"><table class="tbl en"><tr><th>I want / don't want</th><td>to</td><td>read a book. · go to the park.</td></tr><tr><th>I like / don't like</th><td></td><td>reading books. · going to the park.</td></tr></table></div>`,
      ex:[["Do you want to play football? – Yes, please.","هل تريد أن تلعب كرة القدم؟ – نعم، من فضلك."],["I like watching TV and playing football, but I don't like shopping.","أحب مشاهدة التلفاز ولعب الكرة، لكني لا أحب التسوق."],["My favourite pastime is visiting friends.","هوايتي المفضلة زيارة الأصدقاء."]],
      mist:`بعد <span class="en">want</span> نضع <span class="en">to</span> + الفعل، وبعد <span class="en">like</span> الفعل + ing.` },
    { t:"الملابس والألوان", html:`<p>نصف الأشياء بطريقتين:</p>`,
      ex:[["My pen is red. = I've got a red pen.","قلمي أحمر."],["Aisha's dress is blue and red. = Aisha's got a blue and red dress.","فستان عائشة أزرق وأحمر."],["He is wearing a red shirt.","إنه يرتدي قميصاً أحمر."]],
      mist:`يأتي اللون <b>قبل</b> الشيء: <span class="en">a red shirt</span>، وليس <span class="en">a shirt red</span>.` }
  ],
  vocab:[["dress","فستان"],["trousers","بنطال"],["shirt","قميص"],["blouse","بلوزة"],["T-shirt","قميص قصير"],["sweater","سترة صوفية"],["jacket","معطف قصير"],["skirt","تنورة"],["shoes","حذاء"],["socks","جوارب"],["belt","حزام"],["scarf","وشاح"],["beach","شاطئ"],["supermarket","متجر كبير"],["favourite","مفضّل"],["wearing","يرتدي"]],
  quiz:[
    ["Look! Ali ___ football.", ["plays","is playing","play"], 1, "Look! تعني الآن، فنستخدم is playing."],
    ["What ___ they doing?", ["is","are","am"], 1, "they معها are."],
    ["Is she reading? – No, she ___.", ["isn't","doesn't","aren't"], 0, "السؤال بـ Is، فالجواب isn't."],
    ["ride + ing = ?", ["rideing","riding","ridding"], 1, "نحذف e ونضيف ing."],
    ["swim + ing = ?", ["swiming","swimming"], 1, "نكرر الـ m."],
    ["I want ___ to the park.", ["go","to go","going"], 1, "بعد want نضع to + الفعل."],
    ["I like ___ books.", ["read","to reading","reading"], 2, "بعد like في الكتاب: الفعل + ing."],
    ["She's got ___", ["a dress blue","a blue dress"], 1, "اللون قبل الشي."]
  ]},
{ n:7, c:"#8a6a1f", title:"بيتي ومدينتي", sub:"There is/are · Prepositions · Ordinals",
  lessons:[
    { t:"There is و There are", html:`<p>معناها <b>«يوجد»</b>. نستخدم <b class="en">There is</b> للمفرد و <b class="en">There are</b> للجمع.</p>
      <div class="scroll"><table class="tbl en"><tr><th>There is</th><td>a lamp / an armchair / a boy</td><td>next to the window.</td></tr><tr><th>There are</th><td>two cushions / some books</td><td>on the sofa.</td></tr></table></div>`,
      ex:[["There is a pencil on the table.","يوجد قلم رصاص على الطاولة."],["There are some girls in front of the bakery.","توجد بعض البنات أمام المخبز."]],
      mist:`<span class="en">There is two books</span> خطأ. مع الجمع نقول <span class="en">There are two books</span>.`,
      tch:"نشاط: صورة غرفة، والطلاب يكتبون 5 جمل بـ There is / There are." },
    { t:"حروف المكان", html:`<div class="scroll"><table class="tbl"><tr><th class="en">in</th><td>داخل</td></tr><tr><th class="en">on</th><td>فوق</td></tr><tr><th class="en">under</th><td>تحت</td></tr><tr><th class="en">next to</th><td>بجانب</td></tr><tr><th class="en">in front of</th><td>أمام</td></tr><tr><th class="en">behind</th><td>خلف</td></tr></table></div>`,
      ex:[["My house is next to the Post Office.","بيتي بجانب مكتب البريد."],["The bus is behind the car.","الحافلة خلف السيارة."]] },
    { t:"Where do you live?", html:`<p>نجاوب بـ <b class="en">I live in …</b> ونوصف المكان.</p>`,
      ex:[["I live in a house in Sana'a.","أسكن في بيت في صنعاء."],["I live in a block of flats behind the hospital. My flat is on the fifth floor.","أسكن في عمارة خلف المستشفى. شقتي في الطابق الخامس."]] },
    { t:"الأعداد الترتيبية", html:`<div class="scroll"><table class="tbl en"><tr><td>1st first</td><td>2nd second</td><td>3rd third</td><td>4th fourth</td></tr><tr><td>5th fifth</td><td>6th sixth</td><td>7th seventh</td><td></td></tr></table></div>`,
      ex:[["My flat is on the third floor.","شقتي في الدور الثالث."]],
      mist:`انتبه: <span class="en">first, second, third</span> شاذة، وفي الباقي غالباً نضيف <span class="en">th</span>.` }
  ],
  vocab:[["house","بيت"],["flat","شقة"],["block of flats","عمارة"],["floor","طابق"],["armchair","كرسي بذراعين"],["sofa","أريكة"],["lamp","مصباح"],["cushion","وسادة"],["carpet","سجادة"],["picture","صورة"],["shelf","رف"],["curtains","ستائر"],["mosque","مسجد"],["bank","مصرف"],["post office","مكتب البريد"],["bakery","مخبز"],["hospital","مستشفى"],["police station","مركز شرطة"],["bookshop","متجر كتب"],["restaurant","مطعم"],["first","الأول"],["second","الثاني"],["third","الثالث"]],
  quiz:[
    ["There ___ a lamp on the table.", ["is","are"], 0, "a lamp مفرد، فنستخدم is."],
    ["There ___ two cushions on the sofa.", ["is","are"], 1, "two cushions جمع، فنستخدم are."],
    ["أمام = ?", ["behind","in front of","next to"], 1, "in front of = أمام."],
    ["My house is ___ the mosque. (بجانب)", ["next to","under","in"], 0, "بجانب = next to."],
    ["3rd = ?", ["threeth","third","thirth"], 1, "الثالث = third."],
    ["Where do you live? – ___", ["I live in Aden.","I'm live in Aden.","I living Aden."], 0, "I live in + المكان."]
  ]},
{ n:8, c:"#3c5a8a", title:"أمس", sub:"was/were · Past simple · Did…?",
  lessons:[
    { t:"was و were", html:`<div class="scroll"><table class="tbl en"><tr><th>I / He / She / It</th><td>was</td><td rowspan="2">at school. · at home. · in the park.</td></tr><tr><th>You / We / They</th><td>were</td></tr></table></div>`,
      ex:[["Where were you yesterday? – I was at home.","أين كنت أمس؟ – كنت في البيت."],["Where was she last Thursday? – She was at the beach.","أين كانت الخميس الماضي؟ – كانت على الشاطئ."]],
      mist:`<span class="en">was</span> ماضي <span class="en">am / is</span>، و <span class="en">were</span> ماضي <span class="en">are</span>.`,
      tch:"اربطها بالوحدة 3: am/is ← was، are ← were." },
    { t:"الماضي البسيط", html:`<p><b>الأفعال المنتظمة:</b> نضيف <b class="en">ed</b>: <span class="en">watch → watched</span>، <span class="en">play → played</span>، <span class="en">listen → listened</span>.</p>
      <p><b>الأفعال الشاذة:</b> تتغير ويجب حفظها: <span class="en">go → went</span>، <span class="en">drive → drove</span>، <span class="en">have → had</span>، <span class="en">come → came</span>، <span class="en">get → got</span>.</p>
      <p>الفعل في الماضي <b>نفسه مع كل الضمائر</b>، ولا نضيف إليه s.</p>`,
      ex:[["I watched TV last night.","شاهدت التلفاز ليلة أمس."],["He played football yesterday.","لعب كرة القدم أمس."],["We went swimming last Friday.","ذهبنا للسباحة الجمعة الماضية."],["They drove to town.","ذهبوا إلى المدينة بالسيارة."]],
      mist:`<span class="en">He goed</span> خطأ. <span class="en">go</span> فعل شاذ وماضيه <span class="en">went</span>.` },
    { t:"جدول الأفعال الشاذة (إضافي ومهم)", html:`<p>هذه أشهر الأفعال التي لا ينتهي ماضيها بـ ed. احفظ أربعة منها كل يوم.</p>
      <div class="scroll"><table class="tbl en"><tr><th>الفعل</th><th>الماضي</th><th>المعنى</th></tr>
      <tr><td>go</td><td>went</td><td>ذهب</td></tr><tr><td>come</td><td>came</td><td>جاء</td></tr><tr><td>have</td><td>had</td><td>كان عنده / أكل</td></tr><tr><td>get up</td><td>got up</td><td>استيقظ</td></tr>
      <tr><td>drive</td><td>drove</td><td>ساق</td></tr><tr><td>eat</td><td>ate</td><td>أكل</td></tr><tr><td>drink</td><td>drank</td><td>شرب</td></tr><tr><td>see</td><td>saw</td><td>رأى</td></tr>
      <tr><td>do</td><td>did</td><td>فعل</td></tr><tr><td>make</td><td>made</td><td>صنع</td></tr><tr><td>write</td><td>wrote</td><td>كتب</td></tr><tr><td>read</td><td>read</td><td>قرأ (تُنطق «رِد»)</td></tr>
      <tr><td>sit</td><td>sat</td><td>جلس</td></tr><tr><td>run</td><td>ran</td><td>ركض</td></tr><tr><td>swim</td><td>swam</td><td>سبح</td></tr><tr><td>buy</td><td>bought</td><td>اشترى</td></tr></table></div>
      <p><b>نطق ed:</b> بعد t و d تُنطق «إد»: <span class="en">visited</span>. وبعد أصوات مثل k, ch, sh تُنطق «ت»: <span class="en">watched</span>. والباقي «د»: <span class="en">played</span>.</p>`,
      ex:[["I went to school.","ذهبت إلى المدرسة."],["She ate an apple.","أكلت تفاحة."],["We saw a camel.","رأينا جملاً."],["He bought some bread.","اشترى بعض الخبز."]],
      tch:"لعبة سريعة: قل الفعل ويقول الطلاب ماضيه بأسرع وقت." },
    { t:"السؤال والنفي بـ Did", html:`<p>نسأل بـ <b class="en">Did</b> مع كل الضمائر، ويأتي بعدها الفعل <b>بصيغته الأصلية</b>.</p>
      <div class="scroll"><table class="tbl en"><tr><th>Did</th><td>you / Ali / Tom and Anne</td><td>have eggs for breakfast? · go swimming yesterday?</td></tr></table></div>`,
      ex:[["Did you go swimming yesterday? – Yes, I did. / No, I didn't.","هل ذهبت للسباحة أمس؟ – نعم. / لا."],["What did you do last Sunday? – I played football.","ماذا فعلت الأحد الماضي؟ – لعبت كرة القدم."],["I didn't watch TV.","لم أشاهد التلفاز."]],
      mist:`<span class="en">Did you went?</span> خطأ. بعد <span class="en">did</span> يعود الفعل إلى أصله: <span class="en">Did you go?</span>` },
    { t:"كلمات الزمن الماضي", html:`<p class="en">yesterday · yesterday evening · last night · last Friday · last Sunday</p>`,
      ex:[["Let's go to the park!","هيا نذهب إلى الحديقة! (اقتراح)"]] }
  ],
  vocab:[["yesterday","أمس"],["last night","ليلة أمس"],["last Friday","الجمعة الماضية"],["was","كان"],["were","كانوا"],["went","ذهب"],["drove","قاد (سيارة)"],["had","تناول / كان لديه"],["came","جاء"],["watched","شاهد"],["played","لعب"],["farm","مزرعة"],["town","مدينة"],["breakfast","فطور"],["ate","أكل"],["saw","رأى"],["bought","اشترى"],["did","فعل"]],
  quiz:[
    ["I ___ at school yesterday.", ["was","were"], 0, "I معها was."],
    ["They ___ in the park last night.", ["was","were"], 1, "They معها were."],
    ["He ___ TV yesterday evening.", ["watch","watched","watches"], 1, "yesterday = ماضٍ، فنضيف ed."],
    ["We ___ swimming last Friday.", ["goed","went","go"], 1, "ماضي go هو went."],
    ["___ you have eggs for breakfast?", ["Do","Did","Were"], 1, "سؤال عن الماضي بفعل عادي: Did."],
    ["Did Ali go to school? – No, he ___.", ["didn't","doesn't","wasn't"], 0, "السؤال بـ Did، فالجواب didn't."],
    ["Did you ___ football?", ["played","play"], 1, "بعد Did الفعل أصلي."]
  ]}
];

/* ================= المحادثات والقصص (مكتوبة على نفس مواضيع الكتاب) ================= */
// g: m = صوت ولد/رجل ، f = صوت بنت/امرأة
const PEOPLE = { Tom:"m", Anne:"f", Ali:"m", Fatma:"f", Hassan:"m", Salwa:"f", Mother:"f", Father:"m", Shopkeeper:"m", Saleh:"m", Tim:"m", Teacher:"m", Narrator:"f" };
const AR_NAME = { Tom:"توم", Anne:"آن", Ali:"علي", Fatma:"فاطمة", Hassan:"حسن", Salwa:"سلوى", Mother:"الأم", Father:"الأب", Shopkeeper:"البائع", Saleh:"صالح", Tim:"تِم", Teacher:"المعلم", Narrator:"الراوية" };

const TALKS = {
s: [
 { t:"أول تحية", d:"محادثة قصيرة جداً لتتعوّد على الاستماع.", lines:[
  ["Ali","Hello! I am Ali.","مرحباً! أنا علي."],
  ["Anne","Hello, Ali. I am Anne.","مرحباً يا علي. أنا آن."],
  ["Ali","I am from Yemen.","أنا من اليمن."],
  ["Anne","I am from England.","أنا من إنجلترا."],
  ["Ali","Goodbye, Anne!","مع السلامة يا آن!"],
  ["Anne","Bye, Ali!","إلى اللقاء يا علي!"] ]}
],
1: [
 { t:"في الفصل", d:"المعلم يسأل علياً عن الحروف والأرقام.", lines:[
  ["Teacher","Good morning, Ali.","صباح الخير يا علي."],
  ["Ali","Good morning.","صباح الخير."],
  ["Teacher","What is this letter?","ما هذا الحرف؟"],
  ["Ali","It is B.","إنه B."],
  ["Teacher","Good. And this number?","جيد. وهذا الرقم؟"],
  ["Ali","It is seven.","إنه سبعة."],
  ["Teacher","Very good, Ali!","ممتاز جداً يا علي!"] ]},
 { t:"نعدّ مع بعض", d:"فاطمة وحسن يعدّان الكتب.", lines:[
  ["Fatma","Let's count the books.","هيا نعدّ الكتب."],
  ["Hassan","One, two, three, four, five.","واحد، اثنان، ثلاثة، أربعة، خمسة."],
  ["Fatma","Six, seven, eight, nine, ten.","ستة، سبعة، ثمانية، تسعة، عشرة."],
  ["Hassan","Ten books!","عشرة كتب!"] ]}
],
2: [
 { t:"صباح الخير", d:"توم وآن في المدرسة.", lines:[
  ["Tom","Good morning, Anne.","صباح الخير يا آن."],
  ["Anne","Good morning, Tom.","صباح الخير يا توم."],
  ["Tom","What's this?","ما هذا؟"],
  ["Anne","It's a pen.","هذا قلم."],
  ["Tom","Is it blue?","هل هو أزرق؟"],
  ["Anne","No, it's red.","لا، إنه أحمر."],
  ["Tom","Where is my book?","أين كتابي؟"],
  ["Anne","It's on the desk.","إنه على الطاولة."],
  ["Tom","Thanks. Goodbye!","شكراً. مع السلامة!"],
  ["Anne","Bye!","إلى اللقاء!"] ]},
 { t:"أين الكرة؟", d:"علي يبحث عن كرته وفاطمة تساعده.", lines:[
  ["Ali","Where is my ball?","أين كرتي؟"],
  ["Fatma","Is it under the chair?","هل هي تحت الكرسي؟"],
  ["Ali","No, it isn't.","لا، ليست هناك."],
  ["Fatma","Is it in the bag?","هل هي في الحقيبة؟"],
  ["Ali","Yes! It's in the bag.","نعم! إنها في الحقيبة."],
  ["Fatma","Has Hassan got a ball?","هل لدى حسن كرة؟"],
  ["Ali","Yes. He has got a black and white ball.","نعم. لديه كرة سوداء وبيضاء."] ]}
],
3: [
 { t:"صديق جديد", d:"علي يتعرّف على توم.", lines:[
  ["Ali","Hello. What's your name?","مرحباً. ما اسمك؟"],
  ["Tom","My name is Tom.","اسمي توم."],
  ["Ali","How old are you?","كم عمرك؟"],
  ["Tom","I'm eleven.","عمري إحدى عشرة سنة."],
  ["Ali","Where are you from?","من أين أنت؟"],
  ["Tom","I'm from England. And you?","أنا من إنجلترا. وأنت؟"],
  ["Ali","I'm Ali. I'm twelve and I'm from Yemen.","أنا علي. عمري اثنتا عشرة سنة، وأنا من اليمن."],
  ["Tom","How many brothers have you got?","كم أخاً لديك؟"],
  ["Ali","I've got two brothers and one sister.","لديّ أخوان وأخت واحدة."],
  ["Tom","Can you swim?","هل تستطيع السباحة؟"],
  ["Ali","Yes, I can. Can you ride a camel?","نعم أستطيع. هل تستطيع ركوب الجمل؟"],
  ["Tom","No, I can't!","لا، لا أستطيع!"] ]},
 { t:"أين حقيبتي؟ (قصة)", d:"فاطمة تبحث عن حقيبتها.", lines:[
  ["Fatma","Mum, where's my bag? I can't find it.","أمي، أين حقيبتي؟ لم أجدها."],
  ["Mother","I haven't got it. Ask your brother.","ليست معي. اسألي أخاك."],
  ["Fatma","Hassan, have you got my bag?","يا حسن، هل حقيبتي معك؟"],
  ["Hassan","No, I haven't. Look! It's under the table.","لا، ليست معي. انظري! إنها تحت الطاولة."],
  ["Fatma","Oh, thank you, Hassan!","شكراً لك يا حسن!"] ]}
],
4: [
 { t:"في الدكان", d:"سلوى تشتري بعض الأغراض.", lines:[
  ["Shopkeeper","Hello, Salwa.","مرحباً يا سلوى."],
  ["Salwa","Hello. Can I have a bottle of water, please?","مرحباً. هل يمكنني الحصول على قارورة ماء من فضلك؟"],
  ["Shopkeeper","Here you are. Anything else?","تفضّلي. هل تريدين شيئاً آخر؟"],
  ["Salwa","Yes. Can I have some bread and six eggs, please?","نعم. هل يمكنني الحصول على بعض الخبز وست بيضات من فضلك؟"],
  ["Shopkeeper","Here you are.","تفضّلي."],
  ["Salwa","Thank you. Goodbye.","شكراً. مع السلامة."] ]},
 { t:"على الفطور", d:"الأم تعرض الطعام على علي.", lines:[
  ["Mother","Do you want a banana, Ali?","هل تريد موزة يا علي؟"],
  ["Ali","No, thanks. I don't like bananas.","لا، شكراً. لا أحب الموز."],
  ["Mother","Do you want an apple?","هل تريد تفاحة؟"],
  ["Ali","Yes, please. I like apples.","نعم من فضلك. أحب التفاح."],
  ["Mother","Does your father like apples?","هل يحب أبوك التفاح؟"],
  ["Ali","Yes, he does. He likes dates too.","نعم، يحبه. ويحب التمر أيضاً."],
  ["Mother","Do you want some milk?","هل تريد بعض الحليب؟"],
  ["Ali","No, thanks. Can I have a glass of juice, please?","لا، شكراً. هل يمكنني الحصول على كوب عصير من فضلك؟"],
  ["Mother","Here you are.","تفضّل."] ]}
],
5: [
 { t:"كيف يومك؟", d:"توم يسأل علياً عن يومه.", lines:[
  ["Tom","When do you get up, Ali?","متى تستيقظ يا علي؟"],
  ["Ali","I get up at six o'clock.","أستيقظ الساعة السادسة."],
  ["Tom","When do you go home?","متى تعود إلى البيت؟"],
  ["Ali","I go home at one o'clock.","أعود إلى البيت الساعة الواحدة."],
  ["Tom","What do you do after school?","ماذا تفعل بعد المدرسة؟"],
  ["Ali","I help my mother and I do my homework.","أساعد أمي وأؤدي واجبي."],
  ["Tom","Do you come to school on Friday?","هل تأتي إلى المدرسة يوم الجمعة؟"],
  ["Ali","No, I don't. I visit my friends on Friday.","لا. أزور أصدقائي يوم الجمعة."] ]},
 { t:"يوم سلوى (قصة)", d:"قصة قصيرة بصيغة he/she. لاحظ حرف s.", lines:[
  ["Narrator","Salwa gets up at six o'clock.","تستيقظ سلوى الساعة السادسة."],
  ["Narrator","She has breakfast with her family.","تتناول الفطور مع عائلتها."],
  ["Narrator","She comes to school at seven.","تأتي إلى المدرسة الساعة السابعة."],
  ["Narrator","She goes home at one.","تعود إلى البيت الساعة الواحدة."],
  ["Narrator","After school, she helps her mother and she reads books.","بعد المدرسة تساعد أمها وتقرأ الكتب."],
  ["Narrator","She goes to bed at nine o'clock.","تنام الساعة التاسعة."] ]}
],
6: [
 { t:"على الهاتف", d:"فاطمة تتصل بسلوى.", lines:[
  ["Fatma","Hello, Salwa. What are you doing?","مرحباً يا سلوى. ماذا تفعلين؟"],
  ["Salwa","I'm doing my homework. What are you doing?","أؤدي واجبي. وأنتِ ماذا تفعلين؟"],
  ["Fatma","I'm watching TV. Do you want to come to my house?","أشاهد التلفاز. هل تريدين أن تأتي إلى بيتي؟"],
  ["Salwa","Yes, please! Is your brother playing football?","نعم بالتأكيد! هل أخوكِ يلعب كرة القدم؟"],
  ["Fatma","No, he isn't. He's reading a book.","لا. إنه يقرأ كتاباً."] ]},
 { t:"أين حسن؟ (قصة)", d:"الأم تسأل عن حسن.", lines:[
  ["Mother","Where's Hassan?","أين حسن؟"],
  ["Ali","He's in the park. He's playing football.","في الحديقة. إنه يلعب كرة القدم."],
  ["Mother","Is he wearing his new shoes?","هل يرتدي حذاءه الجديد؟"],
  ["Ali","Yes, he is.","نعم، يرتديه."],
  ["Mother","Oh no!","يا إلهي!"],
  ["Ali","He likes playing football in his new shoes!","يحب أن يلعب الكرة بحذائه الجديد!"] ]}
],
7: [
 { t:"أين تسكن؟", d:"تِم يسأل صالحاً عن بيته.", lines:[
  ["Tim","Where do you live, Saleh?","أين تسكن يا صالح؟"],
  ["Saleh","I live in a block of flats in Sana'a.","أسكن في عمارة في صنعاء."],
  ["Tim","Is your flat on the first floor?","هل شقتك في الطابق الأول؟"],
  ["Saleh","No, it isn't. It's on the third floor.","لا. إنها في الطابق الثالث."],
  ["Tim","What is next to your house?","ماذا يوجد بجانب بيتك؟"],
  ["Saleh","There is a bakery next to my house, and there is a mosque behind it.","يوجد مخبز بجانب بيتي، ويوجد مسجد خلفه."] ]},
 { t:"غرفتي (وصف)", d:"وصف غرفة بـ There is و There are.", lines:[
  ["Narrator","This is my room.","هذه غرفتي."],
  ["Narrator","There is a bed next to the window.","يوجد سرير بجانب النافذة."],
  ["Narrator","There is a lamp on the desk.","يوجد مصباح على المكتب."],
  ["Narrator","There are some books on the shelf.","توجد بعض الكتب على الرف."],
  ["Narrator","There are two cushions on the bed.","توجد وسادتان على السرير."],
  ["Narrator","My bag is under the desk.","حقيبتي تحت المكتب."] ]}
],
8: [
 { t:"أمس", d:"آن تسأل توم ماذا فعل أمس.", lines:[
  ["Anne","Where were you yesterday, Tom?","أين كنت أمس يا توم؟"],
  ["Tom","I was at the beach.","كنت على الشاطئ."],
  ["Anne","What did you do?","ماذا فعلت؟"],
  ["Tom","I went swimming and I played football. Did you go to the beach?","ذهبت للسباحة ولعبت كرة القدم. هل ذهبتِ إلى الشاطئ؟"],
  ["Anne","No, I didn't. I was at home. I helped my mother and I read a book.","لا. كنت في البيت. ساعدت أمي وقرأت كتاباً."],
  ["Tom","Did you watch TV?","هل شاهدتِ التلفاز؟"],
  ["Anne","Yes, I did. I watched TV last night.","نعم. شاهدته ليلة أمس."] ]},
 { t:"هيا…! (اقتراحات)", d:"علي يقترح وحسن يرد.", lines:[
  ["Ali","Let's go shopping.","هيا نتسوق."],
  ["Hassan","No. We went shopping last Friday.","لا. تسوّقنا الجمعة الماضية."],
  ["Ali","Let's watch TV.","هيا نشاهد التلفاز."],
  ["Hassan","No. We watched TV last night.","لا. شاهدناه ليلة أمس."],
  ["Ali","Let's play football.","هيا نلعب كرة القدم."],
  ["Hassan","Good idea! Let's go.","فكرة جيدة! هيا بنا."] ]}
]
};

/* ================= تمارين النطق ================= */
// say: جمل يكررها الطالب · tr: سؤال بالعربي والطالب يجاوب بالإنجليزي بصوته
const SPEAK = {
s: { say:["I am from Yemen.","This is a book.","She is my sister.","I like dates."],
     tr:[["قل: أنا من اليمن",["I am from Yemen"]],["قل: هذا كتاب",["This is a book","It is a book"]],["قل: نعم / لا",["yes no"]]] },
1: { say:["one two three four five","six seven eight nine ten","My name is Ali.","A B C D E"],
     tr:[["قل الرقم 8 بالإنجليزية",["eight"]],["قل الرقم 3",["three"]],["قل: اسمي علي",["My name is Ali"]]] },
2: { say:["Good morning.","What's this? It's a pen.","Is this white? No, it's red.","The book is on the table.","She has got a radio."],
     tr:[["قل: صباح الخير",["Good morning"]],["قل: الكتاب في الحقيبة",["The book is in the bag"]],["قل: هو لديه دراجة",["He has got a bicycle","He has got a bike","He's got a bicycle","He's got a bike"]],["اسأل: ما هذا؟",["What is this"]]] },
3: { say:["I'm twelve.","I'm from Yemen.","His name is Bill.","I can run fast.","My sister can't swim."],
     tr:[["قل: عمري اثنتا عشرة سنة",["I am twelve","I am 12"]],["اسأل: من أين أنت؟",["Where are you from"]],["قل: لديّ ثلاث أخوات",["I have got three sisters","I have got 3 sisters"]],["اسأل: هل تستطيع السباحة؟",["Can you swim"]]] },
4: { say:["I like dates.","My friend likes coffee.","I don't like cakes.","Can I have a glass of water, please?","Do you want some milk?"],
     tr:[["قل: أحب التفاح",["I like apples"]],["قل: هو لا يحب الجبن",["He does not like cheese"]],["اسأل: هل تحب البرتقال؟",["Do you like oranges"]],["قل: هل يمكنني الحصول على شاي من فضلك؟",["Can I have some tea please","Can I have tea please","Can I have a cup of tea please"]]] },
5: { say:["I get up at six o'clock.","He watches TV every day.","What's the time? It's ten o'clock.","When do you go to bed?","She goes swimming on Friday."],
     tr:[["قل: أستيقظ الساعة السادسة",["I get up at six","I get up at six o'clock","I get up at 6"]],["قل: هو يلعب كرة القدم كل يوم",["He plays football every day"]],["اسأل: كم الساعة؟",["What is the time","What is the time please"]],["قل: يوم الجمعة",["Friday","on Friday"]]] },
6: { say:["I'm watching TV.","What are you doing?","He is playing football.","I like reading books.","She is wearing a red dress."],
     tr:[["قل: أنا أقرأ كتاباً (الآن)",["I am reading a book"]],["اسأل: ماذا تفعل؟",["What are you doing"]],["قل: هم يلعبون كرة القدم (الآن)",["They are playing football"]],["قل: أريد أن أذهب إلى الحديقة",["I want to go to the park"]]] },
7: { say:["There is a lamp on the table.","There are two books on the shelf.","I live in a house in Sana'a.","My flat is on the third floor.","The bank is next to the mosque."],
     tr:[["قل: يوجد قلم على الطاولة",["There is a pen on the table","There is a pencil on the table"]],["قل: يوجد كتابان على الأريكة",["There are two books on the sofa"]],["قل: بيتي بجانب المسجد",["My house is next to the mosque"]],["اسأل: أين تسكن؟",["Where do you live"]]] },
8: { say:["I was at home yesterday.","We went swimming last Friday.","I watched TV last night.","Did you play football? Yes, I did.","Let's go to the park."],
     tr:[["قل: كنت في المدرسة أمس",["I was at school yesterday"]],["قل: لعبت كرة القدم أمس",["I played football yesterday"]],["اسأل: أين كنت أمس؟",["Where were you yesterday"]],["قل: هيا نذهب إلى الحديقة",["Let's go to the park","Let us go to the park"]]] }
};

const CHAR = { Ali:"boy", Saleh:"boy", Tom:"boy2", Hassan:"boy2", Tim:"boy2", Fatma:"girl", Salwa:"girl2", Anne:"girl2", Mother:"woman", Narrator:"woman", Father:"man", Shopkeeper:"man", Teacher:"man" };
return { STARTER, UNITS, TALKS, SPEAK, PEOPLE, AR_NAME, CHAR };
})();
