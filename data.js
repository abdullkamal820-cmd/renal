/* Mind Palace - the data the first screen needs.
   Notes, cards, subjects and the library live here, because the home, the
   reader and the flashcard deck read them the moment the page opens.
   The question banks are about 880KB and no first-screen number needs them,
   so they live in bank.js and arrive after the page is painted. */
const SUBJECTS = [
  {id:'anat', name:'Anatomy', en:'Anatomy', icon:'anatomy', color:'#4F46E5'},
  {id:'histo', name:'Histology', en:'Histology', icon:'histo', color:'#0E7490'},
  {id:'physio', name:'Physiology', en:'Physiology', icon:'physio', color:'#0F766E'},
  {id:'patho', name:'Pathology', en:'Pathology', icon:'patho', color:'#B42318'},
  {id:'micro', name:'Microbiology', en:'Microbiology', icon:'micro', color:'#B45309'},
  {id:'biochem', name:'Biochemistry', en:'Biochemistry', icon:'book', color:'#7C3AED', book:'biochem'},
  {id:'parasito', name:'Parasitology', en:'Parasitology', icon:'book', color:'#0E7490', book:'parasito'},
  {id:'pharm', name:'Pharmacology', en:'Pharmacology', icon:'book', color:'#A21CAF', book:'pharm'}
];
const SUB = id => SUBJECTS.find(s=>s.id===id) || {id:id,name:id,en:id,icon:'•',color:'#64748B'};
function Q(t,d,q,o,a,e){ return {t:t, d:d, q:q, o:o, a:a, e:e}; }

function C(t,f,b){ return {t:t, f:f, b:b}; }

const NOTES_ANAT = [
{id:'anat1', t:'Kidney: position & size', en:'Kidney: position & size', blocks:[
 {h:'Position', li:[
  'خلف الصفاق <span class="en">(retroperitoneal)</span> على الجدار الخلفي للبطن، من <b>T12 إلى L3</b>.',
  'اليمين أوطى قليلاً من الشمال بسبب الكبد.',
  'الحجم: <b>11 × 6 × 3 سم</b> (طول × عرض × سُمك) — والسُمك هو <b>3 سم</b>.',
  'الوزن: <b>130–150 جم</b>.'
 ]},
 {h:'Morris parallelogram', li:[
  'يُرسم بخطين رأسيين المسافة بينهما <b>6.5 سم</b> (9 − 2.5 سم من الخط الناصف).',
  'الشكل المائل يعكس محور الكلية: القطب العلوي أقرب للناصف من السفلي.',
  'سؤال الرسم يتكرر — ارسم الخطين أولاً ثم أوصل الزوايا.'
 ]},
 {h:'Why it matters', li:[
  'الكلية اليمين أوطى ← نقطة ألم مختلفة، وأصعب في الاستئصال لاحقاً (وريد قصير).',
  'خلف الصفاق ← ألمها في الظهر، ولا تُجسّ بسهولة من البطن.'
 ]}
], pearls:['T12–L3، 11×6×3 سم، 130–150 جم.','المسافة بين خطي Morris = 6.5 سم.','اليمين أوطى.']},

{id:'anat2', t:'Poles, surfaces & hilum', en:'Poles, surfaces & hilum', blocks:[
 {h:'Poles and surfaces', li:[
  '<b>القطب العلوي</b> عريض وتلامسه الغدة فوق الكلوية؛ القطب السفلي مدبّب.',
  'سطحان: أمامي محدّب، خلفي مسطّح.',
  'حافتان: <b>وحشية محدّبة</b>، و<b>إنسية مقعّرة</b> في وسطها السرة (hilum).'
 ]},
 {h:'Hilum and sinus', li:[
  'ترتيب محتويات السرة من الأمام للخلف: <b>وريد ← شريان ← حوض</b>.',
  'يعبرها أيضاً <b>أوعية لمفية وألياف ودّية</b>.',
  '<b>السرة</b> فتحة على السطح، و<b>الجيب</b> <span class="en">(sinus)</span> جوف داخل الكلية يحتوي الحوض والكؤوس والدهن.',
  'ليست كل فروع الشريان أمام الحالب — الفرع الخلفي يمر خلفه.'
 ]},
 {h:'Inside, in one line', li:[
  'قشرة خارجية، لب على شكل أهرام، <b>أعمدة كلوية</b> (امتدادات قشرية) تفصل الأهرام.',
  'حليمة ← كأس صغير ← كأس كبير ← حوض ← حالب.'
 ]}
], pearls:['القطب العلوي العريض تحضنه الغدة فوق الكلوية.','V–A–P من الأمام للخلف.','السرة فتحة، الجيب جوف.']},

{id:'anat3', t:'The four coverings', en:'The four coverings', blocks:[
 {h:'From outside in', li:[
  '<b>1) المحفظة الليفية</b> <span class="en">(renal capsule)</span>: ملتصقة بسطح الكلية.',
  '<b>2) الدهن حول الكلوي</b> <span class="en">(perirenal fat)</span>: بين المحفظة واللفافة.',
  '<b>3) اللفافة الكلوية</b> <span class="en">(renal fascia / Gerota)</span>.',
  '<b>4) الدهن حول الحاجز</b> <span class="en">(pararenal fat)</span>: سطحية وخلفية أكثر، تُساعد في تثبيت الكلية.'
 ]},
 {h:'Quick distinction', li:[
  'الدهن الذي <b>بين</b> المحفظة واللفافة = حول الكلوي.',
  'الدهن الذي <b>خارج</b> اللفافة = حول الحاجز.',
  'الأغشية الثلاثة التي تُذكر كدعامة للوضع: المحفظة واللفافة والدهن.'
 ]}
], pearls:['محفظة ← دهن حول الكلوي ← جيروتا ← دهن حول الحاجز.','الدهن الداخلي داخل جيروتا، الخارجي خارجها.']},

{id:'anat4', t:'Inside the kidney', en:'Inside the kidney', blocks:[
 {h:'Sections', li:[
  '<b>القشرة</b> تحت المحفظة، تمتد للداخل كـ<b>أعمدة كلوية</b> <span class="en">(columns of Bertin)</span> تفصل الأهرام.',
  '<b>اللب</b>: أهرام قواعدها للقشرة وحلماتها للجيب.',
  'الحليمة تفتح في <b>كأس صغير</b>، والكؤوس الصغيرة تتجمع في <b>كأس كبير</b>، ثم <b>حوض</b> ثم حالب.'
 ]},
 {h:'Terms easily confused', li:[
  '<b>الحليمة</b>: طرف الهرم داخل الجيب.',
  '<b>الحوض</b>: القمع الذي يجمع البول ويخرج من السرة كحالب.',
  '<b>الجيب</b>: الحيز داخل الكلية الذي يحتوي هذه التركيبات.',
  'مرض الحوض والكؤوس يُصنّف <b>pelvi-caliceal disease</b> — فئة مستقلة في الباثولوجي.'
 ]}
], pearls:['حليمة → كأس صغير → كبير → حوض → حالب.','الأعمدة الكلوية = قشرة بين الأهرام.']},

{id:'anat5', t:'Anterior & posterior relations', en:'Anterior & posterior relations', blocks:[
 {h:'Anterior', li:[
  '<b>يمين:</b> الكبد، الجزء الثاني من الاثنا عشر، القولون الصاعد.',
  '<b>شمال:</b> الطحال، المعدة، البنكرياس، الصائم، القولون النازل.',
  'المشترك بين الجانبين: <b>الغدة فوق الكلوية</b> أعلى، و<b>الثنية القولونية</b> (كبدية يمين / طحالية شمال).'
 ]},
 {h:'Posterior', li:[
  'الحجاب الحاجز، والعضلة القطنية الكبرى، والمربعة القطنية، والعضلة المستعرضة البطنية.',
  'الأضلاع: <b>الضلع 12 مشترك</b>؛ الضلع <b>11 للشمال فقط</b>.',
  'سؤال «بنكرياس وضلع 11» = الكلية الشمال (أمامي بنكرياس، خلفي ضلع 11).'
 ]},
 {h:'Why it gets asked', li:[
  'العلاقة الأمامية تفسّر انتشار الألم والالتهاب (التهاب البنكرياس يخدعك).',
  'العلاقة الخلفية تفسّر ألم الزاوية الضلعية.'
 ]}
], pearls:['يمين: كبد + اثنا عشر. شمال: طحال + معدة + بنكرياس + صائم.','الضلع 12 مشترك، 11 للشمال فقط.']},

{id:'anat6', t:'Renal vessels & segments', en:'Renal vessels & segments', blocks:[
 {h:'Artery', li:[
  'ينشأ حول <b>L2</b>، <b>أسفل الشريان المساريقي العلوي</b>.',
  'التسلسل: شريان كلوي ← <b>interlobar</b> ← <b>arcuate</b> ← <b>interlobular</b> ← <b>afferent arteriole</b>.',
  'الفرع الخلفي يمر خلف الحالب/الحوض — تفصيلة تُسأل.',
  'الشرايين القطاعية <b>خمسة</b>: قمي، علوي، أوسط، سفلي، خلفي.'
 ]},
 {h:'Vein', li:[
  'الوريد الكلوي ← <b>الوريد الأجوف السفلي</b>.',
  'الأيسر أطول ويستقبل فوق الكلوي والغُدي الأيسر؛ الأيمن قصير.',
  'التصريف الحوضي مختلف: ضفيرة مثانية ← الأوردة الحرقفية الداخلية.'
 ]},
 {h:'Segments', li:[
  'خمسة قطاعات وعائية يتغذى كل منها من فرع قطاعي — أساس الاستئصال الجزئي.',
  'لا anastomosis كافية بين القطاعات، فالانسداد = احتشاء قطاعي.'
 ]}
], pearls:['L2 تحت SMA.','interlobar → arcuate → interlobular → afferent.','5 قطاعات: قمي، علوي، أوسط، سفلي، خلفي.']},

{id:'anat7', t:'Ureter', en:'Ureter', blocks:[
 {h:'Numbers and course', li:[
  'الطول <b>25–30 سم</b>، والقطر نحو <b>3 مم</b>.',
  'جزءان: <b>بطني</b> و<b>حوضي</b>، والفاصل عند <b>تشعّب الشريان الحرقفي الأصلي</b> (الحافة الحوضية).',
  'ينتهي في <b>زاوية المثانة</b> (مثلث المثانة).'
 ]},
 {h:'The three narrowings, top to bottom', li:[
  '<b>UPJ</b> عند الحوض، على مسافة ~<b>5 سم</b> من سرة الكلية.',
  '<b>عند الحافة الحوضية / الشريان الحرقفي</b>.',
  '<b>VUJ</b> عند دخوله المثانة.',
  'هذه المواقع تحتجز الحصوات وتُقاس بها الأحجام في الأشعة.'
 ]},
 {h:'Relations and blood supply', li:[
  'الجزء البطني على العضلة القطنية، وتعبره أماماً أوعية الغدة والخصية.',
  'في الحوض: على الجدار الجانبي <b>أمام</b> الأوعية، ويعبره أماماً <b>الأسهر</b> في الذكر، و<b>الشريان الرحمي</b> تحته في الأنثى.',
  'التروية: علوي من الكلوي، أوسط من الغُدي، سفلي من المثاني العلوي.',
  'المغص الكلوي <b>T11–L2</b>، وينتقل للخصية/الشفرين.'
 ]}
], pearls:['25–30 سم، 3 مم.','3 تضيّقات: UPJ (5 سم) — الحافة الحوضية — VUJ.','الشريان الرحمي تحت الحالب.']},

{id:'anat8', t:'Urinary bladder', en:'Urinary bladder', blocks:[
 {h:'Description', li:[
  'سعتها <b>120–300 مل</b> كمدى، وتصل أقصى استيعاب إلى ~<b>500 مل</b>.',
  'أجزاء: <b>قمة</b> أماماً أعلى، <b>قاعدة/قاع</b> خلفاً، <b>عنق</b> أسفل يفتح في الإحليل، وجسم بينها.',
  'القمة تتصل بالسرة عبر <b>الرباط السري المتوسط</b> (بقايا urachus).',
  '<b>الأربطة السرية الإنسية</b> (اثنان) بقايا شرايين، أما المتوسط فبقايا urachus.'
 ]},
 {h:'Relations', li:[
  '<b>الذكر:</b> الأسهر والحويصلان المنويان على القاعدة الخلفية، والمستقيم خلفاً.',
  '<b>الأنثى:</b> الجزء فوق المهبلي من عنق الرحم والجيب الحويصلي الرحمي على القاعدة.',
  '<b>العلوي:</b> الذكر: لفائفي وزائدي؛ الأنثى: نفسه مع عنق الرحم والمهبل في جدول المحاضرة.',
  'العنق: نقطة التقاء القاعدة والسطحين السفليين الوحشيين، ويفتح في الإحليل.'
 ]},
 {h:'Blood supply and innervation', li:[
  'شرايين: مثاني علوي وسفلي من الحرقفي الداخلي؛ إضافات: سدادي وفرجي؟ لا — <b>سدادي و gluteal سفلي</b>؛ والأنثى: مهبلي.',
  'الأوردة: ضفيرة مثانية ← أوردة حرقفية داخلية.'
 ]}
], pearls:['120–300 مل، وأقصى ~500.','القمة → urachus؛ الأربطة الإنسية → شرايين.','الذكر: حويصلان وأسهر خلفاً.']},

{id:'anat9', t:'Micturition', en:'Micturition', blocks:[
 {h:'Sphincters', li:[
  '<b>الداخلية</b>: عضلة ملساء دائرية عند العنق؛ في الذكر تمنع ارتجاع السائل المنوي أثناء القذف.',
  '<b>الخارجية</b>: عضلة مخططة، يتحكم فيها <b>العصب الفرجي S2–S4</b> (تحكم إرادي).'
 ]},
 {h:'The three nerves', li:[
  '<b>Hypogastric (ودّي، T12–L2)</b>: يرخي عضلة المثانة ← <b>تخزين</b>.',
  '<b>Pelvic (باراسمبثاوي، S2–S4)</b>: يقلّص عضلة المثانة ← <b>تبول</b>.',
  '<b>Pudendal (جسدي، S2–S4)</b>: يشدّ العضلة العاصرة الخارجية ← تحكم إرادي.'
 ]},
 {h:'The rule behind the question', li:[
  'اسأل نفسك: تخزين أم تبول؟ ثم اختر الودّي أو الباراسمبثاوي.',
  'أي سؤال عن «التحكم الإرادي» إجابته الفرجي دائماً.'
 ]}
], pearls:['Hypogastric T12–L2 = تخزين.','Pelvic S2–S4 = تبول.','Pudendal = تحكم إرادي.']},

{id:'anat10', t:'Urethra', en:'Urethra', blocks:[
 {h:'Male: three parts', li:[
  '<b>البروستاتي</b>: <b>~3 سم</b>، <b>الأوسع</b>؛ يفتح فيه <b>القناتان القاذفتان وقنوات البروستاتا</b> على <b>الأكمة المنوية</b> (seminal colliculus). تغذيته: الشريان المثاني السفلي.',
  '<b>الغشائي</b>: <b>الأقصر</b> (~1–2 سم)، يعبر <b>الحجاب البولي التناسلي</b> ويحيط به العضلة العاصرة الخارجية.',
  '<b>الإسفنجي</b>: الأطول (~15–16 سم) داخل <b>الجسم الإسفنجي</b>، وينتهي بـ<b>fossa navicularis</b>؛ شريانه الفرجي الداخلي/الشريان البصلي.'
 ]},
 {h:'Two exam traps', li:[
  'غدة <b>Cowper</b> (bulbourethral) موضعها عند <b>الغشائي</b> لكن قناتها تفتح في <b>الإسفنجي</b> — الموضع ≠ الفتحة.',
  'مجموع 3 + 2 + 16 لا يساوي الطول الكلي بدقة؛ الأرقام تقريبية.',
  'الأكمة المنوية (colliculus) ≠ fossa navicularis: الأولى في البروستاتي والثانية في نهاية الإسفنجي.'
 ]},
 {h:'Female', li:[
  'الطول <b>~4 سم</b>، يفتح في الدهليز <b>أمام</b> فتحة المهبل.',
  'الأوعية: مثاني سفلي، فرجي داخلي، مهبلي.'
 ]}
], pearls:['الأوسع: البروستاتي. الأقصر: الغشائي. الأطول: الإسفنجي.','القناتان القاذفتان تفتحان في البروستاتي.','الأنثى 4 سم، أمام المهبل.']},

{id:'anat11', t:'Renal embryology', en:'Renal embryology', blocks:[
 {h:'The three in order', li:[
  'المصدر: <b>Intermediate mesoderm</b> ← الحبل الكلوي (nephrogenic cord).',
  '<b>Pronephros</b>: عنقي، بدائي ويزول.',
  '<b>Mesonephros</b>: صدري قطني، يرشّح مؤقتاً؛ قناته تعطي في الذكر <b>البربخ والأسهر والحويصلين والقناة القاذفة</b>.',
  '<b>Metanephros</b>: الكلية الدائمة؛ <b>برعم الحالب</b> = الجهاز الجامع، و<b>blastema</b> = الجهاز الإخراجي.'
 ]},
 {h:'Ascent', li:[
  'من الحوض إلى البطن خلف الصفاق في <b>الأسبوع 6–9</b> مع استطالة الجنين.',
  '<b>دوران داخلي ~90°</b> ← السرة تصبح إنسية بعد أن كانت أمامية.',
  'التروية تُستبدل أثناء الصعود: الفروع الأولى من الشرايين الحرقفية تختفي وتحل محلها الكلوية من الأبهر.'
 ]},
 {h:'Congenital defects', li:[
  '<b>Horseshoe kidney</b>: اندماج القطبين السفليين (فشل الصعود عبر الشريان المساريقي السفلي).',
  '<b>Pelvic kidney</b>: فشل الصعود.',
  '<b>Agenesis</b> = عدم تكوّن؛ <b>hypoplasia</b> = كلية صغيرة مكوّنة.',
  '<b>Megaureter</b> وانسدادات الحالب العلوية/السفلية في جدول المحاضرة.'
 ]}
], pearls:['6–9 أسابيع صعود، 90° دوران.','برعم الحالب = جامع؛ blastema = إخراجي.','Horseshoe = فشل صعود.']},

{id:'anat12', t:'Lower tract embryology', en:'Lower tract embryology', blocks:[
 {h:'From the cloaca', li:[
  '<b>Cloaca</b> يقسمها الحاجز المذرقي إلى: <b>Urogenital sinus أماماً</b> و<b>Anorectal canal خلفاً</b>.',
  'الجزء <b>العلوي</b> من الجيب يعطي <b>المثانة</b>.',
  'الجزء <b>الحوضي</b>: في الذكر البروستاتي والغشائي، وفي الأنثى <b>كل الإحليل</b>.',
  'الجزء <b>القضيبي</b>: في الذكر الإسفنجي، وفي الأنثى يساهم في الجهاز التناسلي.'
 ]},
 {h:'Allantois', li:[
  'Allantois تصرف المثانة الجنينية ثم تضمر ← <b>urachus</b> ← <b>الرباط السري المتوسط</b>.',
  'المثلث (trigone) مصدره <b>القنوات الكلوية الجنينية</b>؛ الحالبان يدخلان عند <b>قاعدة</b> المثلث، والإحليل عند <b>قمة</b> سفلى.',
  'الرباط السري الإنسي (arterial) ≠ المتوسط (urachal).'
 ]},
 {h:'Defects', li:[
  '<b>Exstrophy</b>: بروز جدار المثانة للخارج — ليس خللاً في موقع الفتحة.',
  '<b>Hypospadias</b>: الفتحة على الجهة <b>البطنية</b> (سفلي).',
  '<b>Epispadias</b>: الفتحة على الجهة <b>الظهرية</b> (علوي).'
 ]}
], pearls:['Cloaca → جيب بولي أماماً + قناة شرجية خلفاً.','Allantois → urachus → الرباط السري المتوسط.','Ventral = hypospadias، Dorsal = epispadias.']}
];

const CARD_ANAT = [
  {"t": "anat1", "f": "Where does the kidney lie, and between which vertebral levels?", "b": "Posterior abdominal wall, retroperitoneal, from T12 to L3. Say the level with the site: a kidney described without T12–L3 loses the mark that identifies it."},
  {"t": "anat1", "f": "Which kidney is lower, and what exactly does the book claim?", "b": "The right kidney is slightly lower than the left. Nothing more is claimed, so nothing more should be said — this is a fact to state, not a mechanism to explain."},
  {"t": "anat1", "f": "Give the kidney's three diameters.", "b": "11 cm long, 6 cm wide, 3 cm thick. Length is nearly twice the width, which is how you tell a kidney from a suprarenal gland on a tray."},
  {"t": "anat1", "f": "What is the weight of one kidney?", "b": "130–150 g. Small organ, large flow: his physiology book gives the two kidneys about 25% of the cardiac output."},
  {"t": "anat1", "f": "Is the kidney intraperitoneal or retroperitoneal?", "b": "Retroperitoneal. Only its anterior surface carries peritoneum, which is why an enlarging kidney pushes the peritoneal viscera forward rather than floating free."},
  {"t": "anat1", "f": "What is the Morris parallelogram?", "b": "Two horizontal lines on the back at T11 and L3, crossed by two vertical lines 2.5 cm and 9 cm from the midline. It is the surface projection of the kidney, and the four numbers are the whole answer."},
  {"t": "anat1", "f": "In the Morris parallelogram, how far apart are the two vertical lines?", "b": "6.5 cm apart, because they are drawn 2.5 cm and 9 cm from the midline. A viva answer that gives 2.5 and 9 but not the difference has not finished the point."},
  {"t": "anat2", "f": "Name the two poles of the kidney and say which is broad.", "b": "Upper and lower poles; the upper one is broad and lies in contact with the suprarenal gland. The lower pole is the narrower of the two."},
  {"t": "anat2", "f": "Describe the two borders of the kidney.", "b": "A lateral border that is convex throughout, and a medial border that is convex above and below but concave in its middle — the concavity is the hilum."},
  {"t": "anat2", "f": "What forms the hilum, and where is it?", "b": "The medial border is concave in its middle part, and that concavity is the hilum. Trap: the hilum is a concavity of the medial border, not a hole in the anterior surface."},
  {"t": "anat2", "f": "Name the two surfaces of the kidney.", "b": "Anterior and posterior. The posterior is the one resting on the muscles of the posterior abdominal wall; the anterior faces the peritoneal cavity."},
  {"t": "anat2", "f": "What shape is the kidney as a whole?", "b": "Bean shaped. That single word carries the convex lateral border and the concave medial one, so use it before describing the parts."},
  {"t": "anat2", "f": "Which end of the kidney touches the suprarenal gland, and what follows from it?", "b": "The broad upper pole. The gland and the kidney share a surface, and Gerota's fascia encloses both, so anatomically they sit in one compartment."},
  {"t": "anat3", "f": "Name the four coverings of the kidney from inside out.", "b": "Renal capsule, perirenal fat, renal fascia (Gerota), pararenal fat. Four layers, and the order is the answer: capsule, fat, fascia, fat."},
  {"t": "anat3", "f": "What is the renal capsule?", "b": "A tough fibrous capsule applied directly to the kidney surface. It is the innermost of the four coverings and the only one that does not take part in supporting the organ."},
  {"t": "anat3", "f": "What is perirenal fat, and where does it sit?", "b": "A collection of extraperitoneal fat lying between the capsule and the renal fascia. It is the fat that appears dark around the kidney on imaging."},
  {"t": "anat3", "f": "What does Gerota's fascia enclose?", "b": "It encloses the kidney and the suprarenal gland. That is the trap: the fascia takes the gland in as well, so the two are one fascial compartment."},
  {"t": "anat3", "f": "Where is pararenal fat found?", "b": "Mainly on the posterolateral aspect of the kidney, outside the renal fascia. Posterior fat is pararenal; the fat inside the fascia is perirenal."},
  {"t": "anat3", "f": "Which coverings hold the kidney in position?", "b": "The last three — perirenal fat, renal fascia and pararenal fat. The capsule does not; it wraps the organ, it does not anchor it."},
  {"t": "anat3", "f": "Trap: perirenal versus pararenal fat — what separates them?", "b": "The renal fascia. Perirenal fat is inside Gerota's fascia; pararenal fat is outside it and posterolateral. Getting this backwards is the commonest slip in this topic."},
  {"t": "anat3", "f": "Which covering can be removed without the kidney losing its position, and why?", "b": "The capsule. The last three layers are the ones that support the kidney in position; the capsule only wraps the organ."},
  {"t": "anat4", "f": "Name the two main parts of the kidney.", "b": "Cortex, the outer layer, and medulla, the inner layer. Everything else inside the kidney is a subdivision of one of these two."},
  {"t": "anat4", "f": "What divides the medulla into pyramids?", "b": "The cortex extends into the medulla and divides it into triangular areas, the renal pyramids. So the pyramids are medulla cut up by cortical columns."},
  {"t": "anat4", "f": "What is the apex of a renal pyramid called?", "b": "The renal papilla. It is the point that projects into a minor calyx, and it is the only place urine leaves the medulla."},
  {"t": "anat4", "f": "Trace urine from a papilla to the ureter.", "b": "Papilla → minor calyx → major calyx → renal pelvis → ureter. Each step is a named structure, and each calyx is a cup around the structure before it."},
  {"t": "anat4", "f": "How is a major calyx formed?", "b": "Several minor calices merge to form a major calyx, and the major calices pass urine into the renal pelvis. Minor is many, major is few."},
  {"t": "anat4", "f": "Which part of the kidney collects the urine, and which part makes it?", "b": "The calyces and pelvis collect; the cortex and medulla make it. Mixing the two is the fastest way to lose the anatomy of this region."},
  {"t": "anat4", "f": "Where exactly does the renal pelvis begin?", "b": "Where the major calices join. The pelvis is the funnel that then narrows into the ureter at the renal hilum."},
  {"t": "anat4", "f": "Trap: pyramid versus papilla.", "b": "The pyramid is the whole triangular mass of medulla; the papilla is only its apex. A question about the apex is a question about the papilla, not the pyramid."},
  {"t": "anat5", "f": "Which structures lie anterior to the right kidney?", "b": "Suprarenal gland, right colic flexure, liver and duodenum. The liver is the large one, and it is the reason the right kidney sits lower."},
  {"t": "anat5", "f": "Which structures lie anterior to the left kidney?", "b": "Suprarenal gland, left colic flexure, spleen, stomach, pancreas and jejunum. The left list is longer — pancreas and jejunum appear only on this side."},
  {"t": "anat5", "f": "Which anterior relation appears on the left but never on the right?", "b": "The pancreas, and with it the jejunum. Both are left-sided, so a relation list that puts them on the right is wrong."},
  {"t": "anat5", "f": "Which anterior relation is common to both kidneys?", "b": "The suprarenal gland and the colic flexure — right on the right, left on the left. They are the two entries that never change side."},
  {"t": "anat5", "f": "Name the muscles behind both kidneys.", "b": "Psoas major, quadratus lumborum and transversus abdominis. The same three on both sides; only the ribs differ."},
  {"t": "anat5", "f": "Name the nerves behind the kidney.", "b": "Subcostal, iliohypogastric and ilioinguinal nerves. They lie on the muscles, so they are at risk in a loin incision."},
  {"t": "anat5", "f": "Which ribs lie behind the right kidney, and which behind the left?", "b": "The 12th rib on the right; the 11th and 12th on the left. The left kidney is the one with two ribs behind it."},
  {"t": "anat5", "f": "Which structure lies behind both kidneys and above the muscles?", "b": "The diaphragm. It is the highest entry in the posterior relations, and it appears on both sides."},
  {"t": "anat5", "f": "Trap: which kidney has the duodenum in front of it, and what sits in the same place on the other side?", "b": "The right. On the left the corresponding anterior relations are the pancreas and the jejunum."},
  {"t": "anat5", "f": "Trap: the spleen is anterior to which kidney?", "b": "The left. Spleen and stomach are left-sided anterior relations; liver and duodenum are right-sided."},
  {"t": "anat6", "f": "Where do the renal arteries arise, and at what level?", "b": "Directly from the abdominal aorta at the level of L2. They enter the kidney through the hilum."},
  {"t": "anat6", "f": "Give the arterial sequence from the renal artery to the afferent arteriole.", "b": "Renal → anterior and posterior segmental → interlobar → arcuate → interlobular → afferent arterioles. Six steps, in that order."},
  {"t": "anat6", "f": "How many segments does each kidney have, and what defines them?", "b": "Five segments, each with a separate blood supply. A separate blood supply is exactly what the word segment means here."},
  {"t": "anat6", "f": "Where do the renal veins drain?", "b": "Into the inferior vena cava. Arteries come off the aorta at L2; veins go to the cava, and the left vein is the longer of the two."},
  {"t": "anat6", "f": "Where does lymph from the kidney drain?", "b": "To the para-aortic lymph nodes. Not inguinal, not pelvic — para-aortic is the answer for the kidney."},
  {"t": "anat6", "f": "Trap: segmental versus interlobar arteries.", "b": "Segmental arteries are the first branches inside the hilum and define the five segments; interlobar arteries are the next step, running between the pyramids."},
  {"t": "anat6", "f": "Trap: arcuate versus interlobular arteries.", "b": "Arcuate arteries arch at the corticomedullary junction; interlobular arteries run outward from them into the cortex. Arch first, then out."},
  {"t": "anat7", "f": "Define the ureter.", "b": "A thick muscular tube that carries urine from the kidney to the urinary bladder."},
  {"t": "anat7", "f": "Give the ureter's extent.", "b": "From the renal pelvis at the level of L1 to the postero-superior angle of the bladder."},
  {"t": "anat7", "f": "Give the ureter's length and diameter.", "b": "25–30 cm long, 3 mm in diameter. Note that the diameter is given in millimetres — it is a narrow tube carrying a lot of urine."},
  {"t": "anat7", "f": "Divide the ureter and give the length of each part.", "b": "Abdominal part, 12.5 cm, from the renal pelvis to the bifurcation of the common iliac artery; pelvic part, 12.5 cm, from there to the base of the bladder. Two equal halves."},
  {"t": "anat7", "f": "Where does the abdominal ureter end and the pelvic ureter begin?", "b": "At the bifurcation of the common iliac artery. That single landmark divides the two parts, and it is the answer to both halves of the question."},
  {"t": "anat7", "f": "What lies in front of the ureter along the lateral pelvic wall?", "b": "It passes in front of all arteries and vessels along the lateral pelvic wall. Front, not behind — that is the whole point of the sentence."},
  {"t": "anat7", "f": "In the male, what crosses in front of the ureter?", "b": "The vas deferens. In the female it is the uterine artery — the classic 'water under the bridge', with the ureter as the water."},
  {"t": "anat7", "f": "Give the three constrictions of the ureter.", "b": "Utero-pelvic, 5 cm from the hilum; at the pelvic brim where it crosses the common iliac artery; and utero-vesical, where it enters the bladder."},
  {"t": "anat7", "f": "Why do the constrictions matter?", "b": "They are the narrowest parts of the lumen, so they are where stones lodge. Three constrictions, three places a stone stops."},
  {"t": "anat7", "f": "Which constriction is 5 cm from the hilum?", "b": "The utero-pelvic one. Distance from the hilum is the only one of the three given as a measurement, so it is the one examiners ask for a number."},
  {"t": "anat7", "f": "Blood supply of the abdominal ureter.", "b": "Renal arteries, testicular or ovarian arteries, and ureteral branches from the aorta. Three sources in the abdomen, and the supply changes again at the pelvic brim."},
  {"t": "anat7", "f": "Blood supply of the pelvic ureter.", "b": "Superior and inferior vesical arteries. The change of supply at the pelvic brim mirrors the change of part."},
  {"t": "anat7", "f": "Which three arteries on the right side are related to the abdominal ureter?", "b": "Gonadal, upper right colic and ileocolic. On the left the list is gonadal, upper left colic and lower left colic — the colic branches differ by side."},
  {"t": "anat7", "f": "Trap: the ureter and the uterine artery — which is in front?", "b": "The uterine artery passes in front of the ureter. Water under the bridge: the ureter is the water, so it lies behind."},
  {"t": "anat8", "f": "Define the urinary bladder.", "b": "A muscular sac-like structure that acts as a reservoir for urine."},
  {"t": "anat8", "f": "Where does the bladder lie?", "b": "In the pelvis, above and behind the pubic bone. Above and behind — not in front of it."},
  {"t": "anat8", "f": "Give the bladder's capacity.", "b": "120–300 ml normally, and it can accommodate about 500 ml. Two numbers: the working range and the limit."},
  {"t": "anat8", "f": "What connects the apex of the bladder to the umbilicus?", "b": "The median umbilical ligament. It is the remnant of the urachus, and it is the landmark that leads you to the apex."},
  {"t": "anat8", "f": "How is the base of the bladder formed, and what continues from it?", "b": "By convergence of the fundus and the two inferolateral surfaces; it is continuous with the urethra."},
  {"t": "anat8", "f": "Name the four surfaces or parts of the bladder.", "b": "Posterior surface (base), superior surface, two inferolateral surfaces, and the neck."},
  {"t": "anat8", "f": "What lies on the superior surface of the bladder?", "b": "Ileum and sigmoid colon — and in the female, the cervix and vagina. Bowel above, genital tract behind in the female."},
  {"t": "anat8", "f": "What lies behind the bladder in the male?", "b": "The recto-vesical pouch, the seminal vesicles and the vas deferens."},
  {"t": "anat8", "f": "What lies behind the bladder in the female?", "b": "The supravaginal part of the cervix and the utero-vesical pouch."},
  {"t": "anat8", "f": "What lies on the inferolateral surfaces?", "b": "Obturator internus and levator ani. Muscles of the pelvic side wall, not viscera."},
  {"t": "anat8", "f": "What is at the neck of the bladder in each sex?", "b": "In the male, the prostate; in the female, the urogenital diaphragm."},
  {"t": "anat8", "f": "Trap: which relations differ between the sexes, and which do not?", "b": "The posterior and neck relations differ; the superior and inferolateral ones are the same. Examiners test the posterior surface precisely because it changes."},
  {"t": "anat8", "f": "Blood supply of the bladder.", "b": "Superior and inferior vesical arteries, obturator and inferior gluteal arteries, and in females the uterine and vaginal arteries."},
  {"t": "anat8", "f": "Where does vesical venous blood drain?", "b": "Into the vesical venous plexus, which drains to the internal iliac veins."},
  {"t": "anat9", "f": "Describe the internal urethral sphincter.", "b": "Present only in males, made of circular smooth fibres under autonomic control, and its function is to prevent seminal regurgitation during ejaculation."},
  {"t": "anat9", "f": "Describe the external urethral sphincter.", "b": "The same structure in both sexes, skeletal muscle, under voluntary control. It is the sphincter that can be trained."},
  {"t": "anat9", "f": "Which sphincter exists only in the male, and why?", "b": "The internal one, and its job is seminal, not urinary: it stops semen going back into the bladder. Trap: it is not there for urine."},
  {"t": "anat9", "f": "Which nerve carries sympathetic fibres to the bladder, and from which segments?", "b": "The hypogastric nerve, T12–L2. Sympathetic, and it relaxes the muscle, promoting urine retention."},
  {"t": "anat9", "f": "Which nerve carries parasympathetic fibres, and from which segments?", "b": "The pelvic nerve, S2–S4. It contracts the muscle and stimulates micturition."},
  {"t": "anat9", "f": "Which nerve supplies the external urethral sphincter?", "b": "The pudendal nerve, S2–S4, somatic, giving voluntary control. Same segments as the pelvic nerve, different function."},
  {"t": "anat9", "f": "Trap: pelvic versus pudendal nerve.", "b": "Both are S2–S4. The pelvic nerve is autonomic and empties the bladder; the pudendal is somatic and holds it shut. Same roots, opposite jobs."},
  {"t": "anat9", "f": "Fill in the effect: sympathetic to the bladder does what?", "b": "Relaxes the detrusor, promoting retention. Parasympathetic contracts it, promoting micturition — the two are always asked as a pair."},
  {"t": "anat10", "f": "Define the urethra.", "b": "A fibromuscular tube that transmits urine from the bladder."},
  {"t": "anat10", "f": "Length of the male and female urethra.", "b": "Male 15–20 cm; female 4 cm. That single contrast is why the two are described separately rather than as one tube."},
  {"t": "anat10", "f": "Name the three parts of the male urethra with their lengths.", "b": "Prostatic 3 cm, membranous 2 cm, penile (spongy) 16 cm. Three parts, three numbers, in that order."},
  {"t": "anat10", "f": "Which part of the male urethra is the widest and most dilatable?", "b": "The prostatic part. It is also the part that receives the ejaculatory and prostatic ducts."},
  {"t": "anat10", "f": "Which part of the male urethra is the shortest and narrowest?", "b": "The membranous part, 2 cm, passing through the urogenital diaphragm and surrounded by the external urethral sphincter."},
  {"t": "anat10", "f": "What are the verumontanum and colliculus seminalis?", "b": "Two names for the same elevation in the prostatic urethra, where the ejaculatory and prostatic ducts open. Same structure, two names — do not treat them as two facts."},
  {"t": "anat10", "f": "What is the fossa navicularis?", "b": "The dilated most distal part of the penile urethra. Dilated at the far end, narrow in the middle — that is the profile of the tube."},
  {"t": "anat10", "f": "Which gland surrounds the membranous urethra, and where do its ducts open?", "b": "Cowper's gland surrounds it, but its ducts open into the spongy urethra. Trap: the gland is at one level, the opening at another."},
  {"t": "anat10", "f": "Blood supply of the prostatic urethra.", "b": "The inferior vesical artery, a branch of the internal iliac."},
  {"t": "anat10", "f": "Blood supply of the membranous urethra.", "b": "The bulbourethral artery, a branch of the internal pudendal."},
  {"t": "anat10", "f": "Blood supply of the penile urethra.", "b": "Direct branches of the internal pudendal artery. Each part has its own supply, which is why the three are listed separately."},
  {"t": "anat10", "f": "Length and parts of the female urethra.", "b": "4 cm, one part, from the neck of the bladder to the vestibule of the vagina, where it lies anterior to the vaginal opening."},
  {"t": "anat10", "f": "Blood supply of the female urethra.", "b": "Inferior vesical, internal pudendal and vaginal vessels. Three sources, arteries and veins alike."},
  {"t": "anat11", "f": "From which mesoderm does the kidney develop?", "b": "Intermediate mesoderm — the nephrogenic cord. Not lateral plate, not paraxial."},
  {"t": "anat11", "f": "Name the three kidney systems in order.", "b": "Pronephric, mesonephric, metanephric — developing from cranial to caudal. Three systems, one direction."},
  {"t": "anat11", "f": "When and where does the pronephric kidney appear?", "b": "Begins in the 4th week, in the cervical region, formed of a pronephric duct and pronephric tubules. Both degenerate, so it never functions in humans."},
  {"t": "anat11", "f": "What is the mesonephric kidney, and what does its duct give rise to?", "b": "The filtrating system of the first trimester, in the thoraco-lumbar region; its duct gives rise to the ureteric bud."},
  {"t": "anat11", "f": "What happens to the mesonephric duct and tubules in each sex?", "b": "They degenerate in the female; in the male the duct shares in forming the epididymis, vas deferens, seminal vesicles and ejaculatory duct."},
  {"t": "anat11", "f": "Which structure forms the collecting system, and which forms the excretory system?", "b": "The ureteric bud forms the collecting system; the metanephric blastema forms the excretory system. Bud collects, blastema filters."},
  {"t": "anat11", "f": "Where does the permanent kidney form, and what happens to it?", "b": "In the sacral region of the cord; it then ascends from the pelvis to its position in the abdomen."},
  {"t": "anat11", "f": "Trap: ureteric bud versus metanephric blastema.", "b": "The bud is the collecting side — calyces, pelvis, ureter; the blastema is the filtering side — the nephrons. Swapping them is the classic error."},
  {"t": "anat11", "f": "What is a horseshoe kidney?", "b": "The two kidneys fused together into a single arched kidney."},
  {"t": "anat11", "f": "What is a pelvic kidney, and what causes it?", "b": "A kidney that stays in the pelvis: failure of ascent."},
  {"t": "anat11", "f": "Name the renal anomalies listed: fusion, ascent, cysts, absence, size.", "b": "Horseshoe kidney (fusion), pelvic kidney (failed ascent), polycystic or multicystic disease, renal agenesis, renal hypoplasia."},
  {"t": "anat11", "f": "Name the ureteric anomalies listed.", "b": "Duplicated ureter, ureteropelvic junction obstruction, ureterovesical junction obstruction or ureterocele, vesicoureteral reflux, megaureter."},
  {"t": "anat11", "f": "Trap: ureteropelvic versus ureterovesical obstruction.", "b": "Ureteropelvic is a blockage where the kidney meets the ureter; ureterovesical is where the ureter meets the bladder. Top versus bottom of the same tube."},
  {"t": "anat12", "f": "From what does the bladder develop?", "b": "From the cloaca, the caudal part of the hindgut — specifically from the upper part of the urogenital sinus."},
  {"t": "anat12", "f": "What divides the cloaca, and into what?", "b": "The uro-rectal septum divides it into the urogenital sinus anteriorly and the anal canal posteriorly."},
  {"t": "anat12", "f": "Name the three parts of the urogenital sinus and what each forms.", "b": "Upper part forms the bladder; pelvic part forms the entire urethra and some reproductive tract in the female, and the prostatic and membranous urethra in the male; phallic part forms part of the female reproductive tract and the spongy urethra in the male."},
  {"t": "anat12", "f": "What is the urachus, and what does it become?", "b": "The obliterated remnant of the allantois, becoming a fibrous cord. In the adult its remnant is the median umbilical ligament."},
  {"t": "anat12", "f": "What connects the apex of the bladder to the umbilicus in the adult?", "b": "The median umbilical ligament, the remnant of the urachus. Same structure, two names across development."},
  {"t": "anat12", "f": "How is the trigone of the bladder formed?", "b": "The bladder absorbs the caudal parts of the mesonephric ducts, and that becomes the trigone."},
  {"t": "anat12", "f": "Where do the ureters enter the bladder, and why there?", "b": "At the base of the trigone, because they formed as outgrowths of the mesonephric ducts."},
  {"t": "anat12", "f": "Trap: anterior versus posterior part of the divided cloaca.", "b": "Urogenital sinus is anterior, anal canal is posterior. Reversing them reverses the whole development of the lower tract."},
  {"t": "anat12", "f": "What is hypospadias?", "b": "The urethral meatus on the ventral aspect of the shaft of the penis."},
  {"t": "anat12", "f": "What is epispadias?", "b": "The urethral meatus on the dorsal aspect of the shaft of the penis. Hypo is below, epi is above — that is the whole difference."},
  {"t": "anat12", "f": "Name the congenital anomalies of the urethra.", "b": "Hypospadias, epispadias, meatal stenosis, congenital urethral stricture."},
  {"t": "anat12", "f": "What is bladder exstrophy, and what causes it?", "b": "Protrusion of the bladder through the abdominal wall, due to failure of abdominal wall closure."},
  {"t": "anat12", "f": "Trap: hypospadias versus epispadias.", "b": "Ventral versus dorsal. One word changes the side, and the two are always examined together to see whether you know which is which."},
];

const NOTES_HISTO = [
{id:'histo1', t:'Urinary system: general', en:'Urinary system: general', blocks:[
 {h:'Components', li:[
  'كليتان، حالبان، مثانة، وإحليل — والوظيفة الأساسية إخراج البول.',
  'الكلية عضو <b>حشوي</b> <span class="en">(parenchymatous)</span> = سدى + حشوة.'
 ]},
 {h:'Stroma', li:[
  '<b>محفظة</b> من نسيج ضام كثيف ليفي، ويحيط بها <b>دهن حول الكلوي</b>.',
  '<b>النسيج البيني الكلوي</b> <span class="en">(renal interstitium)</span>: نسيج ضام رقيق داخل الحشوة.'
 ]},
 {h:'Parenchyma', li:[
  'يقسمها النسيج الضام إلى <b>فصوص</b> و<b>فصيصات</b>.',
  'الفص <span class="en">(lobe)</span> = هرم لبّي + القشرة التي فوقه.',
  'الفصيص <span class="en">(lobule)</span> = شعاع لبّي + القشرة المحيطة به.'
 ]}
], pearls:['الوحدة الوظيفية = uriniferous tubule = نيفرون + قناة جامعة.','الفص = هرم + قشرة؛ الفصيص = شعاع + قشرة.']},

{id:'histo2', t:'Uriniferous tubule', en:'Uriniferous tubule', blocks:[
 {h:'Definition', li:[
  'الوحدة التركيبية والوظيفية للكلية هي <b>الأنبوب البولي</b> <span class="en">(uriniferous tubule)</span> = <b>نيفرون + قناة جامعة</b>.',
  'أجزاء النيفرون: الجسم الكلوي، العنق، النبيب القريب (ملتوٍ ومستقيم)، حلقة هنلي، النبيب البعيد (مستقيم وملتوٍ).'
 ]},
 {h:'Distribution of the parts', li:[
  '<b>القشرة</b>: أجسام كلوية + الأجزاء الملتوية من النبيبين القريب والبعيد.',
  '<b>الأشعة اللبّية</b>: الأجزاء المستقيمة من النبيبين + القنوات الجامعة.',
  '<b>اللب</b>: الأجزاء المستقيمة + حلقة هنلي + القنوات الجامعة.'
 ]},
 {h:'Why it gets asked', li:[
  'أي سؤال «أين تجد...؟» يُحل بتقسيم القشرة/الأشعة/اللب.',
  'القناة الجامعة تُذكر مع النيفرون لكنها تنشأ من برعم الحالب.'
 ]}
], pearls:['القشرة = أجسام + ملتويات.','الأشعة = مستقيمات + قنوات جامعة.']},

{id:'histo3', t:'Renal corpuscle', en:'Renal corpuscle', blocks:[
 {h:'Description', li:[
  'الجزء المتوسع الأول من النيفرون، وهو موقع <b>الترشيح الفائق</b>.',
  'يتكوّن من <b>محفظة بومان</b> + <b>الكبيبة</b>، وله قطب وعائي وقطب بولي.',
  'بالفحص الضوئي: أكبر تركيب في القشرة، قطره يصل إلى <b>200 ميكرومتر</b>، ويظهر بجدار مزدوج يحيط بفراغ.'
 ]},
 {h:'Bowman capsule', li:[
  'كيس ظهاري مزدوج الجدار على شكل كوب.',
  'الطبقة <b>الجدارية</b>: ظهارة حرشفية بسيطة.',
  'الطبقة <b>الحشوية</b>: تنغمس بين الشعيرات وتتكوّن من <b>podocytes</b>.',
  'بين الطبقتين: <b>الفراغ الكبسولي/البولي</b> <span class="en">(Bowman\'s space)</span>.'
 ]},
 {h:'The glomerulus', li:[
  'ضفيرة شعيرات بين الشريان <b>الوارد والصادر</b>.',
  'الشريان <b>الوارد أوسع</b> ليخلق فرق ضغط — القوة الدافعة للترشيح.',
  'تدعمها مسراقية داخل كبيبية: خلايا مسراقية + مادة بينية.'
 ]}
], pearls:['قطر الجسم الكلوي حتى 200 µm.','الوارد أوسع من الصادر = فرق ضغط.']},

{id:'histo4', t:'Podocytes', en:'Podocytes', blocks:[
 {h:'Shape', li:[
  'خلايا ظهارية معدّلة، <b>نجمية</b> <span class="en">(stellate)</span>، تلف الشعيرات.',
  '<b>أذرع أولية</b> بعيدة عن الشعيرات، وبينها وبين الشعيرات <b>فراغات تحت القدم</b> <span class="en">(subpodocytic spaces)</span> يمر فيها الرشيح.',
  '<b>أذرع ثانوية</b> (أقدام/pedicles) تلامس الشعيرات وتزيد مساحة الترشيح.',
  'بين الأقدام <b>شقوق ترشيح</b> عرضها <b>25 نانومتر</b>.'
 ]},
 {h:'On electron microscopy', li:[
  'جسم الخلية: rER، ريبوسومات حرة، جهاز جولجي، ميتوكوندريا، ليسوسومات، حويصلات، وأكتين وميوسين.',
  'النواة مطوية، والأقدام بها أنيبيبات دقيقة وخيوط دقيقة.'
 ]},
 {h:'The three functions', li:[
  '1) تكوين <b>حاجز الترشيح</b> الكبيبي.',
  '2) <b>انقباضية</b> تتحكم في التدفق الكبيبي.',
  '3) <b>بلعمية</b> تحتجز الجزيئات الكبيرة.'
 ]}
], pearls:['شقوق الترشيح 25 نانومتر.','podocyte = حاجز + انقباض + بلعمة.']},

{id:'histo5', t:'Capillaries & GBM', en:'Capillaries & GBM', blocks:[
 {h:'Capillaries', li:[
  '<b>مثقّبة</b> <span class="en">(fenestrated)</span>: الثقوب <b>60–100 نانومتر</b>.',
  '<b>بلا أغشية حاجبة</b> على الثقوب — لتسهيل الترشيح.',
  'الثقوب تحجز خلايا الدم فقط.'
 ]},
 {h:'Glomerular basement membrane (GBM)', li:[
  'سميك غير معتاد: <b>240–340 نانومتر</b>، أي <b>ثلاثة أضعاف</b> أي غشاء قاعدي آخر في الجسم.',
  'ينتج من اندماج الغشاء القاعدي للشعيرات مع الغشاء القاعدي للـpodocytes.',
  '<b>الطبقة المستمرة الوحيدة</b> في الحاجز الترشيحي.',
  'ثلاث طبقات: <b>lamina densa</b> كثيفة الإلكترونات في الوسط، و<b>lamina rara interna</b> ناحية الشعيرات، و<b>lamina rara externa</b> ناحية الـpodocytes.'
 ]}
], pearls:['ثقوب 60–100 نانومتر بلا حاجز.','GBM 240–340 نانومتر، 3 أضعاف.','لامينا دنسا في الوسط.']},

{id:'histo6', t:'Mesangium & filtration barrier', en:'Mesangium & filtration barrier', blocks:[
 {h:'Intraglomerular mesangium', li:[
  'يدعم الكبيبة: مادة بينية + <b>خلايا مسراقية داخلية</b>.',
  'الخلايا نجمية تشبه الأرومات الليفية، بين الشعيرات.',
  'وظائفها: <b>دعم، انقباض، بلعمة</b>.'
 ]},
 {h:'Filtration barrier: three components', li:[
  '1) <b>شعيرات مثقّبة بلا أغشية</b> — تحتجز خلايا الدم.',
  '2) <b>الغشاء القاعدي الكبيبي</b> — الحاجز <b>الفيزيائي</b> الوحيد المستمر + حاجز <b>شحني سالب</b> يطرد بروتينات البلازما.',
  '3) <b>غشاء شقوق الترشيح</b> بين أقدام الـpodocytes.'
 ]},
 {h:'A detail that gets asked', li:[
  'الـpodocytes والخلايا المسراقية <b>تشارك</b> في الحاجز بنشاطها البلعمي.',
  'ترتيب العبور: بطانة ← غشاء قاعدي ← شقوق ← فراغ بومان.'
 ]}
], pearls:['GBM = الحاجز الفيزيائي الوحيد + الشحنة السالبة.','3 مكونات فقط.']},

{id:'histo7', t:'Proximal tubule', en:'Proximal tubule', blocks:[
 {h:'On light microscopy', li:[
  'امتداد للجسم الكلوي عند <b>القطب البولي</b>، وهو <b>أكثر الأنابيب</b> في القشرة وأطولها وأكثرها التفافاً.',
  'القطر <b>40–50 ميكرومتر</b>، الظهارة مكعبة بسيطة، عدد الخلايا في المقطع <b>3–5</b>.',
  'خلايا كبيرة بحدود <b>غير واضحة</b>، واللمعة <b>ضيقة</b>.',
  'السيتوبلازم <b>حمضي وحبيبي</b>، السطح القمي به <b>فرشاة</b>، والقاعدة بها <b>خطوط حمضية</b>، والنواة كبيرة مستديرة مركزية حويصلية.'
 ]},
 {h:'On electron microscopy', li:[
  'الفرشاة: ميكروفيللي مغطاة بالجليكوكاليكس.',
  'الحدود غير الواضحة: <b>تداخلات جانبية</b> + وصلات ثلاثية قمية.',
  'الخطوط القاعدية: <b>انثناءات قاعدية</b> بها ميتوكوندريا طولية — علامة خلايا نقل الأيونات والماء.',
  'حويصلات بلعمية وارتشافية + ليسوسومات + جولجي فوق النواة.',
  'محيطة بشعيرات حول أنبوبية.'
 ]}
], pearls:['PCT: 40–50 µm، 3–5 خلايا، فرشاة، حمضي، لمعة ضيقة.','انثناءات قاعدية + ميتوكوندريا = نقل أيونات.']},

{id:'histo8', t:'Distal tubule', en:'Distal tubule', blocks:[
 {h:'Light microscopy', li:[
  '<b>أقصر وأقل التفافاً</b> من PCT ← أقسام أقل في القشرة.',
  'القطر <b>20–50 ميكرومتر</b>، مكعبي بسيط، <b>5–8 خلايا</b> في المقطع.',
  'الخلايا أصغر وأكثر تسطحاً، واللمعة <b>أوسع</b>.',
  'أقل حمضية، <b>بلا فرشاة وبلا خطوط قاعدية</b>، والحدود <b>واضحة</b>.'
 ]},
 {h:'Electron microscopy', li:[
  'خلايا نقل أيونات لكن بعلامات <b>أقل وضوحاً</b>: ميكروفيللي أقل، انثناءات قاعدية أقل وميتوكوندريا أقل، وتداخلات جانبية أقل.',
  'وصلات ثلاثية بين الخلايا، وحويصلات قليلة.'
 ]},
 {h:'Quick comparison', li:[
  'PCT: خلايا عالية + فرشاة + حمضي + لمعة ضيقة.',
  'DCT: خلايا أقل + بلا فرشاة + حدود واضحة + لمعة أوسع.'
 ]}
], pearls:['DCT: 20–50 µm، 5–8 خلايا، بلا فرشاة.','الحدود واضحة = DCT.']},

{id:'histo9', t:'Juxtaglomerular apparatus', en:'Juxtaglomerular apparatus', blocks:[
 {h:'Structure', li:[
  'عندما يلامس النبيب البعيد القطب الوعائي لنفس النيفرون تحدث تعديلات تُكوّن الـJGA.',
  'وظيفته: التحكم في ضغط الدم الكبيبي والشرياني عبر <b>الرينين</b>، والتنظيم الذاتي لـGFR.'
 ]},
 {h:'The three components', li:[
  '<b>1) خلايا JG</b>: عضلية ملساء معدّلة في الطبقة الوسطى للشريان <b>الوارد</b>؛ مستديرة ومليئة بحبيبات حمضية (رينين). بالإلكتروني: علامات خلية إفراز بروتيني. تعمل <b>مستقبلات ضغط</b> وتفرز الرينين عند انخفاض الضغط.',
  '<b>2) macula densa</b>: خلايا النبيب البعيد الملامسة للقطب الوعائي؛ عمودية طويلة متقاربة النوى، وغشاؤها القاعدي <b>يختفي</b>. تعمل <b>كيميائية/أسمولية</b> وتطلق إشارات تُقلّص الشريان الوارد عند زيادة الأيونات.',
  '<b>3) خلايا lacis</b> (مسراقية خارج كبيبية): تشغل المثلث بين الوارد والصادر والنبيب البعيد؛ <b>دعم</b> + بلعمة + انقباض.'
 ]}
], pearls:['JG = رينين + مستقبلات ضغط.','macula densa = كيميائية، غشاؤها القاعدي يختفي.','lacis = دعم ونقل إشارة.']},

{id:'histo10', t:'Loop of Henle', en:'Loop of Henle', blocks:[
 {h:'Sections', li:[
  'حلقة على شكل U بين النبيبين: <b>نازل سميك، نازل رقيق، صاعد رقيق، صاعد سميك</b>.',
  'القطع <b>السميكة</b>: مكعبي بسيط. والقطع <b>الرقيقة</b>: حرشفي بسيط، قطرها <b>15 ميكرومتر</b>.'
 ]},
 {h:'Thin limb or capillary: how to tell', li:[
  '1) لمعة <b>مستديرة منتظمة</b>.',
  '2) نوى <b>بارزة</b> للظهارة.',
  '3) <b>غياب كريات الدم الحمراء</b> داخل اللمعة.'
 ]},
 {h:'The two nephron types', li:[
  '<b>قشرية (85%)</b>: أجسامها عالية في القشرة، حلقة قصيرة <b>بلا قطع صاعد رقيق</b>.',
  '<b>مجاورة للنخاع (15%)</b>: عند الحد القشري اللبي، حلقة طويلة تنزل عميقاً، ولها الدور الأساسي في <b>فرط أسمولالية النخاع</b> بآلية التيار المعاكس.',
  'وظيفة الحلقة: الحفاظ على فرط أسمولالية النسيج البيني للنخاع ← تركيز البول.'
 ]}
], pearls:['رقيقة 15 µm، سميكة مكعبي.','قشرية 85% بلا صاعد رقيق؛ مجاورة للنخاع 15%.']},

{id:'histo11', t:'Collecting tubules', en:'Collecting tubules', blocks:[
 {h:'Description', li:[
  'أنابيب طويلة <b>40–200 ميكرومتر</b>، مكعبي بسيط.',
  'خلايا <b>فاتحة</b> بحدود <b>واضحة جداً</b>.',
  'توجد أساساً في اللب أو في الأشعة اللبّية.'
 ]},
 {h:'Function', li:[
  'تشارك في إعادة امتصاص الماء وتركيز البول وتوازن الحمض-القاعدة.',
  'تحت تحكم <b>ADH</b>.',
  'الجدار في المقطع: مخاطية (ظهارة انتقالية + نسيج ضام أسفلها = الصفيحة المخصوصة)، عضلية، وغلالة خارجية (تُسمى مصلية إذا غطاها البريتوان).'
 ]},
 {h:'Exam point', li:[
  'الخلايا الفاتحة بحدود واضحة = القناة الجامعة (وليست PCT).',
  'أكبر قطر بين الأنابيب: 40–200 µm.'
 ]}
], pearls:['40–200 µm، خلايا فاتحة، حدود واضحة.','تحت تحكم ADH.']},

{id:'histo12', t:'Ureter, bladder, urothelium', en:'Ureter, bladder, urothelium', blocks:[
 {h:'Ureter', li:[
  'لمعة <b>ضيقة بشكل نجمة</b>.',
  'مخاطية مطوية بظهارة <b>انتقالية</b> + صفيحة مخصوصة.',
  'عضلية: طولية داخلية وخارجية و<b>دائرية وسطى</b>، ومعظمه مغطى بمصلية.'
 ]},
 {h:'Bladder', li:[
  'لمعة <b>أوسع</b> ومخاطية شديدة التطوي (طيات أولية وثانوية).',
  'عضلية سميكة بألياف طولية ودائرية متداخلة.',
  '<b>القاع فقط</b> مغطى بمصلية، والباقي غلالة خارجية.'
 ]},
 {h:'Transitional epithelium (urothelium)', li:[
  'ظهارة مطاطة مطبقة تبطن المسالك البولية.',
  'في المثانة الفارغة <b>5–6 صفوف</b>: قاعدة مكعبة/عمودية منخفضة، صفوف وسطى متعددة الأوجه، وسطح بصف واحد من <b>الخلايا القبيبية/المظلية</b> <span class="en">(umbrella)</span> بنواة حويصلية كبيرة وقد تكون ثنائية النواة.',
  'في المثانة الممتدة تنخفض إلى <b>3–4 صفوف</b> بانزلاق الخلايا وتتسطح السطحية.',
  'بالإلكتروني: صفائح <b>cuticle</b> سمكها <b>12 نانومتر</b> + جليكوكاليكس، وحويصلات مغزلية احتياطية تُضاف عند التمدد، ووصلات تمنع تسرب البول بين الخلايا.'
 ]}
], pearls:['حالب: لمعة نجمة، دائرية وسطى.','مثانة: مصلية على القاع فقط.','Urothelium: 5–6 صفوف ← 3–4 عند التمدد، صفائح 12 نانومتر.']}
];

const CARD_HISTO = [
C('histo1','الفص والفصيص','الفص = هرم + قشرة؛ الفصيص = شعاع لبّي + قشرة'),
C('histo2','الوحدة الوظيفية للكلية','uriniferous tubule = نيفرون + قناة جامعة'),
C('histo2','محتوى الأشعة اللبّية','أجزاء مستقيمة من النبيبين + قنوات جامعة'),
C('histo3','قطر الجسم الكلوي','حتى 200 ميكرومتر'),
C('histo3','لماذا الوارد أوسع؟','فرق ضغط يدفع الترشيح'),
C('histo4','شقوق الترشيح','25 نانومتر بين أقدام الـpodocytes'),
C('histo4','وظائف الـpodocytes','حاجز ترشيح + انقباض + بلعمة'),
C('histo5','ثقوب الشعيرات الكبيبية','60–100 نانومتر بلا أغشية'),
C('histo5','سُمك GBM','240–340 نانومتر = 3 أضعاف'),
C('histo6','مكونات الحاجز الترشيحي','بطانة مثقبة + GBM + غشاء شقوق'),
C('histo7','PCT بالأرقام','40–50 µm، 3–5 خلايا، فرشاة، حمضي'),
C('histo8','DCT بالأرقام','20–50 µm، 5–8 خلايا، بلا فرشاة، حدود واضحة'),
C('histo9','مكونات JGA','خلايا JG + macula densa + خلايا lacis'),
C('histo10','أنواع النيفرونات','قشرية 85% قصيرة؛ مجاورة للنخاع 15% طويلة'),
C('histo11','القناة الجامعة','40–200 µm، خلايا فاتحة، ADH'),
C('histo12','الظهارة الانتقالية','5–6 صفوف ← 3–4 عند التمدد، صفائح 12 نانومتر'),
C('histo12','مصلية المثانة','على القاع فقط')
];

const NOTES_PHYSIO = [];

const CARD_PHYSIO = [
C('physio1','Tubular load','GFR × تركيز المادة في البلازما'),
C('physio1','TmG والعتبة','TmG 375 مجم/دقيقة، العتبة 180 مجم/دل'),
C('physio1','لماذا العتبة أقل من TmG','تفاوت سعة النيفرونات (splay)'),
C('physio2','امتصاص الماء في النازل الرقيق','~20% من الماء المرشَّح'),
C('physio2','الصاعد الرقيق','غير نفّاذ للماء + NaCl سلبياً + يوريا تدخل'),
C('physio2','الصاعد السميك','25% من Na/K/Cl بنقل نشط، لا ماء'),
C('physio2','أسمولية قمة الحلقة','1200–1400 mOsm/L'),
C('physio3','المضاعف والمبادل','الحلقة = multiplier، vasa recta = exchanger'),
C('physio3','أهم سبب لفرط أسمولالية النخاع','النقل النشط في الصاعد السميك'),
C('physio4','قاع vasa recta','أسمولية = النسيج البيني (~1200)'),
C('physio4','Washout','زيادة تدفق vasa recta تُغسل المذاب'),
C('physio5','النبيب البعيد المبكر','5% من Na/Cl/K، diluting segment'),
C('physio6','Principal cells','Na داخل، K خارج، ألدوستيرون'),
C('physio6','Intercalated cells','H+ بـH-ATPase + بيكربونات وبوتاسيوم داخل'),
C('physio6','نفاذية اليوريا في القناة القشرية','غير نفّاذة تماماً'),
C('physio7','القناة النخاعية','ADH للماء + Na نشط + يوريا بناقلات'),
C('physio7','إعادة تدوير اليوريا','عودة اليوريا من النخاع للحلقة لمنع غسلها'),
C('physio8','شرطا التركيز','ADH عالٍ + نخاع فرط أسمولي'),
C('physio8','أقصى تخفيف','50–150 mOsm/L، حتى 10% من GFR'),
C('physio9','Glomerulotubular balance','داخلية، بارزة في PCT'),
C('physio9','Angiotensin II','أقوى ممسك للصوديوم بثلاث آليات'),
C('physio9','ADH والـAQP','AQP-2 قمي، AQP-3/4 قاعدي'),
C('physio9','PTH','Ca وMg أعلى، فوسفات أقل')
];

/* PHYSIOLOGY · English bank, from his physiology files. */
const NOTES_PATHO = [
{id:'pathoL2', t:'Rapidly progressive GN', en:'Rapidly progressive (crescentic) GN', blocks:[
 {h:'The name and the mark', li:[
  'الـ<b>RPGN</b> أو <b>Crescentic GN</b>: أقل شيوعًا من الـADPGN لكن أخطر منه.',
  'علامته المميزة: <b>هلال (crescent)</b> في <b>أكثر من 50%</b> من الكبيبات.',
  'سير المرض: تدهور سريع في وظائف الكلية ← <b>ARF</b> في أسابيع أو شهور.'
 ]},
 {h:'What the crescent is made of', li:[
  'تكاثر <b>الخلايا الظهارية الجدارية</b> لمحفظة بومان + <b>monocytes</b> + <b>fibrin</b>.',
  'مع thrombosis ونزف وتنخّر في جدار الشعيرات الكبيبية.'
 ]},
 {h:'The three types', li:[
  '1) <b>Anti-GBM</b> (نوع II hypersensitivity) — مثال Goodpasture.',
  '2) <b>Immune complex</b> mediated — مثال PSGN وSLE.',
  '3) <b>Pauci-immune</b> — ترسبات قليلة أو معدومة، مثال ANCA.'
 ]},
 {h:'Immunofluorescence', li:[
  'Goodpasture: <b>linear</b> IgG وC3 على طول الـGBM.',
  'النوع المناعي: <b>granular</b> "lumpy-bumpy".'
 ]}
], pearls:['أكثر من 50% هلال = RPGN.','هلال = جدارية + monocytes + fibrin.','ثلاثة أنواع: anti-GBM، immune complex، pauci-immune.']},

{id:'patho1', t:'Kidney structure', en:'Kidney structure', blocks:[
 {h:'Layers', li:[
  'ثلاث طبقات من الخارج للداخل: <b>المحفظة</b>، ثم <b>القشرة</b>، ثم <b>اللب</b> بأهرامه الكلوية.',
  'الأهرام تصب في <b>الكؤوس الصغيرة</b> ← <b>الكؤوس الكبيرة</b> ← <b>حوض الكلية</b>.',
  'السرة <span class="en">(hilum)</span>: مدخل الشريان الكلوي والوريد والحالب.'
 ]},
 {h:'An important classification', li:[
  'مرض <b>الحوض والكؤوس</b> يُصنّف كفئة مستقلة: <b>pelvi-caliceal system disease</b>.',
  'هذا التصنيف يفسّر لماذا تُفصل أورام الحوض عن أمراض الكبيبة في الأسئلة.'
 ]}
], pearls:['محفظة ← قشرة ← لب (أهرام).','حليمة ← كأس صغير ← كبير ← حوض.','pelvi-caliceal disease فئة مستقلة.']},

{id:'patho2', t:'Glomerulus & barrier', en:'Glomerulus & barrier', blocks:[
 {h:'The glomerulus', li:[
  'الوحدة الوظيفية، تقع في <b>القشرة</b>.',
  'الدم يدخل بـ<b>الشريان الوارد</b> ويخرج بـ<b>الصادر</b> عبر ضفيرة شعيرات يحدث فيها الترشيح.'
 ]},
 {h:'Barrier layers in order', li:[
  '1) <b>البطانة</b>: مثقّبة <span class="en">(fenestrated)</span> — أول مصفاة.',
  '2) <b>الغشاء القاعدي</b> <span class="en">(GBM)</span>: الطبقة الوسطى.',
  '3) <b>الـpodocytes</b>: أقدام تحيط بالشعيرات.',
  '4) <b>فراغ بومان</b>: يخرج منه الرشيح.'
 ]},
 {h:'Mesangium', li:[
  'خلايا مسراقية بين الحلقات: <b>دعم، عوامل نمو، ودور بلعمي</b>.',
  'طبقات الحاجز هي التي تحدّد <b>أين يمكن أن يستقر المعقّد المناعي</b>.'
 ]}
], pearls:['بطانة ← GBM ← podocytes ← فراغ بومان.','المسراق دعم + عوامل نمو + بلعمة.']},

{id:'patho3', t:'Where complexes lodge', en:'Where complexes lodge', blocks:[
 {h:'The three sites', li:[
  '<b>تحت البطانة</b> <span class="en">(sub-endothelial)</span>: بين البطانة وGBM — يثير التهاباً ← صورة <b>نفريتية</b>.',
  '<b>تحت الظهارة</b> <span class="en">(sub-epithelial)</span>: بين GBM والـpodocytes — تظهر كـ<b>humps</b> بالميكروسكوب الإلكتروني.',
  '<b>داخل الغشاء</b> <span class="en">(intramembranous)</span>: داخل الغشاء القاعدي نفسه.'
 ]},
 {h:'Which test shows what', li:[
  '<b>الميكروسكوب الإلكتروني</b> يحدد <b>الموقع</b>؛ والميكروسكوب الضوئي <b>لا يستطيع</b>.',
  '<b>التألق المناعي</b> <span class="en">(IF)</span> يحدد <b>نوع الجسم المضاد والنمط</b>.'
 ]}
], pearls:['EM يحدد الموقع، IF يحدد النوع والنمط.','تحت البطانة = نفريتي؛ تحت الظهارة = humps.']},

{id:'patho4', t:'Classifying renal disease', en:'Classifying renal disease', blocks:[
 {h:'Four groups', li:[
  '<b>Glomerulonephritis</b>: يصيب الكبيبات — الأهم في الامتحان.',
  '<b>Tubulointerstitial</b>: الأنابيب وأكثرها في اللب — أقل سؤالاً.',
  '<b>Pelvi-caliceal & ureter</b>: الحوض والكؤوس والحالب.',
  '<b>Bladder</b>: المثانة.'
 ]},
 {h:'Two origins of glomerulonephritis', li:[
  '<b>أولي</b> <span class="en">(primary)</span>: يبدأ في الكلية، غالباً بتكوين معقّدات مناعية.',
  '<b>ثانوي</b> <span class="en">(secondary)</span>: الكلية مصابة ضمن مرض جهازي، وأشهرهما <b>السكري</b> و<b>SLE</b>.'
 ]},
 {h:'The fact that decides prognosis', li:[
  '<b>الكبيبات لا تتجدد</b>: بعد التلف تتليف ويُفقد النيفرون.',
  'لذلك التليف <b>دائم</b>، والأسئلة تركّز على الالتهاب والأورام.'
 ]}
], pearls:['4 مجموعات: كبيبي، أنبوبي بيني، حوض/حالب، مثانة.','أولي vs ثانوي (سكري وSLE).','الكبيبة لا تتجدد.']},

{id:'patho5', t:'LM, EM and IF', en:'LM, EM and IF', blocks:[
 {h:'The specimen', li:[
  'الفحص العياني محدود في أمراض الكلية الطبية؛ التشخيص من <b>خزعة إبرية</b>.',
  'الفحص العياني يهم في <b>الأورام</b> حيث يُستأصل العضو كاملاً.'
 ]},
 {h:'The three', li:[
  '<b>الضوئي</b>: فرط الخلوية، الارتشاح الالتهابي، التليف.',
  '<b>الإلكتروني</b>: الموقع الدقيق للترسبات.',
  '<b>التألق المناعي</b>: نوع الجسم المضاد (IgG, IgM) والنمط.'
 ]},
 {h:'The two fluorescence patterns', li:[
  '<b>حُبيبي</b> <span class="en">(granular)</span>: نقاط خضراء متناثرة — الأشيع في أمراض المعقّدات المناعية.',
  '<b>خطي</b> <span class="en">(linear)</span>: خط متصل على GBM — <b>Goodpasture</b>.'
 ]}
], pearls:['خزعة إبرية للتشخيص.','Granular = معقّدات؛ Linear = anti-GBM.']},

{id:'patho6', t:'Nephrotic syndrome', en:'Nephrotic syndrome', blocks:[
 {h:'The five features', li:[
  '<b>وذمة</b> معمّمة، حول العين صباحاً.',
  '<b>بروتينية</b> غزيرة، ألبومين أساساً.',
  '<b>نقص ألبومين الدم</b> <span class="en">(hypoalbuminaemia)</span>.',
  '<b>فرط دهون الدم</b> <span class="en">(hyperlipidaemia)</span>.',
  '<b>دهون في البول</b> <span class="en">(lipiduria)</span>.'
 ]},
 {h:'The logic', li:[
  'فقد الألبومين من الكبيبة هو الحدث الأول، والأربعة الباقية تتبعه.',
  'وذمة <b>حول العين صباحاً</b> هي التي تفرّقها عن وذمة القلب أو الكبد.'
 ]}
], pearls:['بروتين + ألبومين منخفض + وذمة + دهون دم + دهون بول.','وذمة حول العين صباحاً.']},

{id:'patho7', t:'Nephrotic oedema', en:'Nephrotic oedema', blocks:[
 {h:'The sequence', li:[
  '1) <b>تلف الحاجز</b> ← تسرّب.',
  '2) <b>فقد الألبومين</b> ← نقص الضغط الأسموزي.',
  '3) <b>وذمة</b>: الماء يترك الأوعية للأنسجة، وحول العين أولاً.',
  '4) <b>تنشيط RAAS</b>: رينين وأنجيوتنسين II وألدوستيرون ← احتباس ملح وماء.'
 ]},
 {h:'The closed loop', li:[
  'السائل المحتجز <b>يزيد الوذمة</b>، فتعود الحلقة لنفسها.',
  'هذا يفسّر لماذا لا تتحسّن الوذمة تلقائياً بل تزداد.'
 ]},
 {h:'The lipid branch', li:[
  'الكبد يعوّض فيصنع مزيداً من البروتينات الدهنية ← <b>فرط دهون الدم</b> و<b>دهون البول</b>.'
 ]}
], pearls:['حاجز ← ألبومين ← أسموزية ← وذمة ← RAAS ← وذمة أكثر.','الدهون فرع مستقل من الكبد.']},

{id:'patho8', t:'Nephritic syndrome', en:'Nephritic syndrome', blocks:[
 {h:'The features', li:[
  '<b>بيلة دموية</b>: بول دخاني أو بلون الكولا.',
  '<b>ارتفاع ضغط الدم</b>.',
  '<b>قلة البول</b> <span class="en">(oliguria)</span>.',
  '<b>يوريميا</b>: ارتفاع اليوريا والكرياتينين.'
 ]},
 {h:'Note', li:[
  'الوذمة موجودة لكنها <b>خفيفة</b> — ليست العنصر المميّز.',
  'البداية <b>التهاب</b> في جدار الشعيرة، ولهذا يصل الدم (لا البروتين فقط) للبول.'
 ]}
], pearls:['دم + ضغط + قلة بول + يوريميا.','البول الدخاني هو التوقيع.']},

{id:'patho9', t:'Mechanism of nephritic', en:'Mechanism of nephritic', blocks:[
 {h:'The tubular sequence', li:[
  '1) <b>تلف الشعيرة</b>: الالتهاب يفتح الجدار.',
  '2) <b>تسرّب</b> كريات حمراء وألبومين للأنبوب.',
  '3) <b>تكوّن الأسطوانات</b> <span class="en">(casts)</span>.',
  '4) <b>انسداد الأنابيب</b>: البول لا يمر.',
  '5) <b>قلة البول</b>.',
  '6) <b>يوريميا</b>: ارتفاع اليوريا والكرياتينين.'
 ]},
 {h:'The pressure sequence', li:[
  'نقص GFR ← تنشيط RAAS ← تقليص الشرايين بأنجيوتنسين II + احتباس ملح وماء ← زيادة حجم الدم ← <b>ارتفاع الضغط</b>.'
 ]}
], pearls:['الأسطوانة = الطوبة التي تسدّ الأنبوب.','انسداد ← قلة بول ← يوريميا.']},

{id:'patho10', t:'Nephrotic vs nephritic', en:'Nephrotic vs nephritic', blocks:[
 {h:'Comparison table', li:[
  '<b>العلامة الأساسية</b>: بروتين &gt;3.5 جم/يوم مقابل بول دخاني/بيلة دموية.',
  '<b>الوذمة</b>: شديدة معمّمة حول العين مقابل خفيفة إلى متوسطة.',
  '<b>ضغط الدم</b>: طبيعي غالباً مقابل مرتفع.',
  '<b>البول</b>: طبيعي أولاً مقابل قلة بول.',
  '<b>الوظيفة</b>: طبيعية أولاً مقابل يوريميا.',
  '<b>الدهون</b>: فرط دهون ودهون بول مقابل طبيعية عادةً.'
 ]},
 {h:'The classification rule', li:[
  'كل مرض كبيبي يُوضع على أحد جانبي هذا الجدول، ومعرفة <b>موقع الترسب</b> تُكمل الصورة.'
 ]}
], pearls:['النفروزي: بروتين ووذمة ودهون.','النفريتي: دم وضغط وقلة بول ويوريميا.']},

{id:'patho11', t:'Acute diffuse proliferative GN', en:'Acute diffuse proliferative GN', blocks:[
 {h:'Where it sits in the course', li:[
  '<b>أشهر سبب</b> للمتلازمة النفريتية.',
  'يتبع عدوى الحلق أو الجلد بـ<b>المكورات السبحية من المجموعة A</b> <span class="en">(group A beta-haemolytic streptococci)</span>.',
  'بعد <b>أسبوع إلى أسبوعين</b> من العدوى، ويصيب <b>الأطفال</b> أساساً.'
 ]},
 {h:'The terms', li:[
  '<b>Diffuse</b> = أكثر من <b>50%</b> من الكبيبات مصابة.',
  '<b>Global</b> = الكبيبة كلها مصابة لا جزء منها.'
 ]},
 {h:'The sequence', li:[
  '1) عدوى سبحية بالحلق أو الجلد.',
  '2) ترسّب <b>تحت البطاني وتحت الظهاري</b>، والترسبات تحت البطانية تستدعي خلايا.',
  '3) تكاثر خلايا <b>البطانة والمسراق والظهارة</b> ← كبيبة مزدحمة.'
 ]}
], pearls:['group A بعد 1–2 أسبوع، في الأطفال.','Diffuse = >50% من الكبيبات.','تحت البطانية تستدعي الخلايا.']},

{id:'patho12', t:'Microscopy, course, crescents', en:'Microscopy, course, crescents', blocks:[
 {h:'The three columns', li:[
  '<b>الضوئي</b>: كبيبات كبيرة مزدحمة — تكاثر + ارتشاح عدلات.',
  '<b>الإلكتروني</b>: <b>humps</b> تحت الظهارة قبّة الشكل.',
  '<b>التألق المناعي</b>: نمط <b>حبيبي</b> «سماء نجوم» لـ<b>IgG وC3</b>.'
 ]},
 {h:'Tubules and course', li:[
  'الأنابيب: تورّم غائم وقد تحتوي <b>أسطوانات كريات حمراء</b>.',
  'الكليتان مصابتان <b>بشكل متماثل</b>.',
  '<b>95% من الأطفال يشفون</b>؛ القلة التي لا تشفى تتقدّم.'
 ]},
 {h:'Crescents', li:[
  'تكاثر خلايا بريتوانية + خلايا وحيدة في الفراغ الكبسولي.',
  'تضغط على الكبيبة ← فشل سريع ← صورة <b>RPGN</b>.'
 ]}
], pearls:['EM: subepithelial humps.','IF: granular IgG + C3.','95% أطفال يشفون؛ الأهلة تعني تقدّماً سريعاً.']}
];

const CARD_PATHO = [
C('patho1','طبقات الكلية','محفظة ← قشرة ← لب (أهرام)'),
C('patho2','طبقات الحاجز الترشيحي','بطانة مثقبة ← GBM ← podocytes ← فراغ بومان'),
C('patho3','مواقع الترسب الثلاثة','تحت البطاني، تحت الظهاري (humps)، داخل الغشاء'),
C('patho3','من يحدد ماذا','EM = الموقع، IF = نوع الجسم والنمط'),
C('patho4','تصنيف أمراض الكلية','كبيبي، أنبوبي بيني، حوض/حالب، مثانة'),
C('patho4','أشهر سبب ثانوي','السكري وSLE'),
C('patho5','Granular vs linear','حبيبي = معقّدات؛ خطي = anti-GBM'),
C('patho6','عناصر النفروزي','بروتين >3.5 + ألبومين منخفض + وذمة + دهون دم + دهون بول'),
C('patho7','سلسلة وذمة النفروزي','حاجز ← ألبومين ← أسموزية ← وذمة ← RAAS'),
C('patho8','عناصر النفريتي','بيلة دموية + ضغط + قلة بول + يوريميا'),
C('patho9','سلسلة النفريتي','تلف ← تسرب ← أسطوانات ← انسداد ← يوريميا'),
C('patho10','الفرق الجوهري','نفروزي = بروتين ودهون؛ نفريتي = دم وضغط ويوريميا'),
C('patho11','PSGN','group A، بعد 1–2 أسبوع، أطفال، diffuse >50%'),
C('patho12','مجهر PSGN','LM مزدحمة، EM humps، IF حبيبي IgG+C3'),
C('patho12','الأهلة','تكاثر بريتواني ← RPGN')
];

const MCQ_PATHO_L3_TOPIC = {id:'pathoL3', t:'Renal pathology · المحاضرة ٣', en:'Renal pathology · Lecture 3 (pp. 1-5)', blocks:[]};

const MCQ_PARASITO_TOPIC = {id:'parasitoUrinary', t:'الطفيليات البولية', en:'Urinary parasites · S. haematobium, W. bancrofti, T. vaginalis (pp. 1-5)', blocks:[]};

const MCQ_BIOCHEM_STONES_TOPIC = {id:'biochemStones', t:'حَصَوات الكلى', en:'Renal stones · Biochemistry lecture (pp. 1-5)', blocks:[]};

const NOTES_MICRO = [
{id:'micro1', t:'The tract and the numbers', en:'The tract and the numbers', blocks:[
 {h:'Two halves, three names', li:[
  '<b>العلوي</b>: الكليتان والحالبان. <b>السفلي</b>: المثانة والإحليل.',
  '<b>Cystitis</b> = عدوى المثانة، <b>Urethritis</b> = الإحليل، <b>Pyelonephritis</b> = الكلية.',
  'الكليتان والحالبان يُصابان أقل بكثير من المثانة والإحليل.'
 ]},
 {h:'The two numbers that get asked', li:[
  '<b>Significant bacteriuria</b> = <b>10^5 (100,000) CFU/ml</b> أو أكثر.',
  '<b>Pyuria</b> = <b>10 خلايا صديد</b> أو أكثر في مجال التكبير العالي (HPF).',
  'عدّ <b>10,000</b> يكون ذا دلالة فقط إذا كان الميكروب <b>موجب الجرام ونوعاً واحداً</b>.',
  'بكتيريا بلا خلايا صديد ≠ خلايا صديد بلا نمو — صورتان مختلفتان.'
 ]},
 {h:'Where they come from', li:[
  '<b>الصعود</b> <span class="en">(ascending)</span> هو الطريق المعتاد: من فلورا الشرج حول العجان إلى الإحليل — ولهذا مسبّبات UTI هي ميكروبات الأمعاء.',
  '<b>الهبوط</b> <span class="en">(descending/haematogenous)</span> استثناء في المحاضرة.'
 ]}
], pearls:['10^5 CFU/ml = عدوى.','10 خلايا صديد/HPF = pyuria.','الصعود هو الطريق المعتاد.']},

{id:'micro2', t:'Predisposing factors & specimen', en:'Predisposing factors & specimen', blocks:[
 {h:'Predisposing factors', li:[
  'السكري وكبت المناعة: دفاعات أقل.',
  'الانسداد (حصوة، تضيّق): بول لا يُصرَّف.',
  'القسطرة: أهم عامل داخل المستشفى.',
  'الجماع في الشابات: يفسّر cystitis المتكرر بعد العلاقة.'
 ]},
 {h:'The specimen decides the answer', li:[
  'منتصف التبول النظيف <span class="en">(midstream clean catch)</span>، وتجنّب التلوّث من الإحليل.',
  'النقل خلال <b>ساعة</b> أو الحفظ على <b>4°C</b>، وإلا تضاعف العدد وصار الرقم بلا معنى.',
  'يُزرع على أطباق ويُعدّ النمو ثم يُحسب لكل مليلتر.'
 ]},
 {h:'Reading the count', li:[
  'أقل من <b>10,000/ml</b> = <b>تلوّث</b> غالباً.',
  'بين 10,000 و100,000 = منطقة تحتاج ربطاً بالصورة السريرية ونوع الميكروب.'
 ]}
], pearls:['القسطرة أهم عامل مستشفوي.','النقل خلال ساعة أو 4°C.','أقل من 10,000 = تلوّث.']},

{id:'micro3', t:'Sterile pyuria & TB', en:'Sterile pyuria & TB', blocks:[
 {h:'Sterile pyuria', li:[
  'صديد في البول بلا نمو على الأطباق العادية.',
  'خمسة أسباب في المحاضرة: <b>السل</b>، <b>مضادات حيوية سابقة</b>، <b>ميكروبات صعبة النمو</b>، <b>Chlamydia</b>، <b>الفيروسات</b>.'
 ]},
 {h:'Urinary tuberculosis', li:[
  'يُشخَّص بـ<b>ثلاث عينات بول صباحي</b>.',
  'صبغة <b>Ziehl-Neelsen</b> ثم الزرع على <b>Lowenstein-Jensen</b> (نمو بطيء).',
  'E. coli ينمو على الأطباق العادية في يوم — لذلك غياب النمو السريع لا ينفي العدوى.'
 ]}
], pearls:['Sterile pyuria: TB، مضادات، صعب النمو، Chlamydia، فيروسات.','السل: 3 عينات صباحية + ZN + Lowenstein-Jensen.']},

{id:'micro4', t:'Three treatment lines', en:'Three treatment lines', blocks:[
 {h:'Only three pictures', li:[
  '<b>Uncomplicated cystitis</b>: عدوى سفلية في امرأة سليمة غير حامل.',
  '<b>Complicated UTI</b>: حمل، ذكر، قسطرة، حصوة، تشوّه، سكري، كبت مناعة.',
  '<b>Pyelonephritis</b>: عدوى علوية بحرارة وألم خاصرة.'
 ]},
 {h:'Rules', li:[
  'تُزال <b>القسطرة</b> حيث أمكن — بدونها تعود العدوى.',
  'العلاج يتبع الحساسية، والاختيار الأولي يتبع الصورة.',
  'كل ميكروب من هنا يُوضع مقابل هذه الخطوط الثلاثة.'
 ]}
], pearls:['3 خطوط: بسيطة، معقّدة، pyelonephritis.','إزالة القسطرة جزء من العلاج.']},

{id:'micro5', t:'E. coli', en:'E. coli', blocks:[
 {h:'The numbers', li:[
  '<b>60–90%</b> من عدوى المسالك البولية.',
  'ينتج صورتين: cystitis وpyelonephritis (وأحياناً إنتان).'
 ]},
 {h:'Antigens', li:[
  '<b>O</b>: المستضد الجسدي — وعليه تعتمد <b>المجموعات</b> المخبرية.',
  '<b>K</b>: المحفظي، ويحمي من البلعمة.',
  '<b>H</b>: السوطي.',
  'سلالة <b>K1</b> ترتبط بالتهاب سحايا حديثي الولادة.'
 ]},
 {h:'Virulence factors', li:[
  '<b>Pili</b> للالتصاق بالظهارة والصعود للكلية.',
  '<b>Hemolysin</b> لتدمير الخلايا.',
  '<b>الكبسولة K</b> لمقاومة البلعمة.'
 ]}
], pearls:['60–90% من UTI.','O = التجميع، K = البلعمة، H = السوط.','K1 = سحايا المولود.']},

{id:'micro6', t:'E. coli on the bench', en:'E. coli on the bench', blocks:[
 {h:'Shape and appearance', li:[
  'عصوية <b>سالبة الجرام</b>.',
  '<b>MacConkey</b>: مستعمرات <b>وردية</b> (مخمّر لاكتوز).',
  '<b>EMB</b>: <b>لمعان أخضر معدني</b> — العلامة الشهيرة.',
  '<b>TSI</b>: قاع وسط أصفر مع <b>غاز</b>، وبلا <b>H2S</b>.'
 ]},
 {h:'IMViC', li:[
  '<b>Indole +</b>، <b>Methyl red +</b>، <b>VP −</b>، <b>Citrate −</b> = <b>+ + − −</b>.',
  'الاختباران السلبيان في E. coli هما <b>VP</b> و<b>Citrate</b> — لا Indole.',
  '<b>Oxidase سالب</b>، <b>Urease سالب</b>، ويُرجِع النترات إلى نتريت.'
 ]}
], pearls:['EMB: لمعان أخضر معدني.','IMViC = + + − −.','Oxidase وUrease سالبان.']},

{id:'micro7', t:'Coagulase-negative staphylococci', en:'Coagulase-negative staphylococci', blocks:[
 {h:'The genus in one line', li:[
  'مكورات موجبة الجرام في عناقيد، <b>coagulase negative</b>.',
  'كلا النوعين <b>urease positive</b>، فلا يفرّقهما هذا الاختبار.'
 ]},
 {h:'S. saprophyticus', li:[
  'المستعمرات <b>صفراء ليمونية</b>.',
  '<b>مقاومة للنوفوبيوسين</b> — الاختبار الوحيد الذي يسمّيها.',
  'الشابة السليمة <b>بعد الجماع</b> مباشرة.'
 ]},
 {h:'S. epidermidis', li:[
  'صبغة <b>بيضاء</b> على الأجار المغذي.',
  '<b>حساسة للنوفوبيوسين</b>، وتكوّن <b>biofilm</b>.',
  'الصمام الصناعي والقسطرة — والجهاز هو سبب كونها الموقع.'
 ]}
], pearls:['Saprophyticus: ليمونية + novobiocin resistant + شابة.','Epidermidis: بيضاء + biofilm + قسطرة/صمام.','Urease موجب في الاثنين.']},

{id:'micro8', t:'Enterococci', en:'Enterococci', blocks:[
 {h:'Definition', li:[
  'مجموعة <b>D</b>، موجبة الجرام، في الأمعاء، وتسبب عدوى خارجها.',
  'مكروب <b>مستشفوي</b> أكثر من كونه مجتمعياً — القسطرة والمسنين.'
 ]},
 {h:'On the bench', li:[
  '<b>Bile esculin</b>: أسود.',
  'ينمو في <b>6.5% NaCl</b>.',
  '<b>بلا تحلّل دم</b> على أجار الدم.'
 ]},
 {h:'Disease and resistance', li:[
  'عدوى مسالك، إنتان، التهاب شغاف، والتهاب سحايا حديثي الولادة.',
  '<b>VRE</b> يُعالج بدواءين مسمّين في المحاضرة: <b>linezolid</b> و<b>daptomycin</b>.'
 ]}
], pearls:['Group D + bile esculin أسود + 6.5% NaCl.','VRE: linezolid أو daptomycin.','مستشفوي مع القسطرة.']},

{id:'micro9', t:'Proteus', en:'Proteus', blocks:[
 {h:'Signs', li:[
  '<b>Swarming</b>: حركة زاحفة تغطي سطح أجار الدم.',
  '<b>TSI</b>: قاع <b>أسود</b> من <b>H2S</b>.',
  '<b>Urease موجب</b>.'
 ]},
 {h:'Why it matters', li:[
  'اليوريز يحلّل اليوريا ← أمونيا ← بول قلوي ← <b>حصوات struvite</b>.',
  'مستضدات <b>Weil-Felix</b> تُذكر معه في المحاضرة.'
 ]}
], pearls:['Swarming + قاع أسود + urease.','بول قلوي ← حصوات.']},

{id:'micro10', t:'Pseudomonas & Acinetobacter', en:'Pseudomonas & Acinetobacter', blocks:[
 {h:'Pseudomonas aeruginosa', li:[
  '<b>Oxidase موجب</b> — يفرّقها عن الأمعائيات.',
  'رائحة <b>فاكهية</b>، وتنمو على <b>42°C</b>.',
  'صبغتان: <b>pyocyanin</b> (أزرق-أخضر) و<b>pyoverdin</b> (أصفر-أخضر فلوري).',
  '<b>TSI</b>: قاع وسطح أحمر لأنها لا تخمّر السكريات.',
  'السم <b>exotoxin A</b>، ومقاومة عالية في المستشفى.'
 ]},
 {h:'Acinetobacter', li:[
  '<b>غير متحرك</b>، <b>oxidase سالب</b>، ينمو على <b>44°C</b>.',
  'مرتبط بـ<b>الالتهاب الرئوي المرتبط بالمنفسة</b> والعدوى المستشفوية.'
 ]}
], pearls:['Pseudomonas: oxidase+، فاكهية، 42°C، pyocyanin.','Acinetobacter: oxidase−، 44°C، منفسة.']},

{id:'micro11', t:'The golden table', en:'The golden table', blocks:[
 {h:'Comparison table', li:[
  'E. coli: EMB لامع أخضر، IMViC + + − −، TSI أصفر/أصفر بغاز.',
  'S. saprophyticus: ليمونية، novobiocin R، شابة.',
  'S. epidermidis: بيضاء، biofilm، قسطرة/صمام.',
  'Enterococcus: bile esculin أسود، 6.5% NaCl، VRE.',
  'Proteus: swarming، قاع أسود، urease، حصوات.',
  'Pseudomonas: oxidase+، فاكهية، 42°C، pyocyanin.',
  'Acinetobacter: غير متحرك، oxidase−، 44°C، منفسة.'
 ]},
 {h:'Three questions that keep repeating', li:[
  'أي ميكروب هذا؟ (شكل + جرام + طبق + اختبار + مرض).',
  'ماذا يُظهر التقرير؟ (لون على MacConkey/EMB، أسود على bile esculin، swarming، لون TSI).',
  'ما خط العلاج؟ (بسيطة / معقّدة / pyelonephritis).'
 ]}
], pearls:['كل ميكروب = شكل + طبق + اختبار + مرض.','الجدول يُحفظ كصفوف لا كفقرات.']}
];

const CARD_MICRO = [
C('micro1','الرقمان الأساسيان','10^5 CFU/ml للعدوى، 10 خلايا/HPF للصديد'),
C('micro1','الطريق المعتاد','الصعود من فلورا الشرج'),
C('micro2','أهم عامل مستشفوي','القسطرة'),
C('micro2','حفظ العينة','خلال ساعة أو 4°C'),
C('micro3','أسباب البيلة العقيمة','TB، مضادات، صعب النمو، Chlamydia، فيروسات'),
C('micro3','تشخيص السل البولي','3 عينات صباحية + ZN + Lowenstein-Jensen'),
C('micro4','خطوط العلاج','بسيطة، معقّدة، pyelonephritis'),
C('micro5','E. coli: النسبة والمستضدات','60–90%؛ O تجميع، K بلعمة، H سوط'),
C('micro6','E. coli على EMB','لمعان أخضر معدني'),
C('micro6','IMViC في E. coli','+ + − − (VP وCitrate سالبان)'),
C('micro7','S. saprophyticus','ليمونية، novobiocin resistant، شابة بعد الجماع'),
C('micro7','S. epidermidis','بيضاء، biofilm، قسطرة وصمام'),
C('micro8','Enterococcus','bile esculin أسود، 6.5% NaCl، VRE'),
C('micro9','Proteus','swarming، قاع أسود H2S، urease، حصوات'),
C('micro10','Pseudomonas','oxidase+، فاكهية، 42°C، pyocyanin، exotoxin A'),
C('micro10','Acinetobacter','غير متحرك، oxidase−، 44°C، منفسة')
];

const NOTES_PHARM = [
  {"id": "pharmDiuretics", "t": "Diuretics · pp. 128–140", "en": "Loop, thiazide and thiazide-like, potassium-sparing, osmotic", "blocks": [], "pearls": []},
];

const BOOKS = [
  {id:"physio", t:"Physiology · Sattar", s:"physio", f:"books/sttar-physiology.pdf", kb:1023, kind:"pdf", mark:"SATTAR", d:"The college physiology book."},
  {id:"histo", t:"Histology · Sattar & Omar", s:"histo", f:"books/histology-sattar-omar.pdf", kb:1293, kind:"pdf", mark:"SATTAR", d:"The college histology book."},
  {id:"anat", t:"Anatomy · Sattar", s:"anat", f:"books/anatomy-sattar.pdf", kb:973, kind:"pdf", mark:"SATTAR", d:"The college anatomy book."},
  {id:"micro", t:"Microbiology · Sattar & Omar", s:"micro", f:"books/microbiology-sattar-omar.pdf", kb:107, kind:"pdf", mark:"SATTAR", d:"The college microbiology book."},
  {id:"parasito", t:"Parasitology · Sattar & Omar", s:"parasito", f:"books/parasitology-sattar-omar.pdf", kb:458, kind:"pdf", mark:"SATTAR", d:"The college parasitology book."},
  {id:"biochem", t:"Biochemistry · Sattar & Omar", s:"biochem", f:"books/biochemistry-sattar-omar.pdf", kb:103, kind:"pdf", mark:"SATTAR", d:"The college biochemistry book."},
  {id:"pharm", t:"Pharmacology · Ellisy & Abulwafa · pp. 127-151", s:"pharm", f:"books/pharmacology-ellisy-abulwafa.pdf", kb:1173, kind:"pdf", mark:"pp. 127–151", d:"The diuretics chapter onwards - only pp. 127-151, not the whole book."}
];

/* the mid-term set's topics: the questions themselves travel in bank.js */
const MID_TOPICS = [
  {"id":"midAnat","t":"أسئلة الميد · Anatomy","en":"Kidney, book pp. 1–8","blocks":[],"pearls":[]},
  {"id":"midHisto","t":"أسئلة الميد · Histology","en":"book pp. 21–26","blocks":[],"pearls":[]},
  {"id":"midPhysio","t":"أسئلة الميد · Physiology","en":"book pp. 35–49","blocks":[],"pearls":[]},
  {"id":"midMicro","t":"أسئلة الميد · Microbiology","en":"book pp. 108–114","blocks":[],"pearls":[]},
  {"id":"midPharm","t":"أسئلة الميد · Pharmacology","en":"book pp. 127–140","blocks":[],"pearls":[]},
  {"id":"midPatho","t":"أسئلة الميد · Pathology","en":"book pp. 76–79","blocks":[],"pearls":[]},
];
