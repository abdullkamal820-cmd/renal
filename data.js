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

const MCQ_ANAT_AR = [
Q('anat1',1,'الكلية تقع خلف الصفاق على مستوى:',
 ['T10–T12','T12–L3','L3–L5','T8–T10'],1,'من T12 إلى L3، واليمين أوطى بسبب الكبد.'),
Q('anat1',1,'سُمك الكلية الطبيعي في المحاضرة:',
 ['1 سم','3 سم','6 سم','9 سم'],1,'11 × 6 × 3 سم (طول × عرض × سُمك).'),
Q('anat1',2,'المسافة بين خطي متوازي أضلاع Morris:',
 ['2.5 سم','6.5 سم','9 سم','11 سم'],1,'9 − 2.5 = 6.5 سم من نفس الخط الناصف.'),
Q('anat1',2,'أي مما يلي يفسّر أن الكلية اليمين أوطى؟',
 ['وجود الكبد','وجود الطحال','طول الوريد الأيمن','وجود البنكرياس'],0,'الكبد يشغل الحيز فوقها.'),

Q('anat2',1,'ترتيب محتويات السرة من الأمام للخلف:',
 ['شريان ← وريد ← حوض','وريد ← شريان ← حوض','حوض ← شريان ← وريد','شريان ← حوض ← وريد'],1,'V–A–P.'),
Q('anat2',1,'أي قطب في الكلية عريض وتلامسه الغدة فوق الكلوية؟',
 ['العلوي','السفلي','الوحشي','الإنسي'],0,'القطب العلوي عريض وتحضنه الغدة.'),
Q('anat2',2,'الفرق بين السرة والجيب:',
 ['السرة فتحة والجيب جوف داخلي','العكس','مترادفان','السرة في اليسار فقط'],0,'السرة على السطح، والجيب يحتوي الحوض والكؤوس.'),
Q('anat2',3,'أي مما يلي يعبر السرة غير الأوعية الدموية؟',
 ['أوعية لمفية وألياف ودّية','القناة الصدرية','العصب الحجابي','الشريان المساريقي العلوي'],0,'اللمف والودّي يعبران السرة.'),

Q('anat3',1,'ترتيب الأغشية من الداخل للخارج:',
 ['محفظة ← دهن حول الكلوي ← جيروتا ← دهن حول الحاجز','جيروتا ← محفظة ← دهن','دهن ← محفظة ← جيروتا','محفظة ← جيروتا ← دهن حول الكلوي'],0,'المحفظة أعمق طبقة.'),
Q('anat3',2,'الدهن الذي يقع بين المحفظة واللفافة الكلوية:',
 ['pararenal','perirenal','الجيب الكلوي','الدهن الحوضي'],1,'Perirenal داخل جيروتا.'),
Q('anat3',2,'أي طبقة تُذكر كدعامة لوضع الكلية مع الدهن؟',
 ['اللفافة الكلوية (Gerota)','البريتوان','الحجاب الحاجز','المحفظة فقط'],0,'اللفافة تحبس الدهن والكلية.'),

Q('anat4',1,'امتدادات القشرة بين الأهرام تسمى:',
 ['أعمدة كلوية','أشعة لبّية','حلمات','كؤوس'],0,'Columns of Bertin.'),
Q('anat4',1,'الترتيب الصحيح لتصريف البول:',
 ['حليمة ← كأس صغير ← كأس كبير ← حوض','حوض ← حليمة ← كأس صغير','كأس كبير ← حليمة ← حوض','حليمة ← حوض ← كأس صغير'],0,'حليمة ثم كأس صغير ثم كبير ثم حوض.'),
Q('anat4',2,'أمراض الحوض والكؤوس تُصنّف:',
 ['كأمراض كبيبية','كفئة pelvi-caliceal مستقلة','كأمراض أنبوبية','كأورام فقط'],1,'فئة مستقلة في تصنيف الباثولوجي.'),

Q('anat5',1,'أي عضو من العلاقات الأمامية للكلية اليسرى فقط؟',
 ['البنكرياس','الاثنا عشر','الكبد','القولون الصاعد'],0,'البنكرياس والطحال والمعدة والصائم للشمال.'),
Q('anat5',2,'الضلع الذي يظهر في علاقات الكلية اليسرى فقط:',
 ['الضلع 10','الضلع 11','الضلع 12','الضلع 9'],1,'الضلع 12 مشترك، و11 للشمال.'),
Q('anat5',2,'سؤال «بنكرياس وضلع 11» يشير إلى:',
 ['الكلية اليسرى','الكلية اليمنى','الغدة فوق الكلوية اليمنى','الحالب'],0,'بنكرياس أماماً وضلع 11 خلفاً = شمال.'),

Q('anat6',1,'ينشأ الشريان الكلوي حول:',
 ['T10','L2 أسفل الشريان المساريقي العلوي','L4','S1'],1,'حول L2 أسفل SMA.'),
Q('anat6',2,'الترتيب الصحيح لفروع الشريان الكلوي:',
 ['arcuate ← interlobar ← interlobular ← afferent','interlobar ← arcuate ← interlobular ← afferent','interlobular ← arcuate ← interlobar ← afferent','interlobar ← interlobular ← arcuate ← afferent'],1,'interlobar ثم arcuate ثم interlobular ثم afferent.'),
Q('anat6',2,'عدد القطاعات الوعائية للكلية:',
 ['3','4','5','7'],2,'قمي، علوي، أوسط، سفلي، خلفي.'),
Q('anat6',3,'التصريف الوريدي للمثانة:',
 ['الوريد الكلوي','ضفيرة مثانية ← الأوردة الحرقفية الداخلية','الوريد البابي','الوريد الأجوف مباشرة'],1,'الضفيرة المثانية ثم الحرقفية الداخلية.'),

Q('anat7',1,'طول الحالب تقريباً:',
 ['15 سم','20 سم','25–30 سم','40 سم'],2,'والقطر نحو 3 مم.'),
Q('anat7',1,'الفاصل بين الجزء البطني والحوضي للحالب:',
 ['تشعّب الشريان الحرقفي الأصلي','الشريان المساريقي السفلي','الارتفاق العاني','الشريان الكلوي'],0,'عند الحافة الحوضية.'),
Q('anat7',2,'التضيّق الأول في الحالب يبعد عن السرة نحو:',
 ['2 سم','5 سم','10 سم','15 سم'],1,'UPJ ~5 سم من السرة.'),
Q('anat7',2,'في الأنثى يمر الشريان الرحمي بالنسبة للحالب:',
 ['فوقه','تحته','أمامه','لا يلتقيان'],1,'"الماء تحت الجسر".'),
Q('anat7',3,'المغص الكلوي ينتقل في مستوى:',
 ['T4–T6','T11–L2','L4–S1','S2–S4'],1,'T11–L2 وقد يصل للخصية أو الشفرين.'),

Q('anat8',1,'أقصى استيعاب للمثانة في المحاضرة:',
 ['120 مل','300 مل','500 مل','1000 مل'],2,'المدى 120–300 وأقصى ~500 مل.'),
Q('anat8',1,'القمة تتصل بالسرة عبر:',
 ['الرباط السري المتوسط','الرباط السري الإنسي','الرباط العجاني','الأسهر'],0,'بقايا urachus.'),
Q('anat8',2,'الأربطة السرية الإنسية بقايا:',
 ['urachus','شرايين سُرّية','أوردة سُرّية','قنوات منوية'],1,'بقايا الشرايين السرية.'),
Q('anat8',2,'في الذكر، ما يلامس القاعدة الخلفية للمثانة:',
 ['الحويصلان المنويان والأسهر','المستقيم فقط','البروستاتا فقط','الصفاق'],0,'الحويصلان والأسهر على القاعدة الخلفية.'),

Q('anat9',1,'العصب المسؤول عن التخزين:',
 ['Pelvic S2–S4','Hypogastric T12–L2','Pudendal S2–S4','Vagus'],1,'الودّي يرخي المثانة.'),
Q('anat9',1,'العصب المسؤول عن التبول:',
 ['Hypogastric','Pelvic S2–S4','Phrenic','Sciatic'],1,'باراسمبثاوي يقلّص العضلة.'),
Q('anat9',2,'العضلة العاصرة الإرادية يتحكم فيها:',
 ['العصب الفرجي','العصب الحوضي','العصب الودّي','العصب الكلوي'],0,'Pudendal S2–S4.'),
Q('anat9',3,'العضلة العاصرة الداخلية في الذكر تمنع:',
 ['ارتجاع البول','ارتجاع السائل المنوي للمثانة','القسطرة','التهاب البروستاتا'],1,'وظيفتها أثناء القذف.'),

Q('anat10',1,'أوسع جزء في الإحليل الذكري:',
 ['الغشائي','البروستاتي','الإسفنجي','فتحة البول'],1,'~3 سم وهو الأوسع.'),
Q('anat10',1,'أقصر جزء في الإحليل الذكري:',
 ['الغشائي','البروستاتي','الإسفنجي','قبل البروستاتي'],0,'~1–2 سم ويعبر الحجاب البولي التناسلي.'),
Q('anat10',2,'القناتان القاذفتان تفتحان في:',
 ['الإسفنجي','الغشائي','البروستاتي','المثانة'],2,'على الأكمة المنوية في البروستاتي.'),
Q('anat10',2,'غدة Cowper موضعها وقناتها:',
 ['موضعها غشائي وقناتها إسفنجي','الاثنان إسفنجي','الاثنان غشائي','موضعها بروستاتي'],0,'فخ الموضع ≠ الفتحة.'),
Q('anat10',3,'الطول التقريبي للإحليل الأنثوي:',
 ['2 سم','4 سم','8 سم','12 سم'],1,'~4 سم ويفتح أمام المهبل.'),

Q('anat11',1,'المصدر الجنيني للجهاز البولي:',
 ['الأديم الظاهر','الأديم المتوسط (intermediate mesoderm)','الأديم الباطن','العرف العصبي'],1,'الحبل الكلوي من الأديم المتوسط.'),
Q('anat11',1,'الجهاز الجامع ينشأ من:',
 ['برعم الحالب','blastema','المذرق','allantois'],0,'Ureteric bud = collecting system.'),
Q('anat11',2,'صعود الكلية يحدث في:',
 ['الأسبوع 2–4','الأسبوع 6–9','الأسبوع 12–16','الأسبوع 20–24'],1,'مع استطالة الجنين.'),
Q('anat11',2,'دوران الكلية أثناء الصعود:',
 ['90° إنسي','180°','45° وحشي','لا دوران'],0,'فتصبح السرة إنسية.'),
Q('anat11',3,'Horseshoe kidney ينتج عن:',
 ['فشل الصعود بسبب الشريان المساريقي السفلي','عدم تكوّن الكلية','تكرار الحالب','اندماج الكبد'],0,'اندماج القطبين السفليين وفشل الصعود.'),

Q('anat12',1,'المثانة تنشأ من:',
 ['الجزء العلوي من الجيب البولي التناسلي','القناة الشرجية','allantois فقط','برعم الحالب'],0,'الجزء العلوي من urogenital sinus.'),
Q('anat12',1,'الرباط السري المتوسط بقايا:',
 ['urachus','الشريان السري','الحالب','المذرق'],0,'Allantois ← urachus.'),
Q('anat12',2,'الإحليل الإسفنجي في الذكر ينشأ من:',
 ['الجزء الحوضي','الجزء القضيبي','الجزء العلوي','المذرق الخلفي'],1,'phallic part.'),
Q('anat12',2,'Hypospadias يعني فتحة على الجهة:',
 ['البطنية','الظهرية','الجانبية','داخل المثانة'],0,'Ventral = hypospadias؛ Dorsal = epispadias.'),
Q('anat12',3,'Bladder exstrophy تُوصف بأنها:',
 ['بروز جدار المثانة للخارج','فتحة بول في مكان خاطئ فقط','انعدام الكلية','اندماج الكليتين'],0,'عيب في جدار البطن والمثانة.')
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

/* ============================================================
   ANATOMY - rebuilt from his own lecture (Dr. Ahmed Esmat, 45 slides).
   Every item carries the deck's printed slide number and the deck's own
   sentence, pulled out of the PDF text, never retyped. Bank and sweep are
   separate sets: the sweep proves coverage, one item per concept, deck order.
   ============================================================ */
const EN_ANAT = [
 {
  "id": "anat.A-01.s",
  "t": "anat1",
  "c": "A-01",
  "src": "Anatomy lecture · slide 03",
  "page": 3,
  "slide": "03",
  "q": "Urine leaves the kidney and reaches the bladder through the ...",
  "o": [
   "Urethra",
   "Ureter",
   "Renal pelvis",
   "Minor calyx"
  ],
  "a": 1,
  "e": "The pathway is kidney, then ureter, then bladder, then urethra.",
  "why": [
   "The urethra carries urine out of the bladder, not into it.",
   "Correct: the ureter carries urine to the bladder.",
   "The renal pelvis is the funnel inside the kidney, before the ureter.",
   "A calyx collects urine from a papilla inside the kidney."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Urinary system: organs and pathway Urine pathway: kidney → ureter → urinary bladder → urethra."
 },
 {
  "id": "anat.A-01.b",
  "t": "anat1",
  "c": "A-01",
  "src": "Anatomy lecture · slide 03",
  "page": 3,
  "slide": "03",
  "q": "Which order gives the urine pathway from the kidney outwards?",
  "o": [
   "Ureter → bladder → urethra",
   "Ureter → urethra → bladder",
   "Bladder → ureter → urethra",
   "Renal pelvis → bladder → urethra"
  ],
  "a": 0,
  "e": "The pathway is kidney, then ureter, then bladder, then urethra.",
  "why": [
   "Correct: kidney, then ureter, then bladder, then urethra.",
   "The urethra comes after the bladder, not before it.",
   "Urine reaches the bladder from the ureter, so the bladder cannot come first.",
   "The renal pelvis is inside the kidney; urine leaves the kidney through the ureter."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Urinary system: organs and pathway Urine pathway: kidney → ureter → urinary bladder → urethra."
 },
 {
  "id": "anat.A-02.s",
  "t": "anat1",
  "c": "A-02",
  "src": "Anatomy lecture · slide 03",
  "page": 3,
  "slide": "03",
  "q": "Besides forming urine, the kidneys regulate ...",
  "o": [
   "Body temperature",
   "Bone length",
   "Skin pigmentation",
   "pH and osmolarity"
  ],
  "a": 3,
  "e": "The deck lists urine formation as a waste product of blood filtration plus regulation of pH and osmolarity.",
  "why": [
   "Temperature is not a renal function in this lecture.",
   "Bone growth is not mentioned as a renal role here.",
   "Pigmentation has nothing to do with the kidney.",
   "Correct: pH and osmolarity."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Kidneys: form urine ➔ waste product of blood filteration ➔ regulate Ph and osmolarity Ureters: muscular tubes carrying urine from the renal pelvis to the bladder."
 },
 {
  "id": "anat.A-03.s",
  "t": "anat1",
  "c": "A-03",
  "src": "Anatomy lecture · slide 03",
  "page": 3,
  "slide": "03",
  "q": "The ureters are muscular tubes carrying urine from the renal pelvis to the ...",
  "o": [
   "Urethra",
   "Bladder",
   "Renal sinus",
   "Major calyx"
  ],
  "a": 1,
  "e": "The ureter carries urine from the renal pelvis to the urinary bladder.",
  "why": [
   "The urethra comes after the bladder.",
   "Correct: to the bladder.",
   "The sinus is inside the kidney.",
   "A major calyx is upstream of the pelvis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Kidneys: form urine ➔ waste product of blood filteration ➔ regulate Ph and osmolarity Ureters: muscular tubes carrying urine from the renal pelvis to the bladder."
 },
 {
  "id": "anat.A-04.s",
  "t": "anat1",
  "c": "A-04",
  "src": "Anatomy lecture · slide 03",
  "page": 3,
  "slide": "03",
  "q": "The urinary bladder is best described as ...",
  "o": [
   "A fibrous tube transmitting urine",
   "A gland that filters blood",
   "A muscular reservoir for urine",
   "A muscular pump for semen"
  ],
  "a": 2,
  "e": "The deck calls the bladder a muscular reservoir for urine.",
  "why": [
   "A tube describes the ureter or urethra.",
   "Filtration is the kidney's work.",
   "Correct: a muscular reservoir.",
   "The bladder stores urine, not semen."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Urinary bladder: muscular reservoir for urine."
 },
 {
  "id": "anat.A-05.s",
  "t": "anat1",
  "c": "A-05",
  "src": "Anatomy lecture · slide 03",
  "page": 3,
  "slide": "03",
  "q": "The urethra is which kind of tube?",
  "o": [
   "Purely muscular",
   "Cartilaginous",
   "Bony",
   "Fibromuscular"
  ],
  "a": 3,
  "e": "The deck describes the urethra as a fibromuscular tube transmitting urine from the bladder.",
  "why": [
   "It is not purely muscular.",
   "There is no cartilage in the urethral wall.",
   "No bone forms the urethra.",
   "Correct: fibromuscular."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Urethra: fibromuscular tube transmitting urine from the bladder."
 },
 {
  "id": "anat.A-06.s",
  "t": "anat1",
  "c": "A-06",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "The kidney lies on the posterior abdominal wall and is ...",
  "o": [
   "Retroperitoneal",
   "Intraperitoneal",
   "Subperitoneal in the pelvis",
   "Inside the peritoneal cavity"
  ],
  "a": 0,
  "e": "The deck places the kidney on the posterior abdominal wall, retroperitoneal.",
  "why": [
   "Correct: retroperitoneal.",
   "It is not inside the peritoneal cavity.",
   "The kidney is lumbar, not pelvic, in the normal case.",
   "That is the same wrong idea as intraperitoneal."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Kidney: position and dimensions Located on the posterior abdominal wall; retroperitoneal."
 },
 {
  "id": "anat.A-06.b",
  "t": "anat1",
  "c": "A-06",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "How is the kidney's position described in relation to the peritoneum?",
  "o": [
   "Retroperitoneal",
   "Intraperitoneal",
   "Subperitoneal in the pelvis",
   "Inside the peritoneal cavity"
  ],
  "a": 0,
  "e": "The deck places the kidney on the posterior abdominal wall, retroperitoneal.",
  "why": [
   "Correct: retroperitoneal.",
   "It is not inside the peritoneal cavity.",
   "The kidney is lumbar, not pelvic, in the normal case.",
   "That is the same wrong idea as intraperitoneal."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Kidney: position and dimensions Located on the posterior abdominal wall; retroperitoneal."
 },
 {
  "id": "anat.A-07.s",
  "t": "anat1",
  "c": "A-07",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "The kidney extends approximately from ...",
  "o": [
   "T10 to T12",
   "L1 to L5",
   "T8 to L1",
   "T12 to L3"
  ],
  "a": 3,
  "e": "The deck gives the extent as approximately T12 to L3.",
  "why": [
   "T10 to T12 is above the kidney.",
   "L1 to L5 reaches below the lower pole.",
   "T8 to L1 starts too high.",
   "Correct: T12 to L3."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Extends approximately from T12 to L3."
 },
 {
  "id": "anat.A-07.b",
  "t": "anat1",
  "c": "A-07",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "Which vertebral levels bound the kidney?",
  "o": [
   "T10 to T12",
   "L1 to L5",
   "T8 to L1",
   "T12 to L3"
  ],
  "a": 3,
  "e": "The deck gives the extent as approximately T12 to L3.",
  "why": [
   "T10 to T12 is above the kidney.",
   "L1 to L5 reaches below the lower pole.",
   "T8 to L1 starts too high.",
   "Correct: T12 to L3."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Extends approximately from T12 to L3."
 },
 {
  "id": "anat.A-08.s",
  "t": "anat1",
  "c": "A-08",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "Which kidney lies slightly lower than the other?",
  "o": [
   "The left",
   "The right",
   "Neither; they are level",
   "It varies with the bladder"
  ],
  "a": 1,
  "e": "The deck states that the right kidney lies slightly lower than the left.",
  "why": [
   "The left kidney is the higher one.",
   "Correct: the right kidney.",
   "They are not level.",
   "The bladder does not set the kidney's level."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The right kidney lies slightly lower than the left."
 },
 {
  "id": "anat.A-08.b",
  "t": "anat1",
  "c": "A-08",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "The right kidney sits slightly lower than the left. What is the usual reason?",
  "o": [
   "The left",
   "The right",
   "Neither; they are level",
   "It varies with the bladder"
  ],
  "a": 1,
  "e": "The deck states that the right kidney lies slightly lower than the left.",
  "why": [
   "The left kidney is the higher one.",
   "Correct: the right kidney.",
   "They are not level.",
   "The bladder does not set the kidney's level."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The right kidney lies slightly lower than the left."
 },
 {
  "id": "anat.A-09.s",
  "t": "anat1",
  "c": "A-09",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "The kidney measures, in length, width and thickness ...",
  "o": [
   "11 x 6 x 3 cm",
   "12 x 7 x 4 cm in the adult",
   "9 x 5 x 3 cm",
   "11 x 6 x 3 mm"
  ],
  "a": 0,
  "e": "The deck gives 11 cm long, 6 cm wide and 3 cm thick.",
  "why": [
   "Correct: 11 x 6 x 3 cm.",
   "Every dimension is one centimetre too large.",
   "The length and width are short here.",
   "The units are wrong; the kidney is measured in centimetres."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Dimensions: 11 cm long × 6 cm wide × 3 cm thick."
 },
 {
  "id": "anat.A-09.b",
  "t": "anat1",
  "c": "A-09",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "In the deck, the kidney's length, width and thickness are ...",
  "o": [
   "11 x 6 x 3 cm",
   "12 x 7 x 4 cm in the adult",
   "9 x 5 x 3 cm",
   "11 x 6 x 3 mm"
  ],
  "a": 0,
  "e": "The deck gives 11 cm long, 6 cm wide and 3 cm thick.",
  "why": [
   "Correct: 11 x 6 x 3 cm.",
   "Every dimension is one centimetre too large.",
   "The length and width are short here.",
   "The units are wrong; the kidney is measured in centimetres."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Dimensions: 11 cm long × 6 cm wide × 3 cm thick."
 },
 {
  "id": "anat.A-10.s",
  "t": "anat1",
  "c": "A-10",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "The kidney weighs approximately ...",
  "o": [
   "80-100 g",
   "200-250 g",
   "130-150 g",
   "300-350 g"
  ],
  "a": 2,
  "e": "The deck gives the weight as approximately 130-150 g.",
  "why": [
   "Too light for the deck's figure.",
   "Too heavy for the deck's figure.",
   "Correct: 130-150 g.",
   "Far too heavy; that is not a kidney weight."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Weight: approximately 130-150 g."
 },
 {
  "id": "anat.A-10.b",
  "t": "anat1",
  "c": "A-10",
  "src": "Anatomy lecture · slide 04",
  "page": 4,
  "slide": "04",
  "q": "The kidney's weight in the deck is closest to which range?",
  "o": [
   "80-100 g",
   "200-250 g",
   "130-150 g",
   "300-350 g"
  ],
  "a": 2,
  "e": "The deck gives the weight as approximately 130-150 g.",
  "why": [
   "Too light for the deck's figure.",
   "Too heavy for the deck's figure.",
   "Correct: 130-150 g.",
   "Far too heavy; that is not a kidney weight."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Weight: approximately 130-150 g."
 },
 {
  "id": "anat.A-11.s",
  "t": "anat1",
  "c": "A-11",
  "src": "Anatomy lecture · slide 09",
  "page": 9,
  "slide": "09",
  "q": "Morris' parallelogram is drawn between two horizontal lines at the levels of ...",
  "o": [
   "T12 and L2",
   "T11 and L3",
   "T10 and L1",
   "the 12th thoracic and 2nd lumbar spines"
  ],
  "a": 1,
  "e": "The two horizontal lines are drawn posteriorly at the levels of the T11 and L3 spines.",
  "why": [
   "Those are the kidney's own levels, not the parallelogram's.",
   "Correct: T11 and L3.",
   "The upper line is one segment too high.",
   "The lower line is one segment too low."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Surface anatomy: Morris parallelogram Two horizontal lines are drawn posteriorly at the levels of the T11 and L3 spines."
 },
 {
  "id": "anat.A-11.b",
  "t": "anat1",
  "c": "A-11",
  "src": "Anatomy lecture · slide 09",
  "page": 9,
  "slide": "09",
  "q": "Morris' parallelogram starts with two horizontal lines. At which spines are they drawn?",
  "o": [
   "T12 and L2",
   "T11 and L3",
   "T10 and L1",
   "the 12th thoracic and 2nd lumbar spines"
  ],
  "a": 1,
  "e": "The two horizontal lines are drawn posteriorly at the levels of the T11 and L3 spines.",
  "why": [
   "Those are the kidney's own levels, not the parallelogram's.",
   "Correct: T11 and L3.",
   "The upper line is one segment too high.",
   "The lower line is one segment too low."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Surface anatomy: Morris parallelogram Two horizontal lines are drawn posteriorly at the levels of the T11 and L3 spines."
 },
 {
  "id": "anat.A-12.s",
  "t": "anat1",
  "c": "A-12",
  "src": "Anatomy lecture · slide 09",
  "page": 9,
  "slide": "09",
  "q": "The two vertical lines of Morris' parallelogram lie ...",
  "o": [
   "2 cm and 8 cm",
   "5 cm and 10 cm",
   "3 cm and 9 cm from the midline",
   "2.5 cm and 9 cm"
  ],
  "a": 3,
  "e": "The deck puts the two vertical lines at 2.5 cm and 9 cm from the midline.",
  "why": [
   "Both distances are short of the deck's figures.",
   "The first line is too far out.",
   "The second line stops short of 9 cm.",
   "Correct: 2.5 cm and 9 cm."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Two vertical lines are 2.5 cm and 9 cm from the midline, respectively."
 },
 {
  "id": "anat.A-12.b",
  "t": "anat1",
  "c": "A-12",
  "src": "Anatomy lecture · slide 09",
  "page": 9,
  "slide": "09",
  "q": "The vertical lines of Morris' parallelogram are drawn at which distances from the midline?",
  "o": [
   "2 cm and 8 cm",
   "5 cm and 10 cm",
   "3 cm and 9 cm from the midline",
   "2.5 cm and 9 cm"
  ],
  "a": 3,
  "e": "The deck puts the two vertical lines at 2.5 cm and 9 cm from the midline.",
  "why": [
   "Both distances are short of the deck's figures.",
   "The first line is too far out.",
   "The second line stops short of 9 cm.",
   "Correct: 2.5 cm and 9 cm."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Two vertical lines are 2.5 cm and 9 cm from the midline, respectively."
 },
 {
  "id": "anat.A-13.s",
  "t": "anat1",
  "c": "A-13",
  "src": "Anatomy lecture · slide 09",
  "page": 9,
  "slide": "09",
  "q": "The outline produced by those four lines is called ...",
  "o": [
   "Gerota's fascia",
   "The renal sinus",
   "The Morris parallelogram",
   "The renal fascia of Gerota"
  ],
  "a": 2,
  "e": "The deck names the resulting outline the Morris parallelogram.",
  "why": [
   "Gerota's fascia is a covering of the kidney.",
   "The sinus is inside the kidney.",
   "Correct: the Morris parallelogram.",
   "The hilum is the medial opening."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The resulting outline is known as the Morris parallelogram."
 },
 {
  "id": "anat.A-13.b",
  "t": "anat1",
  "c": "A-13",
  "src": "Anatomy lecture · slide 09",
  "page": 9,
  "slide": "09",
  "q": "Four lines drawn on the back produce an outline. What is it called?",
  "o": [
   "Gerota's fascia",
   "The renal sinus",
   "The Morris parallelogram",
   "The renal fascia of Gerota"
  ],
  "a": 2,
  "e": "The deck names the resulting outline the Morris parallelogram.",
  "why": [
   "Gerota's fascia is a covering of the kidney.",
   "The sinus is inside the kidney.",
   "Correct: the Morris parallelogram.",
   "The hilum is the medial opening."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The resulting outline is known as the Morris parallelogram."
 },
 {
  "id": "anat.A-14.s",
  "t": "anat2",
  "c": "A-14",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "The upper pole of the kidney is broad and contacts ...",
  "o": [
   "The suprarenal gland",
   "The spleen",
   "The liver",
   "The tail of the pancreas"
  ],
  "a": 0,
  "e": "The upper pole is broad and contacts the suprarenal gland.",
  "why": [
   "Correct: the suprarenal gland.",
   "The spleen relates to the left kidney's anterior surface, not its pole.",
   "The liver relates to the right kidney anteriorly.",
   "The diaphragm is a posterior relation."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The upper pole is broad and contacts the suprarenal gland."
 },
 {
  "id": "anat.A-14.b",
  "t": "anat2",
  "c": "A-14",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "Which pole of the kidney is described as broad?",
  "o": [
   "The suprarenal gland",
   "The spleen",
   "The liver",
   "The tail of the pancreas"
  ],
  "a": 0,
  "e": "The upper pole is broad and contacts the suprarenal gland.",
  "why": [
   "Correct: the suprarenal gland.",
   "The spleen relates to the left kidney's anterior surface, not its pole.",
   "The liver relates to the right kidney anteriorly.",
   "The diaphragm is a posterior relation."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The upper pole is broad and contacts the suprarenal gland."
 },
 {
  "id": "anat.A-15.s",
  "t": "anat2",
  "c": "A-15",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "The medial border of the kidney is ...",
  "o": [
   "Convex along its whole length",
   "Concave along its whole length",
   "Convex along its whole length except at the poles",
   "Convex above and below, concave centrally"
  ],
  "a": 3,
  "e": "The medial border is convex above and below and concave centrally, forming the hilum.",
  "why": [
   "That describes the lateral border.",
   "Only the centre is concave.",
   "No border of the kidney is straight.",
   "Correct: convex above and below, concave in the middle."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The medial border is convex above and below, but concave centrally to form the hilum that opens into dilated area called renal sinus Two surfaces: anterior and posterior."
 },
 {
  "id": "anat.A-16.s",
  "t": "anat2",
  "c": "A-16",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "The central concavity of the medial border opens into ...",
  "o": [
   "The renal sinus",
   "The renal pelvis",
   "The perirenal fat",
   "The ureter"
  ],
  "a": 0,
  "e": "The hilum opens into the dilated area called the renal sinus.",
  "why": [
   "Correct: the renal sinus.",
   "The pelvis is inside the sinus, further in.",
   "Fat lies around the kidney, not at the hilum's opening.",
   "The ureter leaves the pelvis lower down."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The medial border is convex above and below, but concave centrally to form the hilum that opens into dilated area called renal sinus Two surfaces: anterior and posterior."
 },
 {
  "id": "anat.A-16.b",
  "t": "anat2",
  "c": "A-16",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "The hilum opens into which dilated space?",
  "o": [
   "The renal sinus",
   "The renal pelvis",
   "The perirenal fat",
   "The ureter"
  ],
  "a": 0,
  "e": "The hilum opens into the dilated area called the renal sinus.",
  "why": [
   "Correct: the renal sinus.",
   "The pelvis is inside the sinus, further in.",
   "Fat lies around the kidney, not at the hilum's opening.",
   "The ureter leaves the pelvis lower down."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The medial border is convex above and below, but concave centrally to form the hilum that opens into dilated area called renal sinus Two surfaces: anterior and posterior."
 },
 {
  "id": "anat.A-17.s",
  "t": "anat2",
  "c": "A-17",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "From the front backward, the hilum transmits which order?",
  "o": [
   "Ureter, vein, artery, vein",
   "Artery, vein, ureter, artery",
   "Ureter first, then the vein, then the two arterial branches",
   "Vein, artery, ureter, artery"
  ],
  "a": 3,
  "e": "The order is the renal vein, two branches of the renal artery, the ureter, then the third branch of the renal artery.",
  "why": [
   "That order starts with the ureter, which lies third.",
   "The vein comes before the artery at the front.",
   "The ureter is not the most anterior structure.",
   "Correct: vein first, ureter third."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The hilum transmits (from the front backward) the renal vein, two branches of the renal artery, the ureter, and the third branch of the renal artery (VAUA)."
 },
 {
  "id": "anat.A-17.b",
  "t": "anat2",
  "c": "A-17",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "The hilum's contents from front to back are remembered by which letters?",
  "o": [
   "Ureter, vein, artery, vein",
   "Artery, vein, ureter, artery",
   "Ureter first, then the vein, then the two arterial branches",
   "Vein, arterial branches, ureter, third arterial branch"
  ],
  "a": 3,
  "e": "The order is the renal vein, two branches of the renal artery, the ureter, then the third branch of the renal artery.",
  "why": [
   "That order starts with the ureter, which lies third.",
   "The vein comes before the artery at the front.",
   "The ureter is not the most anterior structure.",
   "Correct: vein first, ureter third."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The hilum transmits (from the front backward) the renal vein, two branches of the renal artery, the ureter, and the third branch of the renal artery (VAUA)."
 },
 {
  "id": "anat.A-18.s",
  "t": "anat2",
  "c": "A-18",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "Apart from the vessels and the ureter, what else passes through the hilum?",
  "o": [
   "The suprarenal gland",
   "Lymph vessels and sympathetic fibres",
   "The renal capsule",
   "The renal fascia and the perirenal fat"
  ],
  "a": 1,
  "e": "The deck adds lymph vessels and sympathetic fibres to the hilar contents.",
  "why": [
   "The suprarenal gland sits on the upper pole.",
   "Correct: lymph vessels and sympathetic fibres.",
   "The capsule wraps the surface, not the hilum.",
   "The gonadal artery arises from the aorta."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Lymph vessels and sympathetic fibers also pass through the hilum."
 },
 {
  "id": "anat.A-18.b",
  "t": "anat2",
  "c": "A-18",
  "src": "Anatomy lecture · slide 05",
  "page": 5,
  "slide": "05",
  "q": "Which non-vascular structures pass through the hilum?",
  "o": [
   "The suprarenal gland",
   "Lymph vessels and sympathetic fibres",
   "The renal capsule",
   "The renal fascia and the perirenal fat"
  ],
  "a": 1,
  "e": "The deck adds lymph vessels and sympathetic fibres to the hilar contents.",
  "why": [
   "The suprarenal gland sits on the upper pole.",
   "Correct: lymph vessels and sympathetic fibres.",
   "The capsule wraps the surface, not the hilum.",
   "The gonadal artery arises from the aorta."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Lymph vessels and sympathetic fibers also pass through the hilum."
 },
 {
  "id": "anat.A-19.s",
  "t": "anat3",
  "c": "A-19",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "The layer directly covering the kidney is ...",
  "o": [
   "The tough fibrous renal capsule",
   "Perirenal fat",
   "Gerota's fascia",
   "The perirenal fat and the renal fascia"
  ],
  "a": 0,
  "e": "The renal capsule is the tough fibrous capsule directly covering the kidney.",
  "why": [
   "Correct: the renal capsule.",
   "Fat lies outside the capsule.",
   "The fascia encloses fat and gland, not the surface itself.",
   "Pararenal fat is the outermost layer."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Coverings of the kidney Renal capsule: tough fibrous capsule directly covering the kidney."
 },
 {
  "id": "anat.A-19.b",
  "t": "anat3",
  "c": "A-19",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "Which covering lies immediately on the kidney's surface?",
  "o": [
   "The tough fibrous renal capsule",
   "Perirenal fat",
   "Gerota's fascia",
   "The perirenal fat and the renal fascia"
  ],
  "a": 0,
  "e": "The renal capsule is the tough fibrous capsule directly covering the kidney.",
  "why": [
   "Correct: the renal capsule.",
   "Fat lies outside the capsule.",
   "The fascia encloses fat and gland, not the surface itself.",
   "Pararenal fat is the outermost layer."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Coverings of the kidney Renal capsule: tough fibrous capsule directly covering the kidney."
 },
 {
  "id": "anat.A-20.s",
  "t": "anat3",
  "c": "A-20",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "Perirenal fat is described as ...",
  "o": [
   "Fat inside the renal sinus",
   "Fat outside Gerota's fascia",
   "A collection of extraperitoneal fat",
   "Fat lying outside Gerota's fascia entirely"
  ],
  "a": 2,
  "e": "The deck defines perirenal fat as a collection of extraperitoneal fat.",
  "why": [
   "Sinus fat is a separate thing.",
   "That is pararenal fat.",
   "Correct: extraperitoneal fat.",
   "The pelvis has no fat of its own in this list."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Perirenal fat: collection of extraperitoneal fat."
 },
 {
  "id": "anat.A-20.b",
  "t": "anat3",
  "c": "A-20",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "What is perirenal fat, according to the deck?",
  "o": [
   "Fat inside the renal sinus",
   "Fat outside Gerota's fascia",
   "A collection of extraperitoneal fat",
   "Fat lying outside Gerota's fascia entirely"
  ],
  "a": 2,
  "e": "The deck defines perirenal fat as a collection of extraperitoneal fat.",
  "why": [
   "Sinus fat is a separate thing.",
   "That is pararenal fat.",
   "Correct: extraperitoneal fat.",
   "The pelvis has no fat of its own in this list."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Perirenal fat: collection of extraperitoneal fat."
 },
 {
  "id": "anat.A-21.s",
  "t": "anat3",
  "c": "A-21",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "Gerota's fascia encloses ...",
  "o": [
   "The kidneys only",
   "The kidneys and suprarenal glands",
   "The kidneys and the ureters",
   "The kidneys, the ureters and the bladder"
  ],
  "a": 1,
  "e": "The renal fascia is a fibrous fascia enclosing the kidneys and suprarenal glands.",
  "why": [
   "It encloses the gland as well.",
   "Correct: kidneys and suprarenal glands.",
   "The ureters are not inside it.",
   "The bladder is pelvic and outside this fascia."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Renal fascia (Gerota's fascia): fibrous fascia enclosing the kidneys and suprarenal glands."
 },
 {
  "id": "anat.A-22.s",
  "t": "anat3",
  "c": "A-22",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "Pararenal fat lies mainly ...",
  "o": [
   "Anteromedial to the kidney",
   "Inside the renal sinus",
   "Posterolateral to the kidney",
   "Between the capsule and the fascia"
  ],
  "a": 2,
  "e": "Pararenal fat is mainly posterolateral to the kidney.",
  "why": [
   "It is behind and to the side, not in front.",
   "Sinus fat is inside the kidney.",
   "Correct: posterolateral.",
   "That space holds the perirenal fat."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Pararenal fat: mainly posterolateral to the kidney."
 },
 {
  "id": "anat.A-22.b",
  "t": "anat3",
  "c": "A-22",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "Where is pararenal fat found?",
  "o": [
   "Anteromedial to the kidney",
   "Inside the renal sinus",
   "Posterolateral to the kidney",
   "Between the capsule and the fascia"
  ],
  "a": 2,
  "e": "Pararenal fat is mainly posterolateral to the kidney.",
  "why": [
   "It is behind and to the side, not in front.",
   "Sinus fat is inside the kidney.",
   "Correct: posterolateral.",
   "That space holds the perirenal fat."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Pararenal fat: mainly posterolateral to the kidney."
 },
 {
  "id": "anat.A-23.s",
  "t": "anat3",
  "c": "A-23",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "Which layers are said to keep the kidney in position?",
  "o": [
   "Perirenal fat, renal fascia and pararenal fat",
   "The capsule alone",
   "The capsule and the peritoneum",
   "The renal capsule together with the peritoneum"
  ],
  "a": 0,
  "e": "The deck says the last three layers, that is perirenal fat, fascia and pararenal fat, contribute importantly to holding the kidney.",
  "why": [
   "Correct: the three fatty and fascial layers.",
   "The capsule covers the surface but is not the support here.",
   "The kidney is retroperitoneal, behind the peritoneum.",
   "Vessels do not hold the kidney in place."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The last three layers contribute importantly to maintaining the kidney in position."
 },
 {
  "id": "anat.A-23.b",
  "t": "anat3",
  "c": "A-23",
  "src": "Anatomy lecture · slide 06",
  "page": 6,
  "slide": "06",
  "q": "Which layers hold the kidney in position?",
  "o": [
   "Perirenal fat, renal fascia and pararenal fat",
   "The capsule alone",
   "The capsule and the peritoneum",
   "The renal capsule together with the peritoneum"
  ],
  "a": 0,
  "e": "The deck says the last three layers, that is perirenal fat, fascia and pararenal fat, contribute importantly to holding the kidney.",
  "why": [
   "Correct: the three fatty and fascial layers.",
   "The capsule covers the surface but is not the support here.",
   "The kidney is retroperitoneal, behind the peritoneum.",
   "Vessels do not hold the kidney in place."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The last three layers contribute importantly to maintaining the kidney in position."
 },
 {
  "id": "anat.A-24.s",
  "t": "anat4",
  "c": "A-24",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "The cortex is the outer part of the kidney; the inner part is ...",
  "o": [
   "The sinus",
   "The pelvis",
   "The renal pelvis and the sinus",
   "The medulla"
  ],
  "a": 3,
  "e": "The deck puts the cortex outside and the medulla inside.",
  "why": [
   "The sinus is the space at the hilum.",
   "The pelvis collects urine, it is not the inner substance.",
   "The hilum is the medial opening.",
   "Correct: the medulla."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Medulla: inner part."
 },
 {
  "id": "anat.A-24.b",
  "t": "anat4",
  "c": "A-24",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "Which part of the kidney lies inside the cortex?",
  "o": [
   "The sinus",
   "The pelvis",
   "The renal pelvis and the sinus",
   "The medulla"
  ],
  "a": 3,
  "e": "The deck puts the cortex outside and the medulla inside.",
  "why": [
   "The sinus is the space at the hilum.",
   "The pelvis collects urine, it is not the inner substance.",
   "The hilum is the medial opening.",
   "Correct: the medulla."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Medulla: inner part."
 },
 {
  "id": "anat.A-25.s",
  "t": "anat4",
  "c": "A-25",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "Renal columns are ...",
  "o": [
   "Medullary tissue in the cortex",
   "Cortical tissue extending into the medulla",
   "Fibres of the capsule",
   "Medullary tissue that pushes out into the cortex"
  ],
  "a": 1,
  "e": "Renal columns are cortical tissue that extends into the medulla and separates the pyramids.",
  "why": [
   "The direction is the other way round.",
   "Correct: cortex reaching into the medulla.",
   "They are glandular tissue, not capsule.",
   "Fat is not what forms the columns."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Cortical tissue called renal columns extends into the medulla and separates it into triangular renal pyramids."
 },
 {
  "id": "anat.A-25.b",
  "t": "anat4",
  "c": "A-25",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "What separates the renal pyramids from each other?",
  "o": [
   "Medullary tissue in the cortex",
   "Cortical tissue extending into the medulla",
   "Fibres of the capsule",
   "Medullary tissue that pushes out into the cortex"
  ],
  "a": 1,
  "e": "Renal columns are cortical tissue that extends into the medulla and separates the pyramids.",
  "why": [
   "The direction is the other way round.",
   "Correct: cortex reaching into the medulla.",
   "They are glandular tissue, not capsule.",
   "Fat is not what forms the columns."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Cortical tissue called renal columns extends into the medulla and separates it into triangular renal pyramids."
 },
 {
  "id": "anat.A-26.s",
  "t": "anat4",
  "c": "A-26",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "The apex of each renal pyramid is called ...",
  "o": [
   "The renal papilla",
   "The minor calyx",
   "The renal column",
   "The apex of the renal pelvis"
  ],
  "a": 0,
  "e": "The apex of each pyramid is the renal papilla.",
  "why": [
   "Correct: the papilla.",
   "The calyx is what the papilla drains into.",
   "Columns separate pyramids; they are not their apex.",
   "The sinus is the space around the pelvis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The apex of each pyramid is the renal papilla."
 },
 {
  "id": "anat.A-26.b",
  "t": "anat4",
  "c": "A-26",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "What is the name of a pyramid's apex?",
  "o": [
   "The renal papilla",
   "The minor calyx",
   "The renal column",
   "The apex of the renal pelvis"
  ],
  "a": 0,
  "e": "The apex of each pyramid is the renal papilla.",
  "why": [
   "Correct: the papilla.",
   "The calyx is what the papilla drains into.",
   "Columns separate pyramids; they are not their apex.",
   "The sinus is the space around the pelvis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The apex of each pyramid is the renal papilla."
 },
 {
  "id": "anat.A-27.s",
  "t": "anat4",
  "c": "A-27",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "Each papilla drains into ...",
  "o": [
   "A major calyx",
   "The renal pelvis",
   "A minor calyx",
   "The ureter"
  ],
  "a": 2,
  "e": "Each papilla drains into a minor calyx.",
  "why": [
   "Major calices are formed later, from minors.",
   "The pelvis is further downstream.",
   "Correct: a minor calyx.",
   "The ureter leaves the pelvis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Each papilla drains into a minor calyx."
 },
 {
  "id": "anat.A-27.b",
  "t": "anat4",
  "c": "A-27",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "A papilla drains into which structure?",
  "o": [
   "A major calyx",
   "The renal pelvis",
   "A minor calyx",
   "The ureter"
  ],
  "a": 2,
  "e": "Each papilla drains into a minor calyx.",
  "why": [
   "Major calices are formed later, from minors.",
   "The pelvis is further downstream.",
   "Correct: a minor calyx.",
   "The ureter leaves the pelvis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Each papilla drains into a minor calyx."
 },
 {
  "id": "anat.A-28.s",
  "t": "anat4",
  "c": "A-28",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "Minor calices unite to form ...",
  "o": [
   "The renal pelvis",
   "A major calyx",
   "The ureter",
   "The renal pyramid"
  ],
  "a": 1,
  "e": "Several minor calices unite to form a major calyx, and major calices drain into the renal pelvis.",
  "why": [
   "The pelvis comes after the major calyx.",
   "Correct: a major calyx.",
   "The ureter is the last step.",
   "The pyramid is upstream of the papilla."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Several minor calices unite to form a major calyx; major calices drain into the renal pelvis."
 },
 {
  "id": "anat.A-28.b",
  "t": "anat4",
  "c": "A-28",
  "src": "Anatomy lecture · slide 07",
  "page": 7,
  "slide": "07",
  "q": "Put the drainage in order, from papilla outwards.",
  "o": [
   "The renal pelvis",
   "A major calyx",
   "The ureter",
   "The renal pyramid"
  ],
  "a": 1,
  "e": "Several minor calices unite to form a major calyx, and major calices drain into the renal pelvis.",
  "why": [
   "The pelvis comes after the major calyx.",
   "Correct: a major calyx.",
   "The ureter is the last step.",
   "The pyramid is upstream of the papilla."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Several minor calices unite to form a major calyx; major calices drain into the renal pelvis."
 },
 {
  "id": "anat.A-29.s",
  "t": "anat5",
  "c": "A-29",
  "src": "Anatomy lecture · slide 10",
  "page": 10,
  "slide": "10",
  "q": "Which structure relates anteriorly to the right kidney only?",
  "o": [
   "The spleen",
   "The stomach",
   "The left colic flexure",
   "The duodenum"
  ],
  "a": 3,
  "e": "The right kidney's anterior relations are the suprarenal gland, right colic flexure, liver and duodenum.",
  "why": [
   "The spleen is a left-sided relation.",
   "The stomach is on the left.",
   "The left colic flexure belongs to the left kidney.",
   "Correct: the duodenum."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Relations of the kidneys: anterior Right kidney Left kidney Suprarenal gland Suprarenal gland Right colic flexure Left colic flexure Liver Spleen Duodenum Stomach - Pancreas - Jejunum 10"
 },
 {
  "id": "anat.A-29.b",
  "t": "anat5",
  "c": "A-29",
  "src": "Anatomy lecture · slide 10",
  "page": 10,
  "slide": "10",
  "q": "Which organs are listed as anterior relations of the right kidney?",
  "o": [
   "The spleen",
   "The stomach",
   "The left colic flexure",
   "The duodenum"
  ],
  "a": 3,
  "e": "The right kidney's anterior relations are the suprarenal gland, right colic flexure, liver and duodenum.",
  "why": [
   "The spleen is a left-sided relation.",
   "The stomach is on the left.",
   "The left colic flexure belongs to the left kidney.",
   "Correct: the duodenum."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Relations of the kidneys: anterior Right kidney Left kidney Suprarenal gland Suprarenal gland Right colic flexure Left colic flexure Liver Spleen Duodenum Stomach - Pancreas - Jejunum 10"
 },
 {
  "id": "anat.A-30.s",
  "t": "anat5",
  "c": "A-30",
  "src": "Anatomy lecture · slide 10",
  "page": 10,
  "slide": "10",
  "q": "Which organ relates anteriorly to the left kidney but not the right?",
  "o": [
   "The liver",
   "The duodenum",
   "The spleen",
   "The right colic flexure"
  ],
  "a": 2,
  "e": "The left kidney's anterior relations include the spleen, stomach, pancreas and jejunum.",
  "why": [
   "The liver is a right-sided relation.",
   "The duodenum is a right-sided relation.",
   "Correct: the spleen.",
   "The right colic flexure is on the right."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Relations of the kidneys: anterior Right kidney Left kidney Suprarenal gland Suprarenal gland Right colic flexure Left colic flexure Liver Spleen Duodenum Stomach - Pancreas - Jejunum 10"
 },
 {
  "id": "anat.A-31.s",
  "t": "anat5",
  "c": "A-31",
  "src": "Anatomy lecture · slide 11",
  "page": 11,
  "slide": "11",
  "q": "The posterior relations of the kidney include the diaphragm, psoas major, quadratus lumborum and ...",
  "o": [
   "Rectus abdominis",
   "Latissimus dorsi",
   "External oblique only",
   "Transversus abdominis"
  ],
  "a": 3,
  "e": "The deck lists diaphragm, psoas major, quadratus lumborum and transversus abdominis behind both kidneys.",
  "why": [
   "Rectus abdominis is anterior, in the abdominal wall.",
   "Latissimus dorsi is superficial and far lateral.",
   "The external oblique is not in the deck's posterior list.",
   "Correct: transversus abdominis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Transversus abdominis Transversus abdominis"
 },
 {
  "id": "anat.A-31.b",
  "t": "anat5",
  "c": "A-31",
  "src": "Anatomy lecture · slide 11",
  "page": 11,
  "slide": "11",
  "q": "Which abdominal wall muscle is listed as a posterior relation of the kidney?",
  "o": [
   "Rectus abdominis",
   "Latissimus dorsi",
   "External oblique only",
   "Transversus abdominis"
  ],
  "a": 3,
  "e": "The deck lists diaphragm, psoas major, quadratus lumborum and transversus abdominis behind both kidneys.",
  "why": [
   "Rectus abdominis is anterior, in the abdominal wall.",
   "Latissimus dorsi is superficial and far lateral.",
   "The external oblique is not in the deck's posterior list.",
   "Correct: transversus abdominis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Transversus abdominis Transversus abdominis"
 },
 {
  "id": "anat.A-32.s",
  "t": "anat5",
  "c": "A-32",
  "src": "Anatomy lecture · slide 11",
  "page": 11,
  "slide": "11",
  "q": "Which nerves are listed among the posterior relations of the kidneys?",
  "o": [
   "Femoral, lateral cutaneous and obturator nerves of the thigh",
   "Vagus and phrenic",
   "Subcostal, iliohypogastric and ilioinguinal",
   "Obturator and sciatic"
  ],
  "a": 2,
  "e": "The posterior relations include the subcostal, iliohypogastric and ilioinguinal nerves.",
  "why": [
   "Those are thigh nerves, far below the kidney.",
   "Neither vagus nor phrenic is listed here.",
   "Correct: subcostal, iliohypogastric and ilioinguinal.",
   "The sciatic nerve is in the gluteal region."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Subcostal, iliohypogastric Subcostal, iliohypogastric"
 },
 {
  "id": "anat.A-32.b",
  "t": "anat5",
  "c": "A-32",
  "src": "Anatomy lecture · slide 11",
  "page": 11,
  "slide": "11",
  "q": "Which three nerves lie behind the kidney?",
  "o": [
   "Femoral, lateral cutaneous and obturator nerves of the thigh",
   "Vagus and phrenic",
   "Subcostal, iliohypogastric and ilioinguinal",
   "Obturator and sciatic"
  ],
  "a": 2,
  "e": "The posterior relations include the subcostal, iliohypogastric and ilioinguinal nerves.",
  "why": [
   "Those are thigh nerves, far below the kidney.",
   "Neither vagus nor phrenic is listed here.",
   "Correct: subcostal, iliohypogastric and ilioinguinal.",
   "The sciatic nerve is in the gluteal region."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Subcostal, iliohypogastric Subcostal, iliohypogastric"
 },
 {
  "id": "anat.A-33.s",
  "t": "anat5",
  "c": "A-33",
  "src": "Anatomy lecture · slide 11",
  "page": 11,
  "slide": "11",
  "q": "How do the ribs relate to the two kidneys?",
  "o": [
   "The 12th rib on the right, the 11th and 12th on the left",
   "The 11th rib on the right, the 12th on the left",
   "The 10th rib on both sides, with no difference between them",
   "No rib relates to either kidney"
  ],
  "a": 0,
  "e": "The right kidney is related to the 12th rib, the left to the 11th and 12th ribs.",
  "why": [
   "Correct: 12th on the right, 11th and 12th on the left.",
   "That reverses the two sides.",
   "The 10th rib is above the kidneys and the two sides differ.",
   "Both kidneys have a rib relation."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "12th rib 11th and 12th ribs"
 },
 {
  "id": "anat.A-33.b",
  "t": "anat5",
  "c": "A-33",
  "src": "Anatomy lecture · slide 11",
  "page": 11,
  "slide": "11",
  "q": "Which rib is related to the right kidney?",
  "o": [
   "The 12th rib on the right, the 11th and 12th on the left",
   "The 11th rib on the right, the 12th on the left",
   "The 10th rib on both sides, with no difference between them",
   "No rib relates to either kidney"
  ],
  "a": 0,
  "e": "The right kidney is related to the 12th rib, the left to the 11th and 12th ribs.",
  "why": [
   "Correct: 12th on the right, 11th and 12th on the left.",
   "That reverses the two sides.",
   "The 10th rib is above the kidneys and the two sides differ.",
   "Both kidneys have a rib relation."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "12th rib 11th and 12th ribs"
 },
 {
  "id": "anat.A-34.s",
  "t": "anat6",
  "c": "A-34",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "The paired renal arteries take what share of the cardiac output?",
  "o": [
   "5%",
   "40%",
   "50%",
   "20%"
  ],
  "a": 3,
  "e": "The deck states that the paired renal arteries take 20% of the cardiac output.",
  "why": [
   "Too small a share for the deck's figure.",
   "Double the stated figure.",
   "That would be half the output.",
   "Correct: 20%."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The paired renal arteries take 20% of cardiac output"
 },
 {
  "id": "anat.A-34.b",
  "t": "anat6",
  "c": "A-34",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "How much of the cardiac output do the two renal arteries take?",
  "o": [
   "5%",
   "40%",
   "50%",
   "20%"
  ],
  "a": 3,
  "e": "The deck states that the paired renal arteries take 20% of the cardiac output.",
  "why": [
   "Too small a share for the deck's figure.",
   "Double the stated figure.",
   "That would be half the output.",
   "Correct: 20%."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The paired renal arteries take 20% of cardiac output"
 },
 {
  "id": "anat.A-35.s",
  "t": "anat6",
  "c": "A-35",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "The renal arteries arise from the abdominal aorta at approximately which level?",
  "o": [
   "L1, above the coeliac trunk and the diaphragm",
   "L2, just below the superior mesenteric artery",
   "L4, at the aortic bifurcation",
   "T12, above the diaphragm"
  ],
  "a": 1,
  "e": "They arise at approximately L2, just below the origin of the superior mesenteric artery.",
  "why": [
   "L1 is above the renal arteries and the coeliac is higher still.",
   "Correct: L2, just below the superior mesenteric artery.",
   "L4 is the aortic bifurcation.",
   "The aorta does not give the renal arteries above the diaphragm."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "approximately L2, just below the origin of the superior"
 },
 {
  "id": "anat.A-35.b",
  "t": "anat6",
  "c": "A-35",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "The renal arteries arise from the aorta at about L2. What relation do they have to the superior mesenteric artery?",
  "o": [
   "L1, above the coeliac trunk and the diaphragm",
   "L2, just below the superior mesenteric artery",
   "L4, at the aortic bifurcation",
   "T12, above the diaphragm"
  ],
  "a": 1,
  "e": "They arise at approximately L2, just below the origin of the superior mesenteric artery.",
  "why": [
   "L1 is above the renal arteries and the coeliac is higher still.",
   "Correct: L2, just below the superior mesenteric artery.",
   "L4 is the aortic bifurcation.",
   "The aorta does not give the renal arteries above the diaphragm."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "approximately L2, just below the origin of the superior"
 },
 {
  "id": "anat.A-36.s",
  "t": "anat6",
  "c": "A-36",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "Which is the deck's arterial sequence inside the kidney?",
  "o": [
   "Segmental, interlobar, arcuate, interlobular",
   "Segmental, arcuate, interlobar, interlobular",
   "Interlobar, segmental, arcuate, interlobular",
   "Arcuate, interlobar, segmental, interlobular"
  ],
  "a": 0,
  "e": "The sequence runs from the renal artery through divisions, segmental, interlobar, arcuate and interlobular arteries to the afferent arterioles.",
  "why": [
   "Correct: segmental, then interlobar, then arcuate, then interlobular.",
   "The arcuate artery comes after the interlobar, not before.",
   "Segmental comes before interlobar.",
   "The order starts at the arcuate, which is far downstream."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Arterial sequence in the source: renal artery → anterior and posterior divisions → segmental arteries → interlobar arteries → arcuate arteries → interlobular arteries → afferent arterioles."
 },
 {
  "id": "anat.A-36.b",
  "t": "anat6",
  "c": "A-36",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "After the segmental arteries, the next artery in the sequence is the ...",
  "o": [
   "Interlobar",
   "Arcuate",
   "Interlobular",
   "Afferent arterioles"
  ],
  "a": 0,
  "e": "The sequence runs from the renal artery through divisions, segmental, interlobar, arcuate and interlobular arteries to the afferent arterioles.",
  "why": [
   "Correct: the interlobar arteries follow the segmental ones.",
   "The arcuate arteries come after the interlobar, not straight after the segmental.",
   "The interlobular arteries are further downstream, after the arcuate.",
   "The afferent arterioles come last, after the interlobular arteries."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Arterial sequence in the source: renal artery → anterior and posterior divisions → segmental arteries → interlobar arteries → arcuate arteries → interlobular arteries → afferent arterioles."
 },
 {
  "id": "anat.A-37.s",
  "t": "anat6",
  "c": "A-37",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "The renal veins drain into ...",
  "o": [
   "The portal vein",
   "The superior vena cava",
   "The inferior vena cava",
   "The internal iliac veins"
  ],
  "a": 2,
  "e": "The renal veins drain into the inferior vena cava.",
  "why": [
   "The portal vein drains the gut.",
   "The superior vena cava drains the upper body.",
   "Correct: the inferior vena cava.",
   "The internal iliac veins receive pelvic blood."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Renal veins drain into the inferior vena cava."
 },
 {
  "id": "anat.A-37.b",
  "t": "anat6",
  "c": "A-37",
  "src": "Anatomy lecture · slide 12",
  "page": 12,
  "slide": "12",
  "q": "Where do the renal veins end?",
  "o": [
   "The portal vein",
   "The superior vena cava",
   "The inferior vena cava",
   "The internal iliac veins"
  ],
  "a": 2,
  "e": "The renal veins drain into the inferior vena cava.",
  "why": [
   "The portal vein drains the gut.",
   "The superior vena cava drains the upper body.",
   "Correct: the inferior vena cava.",
   "The internal iliac veins receive pelvic blood."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Renal veins drain into the inferior vena cava."
 },
 {
  "id": "anat.A-38.s",
  "t": "anat6",
  "c": "A-38",
  "src": "Anatomy lecture · after slide 12",
  "page": null,
  "slide": "after slide 12",
  "q": "Each kidney is divided into how many vascular segments?",
  "o": [
   "Two",
   "Five",
   "Three",
   "Seven"
  ],
  "a": 1,
  "e": "The deck says each kidney is divided into five vascular segments, each with a separate blood supply.",
  "why": [
   "Two is the number of arterial divisions, not segments.",
   "Correct: five.",
   "Three would undercount the deck's list.",
   "Seven is more than the deck names."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Each kidney is divided into five vascular segments, each with a separate blood supply: Apical Superior Inferior Middle Inferior"
 },
 {
  "id": "anat.A-38.b",
  "t": "anat6",
  "c": "A-38",
  "src": "Anatomy lecture · after slide 12",
  "page": null,
  "slide": "after slide 12",
  "q": "The vascular segments of the kidney each have their own blood supply. How many are there?",
  "o": [
   "Two",
   "Five",
   "Three",
   "Seven"
  ],
  "a": 1,
  "e": "The deck says each kidney is divided into five vascular segments, each with a separate blood supply.",
  "why": [
   "Two is the number of arterial divisions, not segments.",
   "Correct: five.",
   "Three would undercount the deck's list.",
   "Seven is more than the deck names."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Each kidney is divided into five vascular segments, each with a separate blood supply: Apical Superior Inferior Middle Inferior"
 },
 {
  "id": "anat.A-39.s",
  "t": "anat7",
  "c": "A-39",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "The ureter is described as ...",
  "o": [
   "A thin fibrous cord running from the kidney to the bladder",
   "A wide membranous sac",
   "A tube of the upper abdomen only",
   "A thick muscular tube carrying urine to the bladder"
  ],
  "a": 3,
  "e": "The ureter is a thick muscular tube carrying urine from the kidney to the urinary bladder.",
  "why": [
   "It is muscular, not a fibrous cord.",
   "It is a tube, not a sac.",
   "It runs from the kidney to the bladder, not only in the abdomen.",
   "Correct: a thick muscular tube."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Ureter: definition, course and dimensions A thick muscular tube carrying urine from the kidney to the urinary bladder."
 },
 {
  "id": "anat.A-39.b",
  "t": "anat7",
  "c": "A-39",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "What kind of tube is the ureter?",
  "o": [
   "A thin fibrous cord running from the kidney to the bladder",
   "A wide membranous sac",
   "A tube of the upper abdomen only",
   "A thick muscular tube carrying urine to the bladder"
  ],
  "a": 3,
  "e": "The ureter is a thick muscular tube carrying urine from the kidney to the urinary bladder.",
  "why": [
   "It is muscular, not a fibrous cord.",
   "It is a tube, not a sac.",
   "It runs from the kidney to the bladder, not only in the abdomen.",
   "Correct: a thick muscular tube."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Ureter: definition, course and dimensions A thick muscular tube carrying urine from the kidney to the urinary bladder."
 },
 {
  "id": "anat.A-40.s",
  "t": "anat7",
  "c": "A-40",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "The ureter measures ...",
  "o": [
   "12-15 cm long and about 6 mm wide",
   "40-45 cm long and about 3 mm wide",
   "25-30 cm long and about 3 mm wide",
   "25-30 cm long and about 3 cm wide"
  ],
  "a": 2,
  "e": "The deck gives a length of 25-30 cm and a diameter of approximately 3 mm.",
  "why": [
   "Both figures are too small.",
   "The length is far too long.",
   "Correct: 25-30 cm and 3 mm.",
   "The width is ten times the deck's figure."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Length: 25-30 cm."
 },
 {
  "id": "anat.A-40.b",
  "t": "anat7",
  "c": "A-40",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "The ureter's length and diameter in the deck are ...",
  "o": [
   "12-15 cm long and about 6 mm wide",
   "40-45 cm long and about 3 mm wide",
   "25-30 cm long and about 3 mm wide",
   "25-30 cm long and about 3 cm wide"
  ],
  "a": 2,
  "e": "The deck gives a length of 25-30 cm and a diameter of approximately 3 mm.",
  "why": [
   "Both figures are too small.",
   "The length is far too long.",
   "Correct: 25-30 cm and 3 mm.",
   "The width is ten times the deck's figure."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Length: 25-30 cm."
 },
 {
  "id": "anat.A-41.s",
  "t": "anat7",
  "c": "A-41",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "The ureter extends from the renal pelvis, at about L1, to ...",
  "o": [
   "The posterosuperior angle of the bladder",
   "The apex of the bladder",
   "The neck of the bladder",
   "The urethra directly, without entering the bladder"
  ],
  "a": 0,
  "e": "It runs from the renal pelvis at approximately L1 to the posterosuperior angle of the bladder.",
  "why": [
   "Correct: the posterosuperior angle of the bladder.",
   "The apex points to the umbilicus.",
   "The neck continues as the urethra.",
   "The ureter opens into the bladder, not the urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Extends from the renal pelvis (approximately L1) to the posterosuperior angle of the bladder."
 },
 {
  "id": "anat.A-41.b",
  "t": "anat7",
  "c": "A-41",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "Where does the ureter end in the bladder?",
  "o": [
   "The posterosuperior angle of the bladder",
   "The apex of the bladder",
   "The neck of the bladder",
   "The urethra directly, without entering the bladder"
  ],
  "a": 0,
  "e": "It runs from the renal pelvis at approximately L1 to the posterosuperior angle of the bladder.",
  "why": [
   "Correct: the posterosuperior angle of the bladder.",
   "The apex points to the umbilicus.",
   "The neck continues as the urethra.",
   "The ureter opens into the bladder, not the urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Extends from the renal pelvis (approximately L1) to the posterosuperior angle of the bladder."
 },
 {
  "id": "anat.A-42.s",
  "t": "anat7",
  "c": "A-42",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "The ureter is divided into two parts, each approximately ...",
  "o": [
   "5 cm long",
   "20 cm long",
   "25 cm long",
   "12.5 cm long"
  ],
  "a": 3,
  "e": "The abdominal and pelvic parts are each approximately 12.5 cm long.",
  "why": [
   "Too short; the whole ureter is 25-30 cm.",
   "That would make the ureter 40 cm.",
   "That is the length of the whole ureter, not one part.",
   "Correct: 12.5 cm each."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Divided into abdominal and pelvic parts, each approximately 12.5 cm."
 },
 {
  "id": "anat.A-42.b",
  "t": "anat7",
  "c": "A-42",
  "src": "Anatomy lecture · slide 13",
  "page": 13,
  "slide": "13",
  "q": "How long is each part of the ureter?",
  "o": [
   "5 cm long",
   "20 cm long",
   "25 cm long",
   "12.5 cm long"
  ],
  "a": 3,
  "e": "The abdominal and pelvic parts are each approximately 12.5 cm long.",
  "why": [
   "Too short; the whole ureter is 25-30 cm.",
   "That would make the ureter 40 cm.",
   "That is the length of the whole ureter, not one part.",
   "Correct: 12.5 cm each."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Divided into abdominal and pelvic parts, each approximately 12.5 cm."
 },
 {
  "id": "anat.A-43.s",
  "t": "anat7",
  "c": "A-43",
  "src": "Anatomy lecture · slide 14",
  "page": 14,
  "slide": "14",
  "q": "The abdominal part of the ureter runs from the renal pelvis to ...",
  "o": [
   "The base of the bladder",
   "The bifurcation of the common iliac artery",
   "The pelvic brim only, without going further down",
   "The internal iliac artery"
  ],
  "a": 1,
  "e": "The abdominal part ends at the bifurcation of the common iliac artery.",
  "why": [
   "The base of the bladder is the end of the pelvic part.",
   "Correct: the common iliac bifurcation.",
   "The pelvic brim is where it crosses, but the part continues to the bladder.",
   "The internal iliac artery is a branch below this level."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Renal pelvis to bifurcation of Bifurcation of common iliac artery"
 },
 {
  "id": "anat.A-44.s",
  "t": "anat7",
  "c": "A-44",
  "src": "Anatomy lecture · slide 14",
  "page": 14,
  "slide": "14",
  "q": "The pelvic part of the ureter begins at the bifurcation of the common iliac artery and ends at ...",
  "o": [
   "The renal pelvis",
   "The pelvic brim above",
   "The base of the bladder",
   "The sigmoid colon"
  ],
  "a": 2,
  "e": "The pelvic part runs from the common iliac bifurcation to the base of the bladder.",
  "why": [
   "That is the start of the abdominal part.",
   "The brim is above the start of the pelvic part.",
   "Correct: the base of the bladder.",
   "The sigmoid colon is a relation, not an end point."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "common iliac artery to base of bladder"
 },
 {
  "id": "anat.A-44.b",
  "t": "anat7",
  "c": "A-44",
  "src": "Anatomy lecture · slide 14",
  "page": 14,
  "slide": "14",
  "q": "Where does the pelvic part of the ureter end?",
  "o": [
   "The renal pelvis",
   "The pelvic brim above",
   "The base of the bladder",
   "The sigmoid colon"
  ],
  "a": 2,
  "e": "The pelvic part runs from the common iliac bifurcation to the base of the bladder.",
  "why": [
   "That is the start of the abdominal part.",
   "The brim is above the start of the pelvic part.",
   "Correct: the base of the bladder.",
   "The sigmoid colon is a relation, not an end point."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "common iliac artery to base of bladder"
 },
 {
  "id": "anat.A-45.s",
  "t": "anat7",
  "c": "A-45",
  "src": "Anatomy lecture · slide 14",
  "page": 14,
  "slide": "14",
  "q": "The blood supply of the abdominal ureter comes from ...",
  "o": [
   "The superior and inferior vesical arteries",
   "The renal, gonadal and ureteral branches of the aorta",
   "The internal pudendal artery alone, with no aortic branches",
   "The inferior epigastric artery"
  ],
  "a": 1,
  "e": "The abdominal ureter is supplied by the renal, testicular or ovarian, and ureteral branches from the aorta.",
  "why": [
   "Those supply the pelvic part.",
   "Correct: renal, gonadal and ureteral branches.",
   "The pudendal artery supplies the perineum, not the abdominal ureter.",
   "The inferior epigastric supplies the abdominal wall."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "testicular/ovarian and ureteral"
 },
 {
  "id": "anat.A-46.s",
  "t": "anat7",
  "c": "A-46",
  "src": "Anatomy lecture · slide 14",
  "page": 14,
  "slide": "14",
  "q": "The pelvic ureter is supplied by ...",
  "o": [
   "The renal and gonadal arteries",
   "The middle rectal artery alone, without vesical branches",
   "The superior and inferior vesical arteries",
   "The obturator artery alone"
  ],
  "a": 2,
  "e": "The pelvic part of the ureter takes the superior and inferior vesical arteries.",
  "why": [
   "Those belong to the abdominal part.",
   "The middle rectal artery is not the listed supply.",
   "Correct: the vesical arteries.",
   "The obturator artery is not the ureter's supply here."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Blood supply: superior and inferior"
 },
 {
  "id": "anat.A-47.s",
  "t": "anat7",
  "c": "A-47",
  "src": "Anatomy lecture · slide 15",
  "page": 15,
  "slide": "15",
  "q": "Anterior to the right abdominal ureter lie how many arteries, and which?",
  "o": [
   "Two: gonadal and renal",
   "Three: the renal, gonadal and vesical arteries, taken in that order from above",
   "One: the ileocolic artery only",
   "Three: gonadal, upper right colic and lower right colic with ileocolic"
  ],
  "a": 3,
  "e": "The right ureter has three arteries in front of it: the gonadal, the upper right colic, and the lower right colic with the ileocolic.",
  "why": [
   "The renal artery is not in front of the ureter here.",
   "The vesical artery belongs to the pelvis.",
   "There are three, not one.",
   "Correct: the gonadal, upper right colic and lower right colic with ileocolic."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Three arteries: gonadal, upper right colic and ileocolic arteries"
 },
 {
  "id": "anat.A-47.b",
  "t": "anat7",
  "c": "A-47",
  "src": "Anatomy lecture · slide 15",
  "page": 15,
  "slide": "15",
  "q": "Which arteries lie in front of the right abdominal ureter?",
  "o": [
   "Two: gonadal and renal",
   "Three: the renal, gonadal and vesical arteries, taken in that order from above",
   "One: the ileocolic artery only",
   "Three: gonadal, upper right colic and lower right colic with ileocolic"
  ],
  "a": 3,
  "e": "The right ureter has three arteries in front of it: the gonadal, the upper right colic, and the lower right colic with the ileocolic.",
  "why": [
   "The renal artery is not in front of the ureter here.",
   "The vesical artery belongs to the pelvis.",
   "There are three, not one.",
   "Correct: the gonadal, upper right colic and lower right colic with ileocolic."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Three arteries: gonadal, upper right colic and ileocolic arteries"
 },
 {
  "id": "anat.A-48.s",
  "t": "anat7",
  "c": "A-48",
  "src": "Anatomy lecture · slide 15",
  "page": 15,
  "slide": "15",
  "q": "The arteries in front of the left abdominal ureter are the gonadal and ...",
  "o": [
   "The upper and lower right colic arteries",
   "The ileocolic and right colic arteries",
   "The upper and lower left colic arteries",
   "The sigmoid and rectal arteries"
  ],
  "a": 2,
  "e": "On the left the arteries are the gonadal, the upper left colic and the lower left colic.",
  "why": [
   "The right colic arteries are on the other side.",
   "The ileocolic artery is a right-sided branch.",
   "Correct: the upper and lower left colic arteries.",
   "The sigmoid arteries are not in the deck's list."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Abdominal ureter: anterior relations Right ureter Left ureter Three arteries: gonadal, upper Three arteries: gonadal, upper left colic and lower left colic right colic and ileocolic arteries arteries Third part of duodenum Sigmoid colon 15"
 },
 {
  "id": "anat.A-49.s",
  "t": "anat7",
  "c": "A-49",
  "src": "Anatomy lecture · slide 15",
  "page": 15,
  "slide": "15",
  "q": "Which structure lies in front of the right abdominal ureter?",
  "o": [
   "The sigmoid colon",
   "The pancreas and the spleen together",
   "The liver",
   "The third part of the duodenum"
  ],
  "a": 3,
  "e": "The right ureter is related anteriorly to the third part of the duodenum.",
  "why": [
   "The sigmoid colon is on the left.",
   "The pancreas and spleen relate to the left side.",
   "The liver is a right-sided organ but not the structure named in front of the ureter.",
   "Correct: the third part of the duodenum."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Third part of duodenum Sigmoid colon"
 },
 {
  "id": "anat.A-49.b",
  "t": "anat7",
  "c": "A-49",
  "src": "Anatomy lecture · slide 15",
  "page": 15,
  "slide": "15",
  "q": "Which part of the bowel lies in front of the right ureter?",
  "o": [
   "The sigmoid colon",
   "The pancreas and the spleen together",
   "The liver",
   "The third part of the duodenum"
  ],
  "a": 3,
  "e": "The right ureter is related anteriorly to the third part of the duodenum.",
  "why": [
   "The sigmoid colon is on the left.",
   "The pancreas and spleen relate to the left side.",
   "The liver is a right-sided organ but not the structure named in front of the ureter.",
   "Correct: the third part of the duodenum."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Third part of duodenum Sigmoid colon"
 },
 {
  "id": "anat.A-50.s",
  "t": "anat7",
  "c": "A-50",
  "src": "Anatomy lecture · slide 15",
  "page": 15,
  "slide": "15",
  "q": "Which structure lies in front of the left abdominal ureter?",
  "o": [
   "The third part of the duodenum",
   "The caecum",
   "The sigmoid colon",
   "The liver"
  ],
  "a": 2,
  "e": "The left ureter is related anteriorly to the sigmoid colon.",
  "why": [
   "The duodenum is on the right.",
   "The caecum is on the right, lower down.",
   "Correct: the sigmoid colon.",
   "The liver is on the right."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Third part of duodenum Sigmoid colon"
 },
 {
  "id": "anat.A-51.s",
  "t": "anat7",
  "c": "A-51",
  "src": "Anatomy lecture · slide 16",
  "page": 16,
  "slide": "16",
  "q": "Along the lateral pelvic wall the ureter passes ...",
  "o": [
   "Posterior to the vessels there",
   "Through the obturator foramen",
   "Inside the bladder wall",
   "Anterior to the vessels there"
  ],
  "a": 3,
  "e": "The deck says the ureter passes anterior to the vessels along the lateral pelvic wall.",
  "why": [
   "It is in front, not behind.",
   "It does not pass through the obturator foramen.",
   "It runs outside the bladder until it enters it.",
   "Correct: anterior to the vessels."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Pelvic ureter: important relations The ureter passes anterior to vessels along the lateral pelvic wall."
 },
 {
  "id": "anat.A-52.s",
  "t": "anat7",
  "c": "A-52",
  "src": "Anatomy lecture · slide 16",
  "page": 16,
  "slide": "16",
  "q": "In the male, which structure passes in front of the ureter?",
  "o": [
   "The vas deferens",
   "The uterine artery",
   "The obturator nerve",
   "The rectum"
  ],
  "a": 0,
  "e": "In males the vas deferens passes in front of the ureter.",
  "why": [
   "Correct: the vas deferens.",
   "The uterine artery exists only in the female.",
   "The obturator nerve lies on the pelvic wall, not across the ureter.",
   "The rectum is behind the ureter."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "In males, the vas deferens passes in front of the ureter."
 },
 {
  "id": "anat.A-52.b",
  "t": "anat7",
  "c": "A-52",
  "src": "Anatomy lecture · slide 16",
  "page": 16,
  "slide": "16",
  "q": "In males, the vas deferens crosses the ureter. On which side of it does it pass?",
  "o": [
   "In front",
   "Behind it",
   "Above it",
   "Below it"
  ],
  "a": 0,
  "e": "In males the vas deferens passes in front of the ureter.",
  "why": [
   "Correct: it passes in front of the ureter.",
   "The rectum is the structure behind the ureter.",
   "The crossing is side to side, not above the ureter.",
   "The crossing is side to side, not below the ureter."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "In males, the vas deferens passes in front of the ureter."
 },
 {
  "id": "anat.A-53.s",
  "t": "anat7",
  "c": "A-53",
  "src": "Anatomy lecture · slide 16",
  "page": 16,
  "slide": "16",
  "q": "In the female, which artery passes in front of the ureter?",
  "o": [
   "The superior vesical artery",
   "The ovarian artery",
   "The internal iliac artery",
   "The uterine artery"
  ],
  "a": 3,
  "e": "In females the uterine artery passes in front of the ureter, the water under the bridge.",
  "why": [
   "The vesical artery supplies the bladder but is not the bridge.",
   "The ovarian artery is lateral and higher.",
   "The internal iliac is the parent trunk.",
   "Correct: the uterine artery."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "In females, the uterine artery passes in front of the ureter."
 },
 {
  "id": "anat.A-53.b",
  "t": "anat7",
  "c": "A-53",
  "src": "Anatomy lecture · slide 16",
  "page": 16,
  "slide": "16",
  "q": "The phrase 'water under the bridge' describes which relation?",
  "o": [
   "The superior vesical artery",
   "The ovarian artery",
   "The internal iliac artery",
   "The uterine artery"
  ],
  "a": 3,
  "e": "In females the uterine artery passes in front of the ureter, the water under the bridge.",
  "why": [
   "The vesical artery supplies the bladder but is not the bridge.",
   "The ovarian artery is lateral and higher.",
   "The internal iliac is the parent trunk.",
   "Correct: the uterine artery."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "In females, the uterine artery passes in front of the ureter."
 },
 {
  "id": "anat.A-54.s",
  "t": "anat7",
  "c": "A-54",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "The first ureteric constriction is the ureteropelvic junction, about ...",
  "o": [
   "12 cm from the renal hilum",
   "5 cm from the renal hilum",
   "At the bladder wall",
   "At the pelvic brim"
  ],
  "a": 1,
  "e": "The first constriction is the ureteropelvic junction, approximately 5 cm from the renal hilum.",
  "why": [
   "Too far down the ureter.",
   "Correct: about 5 cm from the hilum.",
   "That describes the third constriction.",
   "That is the second constriction."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Ureteropelvic junction: approximately 5 cm from the renal hilum."
 },
 {
  "id": "anat.A-54.b",
  "t": "anat7",
  "c": "A-54",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "Where is the first of the three ureteric constrictions?",
  "o": [
   "12 cm from the renal hilum",
   "5 cm from the renal hilum",
   "At the bladder wall",
   "At the pelvic brim"
  ],
  "a": 1,
  "e": "The first constriction is the ureteropelvic junction, approximately 5 cm from the renal hilum.",
  "why": [
   "Too far down the ureter.",
   "Correct: about 5 cm from the hilum.",
   "That describes the third constriction.",
   "That is the second constriction."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Ureteropelvic junction: approximately 5 cm from the renal hilum."
 },
 {
  "id": "anat.A-55.s",
  "t": "anat7",
  "c": "A-55",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "The second ureteric constriction occurs where the ureter ...",
  "o": [
   "Crosses the common iliac artery at the pelvic brim",
   "Leaves the renal pelvis",
   "Enters the bladder wall",
   "Passes the uterine artery on the lateral pelvic wall in the female"
  ],
  "a": 0,
  "e": "The second constriction is at the pelvic brim, where the ureter crosses the common iliac artery.",
  "why": [
   "Correct: at the pelvic brim, crossing the common iliac artery.",
   "That is the first constriction.",
   "That is the third constriction.",
   "The uterine artery crossing is not one of the three constrictions."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Pelvic brim: where the ureter crosses the common iliac artery."
 },
 {
  "id": "anat.A-56.s",
  "t": "anat7",
  "c": "A-56",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "The third ureteric constriction is ...",
  "o": [
   "The ureteropelvic junction",
   "The ureterovesical junction",
   "The pelvic brim",
   "The renal hilum"
  ],
  "a": 1,
  "e": "The third constriction is the ureterovesical junction, where the ureter enters the bladder.",
  "why": [
   "That is the first.",
   "Correct: the ureterovesical junction.",
   "That is the second.",
   "The hilum is above the first constriction."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Ureterovesical junction: where the ureter enters the bladder."
 },
 {
  "id": "anat.A-56.b",
  "t": "anat7",
  "c": "A-56",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "Which junction forms the third ureteric constriction?",
  "o": [
   "The ureteropelvic junction",
   "The ureterovesical junction",
   "The pelvic brim",
   "The renal hilum"
  ],
  "a": 1,
  "e": "The third constriction is the ureterovesical junction, where the ureter enters the bladder.",
  "why": [
   "That is the first.",
   "Correct: the ureterovesical junction.",
   "That is the second.",
   "The hilum is above the first constriction."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Ureterovesical junction: where the ureter enters the bladder."
 },
 {
  "id": "anat.A-57.s",
  "t": "anat7",
  "c": "A-57",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "Why do the three constrictions matter clinically?",
  "o": [
   "They are the widest points of the ureter",
   "They carry the richest blood supply of the whole ureter wall",
   "They contain valves that stop reflux",
   "They are the narrowest points, where stones may impact"
  ],
  "a": 3,
  "e": "The deck says these are the narrowest points of the ureteric lumen and potential sites of stone impaction.",
  "why": [
   "They are narrow, not wide.",
   "Blood supply is not the reason given.",
   "The deck describes no valves here.",
   "Correct: the narrowest points, so stones lodge there."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "These are the narrowest points of the ureteric lumen and are potential sites where stones may become impacted."
 },
 {
  "id": "anat.A-57.b",
  "t": "anat7",
  "c": "A-57",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "Stones tend to lodge at the three constrictions because they are ...",
  "o": [
   "They are the widest points of the ureter",
   "They carry the richest blood supply of the whole ureter wall",
   "They contain valves that stop reflux",
   "They are the narrowest points, where stones may impact"
  ],
  "a": 3,
  "e": "The deck says these are the narrowest points of the ureteric lumen and potential sites of stone impaction.",
  "why": [
   "They are narrow, not wide.",
   "Blood supply is not the reason given.",
   "The deck describes no valves here.",
   "Correct: the narrowest points, so stones lodge there."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "These are the narrowest points of the ureteric lumen and are potential sites where stones may become impacted."
 },
 {
  "id": "anat.A-58.s",
  "t": "anat7",
  "c": "A-58",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "Renal colic pain is referred to the flank, loin and groin because the afferent nerves enter the cord at ...",
  "o": [
   "T4 to T6, the upper abdominal segments",
   "S2 to S4",
   "T11, T12, L1 and L2",
   "C3 to C5"
  ],
  "a": 2,
  "e": "The afferent nerves reach the cord at T11, T12, L1 and L2, so pain is referred to flank, loin and groin.",
  "why": [
   "Those levels supply the upper abdomen and chest.",
   "Those are the parasympathetic levels for micturition.",
   "Correct: T11, T12, L1 and L2.",
   "Those are neck levels."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Renal Colic The renal pelvis and the ureter send their afferent nerves into the spinal cord at segments T11 and 12 and L1 and 2."
 },
 {
  "id": "anat.A-58.b",
  "t": "anat7",
  "c": "A-58",
  "src": "Anatomy lecture · slide 17",
  "page": 17,
  "slide": "17",
  "q": "Which cord segments receive the afferent nerves of renal colic?",
  "o": [
   "T4 to T6, the upper abdominal segments",
   "S2 to S4",
   "T11, T12, L1 and L2",
   "C3 to C5"
  ],
  "a": 2,
  "e": "The afferent nerves reach the cord at T11, T12, L1 and L2, so pain is referred to flank, loin and groin.",
  "why": [
   "Those levels supply the upper abdomen and chest.",
   "Those are the parasympathetic levels for micturition.",
   "Correct: T11, T12, L1 and L2.",
   "Those are neck levels."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Renal Colic The renal pelvis and the ureter send their afferent nerves into the spinal cord at segments T11 and 12 and L1 and 2."
 },
 {
  "id": "anat.A-59.s",
  "t": "anat8",
  "c": "A-59",
  "src": "Anatomy lecture · slide 18",
  "page": 18,
  "slide": "18",
  "q": "The bladder lies in the pelvis ...",
  "o": [
   "Above and behind the pubic bone",
   "Behind the sacrum only",
   "In front of the pubic symphysis",
   "Inside the peritoneum entirely"
  ],
  "a": 0,
  "e": "The bladder is a muscular sac in the pelvis, above and behind the pubic bone.",
  "why": [
   "Correct: above and behind the pubic bone.",
   "The rectum is in front of the sacrum.",
   "It lies behind, not in front of, the pubic bone.",
   "The bladder is extraperitoneal when full."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Located in the pelvis, above and behind the pubic bone."
 },
 {
  "id": "anat.A-60.s",
  "t": "anat8",
  "c": "A-60",
  "src": "Anatomy lecture · slide 18",
  "page": 18,
  "slide": "18",
  "q": "The bladder capacity stated in the deck is ...",
  "o": [
   "50-100 mL, accommodating 200 mL",
   "500-800 mL, accommodating 1000 mL",
   "120-300 mL, accommodating about 500 mL",
   "120-300 mL, accommodating about 1500 mL"
  ],
  "a": 2,
  "e": "The deck gives a capacity of 120-300 mL and says it can accommodate approximately 500 mL.",
  "why": [
   "Both figures are too small.",
   "Both figures are too large.",
   "Correct: 120-300 mL, up to about 500 mL.",
   "The accommodation figure is three times the deck's."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Capacity stated in the source: 120-300 mL; it can accommodate approximately 500 Ml ."
 },
 {
  "id": "anat.A-60.b",
  "t": "anat8",
  "c": "A-60",
  "src": "Anatomy lecture · slide 18",
  "page": 18,
  "slide": "18",
  "q": "What capacity does the deck give for the bladder, and how much can it accommodate?",
  "o": [
   "50-100 mL, accommodating 200 mL",
   "500-800 mL, accommodating 1000 mL",
   "120-300 mL, accommodating about 500 mL",
   "120-300 mL, accommodating about 1500 mL"
  ],
  "a": 2,
  "e": "The deck gives a capacity of 120-300 mL and says it can accommodate approximately 500 mL.",
  "why": [
   "Both figures are too small.",
   "Both figures are too large.",
   "Correct: 120-300 mL, up to about 500 mL.",
   "The accommodation figure is three times the deck's."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Capacity stated in the source: 120-300 mL; it can accommodate approximately 500 Ml ."
 },
 {
  "id": "anat.A-61.s",
  "t": "anat8",
  "c": "A-61",
  "src": "Anatomy lecture · after slide 18",
  "page": null,
  "slide": "after slide 18",
  "q": "The median umbilical ligament is ...",
  "o": [
   "A single midline cord from the urachus",
   "A pair of cords from the umbilical arteries",
   "A fold of peritoneum",
   "The remnant of the vitelline duct"
  ],
  "a": 0,
  "e": "It is a single midline cord formed from the remnant of the fetal urachus.",
  "why": [
   "Correct: one midline cord from the urachus.",
   "The paired cords are the medial umbilical ligaments.",
   "It is a fibrous cord, not a peritoneal fold.",
   "The vitelline duct gives the ileal diverticulum."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The median umbilical ligament is a single midline"
 },
 {
  "id": "anat.A-61.b",
  "t": "anat8",
  "c": "A-61",
  "src": "Anatomy lecture · after slide 18",
  "page": null,
  "slide": "after slide 18",
  "q": "The median umbilical ligament is formed from the remnant of which fetal structure?",
  "o": [
   "A single midline cord from the urachus",
   "A pair of cords from the umbilical arteries",
   "A fold of peritoneum",
   "The remnant of the vitelline duct"
  ],
  "a": 0,
  "e": "It is a single midline cord formed from the remnant of the fetal urachus.",
  "why": [
   "Correct: one midline cord from the urachus.",
   "The paired cords are the medial umbilical ligaments.",
   "It is a fibrous cord, not a peritoneal fold.",
   "The vitelline duct gives the ileal diverticulum."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The median umbilical ligament is a single midline"
 },
 {
  "id": "anat.A-62.s",
  "t": "anat8",
  "c": "A-62",
  "src": "Anatomy lecture · after slide 18",
  "page": null,
  "slide": "after slide 18",
  "q": "The medial umbilical ligaments are ...",
  "o": [
   "A single cord from the urachus",
   "Remnants of the umbilical vein",
   "Bands of the bladder's own muscle wall, running upwards",
   "Paired cords from the closed umbilical arteries"
  ],
  "a": 3,
  "e": "They are paired structures on either side, formed from the closed parts of the fetal umbilical arteries.",
  "why": [
   "The single cord is the median ligament.",
   "The umbilical vein becomes the ligamentum teres.",
   "They are fibrous remnants, not muscle.",
   "Correct: paired cords from the umbilical arteries."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "while the medial umbilical ligaments are paired"
 },
 {
  "id": "anat.A-63.s",
  "t": "anat8",
  "c": "A-63",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "The apex of the bladder is directed anteriorly and is connected to the umbilicus by ...",
  "o": [
   "The median umbilical ligament",
   "The medial umbilical ligament",
   "The urachal artery",
   "The round ligament"
  ],
  "a": 0,
  "e": "The apex points anteriorly and is tied to the umbilicus by the median umbilical ligament.",
  "why": [
   "Correct: the median umbilical ligament.",
   "The medial ligaments are paired and lateral.",
   "There is no urachal artery in the deck's description.",
   "The round ligament belongs to the uterus."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Urinary bladder: parts Apex: directed anteriorly, behind the pubic symphysis; connected to the umbilicus by the median umbilical ligament."
 },
 {
  "id": "anat.A-63.b",
  "t": "anat8",
  "c": "A-63",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "What connects the apex of the bladder to the umbilicus?",
  "o": [
   "The median umbilical ligament",
   "The medial umbilical ligament",
   "The urachal artery",
   "The round ligament"
  ],
  "a": 0,
  "e": "The apex points anteriorly and is tied to the umbilicus by the median umbilical ligament.",
  "why": [
   "Correct: the median umbilical ligament.",
   "The medial ligaments are paired and lateral.",
   "There is no urachal artery in the deck's description.",
   "The round ligament belongs to the uterus."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Urinary bladder: parts Apex: directed anteriorly, behind the pubic symphysis; connected to the umbilicus by the median umbilical ligament."
 },
 {
  "id": "anat.A-64.s",
  "t": "anat8",
  "c": "A-64",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "The fundus, or base, of the bladder is ...",
  "o": [
   "Directed anteriorly and rounded",
   "The lowest part, continuous with the urethra",
   "Directed posteriorly and triangular",
   "The part between apex and base"
  ],
  "a": 2,
  "e": "The deck describes the fundus as directed posteriorly and triangular in shape.",
  "why": [
   "Anterior direction belongs to the apex.",
   "The lowest part is the neck.",
   "Correct: posterior and triangular.",
   "That is the body."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Fundus (base): directed posteriorly and triangular in shape."
 },
 {
  "id": "anat.A-64.b",
  "t": "anat8",
  "c": "A-64",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "How is the fundus of the bladder described?",
  "o": [
   "Directed anteriorly and rounded",
   "The lowest part, continuous with the urethra",
   "Directed posteriorly and triangular",
   "The part between apex and base"
  ],
  "a": 2,
  "e": "The deck describes the fundus as directed posteriorly and triangular in shape.",
  "why": [
   "Anterior direction belongs to the apex.",
   "The lowest part is the neck.",
   "Correct: posterior and triangular.",
   "That is the body."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Fundus (base): directed posteriorly and triangular in shape."
 },
 {
  "id": "anat.A-65.s",
  "t": "anat8",
  "c": "A-65",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "The neck of the bladder is directed downwards and is continuous with ...",
  "o": [
   "The ureter",
   "The urethra",
   "The vas deferens",
   "The rectum"
  ],
  "a": 1,
  "e": "The neck is directed downwards and is continuous with the urethra.",
  "why": [
   "The ureters enter at the posterosuperior angle.",
   "Correct: the urethra.",
   "The vas deferens relates posteriorly in the male.",
   "The rectum lies behind the bladder."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Neck: directed downwards; formed by convergence of the fundus and the two inferolateral surfaces; continuous with the urethra."
 },
 {
  "id": "anat.A-65.b",
  "t": "anat8",
  "c": "A-65",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "The neck of the bladder continues as which structure?",
  "o": [
   "The ureter",
   "The urethra",
   "The vas deferens",
   "The rectum"
  ],
  "a": 1,
  "e": "The neck is directed downwards and is continuous with the urethra.",
  "why": [
   "The ureters enter at the posterosuperior angle.",
   "Correct: the urethra.",
   "The vas deferens relates posteriorly in the male.",
   "The rectum lies behind the bladder."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Neck: directed downwards; formed by convergence of the fundus and the two inferolateral surfaces; continuous with the urethra."
 },
 {
  "id": "anat.A-66.s",
  "t": "anat8",
  "c": "A-66",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "The body of the bladder is ...",
  "o": [
   "The triangular posterior surface",
   "The part that continues as the urethra",
   "The point where the ureters enter",
   "The main part between apex and base"
  ],
  "a": 3,
  "e": "The body is the main part between the apex and the base.",
  "why": [
   "That is the fundus.",
   "That is the neck.",
   "The ureters enter at the base of the trigone.",
   "Correct: between apex and base."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Body: the main part between the apex and base."
 },
 {
  "id": "anat.A-66.b",
  "t": "anat8",
  "c": "A-66",
  "src": "Anatomy lecture · slide 19",
  "page": 19,
  "slide": "19",
  "q": "Which part of the bladder lies between apex and base?",
  "o": [
   "The triangular posterior surface",
   "The part that continues as the urethra",
   "The point where the ureters enter",
   "The main part between apex and base"
  ],
  "a": 3,
  "e": "The body is the main part between the apex and the base.",
  "why": [
   "That is the fundus.",
   "That is the neck.",
   "The ureters enter at the base of the trigone.",
   "Correct: between apex and base."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Body: the main part between the apex and base."
 },
 {
  "id": "anat.A-67.s",
  "t": "anat8",
  "c": "A-67",
  "src": "Anatomy lecture · slide 20",
  "page": 20,
  "slide": "20",
  "q": "The posterior relations of the male bladder are ...",
  "o": [
   "The uterus and the vaginal vault",
   "The pubic symphysis and the prostate",
   "The rectovesical pouch, seminal vesicles and vas deferens",
   "The sacrum, the coccyx and the anal canal lying behind it all"
  ],
  "a": 2,
  "e": "In the male the base relates to the rectovesical pouch, the seminal vesicles and the vas deferens.",
  "why": [
   "Those are female relations.",
   "The symphysis is anterior.",
   "Correct: rectovesical pouch, seminal vesicles, vas deferens.",
   "The sacrum is behind the rectum, not on the bladder's base."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Rectovesical pouch, seminal vesicles, vas"
 },
 {
  "id": "anat.A-68.s",
  "t": "anat8",
  "c": "A-68",
  "src": "Anatomy lecture · slide 20",
  "page": 20,
  "slide": "20",
  "q": "The posterior relations of the female bladder are ...",
  "o": [
   "The rectovesical pouch and seminal vesicles",
   "The prostate and the urogenital diaphragm",
   "The obturator internus and levator ani muscles on each side of the pelvis",
   "The supravaginal part of the cervix and the uterovesical pouch"
  ],
  "a": 3,
  "e": "In the female the base relates to the supravaginal part of the cervix and the uterovesical pouch.",
  "why": [
   "Those are male relations.",
   "The prostate exists only in the male.",
   "Those are inferolateral relations.",
   "Correct: the supravaginal cervix and uterovesical pouch."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Posterior surface (base) Supravaginal part of cervix, uterovesical pouch"
 },
 {
  "id": "anat.A-69.s",
  "t": "anat8",
  "c": "A-69",
  "src": "Anatomy lecture · slide 20",
  "page": 20,
  "slide": "20",
  "q": "The superior surface of the bladder relates to ...",
  "o": [
   "The ileum and the sigmoid colon",
   "The prostate and the urethra",
   "The obturator internus only",
   "The pubic bones"
  ],
  "a": 0,
  "e": "The superior surface relates to the ileum and the sigmoid colon.",
  "why": [
   "Correct: ileum and sigmoid colon.",
   "Those lie below the bladder.",
   "The obturator internus is inferolateral.",
   "The pubic bones are anterior."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Superior surface Ileum and sigmoid colon"
 },
 {
  "id": "anat.A-69.b",
  "t": "anat8",
  "c": "A-69",
  "src": "Anatomy lecture · slide 20",
  "page": 20,
  "slide": "20",
  "q": "Which bowel loops rest on the superior surface of the bladder?",
  "o": [
   "The ileum and the sigmoid colon",
   "The prostate and the urethra",
   "The obturator internus only",
   "The pubic bones"
  ],
  "a": 0,
  "e": "The superior surface relates to the ileum and the sigmoid colon.",
  "why": [
   "Correct: ileum and sigmoid colon.",
   "Those lie below the bladder.",
   "The obturator internus is inferolateral.",
   "The pubic bones are anterior."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Superior surface Ileum and sigmoid colon"
 },
 {
  "id": "anat.A-70.s",
  "t": "anat8",
  "c": "A-70",
  "src": "Anatomy lecture · slide 20",
  "page": 20,
  "slide": "20",
  "q": "The inferolateral surfaces of the bladder rest on ...",
  "o": [
   "The ileum and sigmoid colon",
   "The prostate and seminal vesicles",
   "The rectum and the anal canal behind the bladder",
   "The obturator internus and levator ani"
  ],
  "a": 3,
  "e": "The inferolateral surfaces relate to the obturator internus and levator ani muscles.",
  "why": [
   "Those relate to the superior surface.",
   "Those are posterior relations in the male.",
   "Those lie behind the bladder.",
   "Correct: obturator internus and levator ani."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Inferolateral surfaces Obturator internus and levator ani muscles Obturator internus and levator ani muscles"
 },
 {
  "id": "anat.A-71.s",
  "t": "anat8",
  "c": "A-71",
  "src": "Anatomy lecture · slide 20",
  "page": 20,
  "slide": "20",
  "q": "The neck of the bladder relates to the prostate in the male and to what in the female?",
  "o": [
   "The urogenital diaphragm",
   "The uterus",
   "The rectum",
   "The obturator internus"
  ],
  "a": 0,
  "e": "The neck relates to the prostate in the male and to the urogenital diaphragm in the female.",
  "why": [
   "Correct: the urogenital diaphragm.",
   "The uterus relates to the base, not the neck.",
   "The rectum is behind.",
   "The obturator internus is an inferolateral relation."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Neck Prostate Urogenital diaphragm"
 },
 {
  "id": "anat.A-72.s",
  "t": "anat9",
  "c": "A-72",
  "src": "Anatomy lecture · slide 21",
  "page": 21,
  "slide": "21",
  "q": "The internal urethral sphincter is present ...",
  "o": [
   "In both sexes, skeletal muscle, voluntary",
   "Only in males, smooth muscle, under autonomic control",
   "Only in females, smooth muscle, voluntary",
   "In both sexes, and it prevents seminal regurgitation"
  ],
  "a": 1,
  "e": "The deck describes it as present only in males, of circular smooth muscle under autonomic control, preventing seminal regurgitation.",
  "why": [
   "That describes the external sphincter.",
   "Correct: males only, smooth muscle, autonomic.",
   "It is not present in females in this description.",
   "Its seminal function is male, so it cannot be in both sexes."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Bladder sphincters Internal urethral sphincter: Present only in males (as described in the source)."
 },
 {
  "id": "anat.A-72.b",
  "t": "anat9",
  "c": "A-72",
  "src": "Anatomy lecture · slide 21",
  "page": 21,
  "slide": "21",
  "q": "Which statement about the internal urethral sphincter is right?",
  "o": [
   "In both sexes, skeletal muscle, voluntary",
   "Only in males, smooth muscle, under autonomic control",
   "Only in females, smooth muscle, voluntary",
   "In both sexes, and it prevents seminal regurgitation"
  ],
  "a": 1,
  "e": "The deck describes it as present only in males, of circular smooth muscle under autonomic control, preventing seminal regurgitation.",
  "why": [
   "That describes the external sphincter.",
   "Correct: males only, smooth muscle, autonomic.",
   "It is not present in females in this description.",
   "Its seminal function is male, so it cannot be in both sexes."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Bladder sphincters Internal urethral sphincter: Present only in males (as described in the source)."
 },
 {
  "id": "anat.A-73.s",
  "t": "anat9",
  "c": "A-73",
  "src": "Anatomy lecture · slide 21",
  "page": 21,
  "slide": "21",
  "q": "The external urethral sphincter is ...",
  "o": [
   "Skeletal muscle, voluntary, in both sexes",
   "Smooth muscle, autonomic, in males only",
   "Smooth muscle, autonomic, in both sexes",
   "Skeletal muscle, involuntary, in females only"
  ],
  "a": 0,
  "e": "It is present in both sexes, made of skeletal muscle and under voluntary control.",
  "why": [
   "Correct: skeletal, voluntary, both sexes.",
   "That mixes up the internal sphincter.",
   "Smooth and autonomic describes the internal one.",
   "It is voluntary and present in both sexes."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "External urethral sphincter: Present in both sexes; skeletal muscle under voluntary control."
 },
 {
  "id": "anat.A-74.s",
  "t": "anat9",
  "c": "A-74",
  "src": "Anatomy lecture · slide 22",
  "page": 22,
  "slide": "22",
  "q": "The arterial supply of the bladder is mainly ...",
  "o": [
   "The renal and gonadal arteries",
   "The superior and inferior vesical arteries",
   "The internal pudendal artery alone, on each side",
   "The obturator artery alone"
  ],
  "a": 1,
  "e": "The main supply is the superior and inferior vesical arteries, with the obturator and inferior gluteal contributing.",
  "why": [
   "Those supply the kidney and gonad.",
   "Correct: the vesical arteries.",
   "The pudendal artery is not the main supply here.",
   "The obturator artery is only a contribution."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Bladder: blood supply and venous drainage Arterial supply: superior and inferior vesical arteries."
 },
 {
  "id": "anat.A-74.b",
  "t": "anat9",
  "c": "A-74",
  "src": "Anatomy lecture · slide 22",
  "page": 22,
  "slide": "22",
  "q": "Which arteries are named as the main supply to the bladder?",
  "o": [
   "The renal and gonadal arteries",
   "The superior and inferior vesical arteries",
   "The internal pudendal artery alone, on each side",
   "The obturator artery alone"
  ],
  "a": 1,
  "e": "The main supply is the superior and inferior vesical arteries, with the obturator and inferior gluteal contributing.",
  "why": [
   "Those supply the kidney and gonad.",
   "Correct: the vesical arteries.",
   "The pudendal artery is not the main supply here.",
   "The obturator artery is only a contribution."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Bladder: blood supply and venous drainage Arterial supply: superior and inferior vesical arteries."
 },
 {
  "id": "anat.A-75.s",
  "t": "anat9",
  "c": "A-75",
  "src": "Anatomy lecture · slide 22",
  "page": 22,
  "slide": "22",
  "q": "In females, which arteries add to the bladder's supply?",
  "o": [
   "The uterine and vaginal arteries",
   "The testicular arteries",
   "The superior mesenteric artery",
   "The lateral thoracic artery"
  ],
  "a": 0,
  "e": "In females the uterine and vaginal arteries also contribute to the bladder's supply.",
  "why": [
   "Correct: the uterine and vaginal arteries.",
   "The testicular artery exists in the male.",
   "The superior mesenteric supplies the gut.",
   "The lateral thoracic supplies the chest wall."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "In females: uterine and vaginal arteries also contribute."
 },
 {
  "id": "anat.A-75.b",
  "t": "anat9",
  "c": "A-75",
  "src": "Anatomy lecture · slide 22",
  "page": 22,
  "slide": "22",
  "q": "Which extra arteries supply the female bladder?",
  "o": [
   "The uterine and vaginal arteries",
   "The testicular arteries",
   "The superior mesenteric artery",
   "The lateral thoracic artery"
  ],
  "a": 0,
  "e": "In females the uterine and vaginal arteries also contribute to the bladder's supply.",
  "why": [
   "Correct: the uterine and vaginal arteries.",
   "The testicular artery exists in the male.",
   "The superior mesenteric supplies the gut.",
   "The lateral thoracic supplies the chest wall."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "In females: uterine and vaginal arteries also contribute."
 },
 {
  "id": "anat.A-76.s",
  "t": "anat9",
  "c": "A-76",
  "src": "Anatomy lecture · slide 22",
  "page": 22,
  "slide": "22",
  "q": "The bladder's venous drainage runs from the vesical plexus to ...",
  "o": [
   "The inferior vena cava directly",
   "The portal vein",
   "The internal iliac veins",
   "The renal veins"
  ],
  "a": 2,
  "e": "The vesical venous plexus drains into the internal iliac veins.",
  "why": [
   "The bladder does not drain straight into the cava.",
   "The portal vein drains the gut.",
   "Correct: the internal iliac veins.",
   "The renal veins receive renal blood."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Venous drainage: vesical venous plexus → internal iliac veins."
 },
 {
  "id": "anat.A-76.b",
  "t": "anat9",
  "c": "A-76",
  "src": "Anatomy lecture · slide 22",
  "page": 22,
  "slide": "22",
  "q": "Where does the vesical venous plexus drain?",
  "o": [
   "The inferior vena cava directly",
   "The portal vein",
   "The internal iliac veins",
   "The renal veins"
  ],
  "a": 2,
  "e": "The vesical venous plexus drains into the internal iliac veins.",
  "why": [
   "The bladder does not drain straight into the cava.",
   "The portal vein drains the gut.",
   "Correct: the internal iliac veins.",
   "The renal veins receive renal blood."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Venous drainage: vesical venous plexus → internal iliac veins."
 },
 {
  "id": "anat.A-77.s",
  "t": "anat9",
  "c": "A-77",
  "src": "Anatomy lecture · slide 23",
  "page": 23,
  "slide": "23",
  "q": "The sympathetic hypogastric nerve (T12-L2) does what to the bladder?",
  "o": [
   "Contracts the muscle, causing micturition",
   "Relaxes the muscle, promoting retention",
   "Supplies the external sphincter",
   "Has no effect on the bladder"
  ],
  "a": 1,
  "e": "The sympathetic hypogastric nerve relaxes the bladder muscle and promotes urine retention.",
  "why": [
   "Contraction is the parasympathetic effect.",
   "Correct: it relaxes the muscle and retains urine.",
   "The external sphincter is pudendal, somatic.",
   "It has a clear effect on the bladder."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Sympathetic: hypogastric nerve (T12-L2) Relaxes the bladder muscle, promoting urine retention"
 },
 {
  "id": "anat.A-77.b",
  "t": "anat9",
  "c": "A-77",
  "src": "Anatomy lecture · slide 23",
  "page": 23,
  "slide": "23",
  "q": "Which nerve relaxes the bladder muscle and promotes urine retention?",
  "o": [
   "Contracts the muscle, causing micturition",
   "Relaxes the muscle, promoting retention",
   "Supplies the external sphincter",
   "Has no effect on the bladder"
  ],
  "a": 1,
  "e": "The sympathetic hypogastric nerve relaxes the bladder muscle and promotes urine retention.",
  "why": [
   "Contraction is the parasympathetic effect.",
   "Correct: it relaxes the muscle and retains urine.",
   "The external sphincter is pudendal, somatic.",
   "It has a clear effect on the bladder."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Sympathetic: hypogastric nerve (T12-L2) Relaxes the bladder muscle, promoting urine retention"
 },
 {
  "id": "anat.A-78.s",
  "t": "anat9",
  "c": "A-78",
  "src": "Anatomy lecture · slide 23",
  "page": 23,
  "slide": "23",
  "q": "The parasympathetic pelvic nerve (S2-S4) does what to the bladder?",
  "o": [
   "Relaxes the muscle and retains urine",
   "Supplies the external urethral sphincter",
   "Carries pain from the bladder wall only, not from the ureter",
   "Contracts the muscle, stimulating micturition"
  ],
  "a": 3,
  "e": "The pelvic nerve contracts the bladder muscle and stimulates micturition.",
  "why": [
   "Relaxation is the sympathetic effect.",
   "The sphincter is supplied by the pudendal nerve.",
   "Its role here is motor to the muscle.",
   "Correct: it contracts the muscle and empties the bladder."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Parasympathetic: pelvic nerve (S2-S4) Contracts the bladder muscle, stimulating micturition"
 },
 {
  "id": "anat.A-79.s",
  "t": "anat9",
  "c": "A-79",
  "src": "Anatomy lecture · slide 23",
  "page": 23,
  "slide": "23",
  "q": "The pudendal nerve (S2-S4) supplies ...",
  "o": [
   "The external urethral sphincter, giving voluntary control",
   "The bladder muscle, contracting it",
   "The internal urethral sphincter only",
   "The ureteric smooth muscle of the lower third, but not the bladder wall"
  ],
  "a": 0,
  "e": "The somatic pudendal nerve supplies the external urethral sphincter and gives voluntary control over micturition.",
  "why": [
   "Correct: the external sphincter and voluntary control.",
   "The muscle is autonomic, not pudendal.",
   "The internal sphincter is smooth muscle under autonomic control.",
   "The ureter has its own autonomic supply."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Somatic: pudendal nerve (S2-S4)"
 },
 {
  "id": "anat.A-80.s",
  "t": "anat10",
  "c": "A-80",
  "src": "Anatomy lecture · slide 24",
  "page": 24,
  "slide": "24",
  "q": "The male urethra is approximately ...",
  "o": [
   "4 cm long",
   "25-30 cm long",
   "15-20 cm long",
   "8-10 cm long"
  ],
  "a": 2,
  "e": "The deck gives the male urethra as approximately 15-20 cm long.",
  "why": [
   "That is the female urethra.",
   "That is the length of the ureter.",
   "Correct: 15-20 cm.",
   "Too short for the male urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Male urethra: approximately 15-20 cm long."
 },
 {
  "id": "anat.A-80.b",
  "t": "anat10",
  "c": "A-80",
  "src": "Anatomy lecture · slide 24",
  "page": 24,
  "slide": "24",
  "q": "Give the length of the male urethra.",
  "o": [
   "4 cm long",
   "25-30 cm long",
   "15-20 cm long",
   "8-10 cm long"
  ],
  "a": 2,
  "e": "The deck gives the male urethra as approximately 15-20 cm long.",
  "why": [
   "That is the female urethra.",
   "That is the length of the ureter.",
   "Correct: 15-20 cm.",
   "Too short for the male urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Male urethra: approximately 15-20 cm long."
 },
 {
  "id": "anat.A-81.s",
  "t": "anat10",
  "c": "A-81",
  "src": "Anatomy lecture · slide 24",
  "page": 24,
  "slide": "24",
  "q": "The female urethra is approximately ...",
  "o": [
   "4 cm long",
   "8 cm long",
   "15-20 cm long",
   "2 cm long"
  ],
  "a": 0,
  "e": "The female urethra is approximately 4 cm long.",
  "why": [
   "Correct: 4 cm.",
   "Double the stated length.",
   "That is the male urethra.",
   "2 cm is the membranous part of the male urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Female urethra: approximately 4 cm long."
 },
 {
  "id": "anat.A-81.b",
  "t": "anat10",
  "c": "A-81",
  "src": "Anatomy lecture · slide 24",
  "page": 24,
  "slide": "24",
  "q": "How long is the female urethra in the deck?",
  "o": [
   "4 cm long",
   "8 cm long",
   "15-20 cm long",
   "2 cm long"
  ],
  "a": 0,
  "e": "The female urethra is approximately 4 cm long.",
  "why": [
   "Correct: 4 cm.",
   "Double the stated length.",
   "That is the male urethra.",
   "2 cm is the membranous part of the male urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Female urethra: approximately 4 cm long."
 },
 {
  "id": "anat.A-82.s",
  "t": "anat10",
  "c": "A-82",
  "src": "Anatomy lecture · slide 24",
  "page": 24,
  "slide": "24",
  "q": "The male urethra is described in three parts. Which?",
  "o": [
   "Prostatic, bulbar and glandular",
   "Membranous, spongy and fossa",
   "Pelvic, perineal and penile",
   "Prostatic, membranous and penile"
  ],
  "a": 3,
  "e": "The three parts are the prostatic, membranous and penile (spongy) urethra.",
  "why": [
   "Bulbar and glandular are not the deck's names.",
   "The fossa navicularis is a dilatation, not a part.",
   "Pelvic and perineal are not the deck's division.",
   "Correct: prostatic, membranous, penile."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The male urethra is described in three parts: prostatic, membranous and penile (spongy)."
 },
 {
  "id": "anat.A-82.b",
  "t": "anat10",
  "c": "A-82",
  "src": "Anatomy lecture · slide 24",
  "page": 24,
  "slide": "24",
  "q": "Name the three parts of the male urethra.",
  "o": [
   "Prostatic, bulbar and glandular",
   "Membranous, spongy and fossa",
   "Pelvic, perineal and penile",
   "Prostatic, membranous and penile"
  ],
  "a": 3,
  "e": "The three parts are the prostatic, membranous and penile (spongy) urethra.",
  "why": [
   "Bulbar and glandular are not the deck's names.",
   "The fossa navicularis is a dilatation, not a part.",
   "Pelvic and perineal are not the deck's division.",
   "Correct: prostatic, membranous, penile."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The male urethra is described in three parts: prostatic, membranous and penile (spongy)."
 },
 {
  "id": "anat.A-83.s",
  "t": "anat10",
  "c": "A-83",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "The prostatic urethra is ...",
  "o": [
   "2 cm, the shortest and narrowest part",
   "3 cm, the widest and most dilatable part",
   "16 cm, the longest part",
   "4 cm, the part in the corpus spongiosum"
  ],
  "a": 1,
  "e": "The prostatic urethra is 3 cm, the widest and most dilatable part, receiving the ejaculatory and prostatic ducts.",
  "why": [
   "That describes the membranous part.",
   "Correct: 3 cm, widest and most dilatable.",
   "That describes the penile part.",
   "The corpus spongiosum houses the penile urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Widest and most dilatable part Shortest and narrowest part Longest part"
 },
 {
  "id": "anat.A-83.b",
  "t": "anat10",
  "c": "A-83",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "Which description fits the prostatic urethra?",
  "o": [
   "2 cm, the shortest and narrowest part",
   "3 cm, the widest and most dilatable part",
   "16 cm, the longest part",
   "4 cm, the part in the corpus spongiosum"
  ],
  "a": 1,
  "e": "The prostatic urethra is 3 cm, the widest and most dilatable part, receiving the ejaculatory and prostatic ducts.",
  "why": [
   "That describes the membranous part.",
   "Correct: 3 cm, widest and most dilatable.",
   "That describes the penile part.",
   "The corpus spongiosum houses the penile urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Widest and most dilatable part Shortest and narrowest part Longest part"
 },
 {
  "id": "anat.A-84.s",
  "t": "anat10",
  "c": "A-84",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "The membranous urethra is ...",
  "o": [
   "2 cm, the shortest and narrowest part",
   "3 cm, the widest part",
   "16 cm, the longest part",
   "The part inside the corpus spongiosum"
  ],
  "a": 0,
  "e": "The membranous urethra is 2 cm, the shortest and narrowest part, passing through the urogenital diaphragm.",
  "why": [
   "Correct: 2 cm, shortest and narrowest.",
   "That is the prostatic part.",
   "That is the penile part.",
   "The corpus spongiosum holds the penile urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Widest and most dilatable part Shortest and narrowest part Longest part"
 },
 {
  "id": "anat.A-85.s",
  "t": "anat10",
  "c": "A-85",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "The penile (spongy) urethra is ...",
  "o": [
   "3 cm, passing through the prostate",
   "16 cm, passing through the corpus spongiosum",
   "2 cm, passing through the urogenital diaphragm",
   "4 cm, opening at the vestibule"
  ],
  "a": 1,
  "e": "The penile urethra is 16 cm, the longest part, and passes through the corpus spongiosum.",
  "why": [
   "3 cm through the prostate is the prostatic part.",
   "Correct: 16 cm through the corpus spongiosum.",
   "2 cm through the diaphragm is the membranous part.",
   "4 cm at the vestibule is the female urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Widest and most dilatable part Shortest and narrowest part Longest part"
 },
 {
  "id": "anat.A-85.b",
  "t": "anat10",
  "c": "A-85",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "The longest part of the male urethra is the ...",
  "o": [
   "3 cm, passing through the prostate",
   "16 cm, passing through the corpus spongiosum",
   "2 cm, passing through the urogenital diaphragm",
   "4 cm, opening at the vestibule"
  ],
  "a": 1,
  "e": "The penile urethra is 16 cm, the longest part, and passes through the corpus spongiosum.",
  "why": [
   "3 cm through the prostate is the prostatic part.",
   "Correct: 16 cm through the corpus spongiosum.",
   "2 cm through the diaphragm is the membranous part.",
   "4 cm at the vestibule is the female urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Widest and most dilatable part Shortest and narrowest part Longest part"
 },
 {
  "id": "anat.A-86.s",
  "t": "anat10",
  "c": "A-86",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "The distal dilatation of the spongy urethra is called ...",
  "o": [
   "The verumontanum",
   "The urogenital diaphragm",
   "The trigone",
   "The fossa navicularis"
  ],
  "a": 3,
  "e": "The distal dilatation of the spongy urethra forms the fossa navicularis.",
  "why": [
   "The verumontanum is in the prostatic urethra.",
   "The diaphragm is a muscular floor, not a dilatation.",
   "The trigone is in the bladder.",
   "Correct: the fossa navicularis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Cowper's gland surrounds this part but Distal dilatation forms the fossa navicularis;"
 },
 {
  "id": "anat.A-87.s",
  "t": "anat10",
  "c": "A-87",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "The arterial supply of the prostatic urethra comes from ...",
  "o": [
   "The bulbourethral artery",
   "Direct branches of the internal pudendal artery",
   "The inferior vesical artery",
   "The obturator artery and its branches"
  ],
  "a": 2,
  "e": "The prostatic urethra takes the inferior vesical artery, the membranous the bulbourethral, and the penile the internal pudendal branches.",
  "why": [
   "The bulbourethral artery supplies the membranous part.",
   "The pudendal branches supply the penile part.",
   "Correct: the inferior vesical artery.",
   "The obturator artery is not named for any part."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Inferior vesical artery (branch of internal Bulbourethral artery (branch of internal Direct branches from internal pudendal"
 },
 {
  "id": "anat.A-87.b",
  "t": "anat10",
  "c": "A-87",
  "src": "Anatomy lecture · slide 25",
  "page": 25,
  "slide": "25",
  "q": "Match the urethral parts to their arteries: prostatic, membranous, penile.",
  "o": [
   "The bulbourethral artery",
   "Direct branches of the internal pudendal artery",
   "The inferior vesical artery",
   "The obturator artery and its branches"
  ],
  "a": 2,
  "e": "The prostatic urethra takes the inferior vesical artery, the membranous the bulbourethral, and the penile the internal pudendal branches.",
  "why": [
   "The bulbourethral artery supplies the membranous part.",
   "The pudendal branches supply the penile part.",
   "Correct: the inferior vesical artery.",
   "The obturator artery is not named for any part."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Inferior vesical artery (branch of internal Bulbourethral artery (branch of internal Direct branches from internal pudendal"
 },
 {
  "id": "anat.A-88.s",
  "t": "anat10",
  "c": "A-88",
  "src": "Anatomy lecture · slide 26",
  "page": 26,
  "slide": "26",
  "q": "In the female, the external urethral opening lies ...",
  "o": [
   "Anterior to the vaginal opening",
   "Posterior to the vaginal opening",
   "Inside the vagina",
   "On the clitoris"
  ],
  "a": 0,
  "e": "The external urethral opening is anterior to the vaginal opening.",
  "why": [
   "Correct: in front of the vaginal opening.",
   "It is in front, not behind.",
   "It opens at the vestibule, not inside the vagina.",
   "It is separate from the clitoris."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The external urethral opening is anterior to the vaginal opening."
 },
 {
  "id": "anat.A-89.s",
  "t": "anat10",
  "c": "A-89",
  "src": "Anatomy lecture · slide 26",
  "page": 26,
  "slide": "26",
  "q": "The blood supply of the female urethra is ...",
  "o": [
   "The renal and gonadal arteries",
   "The superior mesenteric and ileocolic arteries",
   "The obturator artery alone, with no other named vessels",
   "The inferior vesical, internal pudendal and vaginal vessels"
  ],
  "a": 3,
  "e": "The female urethra is supplied by the inferior vesical, internal pudendal and vaginal vessels.",
  "why": [
   "Those supply the kidney and gonad.",
   "Those are gut arteries.",
   "More than one set of vessels is named.",
   "Correct: inferior vesical, internal pudendal and vaginal vessels."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Blood supply : inferior vesical, internal pudendal and vaginal vessels (arteries and veins)."
 },
 {
  "id": "anat.A-90.s",
  "t": "anat11",
  "c": "A-90",
  "src": "Anatomy lecture · slide 28",
  "page": 28,
  "slide": "28",
  "q": "The kidney develops from ...",
  "o": [
   "Intermediate mesoderm forming the nephrogenic cord",
   "Ectoderm of the neural tube",
   "Endoderm of the hindgut",
   "Somatic mesoderm of the body wall, the limbs and the skin"
  ],
  "a": 0,
  "e": "The origin is intermediate mesoderm, which forms the nephrogenic cord.",
  "why": [
   "Correct: intermediate mesoderm and the nephrogenic cord.",
   "The neural tube is ectoderm and forms the nervous system.",
   "The hindgut is endoderm.",
   "The somatic mesoderm forms the body wall."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Development of the kidney: origin Origin: intermediate mesoderm, forming the nephrogenic cord."
 },
 {
  "id": "anat.A-90.b",
  "t": "anat11",
  "c": "A-90",
  "src": "Anatomy lecture · slide 28",
  "page": 28,
  "slide": "28",
  "q": "The kidney's origin is which germ layer and cord?",
  "o": [
   "Intermediate mesoderm forming the nephrogenic cord",
   "Ectoderm of the neural tube",
   "Endoderm of the hindgut",
   "Somatic mesoderm of the body wall, the limbs and the skin"
  ],
  "a": 0,
  "e": "The origin is intermediate mesoderm, which forms the nephrogenic cord.",
  "why": [
   "Correct: intermediate mesoderm and the nephrogenic cord.",
   "The neural tube is ectoderm and forms the nervous system.",
   "The hindgut is endoderm.",
   "The somatic mesoderm forms the body wall."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Development of the kidney: origin Origin: intermediate mesoderm, forming the nephrogenic cord."
 },
 {
  "id": "anat.A-91.s",
  "t": "anat11",
  "c": "A-91",
  "src": "Anatomy lecture · slide 28",
  "page": 28,
  "slide": "28",
  "q": "The three kidney systems appear in which sequence?",
  "o": [
   "Metanephric, mesonephric, pronephric",
   "Mesonephric, pronephric, metanephric",
   "Pronephric, metanephric, mesonephric",
   "Pronephric, mesonephric, metanephric"
  ],
  "a": 3,
  "e": "They appear in a cranial-to-caudal sequence: pronephric, mesonephric and metanephric.",
  "why": [
   "That is the reverse order.",
   "The pronephric comes before the mesonephric.",
   "The metanephric is last.",
   "Correct: pronephric, then mesonephric, then metanephric."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Three kidney systems develop within the nephrogenic cord over a few weeks."
 },
 {
  "id": "anat.A-92.s",
  "t": "anat11",
  "c": "A-92",
  "src": "Anatomy lecture · slide 29",
  "page": 29,
  "slide": "29",
  "q": "The pronephric kidney begins in the 4th week in the cervical region and ...",
  "o": [
   "Becomes the permanent kidney of the adult",
   "Degenerates without forming a functioning kidney",
   "Forms the ureteric bud of the metanephros",
   "Persists as the trigone of the bladder, as in the adult"
  ],
  "a": 1,
  "e": "The pronephric duct and tubules degenerate, and no functioning kidney is formed from them in humans.",
  "why": [
   "The metanephros is the permanent kidney.",
   "Correct: it degenerates.",
   "The ureteric bud comes from the mesonephric duct.",
   "The trigone comes from the mesonephric ducts, not the pronephros."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Duct and tubules degenerate; no Mesonephric duct gives rise to the ureteric Ureteric bud forms collecting system;"
 },
 {
  "id": "anat.A-93.s",
  "t": "anat11",
  "c": "A-93",
  "src": "Anatomy lecture · slide 29",
  "page": 29,
  "slide": "29",
  "q": "The mesonephric kidney lies in which region and for how long does it filter?",
  "o": [
   "Cervical, filtering in the 4th week only",
   "Sacral, filtering right up until birth and never stopping",
   "Thoracolumbar, filtering during the first trimester",
   "Pelvic, never filtering at all"
  ],
  "a": 2,
  "e": "The mesonephric kidney is a filtering system during the first trimester in the thoracolumbar region, and its duct gives the ureteric bud.",
  "why": [
   "That describes the pronephros.",
   "The metanephros starts in the sacral region.",
   "Correct: thoracolumbar, first trimester.",
   "The mesonephros does filter."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "of nephrogenic cord thoracolumbar region region"
 },
 {
  "id": "anat.A-93.b",
  "t": "anat11",
  "c": "A-93",
  "src": "Anatomy lecture · slide 29",
  "page": 29,
  "slide": "29",
  "q": "Which kidney system gives rise to the ureteric bud?",
  "o": [
   "Cervical, filtering in the 4th week only",
   "Sacral, filtering right up until birth and never stopping",
   "Thoracolumbar, filtering during the first trimester",
   "Pelvic, never filtering at all"
  ],
  "a": 2,
  "e": "The mesonephric kidney is a filtering system during the first trimester in the thoracolumbar region, and its duct gives the ureteric bud.",
  "why": [
   "That describes the pronephros.",
   "The metanephros starts in the sacral region.",
   "Correct: thoracolumbar, first trimester.",
   "The mesonephros does filter."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "of nephrogenic cord thoracolumbar region region"
 },
 {
  "id": "anat.A-94.s",
  "t": "anat11",
  "c": "A-94",
  "src": "Anatomy lecture · slide 29",
  "page": 29,
  "slide": "29",
  "q": "In males, the mesonephric duct contributes to ...",
  "o": [
   "The ureter and the renal pelvis",
   "The epididymis, vas deferens, seminal vesicles and ejaculatory duct",
   "The bladder trigone only",
   "The ureter, the renal pelvis and the whole collecting system of the kidney"
  ],
  "a": 1,
  "e": "In males the mesonephric duct contributes to the epididymis, vas deferens, seminal vesicles and ejaculatory duct.",
  "why": [
   "The ureter comes from the ureteric bud.",
   "Correct: the male genital duct structures.",
   "The trigone also comes from the ducts, but the list is wider.",
   "The urethra comes from the urogenital sinus."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "In males, contributes to epididymis, vas"
 },
 {
  "id": "anat.A-95.s",
  "t": "anat11",
  "c": "A-95",
  "src": "Anatomy lecture · slide 29",
  "page": 29,
  "slide": "29",
  "q": "In the metanephric kidney, which structure forms the collecting system?",
  "o": [
   "The metanephric blastema",
   "The mesonephric duct",
   "The nephrogenic cord",
   "The ureteric bud"
  ],
  "a": 3,
  "e": "The ureteric bud forms the collecting system and the metanephric blastema forms the excretory system.",
  "why": [
   "The blastema forms the excretory part.",
   "The mesonephric duct gives the ureteric bud earlier.",
   "The nephrogenic cord is the parent tissue of all three systems.",
   "Correct: the ureteric bud."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Duct and tubules degenerate; no Mesonephric duct gives rise to the ureteric Ureteric bud forms collecting system;"
 },
 {
  "id": "anat.A-95.b",
  "t": "anat11",
  "c": "A-95",
  "src": "Anatomy lecture · slide 29",
  "page": 29,
  "slide": "29",
  "q": "The metanephric blastema forms which part of the kidney?",
  "o": [
   "The metanephric blastema",
   "The mesonephric duct",
   "The nephrogenic cord",
   "The ureteric bud"
  ],
  "a": 3,
  "e": "The ureteric bud forms the collecting system and the metanephric blastema forms the excretory system.",
  "why": [
   "The blastema forms the excretory part.",
   "The mesonephric duct gives the ureteric bud earlier.",
   "The nephrogenic cord is the parent tissue of all three systems.",
   "Correct: the ureteric bud."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Duct and tubules degenerate; no Mesonephric duct gives rise to the ureteric Ureteric bud forms collecting system;"
 },
 {
  "id": "anat.A-96.s",
  "t": "anat11",
  "c": "A-96",
  "src": "Anatomy lecture · slide 30",
  "page": 30,
  "slide": "30",
  "q": "The metanephros ascends from the pelvis to the abdomen between ...",
  "o": [
   "Weeks 3 and 5",
   "Weeks 12 and 16",
   "Weeks 6 and 9",
   "Weeks 20 and 24"
  ],
  "a": 2,
  "e": "The metanephros ascends between weeks 6 and 9 as the embryo elongates.",
  "why": [
   "Too early for the ascent.",
   "The ascent is finished before this.",
   "Correct: weeks 6 to 9.",
   "Far too late."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Ascent, Rotation, and Vascularization Ascent: The metanephros begins low in the pelvis and ascends to its final retroperitoneal position in the lumbar abdomen (between weeks 6 and 9) as the embryo elongates."
 },
 {
  "id": "anat.A-97.s",
  "t": "anat11",
  "c": "A-97",
  "src": "Anatomy lecture · slide 30",
  "page": 30,
  "slide": "30",
  "q": "During ascent the kidneys rotate 90 degrees. What does that do to the hilum?",
  "o": [
   "It turns from anterior to medial",
   "It turns from medial to lateral",
   "It turns from anterior to posterior",
   "It does not change direction"
  ],
  "a": 0,
  "e": "The rotation moves the hilum from facing anteriorly to facing medially.",
  "why": [
   "Correct: from anterior to medial.",
   "The final direction is medial, not lateral.",
   "The hilum does not end up posterior.",
   "The rotation is real and changes the direction."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Rotation: As the kidneys move upward, they rotate 90 degrees medially, shifting the hilum from facing anteriorly (forward) to facing medially (inward)."
 },
 {
  "id": "anat.A-97.b",
  "t": "anat11",
  "c": "A-97",
  "src": "Anatomy lecture · slide 30",
  "page": 30,
  "slide": "30",
  "q": "The hilum shifts from facing anteriorly to facing ...",
  "o": [
   "It turns from anterior to medial",
   "It turns from medial to lateral",
   "It turns from anterior to posterior",
   "It does not change direction"
  ],
  "a": 0,
  "e": "The rotation moves the hilum from facing anteriorly to facing medially.",
  "why": [
   "Correct: from anterior to medial.",
   "The final direction is medial, not lateral.",
   "The hilum does not end up posterior.",
   "The rotation is real and changes the direction."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Rotation: As the kidneys move upward, they rotate 90 degrees medially, shifting the hilum from facing anteriorly (forward) to facing medially (inward)."
 },
 {
  "id": "anat.A-98.s",
  "t": "anat11",
  "c": "A-98",
  "src": "Anatomy lecture · slide 30",
  "page": 30,
  "slide": "30",
  "q": "During ascent, the kidney's blood supply comes from ...",
  "o": [
   "The inferior mesenteric artery throughout the ascent",
   "The internal iliac artery permanently, on both sides",
   "The gonadal artery alone for the whole of the ascent, on both sides",
   "Progressively higher aortic branches, with lower vessels regressing"
  ],
  "a": 3,
  "e": "During migration the kidneys take temporary supply from progressively higher aortic branches, and the lower pelvic vessels regress.",
  "why": [
   "The inferior mesenteric artery is not the source here.",
   "The internal iliac is a pelvic vessel, not the final supply.",
   "The gonadal artery is not the renal supply.",
   "Correct: higher aortic branches, with the lower ones regressing."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Blood Supply: During their upward migration, the kidneys receive temporary blood supply from progressively higher branches of the aorta."
 },
 {
  "id": "anat.A-99.s",
  "t": "anat11",
  "c": "A-99",
  "src": "Anatomy lecture · slide 31",
  "page": 31,
  "slide": "31",
  "q": "A horseshoe kidney is ...",
  "o": [
   "A kidney that failed to ascend",
   "A single arched kidney formed by fusion",
   "A kidney full of cysts",
   "A kidney that never formed at all in either position"
  ],
  "a": 1,
  "e": "In a horseshoe kidney the kidneys are fused, forming a single arched kidney.",
  "why": [
   "Failure of ascent alone is a pelvic kidney.",
   "Correct: fused into one arched kidney.",
   "Cysts describe polycystic disease.",
   "Absence of the kidney is agenesis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Horseshoe kidney The kidneys may be fused, forming a single arched kidney"
 },
 {
  "id": "anat.A-99.b",
  "t": "anat11",
  "c": "A-99",
  "src": "Anatomy lecture · slide 31",
  "page": 31,
  "slide": "31",
  "q": "In a horseshoe kidney, the kidneys are ...",
  "o": [
   "A kidney that failed to ascend",
   "A single arched kidney formed by fusion",
   "A kidney full of cysts",
   "A kidney that never formed at all in either position"
  ],
  "a": 1,
  "e": "In a horseshoe kidney the kidneys are fused, forming a single arched kidney.",
  "why": [
   "Failure of ascent alone is a pelvic kidney.",
   "Correct: fused into one arched kidney.",
   "Cysts describe polycystic disease.",
   "Absence of the kidney is agenesis."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "Horseshoe kidney The kidneys may be fused, forming a single arched kidney"
 },
 {
  "id": "anat.A-100.s",
  "t": "anat11",
  "c": "A-100",
  "src": "Anatomy lecture · slide 31",
  "page": 31,
  "slide": "31",
  "q": "A pelvic kidney is caused by ...",
  "o": [
   "Failure of kidney ascent",
   "Fusion of the two kidneys",
   "Cyst formation in the cortex",
   "Duplication of the ureter"
  ],
  "a": 0,
  "e": "A pelvic kidney is a failure of kidney ascent.",
  "why": [
   "Correct: failure of ascent.",
   "Fusion gives a horseshoe kidney.",
   "Cysts are a separate anomaly.",
   "Ureteric duplication affects the collecting system."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Pelvic kidney Failure of kidney ascent"
 },
 {
  "id": "anat.A-101.s",
  "t": "anat11",
  "c": "A-101",
  "src": "Anatomy lecture · slide 31",
  "page": 31,
  "slide": "31",
  "q": "Polycystic or multicystic kidney disease means ...",
  "o": [
   "The kidney is small and scarred",
   "The kidney is fused to its neighbour",
   "The kidney contains fluid-filled cysts",
   "The kidney has two ureters"
  ],
  "a": 2,
  "e": "In polycystic or multicystic disease the kidney contains fluid-filled cysts.",
  "why": [
   "A small kidney is hypoplasia.",
   "Fusion is a horseshoe kidney.",
   "Correct: fluid-filled cysts.",
   "Two ureters is a duplicated ureter."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Polycystic / multicystic kidney disease Kidney contains fluid-filled cysts"
 },
 {
  "id": "anat.A-102.s",
  "t": "anat11",
  "c": "A-102",
  "src": "Anatomy lecture · slide 31",
  "page": 31,
  "slide": "31",
  "q": "Renal agenesis means ...",
  "o": [
   "The kidneys are small but present",
   "One or both kidneys are not formed",
   "The kidneys are fused at the lower poles",
   "The kidney lies in the pelvis"
  ],
  "a": 1,
  "e": "Renal agenesis means one or both kidneys are not formed.",
  "why": [
   "Small kidneys are hypoplasia.",
   "Correct: the kidney is absent.",
   "Fusion is the horseshoe kidney.",
   "A pelvic position is a pelvic kidney."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Renal agenesis One or both kidneys are not formed"
 },
 {
  "id": "anat.A-103.s",
  "t": "anat11",
  "c": "A-103",
  "src": "Anatomy lecture · slide 31",
  "page": 31,
  "slide": "31",
  "q": "Renal hypoplasia means ...",
  "o": [
   "Absent kidneys",
   "Cystic kidneys",
   "Fused kidneys",
   "Small kidneys"
  ],
  "a": 3,
  "e": "Renal hypoplasia is described as small kidneys.",
  "why": [
   "Absence is agenesis.",
   "Cysts are the polycystic group.",
   "Fusion is the horseshoe kidney.",
   "Correct: small kidneys."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Renal hypoplasia Small kidneys"
 },
 {
  "id": "anat.A-104.s",
  "t": "anat12",
  "c": "A-104",
  "src": "Anatomy lecture · slide 32",
  "page": 32,
  "slide": "32",
  "q": "A duplicated ureter is ...",
  "o": [
   "A normal variant with no name",
   "A tumour of the ureteric wall",
   "A congenital anomaly of the ureter",
   "A stricture following infection"
  ],
  "a": 2,
  "e": "Duplication of the ureter is listed among the congenital anomalies of the ureter.",
  "why": [
   "The deck lists it as an anomaly, not a variant.",
   "No tumour is described here.",
   "Correct: a congenital ureteric anomaly.",
   "Stricture is listed separately under the urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Duplicated ureter Duplication of the ureter"
 },
 {
  "id": "anat.A-105.s",
  "t": "anat12",
  "c": "A-105",
  "src": "Anatomy lecture · slide 32",
  "page": 32,
  "slide": "32",
  "q": "Ureteropelvic junction obstruction is blockage where ...",
  "o": [
   "The kidney attaches to the ureter",
   "The ureter attaches to the bladder",
   "The urethra leaves the bladder",
   "The ureter crosses the iliac artery"
  ],
  "a": 0,
  "e": "It is a blockage where the kidney attaches to the ureter.",
  "why": [
   "Correct: at the kidney-ureter junction.",
   "That is the ureterovesical junction.",
   "That is the bladder neck.",
   "That crossing is a constriction, not this anomaly."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Ureteropelvic junction obstruction Blockage where the kidney attaches to the ureter"
 },
 {
  "id": "anat.A-106.s",
  "t": "anat12",
  "c": "A-106",
  "src": "Anatomy lecture · slide 32",
  "page": 32,
  "slide": "32",
  "q": "Ureterovesical junction obstruction, or ureterocele, is blockage where ...",
  "o": [
   "The kidney attaches to the ureter",
   "The bladder neck meets the urethra",
   "The ureter crosses the pelvic brim",
   "The ureter attaches to the bladder"
  ],
  "a": 3,
  "e": "It is a blockage where the ureter attaches to the bladder.",
  "why": [
   "That is the ureteropelvic junction.",
   "That is the bladder neck.",
   "The brim is a constriction site, not this anomaly.",
   "Correct: at the ureter-bladder junction."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Ureterovesical junction obstruction / ureterocele Blockage where the ureter attaches to the bladder"
 },
 {
  "id": "anat.A-107.s",
  "t": "anat12",
  "c": "A-107",
  "src": "Anatomy lecture · slide 32",
  "page": 32,
  "slide": "32",
  "q": "Vesicoureteral reflux means ...",
  "o": [
   "Urine is held in the bladder and cannot leave",
   "Urine flows back from the bladder toward the kidney",
   "The ureter is duplicated on one side",
   "The kidney fails to ascend out of the pelvis into the abdomen"
  ],
  "a": 1,
  "e": "In vesicoureteral reflux urine flows back from the bladder toward the kidney.",
  "why": [
   "Retention is a different problem.",
   "Correct: urine refluxes back up to the kidney.",
   "Duplication is a separate anomaly.",
   "Failure of ascent is a renal anomaly."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Vesicoureteral reflux ureterovesical attachment"
 },
 {
  "id": "anat.A-108.s",
  "t": "anat12",
  "c": "A-108",
  "src": "Anatomy lecture · slide 32",
  "page": 32,
  "slide": "32",
  "q": "Which of these is listed as a congenital ureteric anomaly?",
  "o": [
   "Hypospadias",
   "Bladder exstrophy",
   "Renal agenesis",
   "Megaureter"
  ],
  "a": 3,
  "e": "Megaureter is listed with the congenital anomalies of the ureter.",
  "why": [
   "Hypospadias is a urethral anomaly.",
   "Exstrophy is a bladder anomaly.",
   "Agenesis is a renal anomaly.",
   "Correct: megaureter."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Megaureter Listed as a congenital ureteric anomaly"
 },
 {
  "id": "anat.A-109.s",
  "t": "anat12",
  "c": "A-109",
  "src": "Anatomy lecture · slide 33",
  "page": 33,
  "slide": "33",
  "q": "The uro-rectal septum divides the cloaca into ...",
  "o": [
   "The ano-rectal canal in front and the urogenital sinus behind",
   "The urogenital sinus in front and the ano-rectal canal behind",
   "Two urogenital sinuses side by side",
   "The bladder above and the rectum below"
  ],
  "a": 1,
  "e": "The septum divides the cloaca into the urogenital sinus anteriorly and the ano-rectal canal posteriorly.",
  "why": [
   "That reverses the two.",
   "Correct: urogenital sinus in front, ano-rectal canal behind.",
   "There is one urogenital sinus.",
   "The division is front and back, not up and down."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The uro-rectal septum divides the cloaca into: Urogenital sinus (anterior)."
 },
 {
  "id": "anat.A-109.b",
  "t": "anat12",
  "c": "A-109",
  "src": "Anatomy lecture · slide 33",
  "page": 33,
  "slide": "33",
  "q": "The cloaca is divided into which two parts, and in what order?",
  "o": [
   "The ano-rectal canal in front and the urogenital sinus behind",
   "The urogenital sinus in front and the ano-rectal canal behind",
   "Two urogenital sinuses side by side",
   "The bladder above and the rectum below"
  ],
  "a": 1,
  "e": "The septum divides the cloaca into the urogenital sinus anteriorly and the ano-rectal canal posteriorly.",
  "why": [
   "That reverses the two.",
   "Correct: urogenital sinus in front, ano-rectal canal behind.",
   "There is one urogenital sinus.",
   "The division is front and back, not up and down."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The uro-rectal septum divides the cloaca into: Urogenital sinus (anterior)."
 },
 {
  "id": "anat.A-110.s",
  "t": "anat12",
  "c": "A-110",
  "src": "Anatomy lecture · slide 34",
  "page": 34,
  "slide": "34",
  "q": "The upper part of the urogenital sinus gives rise to ...",
  "o": [
   "The urinary bladder",
   "The entire urethra",
   "The spongy urethra",
   "The trigone only"
  ],
  "a": 0,
  "e": "The upper part of the urogenital sinus gives the urinary bladder.",
  "why": [
   "Correct: the bladder.",
   "The whole urethra comes from the pelvic and phallic parts.",
   "The spongy urethra comes from the phallic part.",
   "The trigone comes from the mesonephric ducts."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Upper part Urinary bladder"
 },
 {
  "id": "anat.A-111.s",
  "t": "anat12",
  "c": "A-111",
  "src": "Anatomy lecture · slide 34",
  "page": 34,
  "slide": "34",
  "q": "The pelvic part of the urogenital sinus gives, in the male, ...",
  "o": [
   "The spongy urethra only",
   "The bladder and the trigone",
   "The prostatic and membranous urethra",
   "The ureter and the renal pelvis of that side"
  ],
  "a": 2,
  "e": "In the male the pelvic part gives the prostatic and membranous urethra; in the female it gives the entire urethra and some of the reproductive tract.",
  "why": [
   "The spongy urethra comes from the phallic part.",
   "The bladder comes from the upper part.",
   "Correct: prostatic and membranous urethra.",
   "The ureter comes from the mesonephric duct."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Pelvic part - male Prostatic and membranous urethra"
 },
 {
  "id": "anat.A-112.s",
  "t": "anat12",
  "c": "A-112",
  "src": "Anatomy lecture · slide 34",
  "page": 34,
  "slide": "34",
  "q": "The phallic part of the urogenital sinus gives, in the male, ...",
  "o": [
   "The prostatic urethra",
   "The bladder",
   "The membranous urethra",
   "The spongy urethra"
  ],
  "a": 3,
  "e": "In the male the phallic part gives the spongy urethra; in the female it gives part of the reproductive tract.",
  "why": [
   "The prostatic urethra is pelvic part.",
   "The bladder is from the upper part.",
   "The membranous urethra is pelvic part.",
   "Correct: the spongy urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Phallic / caudal part - male Spongy urethra"
 },
 {
  "id": "anat.A-113.s",
  "t": "anat12",
  "c": "A-113",
  "src": "Anatomy lecture · slide 35",
  "page": 35,
  "slide": "35",
  "q": "The developing bladder is initially drained by the allantois, which persists in adults as ...",
  "o": [
   "The medial umbilical ligament",
   "The ligamentum teres",
   "The median umbilical ligament",
   "The inguinal ligament"
  ],
  "a": 2,
  "e": "The allantois becomes the urachus and persists as the median umbilical ligament.",
  "why": [
   "The medial ligaments come from the umbilical arteries.",
   "The ligamentum teres is the remnant of the umbilical vein.",
   "Correct: the median umbilical ligament.",
   "The inguinal ligament is unrelated."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "It persists as a fibrous cord called the urachus."
 },
 {
  "id": "anat.A-113.b",
  "t": "anat12",
  "c": "A-113",
  "src": "Anatomy lecture · slide 35",
  "page": 35,
  "slide": "35",
  "q": "Trace the allantois: it becomes the urachus and then, in the adult, the ...",
  "o": [
   "The medial umbilical ligament",
   "The ligamentum teres",
   "The median umbilical ligament",
   "The inguinal ligament"
  ],
  "a": 2,
  "e": "The allantois becomes the urachus and persists as the median umbilical ligament.",
  "why": [
   "The medial ligaments come from the umbilical arteries.",
   "The ligamentum teres is the remnant of the umbilical vein.",
   "Correct: the median umbilical ligament.",
   "The inguinal ligament is unrelated."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "It persists as a fibrous cord called the urachus."
 },
 {
  "id": "anat.A-114.s",
  "t": "anat12",
  "c": "A-114",
  "src": "Anatomy lecture · slide 35",
  "page": 35,
  "slide": "35",
  "q": "The median umbilical ligament connects ...",
  "o": [
   "The apex of the bladder to the umbilicus",
   "The base of the bladder to the rectum",
   "The two ureters to each other",
   "The bladder neck to the prostate"
  ],
  "a": 0,
  "e": "It connects the apex of the bladder to the umbilicus.",
  "why": [
   "Correct: apex to umbilicus.",
   "The base relates to the rectum, without a ligament.",
   "The ureters are separate structures.",
   "The neck continues as the urethra."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The median umbilical ligament connects the apex of the bladder to the umbilicus."
 },
 {
  "id": "anat.A-115.s",
  "t": "anat12",
  "c": "A-115",
  "src": "Anatomy lecture · slide 36",
  "page": 36,
  "slide": "36",
  "q": "The trigone of the bladder is formed from ...",
  "o": [
   "The urachus and the allantois of the early embryo",
   "The upper part of the urogenital sinus",
   "The pelvic part of the urogenital sinus, as the deck lists it",
   "The incorporated caudal parts of the mesonephric ducts"
  ],
  "a": 3,
  "e": "The bladder incorporates the caudal parts of the mesonephric ducts, and these form the trigone.",
  "why": [
   "The urachus becomes the median umbilical ligament.",
   "The upper sinus gives the bladder wall, not the trigone.",
   "The pelvic part gives the urethra.",
   "Correct: the caudal mesonephric ducts."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "These incorporated portions form the trigone of the bladder."
 },
 {
  "id": "anat.A-116.s",
  "t": "anat12",
  "c": "A-116",
  "src": "Anatomy lecture · slide 36",
  "page": 36,
  "slide": "36",
  "q": "The ureters develop as outgrowths of ...",
  "o": [
   "The mesonephric ducts",
   "The metanephric blastema",
   "The urogenital sinus",
   "The cloaca directly"
  ],
  "a": 0,
  "e": "The ureters develop as outgrowths of the mesonephric ducts and enter the bladder at the base of the trigone.",
  "why": [
   "Correct: the mesonephric ducts.",
   "The blastema forms the excretory system.",
   "The sinus forms bladder and urethra, not the ureters.",
   "The cloaca is divided before this step."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "The ureters develop as outgrowths of the mesonephric ducts."
 },
 {
  "id": "anat.A-116.b",
  "t": "anat12",
  "c": "A-116",
  "src": "Anatomy lecture · slide 36",
  "page": 36,
  "slide": "36",
  "q": "Where do the ureters enter the bladder?",
  "o": [
   "The mesonephric ducts",
   "The metanephric blastema",
   "The urogenital sinus",
   "The cloaca directly"
  ],
  "a": 0,
  "e": "The ureters develop as outgrowths of the mesonephric ducts and enter the bladder at the base of the trigone.",
  "why": [
   "Correct: the mesonephric ducts.",
   "The blastema forms the excretory system.",
   "The sinus forms bladder and urethra, not the ureters.",
   "The cloaca is divided before this step."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": false,
  "quote": "The ureters develop as outgrowths of the mesonephric ducts."
 },
 {
  "id": "anat.A-117.s",
  "t": "anat12",
  "c": "A-117",
  "src": "Anatomy lecture · slide 38",
  "page": 38,
  "slide": "38",
  "q": "Bladder exstrophy is ...",
  "o": [
   "Absence of the bladder at birth, with no bladder tissue",
   "A bladder with two ureters on one side",
   "Narrowing of the bladder neck after infection",
   "Protrusion of the bladder through the abdominal wall"
  ],
  "a": 3,
  "e": "Bladder exstrophy is protrusion of the urinary bladder through the abdominal wall.",
  "why": [
   "Absence is agenesis, and the deck does not list it here.",
   "Duplication concerns the ureters.",
   "Narrowing at the neck is not the description given.",
   "Correct: protrusion through the abdominal wall."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Congenital anomaly of the bladder Bladder exstrophy: Protrusion of the urinary bladder through the abdominal wall."
 },
 {
  "id": "anat.A-118.s",
  "t": "anat12",
  "c": "A-118",
  "src": "Anatomy lecture · slide 37",
  "page": 37,
  "slide": "37",
  "q": "In hypospadias, the urethral meatus lies ...",
  "o": [
   "On the dorsal aspect of the penile shaft",
   "On the ventral aspect of the penile shaft",
   "At the normal site on the glans",
   "Inside the bladder"
  ],
  "a": 1,
  "e": "In hypospadias the meatus is on the ventral aspect of the shaft of the penis.",
  "why": [
   "Dorsal placement is epispadias.",
   "Correct: the ventral aspect.",
   "The meatus is displaced, not normal.",
   "The meatus is on the shaft, not in the bladder."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Hypospadias Urethral meatus is on the ventral aspect of the shaft of the penis"
 },
 {
  "id": "anat.A-119.s",
  "t": "anat12",
  "c": "A-119",
  "src": "Anatomy lecture · slide 37",
  "page": 37,
  "slide": "37",
  "q": "In epispadias, the urethral meatus lies ...",
  "o": [
   "On the dorsal aspect of the penile shaft",
   "On the ventral aspect of the penile shaft",
   "At the bladder neck",
   "In the perineum"
  ],
  "a": 0,
  "e": "In epispadias the meatus is on the dorsal aspect of the shaft.",
  "why": [
   "Correct: the dorsal aspect.",
   "Ventral placement is hypospadias.",
   "The bladder neck is not the meatus in epispadias.",
   "The perineum is not the site described."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Epispadias Urethral meatus is on the dorsal aspect of the shaft of the penis"
 },
 {
  "id": "anat.A-120.s",
  "t": "anat12",
  "c": "A-120",
  "src": "Anatomy lecture · slide 37",
  "page": 37,
  "slide": "37",
  "q": "Which two conditions are listed as congenital anomalies of the urethra besides hypospadias and epispadias?",
  "o": [
   "Megaureter and ureterocele of the lower ureter",
   "Renal agenesis and renal hypoplasia of the kidney",
   "Meatal stenosis and congenital urethral stricture",
   "Bladder exstrophy and duplicated ureter"
  ],
  "a": 2,
  "e": "The deck also lists meatal stenosis and congenital urethral stricture.",
  "why": [
   "Those are ureteric anomalies.",
   "Those are renal anomalies.",
   "Correct: meatal stenosis and congenital urethral stricture.",
   "Those are bladder and ureteric anomalies."
  ],
  "diff": "easy",
  "shape": "direct recall",
  "cog": "remember",
  "fam": "deck fact",
  "sweep": true,
  "quote": "Meatal stenosis Listed in the source"
 }
];

const DIFF_NUM = {easy:1, medium:2, hard:3};

const MCQ_ANAT = EN_ANAT.map(function(x){
  return {
    t:x.t, d:DIFF_NUM[x.diff] || 1,
    q:x.q, o:x.o, a:x.a, e:x.e,
    c:x.c, why:x.why, diff:x.diff, shape:x.shape, cog:x.cog, fam:x.fam,
    src:x.src, page:x.page, sweep:!!x.sweep,
    quote:x.quote, slide:x.slide
  };
});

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

const MCQ_HISTO_AR = [
Q('histo1',1,'الفص الكلوي يتكوّن من:',
 ['هرم لبّي + القشرة فوقه','شعاع لبّي + قشرة','نيفرون واحد','قناة جامعة'],0,'والفصيص = شعاع + قشرة.'),
Q('histo1',1,'الوحدة التركيبية والوظيفية للكلية:',
 ['النيفرون فقط','الأنبوب البولي (نيفرون + قناة جامعة)','الجسم الكلوي','الهرم اللبي'],1,'uriniferous tubule.'),
Q('histo1',2,'النسيج البيني الكلوي يُوصف بأنه:',
 ['نسيج ضام رقيق داخل الحشوة','محفظة ليفية','دهن حول الكلوي','ظهارة'],0,'Renal interstitium.'),

Q('histo2',1,'الأشعة اللبّية تحتوي:',
 ['أجسام كلوية','أجزاء مستقيمة من النبيبين وقنوات جامعة','حلقات هنلي فقط','خلايا مسراقية'],1,'القشرة بها الملتوي، والأشعة بها المستقيم.'),
Q('histo2',2,'أين تقع الأجزاء الملتوية من النبيب البعيد؟',
 ['اللب','القشرة','الأشعة اللبّية','الحليمة'],1,'الملتوي في القشرة، والمستقيم في الأشعة واللب.'),

Q('histo3',1,'قطر الجسم الكلوي يصل إلى:',
 ['50 µm','100 µm','200 µm','500 µm'],2,'أكبر تركيب في القشرة.'),
Q('histo3',1,'الطبقة الجدارية لمحفظة بومان مبطنة بـ:',
 ['ظهارة حرشفية بسيطة','ظهارة مكعبة','podocytes','ظهارة انتقالية'],0,'الحشوية هي الـpodocytes.'),
Q('histo3',2,'لماذا الشريان الوارد أوسع من الصادر؟',
 ['لخلق فرق ضغط يدفع الترشيح','لتقليل التدفق','لإفراز الرينين','لتصريف الوريد'],0,'فرق القطر = قوة دافعة.'),
Q('histo3',2,'المسراق الداخلي يتكوّن من:',
 ['خلايا مسراقية ومادة بينية','podocytes','خلايا JG','ظهارة حرشفية'],0,'يدعم الكبيبة.'),

Q('histo4',1,'عرض شقوق الترشيح بين الأقدام:',
 ['5 نانومتر','25 نانومتر','60 نانومتر','100 نانومتر'],1,'25 nm.'),
Q('histo4',1,'الفراغات تحت القدم (subpodocytic) هي:',
 ['مواقع مرور الرشيح','مكان الرينين','تجويف بومان','مسراق'],0,'بين الأذرع الأولية والشعيرات.'),
Q('histo4',2,'أي وظيفة ليست من وظائف الـpodocytes؟',
 ['تكوين حاجز الترشيح','الانقباض','البلعمة','إفراز الرينين'],3,'الرينين من خلايا JG.'),
Q('histo4',3,'علامة خلية إفراز بروتيني في الـpodocytes بالإلكتروني:',
 ['rER وجولجي متطور','حبيبات حمضية','انثناءات قاعدية','أهداب'],0,'جسم الخلية به rER وجولجي.'),

Q('histo5',1,'قطر ثقوب الشعيرات الكبيبية:',
 ['10–20 نانومتر','60–100 نانومتر','240–340 نانومتر','500 نانومتر'],1,'fenestrae 60–100 nm بلا حاجز.'),
Q('histo5',1,'سُمك الغشاء القاعدي الكبيبي:',
 ['100 نانومتر','240–340 نانومتر','600 نانومتر','1 ميكرومتر'],1,'ثلاثة أضعاف أي غشاء آخر.'),
Q('histo5',2,'الطبقة الكثيفة الإلكترونات في وسط GBM:',
 ['lamina rara interna','lamina densa','lamina rara externa','الصفيحة المخصوصة'],1,'الوسط = densa.'),
Q('histo5',2,'GBM ينتج من:',
 ['اندماج غشاء الشعيرات وغشاء الـpodocytes','إفراز الخلايا المسراقية فقط','إفراز البطانة فقط','ترسيب بلوري'],0,'Fusion of both BMs.'),

Q('histo6',1,'الحاجز الترشيحي يتكوّن من:',
 ['بطانة مثقبة + GBM + غشاء شقوق','بطانة + مسراق + ظهارة','GBM فقط','ظهارة بسيطة'],0,'ثلاثة مكونات.'),
Q('histo6',2,'الحاجز الفيزيائي الوحيد المستمر في الحاجز الترشيحي:',
 ['البطانة','GBM','غشاء الشقوق','المسراق'],1,'والشحنة السالبة تمنع البروتين.'),
Q('histo6',2,'وظائف الخلايا المسراقية:',
 ['دعم وانقباض وبلعمة','إفراز الرينين','تصنيع الألبومين','إفراز ADH'],0,'ليست في الحاجز الترشيحي مباشرة.'),

Q('histo7',1,'عدد الخلايا في مقطع PCT:',
 ['1–2','3–5','5–8','10–12'],1,'3–5 خلايا كبيرة بحدود غير واضحة.'),
Q('histo7',1,'القطر التقريبي لـPCT:',
 ['15 µm','40–50 µm','100 µm','200 µm'],1,'واللمعة ضيقة.'),
Q('histo7',2,'علامة خلايا نقل الأيونات والماء في PCT:',
 ['انثناءات قاعدية بميتوكوندريا طولية','حبيبات رينين','أهداب متحركة','صفائح cuticle'],0,'Basal infoldings + mitochondria.'),
Q('histo7',2,'السيتوبلازم في PCT:',
 ['حمضي حبيبي','قاعدي صافٍ','فاتح بحدود واضحة','مخاطي'],0,'acidophilic & granular.'),

Q('histo8',1,'عدد الخلايا في مقطع DCT:',
 ['3–5','5–8','10','1–2'],1,'5–8 خلايا أقل ارتفاعاً.'),
Q('histo8',1,'أي وصف يميّز DCT؟',
 ['بلا فرشاة وحدود واضحة','فرشاة كثيفة','لمعة ضيقة','حمضي جداً'],0,'واللمعة أوسع.'),
Q('histo8',2,'القطر التقريبي لـDCT:',
 ['15 µm','20–50 µm','80 µm','200 µm'],1,'أقصر وأقل التفافاً من PCT.'),

Q('histo9',1,'خلايا JG توجد في:',
 ['الشريان الوارد','الشريان الصادر','النبيب البعيد','القناة الجامعة'],0,'عضلية ملساء معدلة في الطبقة الوسطى للوارد.'),
Q('histo9',1,'macula densa تتميّز بأن غشاءها القاعدي:',
 ['سميك','يختفي','متكلس','مزدوج'],1,'والنوى متقاربة عمودية.'),
Q('histo9',2,'وظيفة خلايا lacis:',
 ['دعم وبلعمة وانقباض','إفراز الرينين','إفراز الألدوستيرون','امتصاص الماء'],0,'تشغل المثلث بين الوارد والصادر والنبيب.'),
Q('histo9',3,'macula densa تعمل كـ:',
 ['مستقبل ضغط','مستقبل كيميائي/أسمولي','خلية بلعمية','خلية إفراز مخاط'],1,'حساسة للأيونات في اللمعة.'),

Q('histo10',1,'القطر التقريبي للقطع الرقيقة في الحلقة:',
 ['5 µm','15 µm','40 µm','100 µm'],1,'والسميكة مكعبة.'),
Q('histo10',2,'كيف تفرّق القطع الرقيقة عن الشعيرات؟',
 ['لمعة مستديرة ونوى بارزة وبلا كريات حمراء','وجود كريات حمراء','سُمك الجدار','وجود فرشاة'],0,'ثلاث علامات معاً.'),
Q('histo10',2,'النيفرونات القشرية تشكّل:',
 ['15%','50%','85%','100%'],2,'وحلقاتها قصيرة بلا صاعد رقيق.'),
Q('histo10',3,'النيفرونات المجاورة للنخاع مسؤولة عن:',
 ['فرط أسمولالية النخاع بالتيار المعاكس','إفراز الرينين','الترشيح الفائق','إفراز الإريثروبويتين'],0,'حلقات طويلة.'),

Q('histo11',1,'قطر القنوات الجامعة:',
 ['10–20 µm','40–200 µm','300 µm','500 µm'],1,'وخلاياها فاتحة بحدود واضحة.'),
Q('histo11',1,'القنوات الجامعة تحت تحكم:',
 ['ADH','PTH','الأنسولين','الألدوستيرون فقط'],0,'إعادة امتصاص الماء وتركيز البول.'),
Q('histo11',2,'جدار القناة الجامعة في المقطع يشمل:',
 ['مخاطية وعضلية وغلالة خارجية','مخاطية فقط','عضلية فقط','ظهارة ومسراق'],0,'وقد تُسمى مصلية إذا غطاها البريتوان.'),

Q('histo12',1,'لمعة الحالب تُوصف بأنها:',
 ['نجمية ضيقة','واسعة ومطوية','مستديرة واسعة','بيضاوية'],0,'والمثانة أوسع ومطوية.'),
Q('histo12',1,'عضلية الحالب تتكون من:',
 ['طولية داخلية وخارجية ودائرية وسطى','دائرية فقط','ثلاث دائرية','طولية فقط'],0,'بخلاف المثانة المتداخلة.'),
Q('histo12',2,'المثانة مغطاة بمصلية في:',
 ['القاع فقط','كل السطح','القمة فقط','العنق فقط'],0,'والباقي غلالة خارجية.'),
Q('histo12',2,'عدد صفوف الظهارة الانتقالية في المثانة الفارغة:',
 ['2–3','5–6','8–10','12'],1,'وتنخفض إلى 3–4 عند التمدد.'),
Q('histo12',3,'سُمك صفائح الـcuticle على الخلايا المظلية:',
 ['5 نانومتر','12 نانومتر','25 نانومتر','60 نانومتر'],1,'مع جليكوكاليكس وحويصلات مغزلية.')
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

/* ============================================================
   HISTOLOGY - the exam bank, two lectures.
   Lecture 1: printed pp. 22-29. Lecture 2: printed pp. 30-34.
   Every item is answerable from Dr. Aya Abdelsattar's handout alone;
   the page under each item is its printed page. No application items,
   no vignettes, nothing outside the source.
   ============================================================ */
const EN_HISTO = [
  {"id":"histo.b.h1-01","t":"histo1","c":"H1-01","src":"Histology handout, p. 22","page":22,"q":"The urinary system is formed of two kidneys, two ureters, the urinary bladder and the ....................","o":["Collecting duct","Renal pelvis","Urethra","Urachus"],"a":2,"e":"The handout lists the urinary system as two kidneys, two ureters, the urinary bladder and the urethra.","why":["The collecting duct is the last part of the nephron, inside the kidney.","The renal pelvis is part of the kidney, not a separate organ of the system.","Correct: The handout lists the urinary system as two kidneys, two ureters, the urinary bladder and the urethra.","The urachus is an embryonic remnant, not part of the urinary system."],"diff":"easy","shape":"dotted completion","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"Urinary system The urinary system is formed of; - 2 kidneys - 2 ureters - urinary bladder - urethra It has many functions."},
  {"id":"histo.b.h1-02","t":"histo1","c":"H1-02","src":"Histology handout, p. 22","page":22,"q":"The main function of the urinary system is .........","o":["Storage of bile","Absorption of glucose","Excretion of urine","Secretion of insulin"],"a":2,"e":"The handout states that the main function of the urinary system is excretion of urine.","why":["Bile is stored in the gallbladder.","Glucose absorption belongs to the small intestine.","Correct: The handout states that the main function of the urinary system is excretion of urine.","Insulin is secreted by the pancreatic islets."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"The main function is, excretion of urine."},
  {"id":"histo.b.h1-03","t":"histo1","c":"H1-03","src":"Histology handout, p. 22","page":22,"q":"The kidney is a parenchymatous organ formed of .................... and parenchyma.","o":["Capsule","Stroma","Cortex","Medulla"],"a":1,"e":"The handout describes the kidney as parenchymatous, formed of stroma and parenchyma.","why":["The capsule is a covering, not the second component of the organ.","Correct: The handout describes the kidney as parenchymatous, formed of stroma and parenchyma.","The cortex is part of the parenchyma itself.","The medulla is part of the parenchyma itself."],"diff":"easy","shape":"dotted completion","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"Histological structure of the kidney: It is a parenchymatous organ that is formed of stroma and parenchyma."},
  {"id":"histo.b.h1-05","t":"histo1","c":"H1-05","src":"Histology handout, p. 22","page":22,"q":"The renal interstitium is .........","o":["Fat around the fibrous capsule","Delicate CT in parenchyma","CT of the renal pelvis","The fibrous capsule itself"],"a":1,"e":"The renal interstitium is the delicate CT within the renal parenchyma; the perirenal fat lies outside the capsule.","why":["The perirenal fat surrounds the capsule, outside the organ.","Correct: The renal interstitium is the delicate CT within the renal parenchyma; the perirenal fat lies outside the capsule.","The renal pelvis is the expanded upper ureter.","The capsule is the stroma's outer covering, not the interstitium."],"diff":"medium","shape":"about X, which is true","cog":"understanding","fam":"wrong site","sweep":false,"quote":"Stroma: CT capsule which is surrounded by the perirenal fat, and renal interstitium (delicate CT within the renal parenchyma)."},
  {"id":"histo.b.h1-08","t":"histo1","c":"H1-08","src":"Histology handout, p. 22","page":22,"q":"A renal lobule is formed of:","o":["A medullary pyramid and cortex","A pyramid and the pelvis","A medullary ray and cortex","A ray and the capsule"],"a":2,"e":"A renal lobule is a medullary ray and its surrounding cortical tissue; the lobe is the pyramid with its cortex.","why":["That is the renal lobe, built on a medullary pyramid.","The pelvis is not a component of the lobule.","Correct: A renal lobule is a medullary ray and its surrounding cortical tissue; the lobe is the pyramid with its cortex.","The capsule does not take part in the lobule."],"diff":"easy","shape":"about X, which is true","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"Renal lobule; is formed of a medullary ray and its surrounding cortical tissue."},
  {"id":"histo.b.h1-09","t":"histo2","c":"H1-09","src":"Histology handout, p. 22","page":22,"q":"The structural and functional unit of the kidney is the:","o":["Nephron","Uriniferous tubule","Collecting tubule system","Renal corpuscle"],"a":1,"e":"The handout names the uriniferous tubule as the structural and functional unit; it is the nephron plus the collecting tubule.","why":["The nephron is only one part of the unit.","Correct: The handout names the uriniferous tubule as the structural and functional unit; it is the nephron plus the collecting tubule.","The collecting tubule alone does not complete the unit.","The corpuscle is the first part of the nephron."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"The structural and functional unit of the kidney is the uriniferous tubule; it is formed of the nephron and the collecting tubule."},
  {"id":"histo.b.h1-10","t":"histo2","c":"H1-10","src":"Histology handout, p. 22","page":22,"q":"The uriniferous tubule is formed of the following EXCEPT:","o":["Collecting tubule","Nephron","Renal pelvis","Renal corpuscle"],"a":2,"e":"The uriniferous tubule is the nephron plus the collecting tubule; the renal pelvis is not part of it.","why":["The collecting tubule is the second component.","The nephron is the first component.","Correct: The uriniferous tubule is the nephron plus the collecting tubule; the renal pelvis is not part of it.","The renal corpuscle is the start of the nephron."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"The structural and functional unit of the kidney is the uriniferous tubule; it is formed of the nephron and the collecting tubule."},
  {"id":"histo.b.h1-12","t":"histo2","c":"H1-12","src":"Histology handout, p. 22","page":22,"q":"The nephron opens into the:","o":["Renal pelvis","Collecting tubule","Ducts of Bellini","Peritubular capillaries"],"a":1,"e":"The nephron drains into the collecting tubule, which joins larger collecting ducts of Bellini in the medulla.","why":["The pelvis receives urine after the collecting ducts.","Correct: The nephron drains into the collecting tubule, which joins larger collecting ducts of Bellini in the medulla.","The ducts of Bellini come after the collecting tubule.","Peritubular capillaries are blood vessels around the tubules."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"The structural and functional unit of the kidney is the uriniferous tubule; it is formed of the nephron and the collecting tubule."},
  {"id":"histo.b.h1-13","t":"histo2","c":"H1-13","src":"Histology handout, p. 23","page":23,"q":"The renal cortex contains all of the following EXCEPT:","o":["Convoluted tubule parts","Renal corpuscles","Loops of Henle","Medullary rays"],"a":2,"e":"The cortex holds the corpuscles, the convoluted parts and the medullary rays; the loops of Henle lie in the medulla.","why":["The convoluted portions of both tubules are cortical.","The corpuscles are the largest cortical structures.","Correct: The cortex holds the corpuscles, the convoluted parts and the medullary rays; the loops of Henle lie in the medulla.","The medullary rays run through the cortex."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"Renal cortex: contains renal corpuscles, the convoluted portions of both proximal & distal tubules."},
  {"id":"histo.b.h1-14","t":"histo2","c":"H1-14","src":"Histology handout, p. 23","page":23,"q":"Medullary rays contain:","o":["Renal corpuscles","Straight portions","Convoluted portions","Vascular poles"],"a":1,"e":"Medullary rays carry the straight portions of the proximal and distal tubules and the collecting tubules.","why":["Corpuscles lie in the cortical labyrinth, not the rays.","Correct: Medullary rays carry the straight portions of the proximal and distal tubules and the collecting tubules.","Convoluted portions stay in the labyrinth.","Vascular poles belong to the corpuscles."],"diff":"easy","shape":"about X, which is true","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"Medullary rays: contain straight portions of both proximal & distal tubules, and collecting tubules."},
  {"id":"histo.b.h1-15","t":"histo2","c":"H1-15","src":"Histology handout, p. 23","page":23,"q":"The renal medulla contains all the following EXCEPT:","o":["Loops of Henle","Collecting tubules","Convoluted tubules","Straight tubule parts"],"a":2,"e":"The medulla holds the straight parts, the loops of Henle and the collecting tubules; convoluted parts are cortical.","why":["The loops of Henle are medullary.","Collecting tubules are mainly medullary.","Correct: The medulla holds the straight parts, the loops of Henle and the collecting tubules; convoluted parts are cortical.","Straight portions pass through the medulla."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"Renal cortex: contains renal corpuscles, the convoluted portions of both proximal & distal tubules."},
  {"id":"histo.b.h1-16","t":"histo3","c":"H1-16","src":"Histology handout, p. 23","page":23,"q":"The renal corpuscle is the site of:","o":["Tubular reabsorption","Ultrafiltration","Urine concentration","Tubular secretion"],"a":1,"e":"The renal corpuscle is the site of ultrafiltration of the blood to form urine.","why":["Reabsorption happens along the tubules.","Correct: The renal corpuscle is the site of ultrafiltration of the blood to form urine.","Concentration happens in the collecting tubules.","Secretion happens in the tubules."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"- It is the site of ultrafiltration of the blood to form urine which is formed of Bowman's capsule and renal glomerulus."},
  {"id":"histo.b.h1-17","t":"histo3","c":"H1-17","src":"Histology handout, p. 23","page":23,"q":"The renal corpuscle is formed of Bowman's capsule and the:","o":["Afferent arteriole","Mesangial matrix","Peritubular capillaries","Glomerulus"],"a":3,"e":"The renal corpuscle is Bowman's capsule plus the renal glomerulus.","why":["The arteriole feeds the tuft, it is not the tuft.","The matrix supports the tuft but is not the second part.","Peritubular capillaries surround the tubules.","Correct: The renal corpuscle is Bowman's capsule plus the renal glomerulus."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"- It is the site of ultrafiltration of the blood to form urine which is formed of Bowman's capsule and renal glomerulus."},
  {"id":"histo.b.h1-18","t":"histo3","c":"H1-18","src":"Histology handout, p. 23","page":23,"q":"The two poles of the renal corpuscle are the vascular pole and the:","o":["Cortical pole","Medullary pole","Urinary pole","Tubular pole"],"a":2,"e":"The renal corpuscle has a vascular pole and a urinary pole.","why":["There is no cortical pole.","There is no medullary pole.","Correct: The renal corpuscle has a vascular pole and a urinary pole.","The urinary pole is where the tubule begins, not a tubular pole."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"one-word reversal","sweep":false,"quote":"It has two poles; a vascular pole, and a urinary pole."},
  {"id":"histo.b.h1-21","t":"histo3","c":"H1-21","src":"Histology handout, p. 23","page":23,"q":"Compared with the parietal layer, the visceral layer of Bowman's capsule is formed of:","o":["Simple squamous cells","Podocytes","Simple cuboidal cells","Transitional cells"],"a":1,"e":"The parietal layer is lined by simple squamous epithelium; the visceral layer is formed of podocytes.","why":["Simple squamous epithelium is the parietal layer, not the visceral.","Correct: The parietal layer is lined by simple squamous epithelium; the visceral layer is formed of podocytes.","Cuboidal cells line the tubules.","Transitional epithelium lines the ureter and bladder."],"diff":"medium","shape":"compared with X, Y is","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"It is formed of specialized branched cells called podocytes."},
  {"id":"histo.b.h1-29","t":"histo4","c":"H1-29","src":"Histology handout, p. 23","page":23,"q":"Podocytes line the ......... layer of Bowman's capsule.","o":["Visceral","Parietal","Outer","Basal"],"a":0,"e":"Podocytes are the modified epithelial cells of the visceral layer.","why":["Correct: Podocytes are the modified epithelial cells of the visceral layer.","The parietal layer is simple squamous.","No outer layer is described.","No basal layer is described."],"diff":"easy","shape":"dotted completion","cog":"recall","fam":"one-word reversal","sweep":false,"quote":"- A visceral layer dips between and is intimately related to the glomerular capillaries."},
  {"id":"histo.b.h1-22","t":"histo3","c":"H1-22","src":"Histology handout, p. 23","page":23,"q":".................... is the space enclosed by the two layers of Bowman's capsule.","o":["Subpodocytic space","Bowman's space","The filtration slit","Peritubular space"],"a":1,"e":"The two layers enclose the capsular, urinary or Bowman's space.","why":["Subpodocytic spaces lie between the primary processes and the capillaries.","Correct: The two layers enclose the capsular, urinary or Bowman's space.","Filtration slits are between pedicles.","There is no peritubular space."],"diff":"medium","shape":"dotted completion","cog":"understanding","fam":"wrong site","sweep":false,"quote":"The two layers enclose a space called capsular, urinary or Bowman's space."},
  {"id":"histo.b.h1-24","t":"histo3","c":"H1-24","src":"Histology handout, p. 23","page":23,"q":"The afferent arteriole differs from the efferent arteriole by being:","o":["Narrower","Fenestrated","Wider","Longer"],"a":2,"e":"The afferent arteriole is wider, which creates the pressure gradient that drives filtration.","why":["It is the wider of the two, not the narrower.","Fenestration belongs to the glomerular capillaries.","Correct: The afferent arteriole is wider, which creates the pressure gradient that drives filtration.","The handout gives no length difference."],"diff":"medium","shape":"about X, which is true","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"The afferent arteriole is wider to create a pressure gradient which is a driving force for the formation of the glomerular filtrate."},
  {"id":"histo.b.h1-26","t":"histo3","c":"H1-26","src":"Histology handout, p. 23","page":23,"q":"The intraglomerular mesangium is formed of mesangial cells and:","o":["Collagen fibres","Matrix","Elastic lamellae","Reticular fibres"],"a":1,"e":"The intraglomerular mesangium is formed of matrix and internal mesangial cells.","why":["The handout names matrix, not collagen fibres.","Correct: The intraglomerular mesangium is formed of matrix and internal mesangial cells.","Elastic lamellae are not described here.","Reticular fibres are not described here."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"- Capillary tuft is supported by a special type of CT called intraglomerular mesangium formed of mesangial cells “specialized fibroblasts” & matrix."},
  {"id":"histo.b.h1-27","t":"histo3","c":"H1-27","src":"Histology handout, p. 23","page":23,"q":"By light microscopy the renal corpuscles are the largest structures in the .........","o":["Medulla","Medullary ray","Renal papilla","Cortex"],"a":3,"e":"By LM the corpuscles lie in the cortical labyrinth and are the largest structures in the cortex, up to 200 um.","why":["The medulla holds loops and collecting tubules.","The rays hold straight portions.","The papilla is the medullary apex.","Correct: By LM the corpuscles lie in the cortical labyrinth and are the largest structures in the cortex, up to 200 um."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"wrong site","sweep":false,"quote":"Renal cortex: contains renal corpuscles, the convoluted portions of both proximal & distal tubules."},
  {"id":"histo.b.h1-29","t":"histo4","c":"H1-29","src":"Histology handout, p. 24","page":24,"q":"The podocyte differs from the mesangial cell in having:","o":["Foot processes","A stellate shape","A contractile role","A phagocytic role"],"a":0,"e":"Podocytes wrap the capillaries with primary processes and pedicles; both cells are stellate, contractile and phagocytic, so the pedicles are what separates them.","why":["Correct: Podocytes wrap the capillaries with primary processes and pedicles; both cells are stellate, contractile and phagocytic, so the pedicles are what separates them.","Mesangial cells are also stellate.","Both cells contract.","Both cells are phagocytic."],"diff":"medium","shape":"compared with X, Y is","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"- A visceral layer dips between and is intimately related to the glomerular capillaries."},
  {"id":"histo.b.h1-30","t":"histo4","c":"H1-30","src":"Histology handout, p. 24","page":24,"q":"The secondary processes of podocytes are called:","o":["Microvilli","Pedicles","Stereocilia","Basal folds"],"a":1,"e":"The primary processes give numerous small secondary processes, the foot processes or pedicles.","why":["Microvilli form the brush border of the proximal tubule.","Correct: The primary processes give numerous small secondary processes, the foot processes or pedicles.","Stereocilia are not described in the corpuscle.","Basal folds belong to the tubule cells."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"Secondary processes (pedicles); are in contact with the glomerular capillaries."},
  {"id":"histo.b.h1-31","t":"histo4","c":"H1-31","src":"Histology handout, p. 24","page":24,"q":"The subpodocytic spaces lie between the primary processes and the:","o":["Pedicles","Basal lamina","Capillaries","Mesangial cells"],"a":2,"e":"The subpodocytic spaces between the primary processes and the capillaries are the passage of the filtrate.","why":["Pedicles are the secondary processes themselves.","The basal lamina is not the space described.","Correct: The subpodocytic spaces between the primary processes and the capillaries are the passage of the filtrate.","Mesangial cells sit inside the tuft."],"diff":"medium","shape":"about X, which is true","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"Primary processes; lie away from the glomerular capillaries and the spaces between these processes and the capillaries are called subpodocytic spaces which are the sites of passage of the glomerular filtrate."},
  {"id":"histo.b.h1-33","t":"histo4","c":"H1-33","src":"Histology handout, p. 24","page":24,"q":"The filtration slits between pedicles measure:","o":["25 nm","60 nm","100 nm","240 nm"],"a":0,"e":"The filtration slits between pedicles are 25 nm wide.","why":["Correct: The filtration slits between pedicles are 25 nm wide.","60 nm is the lower limit of the fenestrae.","100 nm is the upper limit of the fenestrae.","240 nm is the lower limit of the glomerular BM."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"near-miss number","sweep":false,"quote":"The narrow spaces between pedicles are called filtration slits (25 nm) through which the blood is filtered."},
  {"id":"histo.b.h1-32","t":"histo4","c":"H1-32","src":"Histology handout, p. 24","page":24,"q":"The pedicles increase the surface area for:","o":["Reabsorption","Secretion","Concentration","Filtration"],"a":3,"e":"The pedicles are in contact with the capillaries and increase the surface area for ultrafiltration.","why":["Reabsorption belongs to the tubules.","Secretion belongs to the tubules.","Concentration belongs to the collecting tubules.","Correct: The pedicles are in contact with the capillaries and increase the surface area for ultrafiltration."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"- The narrow spaces between pedicles are called filtration slits (25 nm) through which the blood is filtered."},
  {"id":"histo.b.h1-34","t":"histo4","c":"H1-34","src":"Histology handout, p. 24","page":24,"q":"The podocyte cell body contains actin and:","o":["Keratin","Myosin","Collagen","Elastin"],"a":1,"e":"The podocyte cell body shows actin and myosin among its organelles.","why":["Keratin filaments are described in the urothelium.","Correct: The podocyte cell body shows actin and myosin among its organelles.","Collagen is not listed in the podocyte body.","Elastin is not listed in the podocyte body."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"By EM, the cell body of podocytes shows rER, free ribosomes, Golgi, mitochondria, lysosomes, numerous vesicles, and actin & myosin."},
  {"id":"histo.b.h1-35","t":"histo4","c":"H1-35","src":"Histology handout, p. 24","page":24,"q":"The pedicles contain microtubules and:","o":["Keratin filaments","Collagen fibres","Microfilaments","Elastic fibres"],"a":2,"e":"Pedicles show microtubules and microfilaments.","why":["Keratin filaments belong to the urothelium.","Collagen fibres are not described in pedicles.","Correct: Pedicles show microtubules and microfilaments.","Elastic fibres are not described in pedicles."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"Pedicles show microtubules and microfilaments."},
  {"id":"histo.b.h1-36","t":"histo4","c":"H1-36","src":"Histology handout, p. 24","page":24,"q":"Besides forming part of the barrier, podocytes have a ......... function.","o":["Phagocytic","Secretory","Absorptive role","Endocrine"],"a":0,"e":"Podocytes share in the barrier, contract to control glomerular blood flow and are phagocytic.","why":["Correct: Podocytes share in the barrier, contract to control glomerular blood flow and are phagocytic.","The handout gives no secretory function to podocytes.","Absorption is a tubular function.","No endocrine function is given to podocytes."],"diff":"medium","shape":"dotted completion","cog":"understanding","fam":"same-class siblings","sweep":false,"quote":"3- Phagocytic function to entrap large molecules."},
  {"id":"histo.b.h1-34","t":"histo4","c":"H1-34","src":"Histology handout, p. 24","page":24,"q":"Podocytes show all the following EXCEPT:","o":["Microtubules","Microfilaments","Actin and myosin","Keratin bundles"],"a":3,"e":"Pedicles show microtubules and microfilaments and the cell body shows actin and myosin; keratin is not described in podocytes.","why":["Microtubules are in the pedicles.","Microfilaments are in the pedicles.","Actin and myosin are in the cell body.","Correct: Pedicles show microtubules and microfilaments and the cell body shows actin and myosin; keratin is not described in podocytes."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"By EM, the cell body of podocytes shows rER, free ribosomes, Golgi, mitochondria, lysosomes, numerous vesicles, and actin & myosin."},
  {"id":"histo.b.h1-40","t":"histo5","c":"H1-40","src":"Histology handout, p. 25","page":25,"q":"The only continuous layer of the filtration barrier is the:","o":["Fenestrated capillary","Slit membrane","Podocyte layer","Glomerular BM"],"a":3,"e":"The glomerular BM is the only continuous layer and the main component of the barrier.","why":["The capillaries are fenestrated, so not continuous.","The slit membrane is interrupted between pedicles.","Podocytes are discontinuous, with slits between pedicles.","Correct: The glomerular BM is the only continuous layer and the main component of the barrier."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"- It is the only continuous layer and the main component of the glomerular filtration barrier."},
  {"id":"histo.b.h1-41","t":"histo5","c":"H1-41","src":"Histology handout, p. 25","page":25,"q":"Compared with the laminae rarae, the lamina densa is:","o":["Electron dense","Electron lucent","Towards the capillaries","Towards the podocytes"],"a":0,"e":"The lamina densa is the central electron dense layer; the two laminae rarae are the peripheral electron lucent areas.","why":["Correct: The lamina densa is the central electron dense layer; the two laminae rarae are the peripheral electron lucent areas.","The laminae rarae are the lucent ones.","The interna faces the capillaries.","The externa faces the podocytes."],"diff":"medium","shape":"compared with X, Y is","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"- Components of glomerular BM; a central electron-dense layer called lamina densa (fused basal laminae)."},
  {"id":"histo.b.h1-42","t":"histo5","c":"H1-42","src":"Histology handout, p. 25","page":25,"q":"The lamina rara interna lies towards the:","o":["Podocytes","Capillaries","Mesangial cells","Urinary space"],"a":1,"e":"The lamina rara interna faces the glomerular capillaries; the externa faces the podocytes.","why":["The externa faces the podocytes.","Correct: The lamina rara interna faces the glomerular capillaries; the externa faces the podocytes.","The laminae rarae lie within the BM.","The urinary space is beyond the podocytes."],"diff":"medium","shape":"about X, which is true","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"Lamina rara interna, towards the glomerular capillaries and lamina rara externa towards the podocytes."},
  {"id":"histo.b.h1-43","t":"histo6","c":"H1-43","src":"Histology handout, p. 25","page":25,"q":"The intraglomerular mesangium does all the following EXCEPT:","o":["Supports the glomerulus","Contains mesangial cells","Has a matrix","Contains podocytes"],"a":3,"e":"The intraglomerular mesangium supports the glomerulus and is formed of matrix and internal mesangial cells; podocytes belong to the visceral layer.","why":["Support is its stated role.","Internal mesangial cells are its cells.","It is formed of matrix and cells.","Correct: The intraglomerular mesangium supports the glomerulus and is formed of matrix and internal mesangial cells; podocytes belong to the visceral layer."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"Intraglomerular mesangium: - It supports the glomerulus. - It is formed of matrix & internal mesangial cells."},
  {"id":"histo.b.h1-44","t":"histo6","c":"H1-44","src":"Histology handout, p. 25","page":25,"q":"Internal mesangial cells resemble:","o":["Smooth muscle","Endothelial cells","Macrophages","Fibroblasts"],"a":3,"e":"Internal mesangial cells are stellate cells resembling fibroblasts, with supportive, contractile and phagocytic functions.","why":["They are contractile but not smooth muscle cells.","Endothelial cells line the capillaries.","They are phagocytic but not macrophages.","Correct: Internal mesangial cells are stellate cells resembling fibroblasts, with supportive, contractile and phagocytic functions."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"*Internal mesangial cells; are stellate cells “resembling fibroblasts” found between the glomerular capillaries."},
  {"id":"histo.b.h1-46","t":"histo6","c":"H1-46","src":"Histology handout, p. 26","page":26,"q":"The filtration barrier is formed of fenestrated capillaries, the glomerular BM and the:","o":["Podocyte bodies","Slit membrane","Mesangial matrix","Basal lamina"],"a":1,"e":"The three components are the fenestrated capillaries, the glomerular BM and the filtration slit membrane.","why":["The podocyte bodies lie outside the slit membrane.","Correct: The three components are the fenestrated capillaries, the glomerular BM and the filtration slit membrane.","The mesangial matrix supports the tuft.","The basal lamina is part of the BM already counted."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"3- Filtration slit membrane."},
  {"id":"histo.b.h1-47","t":"histo6","c":"H1-47","src":"Histology handout, p. 26","page":26,"q":"The blood cells are held back from the filtrate by the .........","o":["Fenestrations","Lamina densa","Filtration slits","Lamina rara"],"a":0,"e":"The fenestrated capillaries without a diaphragm hold back the blood cells; the BM is a physical and charge barrier against protein.","why":["Correct: The fenestrated capillaries without a diaphragm hold back the blood cells; the BM is a physical and charge barrier against protein.","The lamina densa is the physical and charge barrier.","The slits come after the cells are held.","The lamina rara is one pale BM layer."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"Fenestrated glomerular capillaries without pore diaphragm, hold blood cells."},
  {"id":"histo.b.h1-48","t":"histo6","c":"H1-48","src":"Histology handout, p. 26","page":26,"q":"Compared with the fenestrae, the glomerular BM acts on plasma proteins as a:","o":["Charge barrier","Size filter","Cell filter","Support layer role"],"a":0,"e":"The glomerular BM forms a physical barrier and a charge barrier whose negative charges repel the negatively charged plasma proteins.","why":["Correct: The glomerular BM forms a physical barrier and a charge barrier whose negative charges repel the negatively charged plasma proteins.","Size filtering is the job of the fenestrae and slits.","Cells are held by the fenestrated capillaries.","Support is the mesangial role."],"diff":"medium","shape":"compared with X, Y is","cog":"discrimination","fam":"wrong direction of change","sweep":false,"quote":"2- Glomerular BM (with its 3 layers); it forms both a physical barrier (the only continuous barrier) and a charge barrier (-ve charges) that repels the negatively charged plasma proteins."},
  {"id":"histo.b.h1-52","t":"histo7","c":"H1-52","src":"Histology handout, p. 27","page":27,"q":"Compared with the distal tubule, the proximal tubule is:","o":["Longer, more convoluted","Shorter, less convoluted","Wider lumen","Lacking a brush border"],"a":0,"e":"The proximal tubule is the longest and most convoluted tubule, which is why it appears most often in the cortical labyrinth.","why":["Correct: The proximal tubule is the longest and most convoluted tubule, which is why it appears most often in the cortical labyrinth.","That describes the distal tubule.","The distal tubule has the wider lumen.","The brush border belongs to the proximal tubule, not the distal one."],"diff":"medium","shape":"compared with X, Y is","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"They are the most abundant tubules in the cortical labyrinth, as they are the longest and the most convoluted tubules."},
  {"id":"histo.b.h1-54","t":"histo7","c":"H1-54","src":"Histology handout, p. 27","page":27,"q":"Compared with the distal tubule, the proximal tubule has:","o":["More cells per section","A wider lumen","No brush border","Fewer cells"],"a":3,"e":"The proximal tubule has 3-5 large cells per section and a narrow lumen; the distal has 5-8 cells and a wider lumen.","why":["The distal tubule has more cells per section.","The distal lumen is the wider one.","The brush border belongs to the proximal tubule.","Correct: The proximal tubule has 3-5 large cells per section and a narrow lumen; the distal has 5-8 cells and a wider lumen."],"diff":"medium","shape":"compared with X, Y is","cog":"discrimination","fam":"one-word reversal","sweep":false},
  {"id":"histo.b.h1-55","t":"histo7","c":"H1-55","src":"Histology handout, p. 27","page":27,"q":"The proximal tubule cell shows all the following EXCEPT:","o":["Clear pale cytoplasm","Acidophilic cytoplasm","A brush border","Basal striations"],"a":0,"e":"The proximal cell is acidophilic and granular with a brush border and basal striations; clear pale cells are the collecting tubule cells.","why":["Correct: The proximal cell is acidophilic and granular with a brush border and basal striations; clear pale cells are the collecting tubule cells.","The cytoplasm is acidophilic.","The brush border is present.","Basal striations are present."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Cytoplasm is acidophilic & granular."},
  {"id":"histo.b.h1-58","t":"histo7","c":"H1-58","src":"Histology handout, p. 27","page":27,"q":"The basal striations of the proximal tubule are:","o":["Basal microvilli rows","Basal cilia","Basal desmosomes","Basal infoldings"],"a":3,"e":"The basal striations are basal infoldings containing longitudinally oriented mitochondria.","why":["Microvilli are apical.","Cilia are not described here.","Desmosomes are not described here.","Correct: The basal striations are basal infoldings containing longitudinally oriented mitochondria."],"diff":"medium","shape":"about X, which is true","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"- The basal acidophilic striations shows basal infoldings containing longitudinally oriented mitochondria."},
  {"id":"histo.b.h1-59","t":"histo7","c":"H1-59","src":"Histology handout, p. 27","page":27,"q":"Microvilli, basal infoldings and interdigitations are the criteria of cells that:","o":["Transport ions, water","Secrete protein and mucus","Phagocytose debris","Store fat"],"a":0,"e":"These three features are the criteria of ion and water transport cells.","why":["Correct: These three features are the criteria of ion and water transport cells.","Protein secreting cells show rER and Golgi.","Phagocytes show lysosomes and vesicles.","No fat storage criteria are described."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"These are the criteria of ion and water transport cells."},
  {"id":"histo.b.h1-61","t":"histo7","c":"H1-61","src":"Histology handout, p. 27","page":27,"q":"The supranuclear cytoplasm of the proximal tubule cell is NOT characterized by:","o":["Golgi bodies","Vesicles","Myofibrils","Lysosomes"],"a":2,"e":"The supranuclear cytoplasm shows well developed Golgi releasing lysosomes and other vesicles; myofibrils are not described.","why":["Golgi bodies are described there.","Vesicles are released there.","Correct: The supranuclear cytoplasm shows well developed Golgi releasing lysosomes and other vesicles; myofibrils are not described.","Lysosomes are released there."],"diff":"medium","shape":"is NOT characterized by","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"The supranuclear cytoplasm shows well-developed Golgi bodies that release lysosomes and other vesicles."},
  {"id":"histo.b.h1-62","t":"histo7","c":"H1-62","src":"Histology handout, p. 27","page":27,"q":"The proximal tubules are surrounded by all the following EXCEPT:","o":["Peritubular capillaries","A basement membrane","Interstitial CT","Adipose tissue"],"a":3,"e":"The tubules are surrounded by a network of peritubular capillaries; the handout describes no adipose tissue around them.","why":["Peritubular capillaries are described.","Each tubule has its own BM.","Delicate interstitial CT surrounds the tubules.","Correct: The tubules are surrounded by a network of peritubular capillaries; the handout describes no adipose tissue around them."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"The tubules are surrounded by network of peritubular capillaries"},
  {"id":"histo.b.h1-63","t":"histo8","c":"H1-63","src":"Histology handout, p. 28","page":28,"q":"Distal tubules are shorter and less convoluted, so in the cortex there are:","o":["Fewer sections","Many more sections","Larger sections","Wider sections"],"a":0,"e":"Because they are shorter and less convoluted, fewer sections of distal tubules appear in the renal cortex.","why":["Correct: Because they are shorter and less convoluted, fewer sections of distal tubules appear in the renal cortex.","Fewer sections, not more.","The sections are not larger.","Width is a separate feature, not the consequence."],"diff":"medium","shape":"about X, which is true","cog":"discrimination","fam":"wrong direction of change","sweep":false,"quote":"Distal tubules (DTs); they are shorter and less convoluted than PTs, so there are fewer sections of DTs than PTs in the renal cortex."},
  {"id":"histo.b.h1-66","t":"histo8","c":"H1-66","src":"Histology handout, p. 28","page":28,"q":"Compared with the proximal tubule, the distal tubule cell i is:","o":["More acidophilic","Larger and rounder","Rich in brush border","Less acidophilic"],"a":3,"e":"Distal tubule cells are less acidophilic than proximal cells and have no brush border or striations.","why":["It is less acidophilic, not more.","The cells are smaller and flatter.","The distal tubule has no brush border.","Correct: Distal tubule cells are less acidophilic than proximal cells and have no brush border or striations."],"diff":"medium","shape":"compared with X, Y is","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"The cells are less acidophilic than those of PTs and have no brush border or striations ."},
  {"id":"histo.b.h1-67","t":"histo8","c":"H1-67","src":"Histology handout, p. 28","page":28,"q":"Distal tubule cells are ion transport cells with:","o":["Fewer criteria","More prominent criteria","No criteria","Only basal criteria"],"a":0,"e":"The distal tubule cells are ion transport cells but with less prominent criteria than proximal cells.","why":["Correct: The distal tubule cells are ion transport cells but with less prominent criteria than proximal cells.","Their criteria are less prominent, not more.","They still show the criteria, only fewer.","All the criteria are reduced, not only the basal ones."],"diff":"medium","shape":"about X, which is true","cog":"discrimination","fam":"wrong direction of change","sweep":false,"quote":"cells are ion transport cells but with “less prominent criteria” than those of PTs."},
  {"id":"histo.b.h1-68","t":"histo8","c":"H1-68","src":"Histology handout, p. 28","page":28,"q":"The distal tubule shows all the following EXCEPT:","o":["Fewer microvilli","A brush border","Fewer mitochondria","Fewer interdigitations"],"a":1,"e":"The distal tubule has fewer microvilli, fewer basal infoldings with fewer mitochondria and fewer interdigitations, and no brush border.","why":["Microvilli are fewer than in the proximal tubule.","Correct: The distal tubule has fewer microvilli, fewer basal infoldings with fewer mitochondria and fewer interdigitations, and no brush border.","Mitochondria are fewer.","Interdigitations are fewer."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"The cells are less acidophilic than those of PTs and have no brush border or striations ."},
  {"id":"histo.b.h1-75","t":"histo9","c":"H1-75","src":"Histology handout, p. 29","page":29,"q":"The granules filling the JG cells are:","o":["Basophilic","Neutral","Metachromatic","Acidophilic"],"a":3,"e":"The JG cells become rounded and are filled with acidophilic granules, the renin granules.","why":["The granules are acidophilic, not basophilic.","No neutral granules are described.","Metachromasia is not described here.","Correct: The JG cells become rounded and are filled with acidophilic granules, the renin granules."],"diff":"medium","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"M: cells become rounded instead of the fusiform muscle cells and are filled with acidophilic granules (renin granules)."},
  {"id":"histo.b.h1-77","t":"histo9","c":"H1-77","src":"Histology handout, p. 29","page":29,"q":"The JG cells act as:","o":["Baroreceptors","Chemoreceptors","Photoreceptors","Thermoreceptors"],"a":0,"e":"The JG cells act as baroreceptors monitoring the stretch of the arteriolar wall and secrete renin in response to low blood pressure.","why":["Correct: The JG cells act as baroreceptors monitoring the stretch of the arteriolar wall and secrete renin in response to low blood pressure.","The macula densa is the chemoreceptor.","No photoreceptor role is described.","No thermoreceptor role is described."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Functions; these cells act as baroreceptors that monitor the degree of stretch of the arteriolar wall which changes according to the change in the blood pressure, and secrete renin in response to low blood pressure."},
  {"id":"histo.b.h1-79","t":"histo9","c":"H1-79","src":"Histology handout, p. 29","page":29,"q":"The macula densa cells are:","o":["Flat and scattered","Cuboidal and clear","Tall columnar, crowded","Squamous and binucleated"],"a":2,"e":"The macula densa cells are tall columnar, narrow and closely packed with apically located crowded nuclei.","why":["They are tall and crowded, not flat.","Clear cuboidal cells are the collecting tubules.","Correct: The macula densa cells are tall columnar, narrow and closely packed with apically located crowded nuclei.","Squamous cells line the parietal layer."],"diff":"medium","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"The underlying BM disappears."},
  {"id":"histo.b.h1-79","t":"histo9","c":"H1-79","src":"Histology handout, p. 29","page":29,"q":"The basement membrane underlying the macula densa:","o":["Is thickened","Becomes bilayered","Calcifies","Disappears"],"a":3,"e":"The underlying BM of the macula densa disappears.","why":["It is not thickened.","It does not become bilayered.","No calcification is described.","Correct: The underlying BM of the macula densa disappears."],"diff":"medium","shape":"about X, which is true","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"The underlying BM disappears."},
  {"id":"histo.b.h1-80","t":"histo9","c":"H1-80","src":"Histology handout, p. 29","page":29,"q":"Elevated ions in the tubular lumen at the macula densa lead to:","o":["Afferent contraction","Efferent arteriole dilation","Renin release","No change in GFR"],"a":0,"e":"The macula densa signals contraction of the afferent arteriole to decrease the glomerular filtration rate when ions in the lumen are elevated.","why":["Correct: The macula densa signals contraction of the afferent arteriole to decrease the glomerular filtration rate when ions in the lumen are elevated.","The efferent arteriole is not described as dilating.","Renin comes from the JG cells in response to low pressure.","The GFR falls."],"diff":"medium","shape":"identify from a description","cog":"discrimination","fam":"wrong direction of change","sweep":false,"quote":"they act as chemoreceptors (osmoreceptors) that are sensitive to change in the ion concentration of the tubular lumen and secrete molecular signals that trigger contraction of the afferent arteriole"},
  {"id":"histo.b.h1-06","t":"histo1","c":"H1-06","src":"Histology handout, p. 22","page":22,"q":"The renal parenchyma is divided by CT into all the following EXCEPT:","o":["Renal pelvis","Renal lobes","Renal lobules","Medullary rays"],"a":0,"e":"The parenchyma is divided by CT into renal lobes and renal lobules; the pelvis is not a division of the parenchyma.","why":["Correct: The parenchyma is divided by CT into renal lobes and renal lobules; the pelvis is not a division of the parenchyma.","Lobes are one of the two divisions.","Lobules are the other division.","Rays sit within the lobules."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"wrong site","sweep":false,"quote":"Parenchyma: is divided by CT into renal lobes and renal lobules."},
  {"id":"histo.b.h1-07","t":"histo1","c":"H1-07","src":"Histology handout, p. 22","page":22,"q":"A renal lobe is characterized by all the following EXCEPT:","o":["A medullary pyramid","Overlying cortical tissue","A CT partition","A medullary ray"],"a":3,"e":"A renal lobe is a medullary pyramid with its overlying cortical tissue, separated by CT; the medullary ray belongs to the lobule.","why":["The pyramid is the core of the lobe.","The cortex overlies the pyramid.","CT separates the lobes.","Correct: A renal lobe is a medullary pyramid with its overlying cortical tissue, separated by CT; the medullary ray belongs to the lobule."],"diff":"medium","shape":"EXCEPT","cog":"discrimination","fam":"one-word reversal","sweep":false,"quote":"Renal lobe; is formed of a medullary pyramid and its overlying cortical tissue."},
  {"id":"histo.b.h2-01","t":"histo10","c":"H2-01","src":"Histology handout, p. 30","page":30,"q":"The loop of Henle lies between the ......... and the distal tubule.","o":["Collecting tubule","Proximal tubule","Renal corpuscle","Papillary duct"],"a":1,"e":"It is the U-shaped portion between the proximal and distal tubules.","why":["The collecting tubule comes after the distal.","Correct: It is the U-shaped portion between the proximal and distal tubules.","The corpuscle is the start of the nephron.","Papillary ducts are the medullary end."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"it is the portion of the nephron that forms a U-shaped loop between the PTs and the DTs."},
  {"id":"histo.b.h2-02","t":"histo10","c":"H2-02","src":"Histology handout, p. 30","page":30,"q":"The loop of Henle has all the following segments EXCEPT:","o":["A thin ascending","A thick ascending","A thick descending","A thin collecting"],"a":3,"e":"The four segments are thick descending, thin descending, thin ascending and thick ascending.","why":["The thin ascending is a named segment.","The thick ascending is a named segment.","The thick descending is a named segment.","Correct: The four segments are thick descending, thin descending, thin ascending and thick ascending."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"It is formed of a thick descending, thin descending, thin ascending, and thick ascending segments."},
  {"id":"histo.b.h2-03","t":"histo10","c":"H2-03","src":"Histology handout, p. 30","page":30,"q":"Compared with the thin segments, the thick segments are lined by:","o":["Transitional","Simple squamous cells","Simple cuboidal","Columnar"],"a":2,"e":"Thick segments are simple cuboidal; thin segments are simple squamous.","why":["Transitional lines the passages.","Squamous is the thin segment.","Correct: Thick segments are simple cuboidal; thin segments are simple squamous.","Columnar is not described here."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"- Thick segments are lined by simple cuboidal epithelium."},
  {"id":"histo.b.h2-04","t":"histo10","c":"H2-04","src":"Histology handout, p. 30","page":30,"q":"The thin segments of the loop measure:","o":["25 nm","15 um","40-50 um","240 nm"],"a":1,"e":"Thin segments are 15 um wide.","why":["25 nm is the filtration slit.","Correct: Thin segments are 15 um wide.","40-50 um is the proximal tubule.","240 nm is the BM lower limit."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"Thin segments “15 μm” are lined by simple squamous epithelium."},
  {"id":"histo.b.h2-05","t":"histo10","c":"H2-05","src":"Histology handout, p. 30","page":30,"q":"Thin segments are told from peritubular capillaries by all the following EXCEPT:","o":["Bulging nuclei","A rounded lumen","Fenestrae","No RBCs in the lumen"],"a":2,"e":"The three criteria are a rounded lumen, bulging nuclei and absence of RBCs; fenestrae are a capillary feature.","why":["Bulging nuclei are one criterion.","A rounded lumen is one criterion.","Correct: The three criteria are a rounded lumen, bulging nuclei and absence of RBCs; fenestrae are a capillary feature.","No RBCs is one criterion."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Thin segments can be differentiated from peritubular blood capillaries found between renal tubules by : 1- regularly rounded lumen. 2- bulging nuclei of their epithelium. 3- absence of RBCs inside their lumen."},
  {"id":"histo.b.h2-06","t":"histo10","c":"H2-06","src":"Histology handout, p. 30","page":30,"q":"The loop of Henle maintains the hyperosmolarity of the medullary .........","o":["Pelvis","Cortex","Capsule cells","Interstitium"],"a":3,"e":"It maintains medullary interstitial hyperosmolarity and so concentrates urine.","why":["The pelvis collects urine.","The cortex is not hyperosmolar.","The capsule is outside.","Correct: It maintains medullary interstitial hyperosmolarity and so concentrates urine."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Function; they are important in maintaining the hyperosmolarity of the medullary interstitium and therefore in urine concentration."},
  {"id":"histo.b.h2-07","t":"histo10","c":"H2-07","src":"Histology handout, p. 30","page":30,"q":"Compared with the juxtamedullary nephron, the cortical nephron has:","o":["A long loop","A short loop","A thin ascending segment","A deep medullary loop"],"a":1,"e":"Cortical nephrons have a short loop that lacks the thin ascending segment.","why":["The long loop belongs to the juxtamedullary nephron.","Correct: Cortical nephrons have a short loop that lacks the thin ascending segment.","The cortical loop lacks the thin ascending segment.","The deep loop is juxtamedullary."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"According to the length of loop of Henle nephrons are classified into; 1-Cortical nephrons (85%): their renal corpuscles are located high in the cortex, they have short loop of Henle that lacks the thin ascending segment."},
  {"id":"histo.b.h2-08","t":"histo10","c":"H2-08","src":"Histology handout, p. 30","page":30,"q":"Juxtamedullary nephrons are ......... percent of nephrons.","o":["50","85 cells","15","60"],"a":2,"e":"They are 15 percent.","why":["Not half.","85 percent are cortical.","Correct: They are 15 percent.","Not 60."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"2- Juxtamedullary nephrons (15%)"},
  {"id":"histo.b.h2-09","t":"histo10","c":"H2-09","src":"Histology handout, p. 30","page":30,"q":"Juxtamedullary nephrons keep the medullary hyperosmolarity by the:","o":["Pressure gradient","Counter current exchanger cells","Ion pump","Counter current multiplier"],"a":3,"e":"They work through the counter current multiplier due to their blood supply.","why":["No pressure gradient is named.","The exchanger is not the mechanism named here.","No ion pump is named.","Correct: They work through the counter current multiplier due to their blood supply."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"they play the main role in maintaining the medullary hyperosmolarity through the counter current multiplier mechanism due to their special pattern of blood supply."},
  {"id":"histo.b.h2-10","t":"histo11","c":"H2-10","src":"Histology handout, p. 31","page":31,"q":"Collecting tubules measure:","o":["20-50 um cells","40-200 um","40-50 um","15 um"],"a":1,"e":"Collecting tubules are 40-200 um long.","why":["20-50 um is the distal tubule.","Correct: Collecting tubules are 40-200 um long.","40-50 um is the proximal tubule.","15 um is the thin segment."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"They are long tubules “40-200 μm” lined by simple cuboidal epithelium."},
  {"id":"histo.b.h2-11","t":"histo11","c":"H2-11","src":"Histology handout, p. 31","page":31,"q":"Compared with the proximal tubule cells, the collecting tubule cells are:","o":["Rich in brush border","Acidophilic and granular cells","Clear with distinct borders","With basal striations"],"a":2,"e":"Collecting cells are clear with well distinct boundaries.","why":["The brush border is proximal.","Acidophilic granular cells are proximal.","Correct: Collecting cells are clear with well distinct boundaries.","Striations are proximal."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Cells are clear with well distinct boundaries."},
  {"id":"histo.b.h2-12","t":"histo11","c":"H2-12","src":"Histology handout, p. 31","page":31,"q":"Collecting tubules lie mainly in the medulla and the medullary .........","o":["Papilla","Columns","Sinus","Rays"],"a":3,"e":"They lie in the medulla or the medullary rays.","why":["The papilla is the medullary apex.","Columns are cortical.","The sinus is the hilum space.","Correct: They lie in the medulla or the medullary rays."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"- They are found mainly in the medulla or in the medullary rays."},
  {"id":"histo.b.h2-13","t":"histo11","c":"H2-13","src":"Histology handout, p. 31","page":31,"q":"The collecting tubules share in all the following EXCEPT:","o":["Water reabsorption","Protein secretion","Urine concentration","Acid base homeostasis"],"a":1,"e":"They share in water reabsorption, concentration and acid base homeostasis, not protein secretion.","why":["Water reabsorption is theirs.","Correct: They share in water reabsorption, concentration and acid base homeostasis, not protein secretion.","Concentration is theirs.","Acid base balance is theirs."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"they share in the process of water reabsorption, urine concentration, and acid-base homeostasis."},
  {"id":"histo.b.h2-14","t":"histo11","c":"H2-14","src":"Histology handout, p. 31","page":31,"q":"The collecting tubules are controlled by:","o":["Insulin","Renin","ADH","Erythropoietin"],"a":2,"e":"They are under the control of antidiuretic hormone.","why":["Insulin is not named here.","Renin comes from JG cells.","Correct: They are under the control of antidiuretic hormone.","Erythropoietin is not named here."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"They are under the control of antidiuretic hormone (ADH)."},
  {"id":"histo.b.h2-15","t":"histo11","c":"H2-15","src":"Histology handout, p. 31","page":31,"q":"The wall of the urinary passages is mucosa, musculosa and:","o":["Serosa only","Endothelium","Perimysium","Adventitia"],"a":3,"e":"The outer layer is adventitia, called serosa when peritoneum covers it.","why":["Serosa is the name only where peritoneum covers it.","Endothelium is a lining.","Perimysium is muscle connective tissue.","Correct: The outer layer is adventitia, called serosa when peritoneum covers it."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"their wall shows the following layers, mucosa (transitional epithelium & underlying CT; lamina propria), musculosa, adventitia"},
  {"id":"histo.b.h2-16","t":"histo12","c":"H2-16","src":"Histology handout, p. 32","page":32,"q":"Compared with the bladder, the ureter lumen is:","o":["Wide and folded","Narrow and star shaped","Round and smooth cells layer","Oval and slit"],"a":1,"e":"The ureter lumen is narrow and star shaped.","why":["The wide folded lumen is the bladder.","Correct: The ureter lumen is narrow and star shaped.","The lumen is not smooth.","It is star shaped, not oval."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Ureter - Has a narrow star-shaped lumen."},
  {"id":"histo.b.h2-17","t":"histo12","c":"H2-17","src":"Histology handout, p. 32","page":32,"q":"The ureter mucosa is lined by ......... epithelium.","o":["Simple cuboidal","Simple squamous","Transitional","Pseudostratified"],"a":2,"e":"It is transitional epithelium over a lamina propria.","why":["Simple cuboidal is not the ureter lining.","Simple squamous is not the ureter lining.","Correct: It is transitional epithelium over a lamina propria.","Pseudostratified lines the airways."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"-mucosa : Folded lined by transitional epithelium with, underlaying lamina propria -Musculosa, is formed of an outer & inner longitudinal, and a middle circular muscle fibers."},
  {"id":"histo.b.h2-18","t":"histo12","c":"H2-18","src":"Histology handout, p. 32","page":32,"q":"The ureter musculosa has a middle ......... layer.","o":["Spiral","Longitudinal","Oblique","Circular"],"a":3,"e":"It has inner and outer longitudinal with a middle circular layer.","why":["No spiral layer is described.","Longitudinal is inner and outer.","No oblique layer is described.","Correct: It has inner and outer longitudinal with a middle circular layer."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"-mucosa : Folded lined by transitional epithelium with, underlaying lamina propria -Musculosa, is formed of an outer & inner longitudinal, and a middle circular muscle fibers."},
  {"id":"histo.b.h2-19","t":"histo12","c":"H2-19","src":"Histology handout, p. 32","page":32,"q":"Compared with the bladder, the ureter is mostly covered by:","o":["Adventitia","Serosa","Peritoneum only","Endothelium"],"a":1,"e":"The ureter is mostly covered with serosa.","why":["Adventitia covers most of the bladder.","Correct: The ureter is mostly covered with serosa.","Peritoneum is the source of the serosa.","Endothelium lines vessels."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"- It is mostly covered with serosa."},
  {"id":"histo.b.h2-20","t":"histo12","c":"H2-20","src":"Histology handout, p. 33","page":33,"q":"Compared with the ureter, the bladder lumen is:","o":["Star shaped","Narrower","Wider","Absent"],"a":2,"e":"The bladder lumen is wider.","why":["Star shaped is the ureter.","It is wider, not narrower.","Correct: The bladder lumen is wider.","The bladder has a lumen."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Urinary Bladder - Has a wider lumen."},
  {"id":"histo.b.h2-21","t":"histo12","c":"H2-21","src":"Histology handout, p. 33","page":33,"q":"The bladder mucosa shows primary and ......... folds.","o":["Longitudinal","Tertiary","Radial","Secondary"],"a":3,"e":"It is highly folded with primary and secondary folds.","why":["Not longitudinal folds.","No tertiary folds are described.","Not radial folds.","Correct: It is highly folded with primary and secondary folds."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"- Highly folded mucosa (primary & secondary folds) lined by transitional epithelium with underlaying lamina propria."},
  {"id":"histo.b.h2-22","t":"histo12","c":"H2-22","src":"Histology handout, p. 33","page":33,"q":"Compared with the ureter, the bladder musculosa is:","o":["Thick, interdigitating fibres","Thin, parallel fibres","Circular only","Longitudinal only"],"a":0,"e":"The bladder musculosa is thick with interdigitating longitudinal and circular fibres.","why":["Correct: The bladder musculosa is thick with interdigitating longitudinal and circular fibres.","The fibres are not parallel.","It is not circular only.","It is not longitudinal only."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Musculosa, is thick with interdigitating longitudinal and circular muscle fibers."},
  {"id":"histo.b.h2-23","t":"histo12","c":"H2-23","src":"Histology handout, p. 33","page":33,"q":"The serosa covers only the bladder:","o":["Apex","Body cells","Fundus","Neck"],"a":2,"e":"Only the fundus is covered with serosa; the rest has adventitia.","why":["The apex has adventitia.","The body has adventitia.","Correct: Only the fundus is covered with serosa; the rest has adventitia.","The neck has adventitia."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"- Its fundus only covered with serosa, the rest is covered with adventitia."},
  {"id":"histo.b.h2-24","t":"histo12","c":"H2-24","src":"Histology handout, p. 33","page":33,"q":"Transitional epithelium of the urinary passages is called the:","o":["Epithelium","Endothelium","Mesothelium","Urothelium"],"a":3,"e":"It is the urothelium.","why":["Epithelium is the general term.","Endothelium lines vessels.","Mesothelium lines serous cavities.","Correct: It is the urothelium."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"Transitional epithelium: - It is a special type of stretchable stratified epithelium lines the urinary passages so called urothelium."},
  {"id":"histo.b.h2-25","t":"histo12","c":"H2-25","src":"Histology handout, p. 33","page":33,"q":"Compared with the distended bladder, the empty bladder urothelium has:","o":["Fewer layers","More layers","No layers","One layer"],"a":1,"e":"The empty bladder has 5-6 layers; distension reduces it to 3-4.","why":["Distension reduces the layers.","Correct: The empty bladder has 5-6 layers; distension reduces it to 3-4.","The urothelium is always layered.","It is never one layer."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"In empty bladder the normal non stretched is formed of 5-6 layers of cells arranged in ; - Basal layer; a single layer of cuboidal or low columnar cells."},
  {"id":"histo.b.h2-26","t":"histo12","c":"H2-26","src":"Histology handout, p. 33","page":33,"q":"The basal layer of the urothelium is cuboidal or ......... cells.","o":["Low columnar","Squamous","Dome shaped cells","Binucleated"],"a":0,"e":"The basal layer is cuboidal or low columnar.","why":["Correct: The basal layer is cuboidal or low columnar.","Squamous is the parietal layer.","Dome cells are superficial.","Binucleation is superficial."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"In empty bladder the normal non stretched is formed of 5-6 layers of cells arranged in ; - Basal layer; a single layer of cuboidal or low columnar cells."},
  {"id":"histo.b.h2-27","t":"histo12","c":"H2-27","src":"Histology handout, p. 33","page":33,"q":"The intermediate urothelial layers are layers of ......... cells.","o":["Polyhedral","Squamous cells","Columnar","Dome"],"a":0,"e":"They are multiple layers of polyhedral cells.","why":["Correct: They are multiple layers of polyhedral cells.","Not squamous.","Not columnar.","Dome cells are superficial."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"- Intermediate layers; multiple layers of polyhedral cells."},
  {"id":"histo.b.h2-28","t":"histo12","c":"H2-28","src":"Histology handout, p. 34","page":34,"q":"The superficial urothelial cells are called:","o":["Umbrella cells","Basal cells","Parietal cells layer","Chief cells"],"a":0,"e":"They are the dome shaped or umbrella cells.","why":["Correct: They are the dome shaped or umbrella cells.","Basal cells form the basal layer.","Parietal cells belong to Bowman's capsule.","Chief cells are gastric."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"- Superficial layer; a single layer of large cuboidal cells with a rounded, dome-shaped apex that bulges into the lumen; these cells are called dome-shaped or umbrella cells."},
  {"id":"histo.b.h2-29","t":"histo12","c":"H2-29","src":"Histology handout, p. 34","page":34,"q":"Umbrella cells have a large rounded vesicular nucleus and are sometimes:","o":["Binucleated","Multinucleated","Anucleate","Folded"],"a":0,"e":"They may be binucleated.","why":["Correct: They may be binucleated.","Not multinucleated.","They are nucleated.","Nuclei are not described as folded."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"They have large rounded vesicular nucleus & sometimes binucleated."},
  {"id":"histo.b.h2-30","t":"histo12","c":"H2-30","src":"Histology handout, p. 34","page":34,"q":"In the distended bladder the urothelium is reduced to:","o":["3-4 layers","5-6 layers","1-2 layers","8-10 layers"],"a":0,"e":"It is reduced to 3-4 layers by cells sliding over each other.","why":["Correct: It is reduced to 3-4 layers by cells sliding over each other.","5-6 is the empty bladder.","Too few.","Too many."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"In distended bladder the epithelium is stretched, its layers are reduced to 3-4 cell layers due to sliding of cells over each others, its lining cells tend to be flattened particularly those of the superficial layer."},
  {"id":"histo.b.h2-31","t":"histo12","c":"H2-31","src":"Histology handout, p. 34","page":34,"q":"Superficial cells carry cuticle plaques ......... thick.","o":["12 nm","25 nm","60 nm","240 nm"],"a":0,"e":"The cuticle plaques are 12 nm thick with glycocalyx.","why":["Correct: The cuticle plaques are 12 nm thick with glycocalyx.","25 nm is the filtration slit.","60 nm is the fenestra lower limit.","240 nm is the BM lower limit."],"diff":"easy","shape":"which of the following","cog":"recall","fam":"same-class siblings","sweep":false,"quote":"superficial cells are covered by thick plates or plaques of cuticle (12nm thick)"},
  {"id":"histo.b.h2-32","t":"histo12","c":"H2-32","src":"Histology handout, p. 34","page":34,"q":"The fusiform vesicles of superficial cells are assembled in the:","o":["Golgi","rER","Mitochondria","Lysosomes"],"a":0,"e":"They are formed in Golgi bodies.","why":["Correct: They are formed in Golgi bodies.","Not in rER.","Not in mitochondria.","Not in lysosomes."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"These vesicles are formed (assembled) in Golgi bodies, and serve as reserve membrane plaques that join the apical membrane during stretch in an accordion-like manner."},
  {"id":"histo.b.h2-33","t":"histo12","c":"H2-33","src":"Histology handout, p. 34","page":34,"q":"The fusiform vesicles serve as ......... membrane plaques during stretch.","o":["Reserve","Secretory","Digestive","Contractile"],"a":0,"e":"They are reserve plaques joining the apical membrane in an accordion manner.","why":["Correct: They are reserve plaques joining the apical membrane in an accordion manner.","No secretory role.","No digestive role.","No contractile role."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"These vesicles are formed (assembled) in Golgi bodies, and serve as reserve membrane plaques that join the apical membrane during stretch in an accordion-like manner."},
  {"id":"histo.b.h2-34","t":"histo12","c":"H2-34","src":"Histology handout, p. 34","page":34,"q":"The apical junctions of the urothelium prevent urine .........","o":["Leakage","Filtration","Reabsorption","Secretion"],"a":0,"e":"They prevent leakage, supported by keratin filaments.","why":["Correct: They prevent leakage, supported by keratin filaments.","Filtration is glomerular.","Reabsorption is tubular.","Secretion is tubular."],"diff":"medium","shape":"which of the following","cog":"discrimination","fam":"same-class siblings","sweep":false,"quote":"Junctions prevents urine leakage in the intercellular space."}
];

/* ============================================================
   HISTOLOGY - the revision sweep, one direct item per concept, in the
   handout's own order. Separate from the exam bank: the bank tests
   discrimination, this one proves coverage. The two are never mixed.
   ============================================================ */
const EN_HISTO_SWEEP = [
  {"id":"histo.s.h1-01","t":"histo1","c":"H1-01","src":"Histology handout, p. 22","page":22,"q":"The urinary system is formed of two kidneys, two ureters, the bladder and the .........","o":["Urachus","Urethra","Renal pelvis","Collecting duct"],"a":1,"e":"The urinary system is two kidneys, two ureters, the urinary bladder and the urethra.","why":["The urachus is an embryonic remnant.","Correct: The urinary system is two kidneys, two ureters, the urinary bladder and the urethra.","The pelvis is part of the kidney.","The collecting duct is inside the kidney."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Urinary system The urinary system is formed of; - 2 kidneys - 2 ureters - urinary bladder - urethra It has many functions."},
  {"id":"histo.s.h1-02","t":"histo1","c":"H1-02","src":"Histology handout, p. 22","page":22,"q":"The main function of the urinary system is:","o":["Absorption of glucose","Storage of bile","Excretion of urine","Secretion of insulin"],"a":2,"e":"The main function is excretion of urine.","why":["Glucose absorption is intestinal.","Bile is stored in the gallbladder.","Correct: The main function is excretion of urine.","Insulin comes from the pancreatic islets."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The main function is, excretion of urine."},
  {"id":"histo.s.h1-03","t":"histo1","c":"H1-03","src":"Histology handout, p. 22","page":22,"q":"The kidney is formed of stroma and .........","o":["Fat","Fibrous capsule","Pelvis","Parenchyma"],"a":3,"e":"The kidney is a parenchymatous organ formed of stroma and parenchyma.","why":["Fat surrounds the capsule.","The capsule is part of the stroma.","The pelvis is an excretory passage.","Correct: The kidney is a parenchymatous organ formed of stroma and parenchyma."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Histological structure of the kidney: It is a parenchymatous organ that is formed of stroma and parenchyma."},
  {"id":"histo.s.h1-04","t":"histo1","c":"H1-04","src":"Histology handout, p. 22","page":22,"q":"The renal stroma is the CT capsule plus the renal .........","o":["Pelvis","Interstitium","Renal papilla","Sinus"],"a":1,"e":"The stroma is the CT capsule with the renal interstitium.","why":["The pelvis is not stroma.","Correct: The stroma is the CT capsule with the renal interstitium.","The papilla is parenchyma.","The sinus holds fat and vessels, not the stroma proper."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Stroma: CT capsule which is surrounded by the perirenal fat, and renal interstitium (delicate CT within the renal parenchyma)."},
  {"id":"histo.s.h1-05","t":"histo1","c":"H1-05","src":"Histology handout, p. 22","page":22,"q":"The renal interstitium is the delicate CT within the renal .........","o":["Pelvis","Fibrous capsule","Parenchyma","Artery"],"a":2,"e":"The renal interstitium is the delicate CT within the renal parenchyma.","why":["The pelvis is a passage.","The capsule is outside.","Correct: The renal interstitium is the delicate CT within the renal parenchyma.","The artery is a vessel."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Stroma: CT capsule which is surrounded by the perirenal fat, and renal interstitium (delicate CT within the renal parenchyma)."},
  {"id":"histo.s.h1-06","t":"histo1","c":"H1-06","src":"Histology handout, p. 22","page":22,"q":"The parenchyma is divided by CT into renal lobes and renal .........","o":["Papillae","Rays","Columns","Lobules"],"a":3,"e":"The parenchyma is divided into renal lobes and renal lobules.","why":["Papillae are medullary apexes.","Rays are part of the lobule.","Columns are cortical tissue between pyramids.","Correct: The parenchyma is divided into renal lobes and renal lobules."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Parenchyma: is divided by CT into renal lobes and renal lobules."},
  {"id":"histo.s.h1-07","t":"histo1","c":"H1-07","src":"Histology handout, p. 22","page":22,"q":"A renal lobe is a medullary pyramid with its overlying .........","o":["Ray","Cortex","Capsule","Pelvis"],"a":1,"e":"A renal lobe is a medullary pyramid and its overlying cortical tissue.","why":["A ray belongs to the lobule.","Correct: A renal lobe is a medullary pyramid and its overlying cortical tissue.","The capsule surrounds the organ.","The pelvis is separate."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Renal lobe; is formed of a medullary pyramid and its overlying cortical tissue."},
  {"id":"histo.s.h1-08","t":"histo1","c":"H1-08","src":"Histology handout, p. 22","page":22,"q":"A renal lobule is a medullary ray with its surrounding .........","o":["Papilla","Pyramid","Cortex","Sinus"],"a":2,"e":"A renal lobule is a medullary ray and its surrounding cortical tissue.","why":["The papilla is medullary.","A pyramid belongs to the lobe.","Correct: A renal lobule is a medullary ray and its surrounding cortical tissue.","The sinus is the hilum space."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Renal lobule; is formed of a medullary ray and its surrounding cortical tissue."},
  {"id":"histo.s.h1-09","t":"histo2","c":"H1-09","src":"Histology handout, p. 22","page":22,"q":"The structural and functional unit of the kidney is the .........","o":["Loop of Henle","Renal corpuscle portion","Collecting duct","Uriniferous tubule"],"a":3,"e":"The uriniferous tubule is the structural and functional unit.","why":["The loop is one segment.","The corpuscle is only its first part.","The collecting duct is one component.","Correct: The uriniferous tubule is the structural and functional unit."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The structural and functional unit of the kidney is the uriniferous tubule; it is formed of the nephron and the collecting tubule."},
  {"id":"histo.s.h1-10","t":"histo2","c":"H1-10","src":"Histology handout, p. 22","page":22,"q":"The uriniferous tubule is the nephron plus the .........","o":["Renal pelvis","Collecting tubule","Loop of Henle portion","Distal tubule"],"a":1,"e":"It is formed of the nephron and the collecting tubule.","why":["The pelvis is not part of it.","Correct: It is formed of the nephron and the collecting tubule.","The loop is inside the nephron.","The distal tubule is inside the nephron."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The structural and functional unit of the kidney is the uriniferous tubule; it is formed of the nephron and the collecting tubule."},
  {"id":"histo.s.h1-11","t":"histo2","c":"H1-11","src":"Histology handout, p. 22","page":22,"q":"The nephron begins with the renal corpuscle and ends with the .........","o":["Loop of Henle","Collecting duct","Distal tubule","Proximal tubule"],"a":2,"e":"The nephron is the corpuscle, neck, proximal tubule, loop and distal tubule.","why":["The loop is midway.","The collecting duct follows the nephron.","Correct: The nephron is the corpuscle, neck, proximal tubule, loop and distal tubule.","The proximal tubule is early."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Parts of the nephron: renal corpuscles, neck, proximal tubules (convoluted part and straight part), loops of Henle, distal tubules (straight part and convoluted part)"},
  {"id":"histo.s.h1-12","t":"histo2","c":"H1-12","src":"Histology handout, p. 22","page":22,"q":"The nephron drains into the collecting tubule and then into the ducts of .........","o":["Rivinus","Wirsung portion","Stensen","Bellini"],"a":3,"e":"The collecting tubules open into the ducts of Bellini in the medulla.","why":["Rivinus are sublingual.","Wirsung is pancreatic.","Stensen is parotid.","Correct: The collecting tubules open into the ducts of Bellini in the medulla."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"that open & drain into the collecting tubule “collecting duct” & finally into larger collecting ducts of Bellini located in the medulla."},
  {"id":"histo.s.h1-13","t":"histo2","c":"H1-13","src":"Histology handout, p. 23","page":23,"q":"The renal cortex contains the corpuscles and the ......... portions of the tubules.","o":["Straight","Convoluted","Thin","Papillary ducts"],"a":1,"e":"The cortex holds the corpuscles and the convoluted portions.","why":["Straight portions are in the rays and medulla.","Correct: The cortex holds the corpuscles and the convoluted portions.","Thin segments are medullary.","Papillary ducts are medullary."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Renal cortex: contains renal corpuscles, the convoluted portions of both proximal & distal tubules."},
  {"id":"histo.s.h1-14","t":"histo2","c":"H1-14","src":"Histology handout, p. 23","page":23,"q":"Medullary rays contain the straight portions of the tubules and the .........","o":["Convoluted parts portion","Corpuscles","Collecting tubules","Vascular poles"],"a":2,"e":"Rays hold straight portions and collecting tubules.","why":["Convoluted parts are cortical.","Corpuscles are in the labyrinth.","Correct: Rays hold straight portions and collecting tubules.","Vascular poles belong to corpuscles."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Medullary rays: contain straight portions of both proximal & distal tubules, and collecting tubules."},
  {"id":"histo.s.h1-15","t":"histo2","c":"H1-15","src":"Histology handout, p. 23","page":23,"q":"The renal medulla contains the loops of Henle and the .........","o":["Medullary rays","Corpuscles","Convoluted parts portion","Collecting tubules"],"a":3,"e":"The medulla holds straight parts, loops and collecting tubules.","why":["Rays are cortical.","Corpuscles are cortical.","Convoluted parts are cortical.","Correct: The medulla holds straight parts, loops and collecting tubules."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Renal medulla: contains the straight portions of both proximal & distal tubules, loop of Henle, and collecting tubules."},
  {"id":"histo.s.h1-16","t":"histo3","c":"H1-16","src":"Histology handout, p. 23","page":23,"q":"The renal corpuscle is the site of ......... of the blood.","o":["Reabsorption","Ultrafiltration","Secretion","Concentration portion"],"a":1,"e":"The corpuscle is the site of ultrafiltration.","why":["Reabsorption is tubular.","Correct: The corpuscle is the site of ultrafiltration.","Secretion is tubular.","Concentration is collecting."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- It is the site of ultrafiltration of the blood to form urine which is formed of Bowman's capsule and renal glomerulus."},
  {"id":"histo.s.h1-17","t":"histo3","c":"H1-17","src":"Histology handout, p. 23","page":23,"q":"The renal corpuscle is Bowman's capsule plus the .........","o":["Arteriole","Mesangium","Glomerulus","Collecting duct"],"a":2,"e":"It is Bowman's capsule and the renal glomerulus.","why":["The arteriole feeds the tuft.","The mesangium supports the tuft.","Correct: It is Bowman's capsule and the renal glomerulus.","The collecting duct is downstream."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- It is the site of ultrafiltration of the blood to form urine which is formed of Bowman's capsule and renal glomerulus."},
  {"id":"histo.s.h1-18","t":"histo3","c":"H1-18","src":"Histology handout, p. 23","page":23,"q":"The two poles of the renal corpuscle are the vascular and the ......... pole.","o":["Tubular","Cortical","Medullary","Urinary"],"a":3,"e":"The corpuscle has a vascular pole and a urinary pole.","why":["The tubular pole is not the handout's term.","There is no cortical pole.","There is no medullary pole.","Correct: The corpuscle has a vascular pole and a urinary pole."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"It has two poles; a vascular pole, and a urinary pole."},
  {"id":"histo.s.h1-19","t":"histo3","c":"H1-19","src":"Histology handout, p. 23","page":23,"q":"Bowman's capsule is a double walled ......... sac.","o":["Flask shaped","Cup shaped","Funnel shaped","Tube shaped"],"a":1,"e":"It is a double walled cup shaped epithelial sac.","why":["Not flask shaped.","Correct: It is a double walled cup shaped epithelial sac.","Not funnel shaped.","Not tube shaped."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"1- Bowman's capsule: is a double walled cup shaped epithelial sac."},
  {"id":"histo.s.h1-20","t":"histo3","c":"H1-20","src":"Histology handout, p. 23","page":23,"q":"The parietal layer of Bowman's capsule is lined by simple ......... epithelium.","o":["Columnar","Cuboidal","Squamous","Pseudostratified"],"a":2,"e":"The parietal layer is simple squamous.","why":["Columnar is not found here.","Cuboidal lines the tubules.","Correct: The parietal layer is simple squamous.","Pseudostratified lines the airways."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- It has 2 layers; a parietal layer lined by simple squamous epithelium."},
  {"id":"histo.s.h1-21","t":"histo3","c":"H1-21","src":"Histology handout, p. 23","page":23,"q":"The visceral layer of Bowman's capsule is formed of .........","o":["Endothelial cells","Squamous cells","Mesangial cells","Podocytes"],"a":3,"e":"The visceral layer is formed of podocytes.","why":["Endothelial cells line capillaries.","Squamous cells form the parietal layer.","Mesangial cells are inside the tuft.","Correct: The visceral layer is formed of podocytes."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"It is formed of specialized branched cells called podocytes."},
  {"id":"histo.s.h1-22","t":"histo3","c":"H1-22","src":"Histology handout, p. 23","page":23,"q":"The two layers of Bowman's capsule enclose the ......... space.","o":["Subpodocytic","Capsular","Peritubular","Perivascular"],"a":1,"e":"They enclose the capsular, urinary or Bowman's space.","why":["Subpodocytic spaces are deeper.","Correct: They enclose the capsular, urinary or Bowman's space.","There is no peritubular space.","Perivascular spaces surround vessels."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The two layers enclose a space called capsular, urinary or Bowman's space."},
  {"id":"histo.s.h1-23","t":"histo3","c":"H1-23","src":"Histology handout, p. 23","page":23,"q":"The glomerulus is a tuft of capillaries between the afferent and efferent .........","o":["Lymphatics portion","Venules","Arterioles","Nerves"],"a":2,"e":"The tuft lies between the two arterioles.","why":["No lymphatics there.","No venules at the poles.","Correct: The tuft lies between the two arterioles.","No nerves there."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"2- The glomerulus: is a tuft of blood capillaries formed between afferent & efferent renal arterioles."},
  {"id":"histo.s.h1-24","t":"histo3","c":"H1-24","src":"Histology handout, p. 23","page":23,"q":"The afferent arteriole is ......... than the efferent.","o":["Thinner","Narrower","Longer","Wider"],"a":3,"e":"The afferent is wider, creating the pressure gradient.","why":["It is not thinner.","It is wider, not narrower.","No length difference is given.","Correct: The afferent is wider, creating the pressure gradient."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The afferent arteriole is wider to create a pressure gradient which is a driving force for the formation of the glomerular filtrate."},
  {"id":"histo.s.h1-25","t":"histo3","c":"H1-25","src":"Histology handout, p. 23","page":23,"q":"The capillary tuft is supported by the intraglomerular .........","o":["Capsule","Mesangium","Matrix","Interstitium"],"a":1,"e":"The intraglomerular mesangium supports the tuft.","why":["The capsule encloses it.","Correct: The intraglomerular mesangium supports the tuft.","Matrix is part of the mesangium.","The interstitium is between tubules."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Capillary tuft is supported by a special type of CT called intraglomerular mesangium formed of mesangial cells “specialized fibroblasts” & matrix."},
  {"id":"histo.s.h1-26","t":"histo3","c":"H1-26","src":"Histology handout, p. 23","page":23,"q":"The intraglomerular mesangium is matrix plus mesangial .........","o":["Vessels","Fibres","Cells","Nerves"],"a":2,"e":"It is formed of matrix and internal mesangial cells.","why":["No vessels inside it.","No fibres are named.","Correct: It is formed of matrix and internal mesangial cells.","No nerves described."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Capillary tuft is supported by a special type of CT called intraglomerular mesangium formed of mesangial cells “specialized fibroblasts” & matrix."},
  {"id":"histo.s.h1-27","t":"histo3","c":"H1-27","src":"Histology handout, p. 23","page":23,"q":"By LM the renal corpuscles are the largest structures in the .........","o":["Papilla","Medulla","Ray","Cortex"],"a":3,"e":"They are the largest cortical structures, up to 200 um.","why":["The papilla is medullary.","The medulla has no corpuscles.","Rays have no corpuscles.","Correct: They are the largest cortical structures, up to 200 um."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Renal cortex: contains renal corpuscles, the convoluted portions of both proximal & distal tubules."},
  {"id":"histo.s.h1-28","t":"histo3","c":"H1-28","src":"Histology handout, p. 23","page":23,"q":"By LM the renal corpuscle appears ......... walled enclosing a space.","o":["Single portion","Double","Triple","Partly"],"a":1,"e":"It appears double walled enclosing a space.","why":["It is double, not single.","Correct: It appears double walled enclosing a space.","Not triple.","Not partly."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"They appear double walled enclosing a space."},
  {"id":"histo.s.h1-29","t":"histo4","c":"H1-29","src":"Histology handout, p. 24","page":24,"q":"Podocytes line the ......... layer of Bowman's capsule.","o":["Outer","Parietal portion","Visceral","Basal"],"a":2,"e":"Podocytes line the visceral layer.","why":["No outer layer is described.","The parietal layer is squamous.","Correct: Podocytes line the visceral layer.","No basal layer is described."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Podocytes: are modified epithelial cells that line the visceral layer of Bowman's capsule."},
  {"id":"histo.s.h1-30","t":"histo4","c":"H1-30","src":"Histology handout, p. 24","page":24,"q":"The secondary processes of podocytes are called .........","o":["Stereocilia","Microvilli","Cilia","Pedicles"],"a":3,"e":"They are the foot processes or pedicles.","why":["Stereocilia are not described here.","Microvilli form the brush border.","Cilia are not described here.","Correct: They are the foot processes or pedicles."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Secondary processes (pedicles); are in contact with the glomerular capillaries."},
  {"id":"histo.s.h1-31","t":"histo4","c":"H1-31","src":"Histology handout, p. 24","page":24,"q":"The subpodocytic spaces are the passage of the glomerular .........","o":["Blood portion","Filtrate","Lymph","Urine"],"a":1,"e":"They are the sites of passage of the glomerular filtrate.","why":["Blood stays in the capillaries.","Correct: They are the sites of passage of the glomerular filtrate.","No lymph there.","Urine forms beyond them."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Primary processes; lie away from the glomerular capillaries and the spaces between these processes and the capillaries are called subpodocytic spaces which are the sites of passage of the glomerular filtrate."},
  {"id":"histo.s.h1-32","t":"histo4","c":"H1-32","src":"Histology handout, p. 24","page":24,"q":"The pedicles increase the surface area for .........","o":["Secretion","Reabsorption portion","Ultrafiltration","Diffusion"],"a":2,"e":"Pedicles increase the surface area for ultrafiltration.","why":["Secretion is tubular.","Reabsorption is tubular.","Correct: Pedicles increase the surface area for ultrafiltration.","No diffusion role is given."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Pedicles increase the surface area for ultrafiltration."},
  {"id":"histo.s.h1-33","t":"histo4","c":"H1-33","src":"Histology handout, p. 24","page":24,"q":"The filtration slits between pedicles measure .........","o":["240 nm","60 nm","100 nm","25 nm"],"a":3,"e":"The slits are 25 nm wide.","why":["240 nm is the BM lower limit.","60 nm is the fenestra lower limit.","100 nm is the fenestra upper limit.","Correct: The slits are 25 nm wide."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The narrow spaces between pedicles are called filtration slits (25 nm) through which the blood is filtered."},
  {"id":"histo.s.h1-34","t":"histo4","c":"H1-34","src":"Histology handout, p. 24","page":24,"q":"The podocyte cell body contains actin and .........","o":["Keratin","Myosin","Collagen","Elastin"],"a":1,"e":"The body shows actin and myosin.","why":["Keratin is in the urothelium.","Correct: The body shows actin and myosin.","No collagen is listed.","No elastin is listed."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"By EM, the cell body of podocytes shows rER, free ribosomes, Golgi, mitochondria, lysosomes, numerous vesicles, and actin & myosin."},
  {"id":"histo.s.h1-35","t":"histo4","c":"H1-35","src":"Histology handout, p. 24","page":24,"q":"The pedicles contain microtubules and .........","o":["Collagen fibres","Keratin","Microfilaments","Elastin"],"a":2,"e":"Pedicles show microtubules and microfilaments.","why":["No collagen there.","Keratin is not in pedicles.","Correct: Pedicles show microtubules and microfilaments.","No elastin there."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Pedicles show microtubules and microfilaments."},
  {"id":"histo.s.h1-36","t":"histo4","c":"H1-36","src":"Histology handout, p. 24","page":24,"q":"Podocytes share in the barrier, contract, and are .........","o":["Endocrine","Secretory","Absorptive activity","Phagocytic"],"a":3,"e":"Their functions are barrier, contraction and phagocytosis.","why":["No endocrine role is given.","No secretory role is given.","Absorption is tubular.","Correct: Their functions are barrier, contraction and phagocytosis."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"3- Phagocytic function to entrap large molecules."},
  {"id":"histo.s.h1-37","t":"histo5","c":"H1-37","src":"Histology handout, p. 24","page":24,"q":"The glomerular capillaries are fenestrated and have no pore .........","o":["Lumen","Diaphragm","Endothelium","Basement"],"a":1,"e":"The fenestrae have no pore diaphragm.","why":["They have a lumen.","Correct: The fenestrae have no pore diaphragm.","They have endothelium.","They have a BM."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Glomerular capillaries; they are fenestrated (fenestrae 60 - 100 nm) without pore diaphragm to facilitate the filtration process."},
  {"id":"histo.s.h1-38","t":"histo5","c":"H1-38","src":"Histology handout, p. 24","page":24,"q":"The glomerular BM measures ......... nm.","o":["240-340","60-100 portion","25-40","15-20"],"a":0,"e":"The glomerular BM is 240-340 nm thick.","why":["Correct: The glomerular BM is 240-340 nm thick.","60-100 nm is the fenestra width.","Too thin for the BM.","Too thin for the BM."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Glomerular basement membrane (BM); is an unusually thick BM (240- 340 nm)."},
  {"id":"histo.s.h1-39","t":"histo5","c":"H1-39","src":"Histology handout, p. 25","page":25,"q":"The glomerular BM is formed by fusion of the capillary BM and the ......... BM.","o":["Podocyte","Mesangial","Endothelial","Tubular"],"a":0,"e":"It fuses the capillary and podocyte BMs.","why":["Correct: It fuses the capillary and podocyte BMs.","Mesangial cells have no BM here.","Endothelial shares the capillary BM.","No tubular BM is involved."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"It is formed by fusion of both the BM of the glomerular capillaries and the BM of podocytes."},
  {"id":"histo.s.h1-40","t":"histo5","c":"H1-40","src":"Histology handout, p. 25","page":25,"q":"The only continuous layer of the filtration barrier is the glomerular .........","o":["BM","Capillary","Slit","Podocyte"],"a":0,"e":"The glomerular BM is the only continuous layer.","why":["Correct: The glomerular BM is the only continuous layer.","The capillary is fenestrated.","The slits are gaps.","Podocytes are discontinuous."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"It is the only continuous layer and the main component of the glomerular filtration barrier."},
  {"id":"histo.s.h1-41","t":"histo5","c":"H1-41","src":"Histology handout, p. 25","page":25,"q":"The central electron dense layer of the glomerular BM is the lamina .........","o":["Densa","Rara interna","Rara externa","Fenestra"],"a":0,"e":"The lamina densa is the central dense layer.","why":["Correct: The lamina densa is the central dense layer.","The interna is lucent.","The externa is lucent.","The fenestra is in the capillary."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Components of glomerular BM; a central electron-dense layer called lamina densa (fused basal laminae)."},
  {"id":"histo.s.h1-42","t":"histo5","c":"H1-42","src":"Histology handout, p. 25","page":25,"q":"The lamina rara interna lies towards the .........","o":["Capillaries","Podocytes portion","Mesangium","Capsule"],"a":0,"e":"The interna faces the capillaries.","why":["Correct: The interna faces the capillaries.","The externa faces podocytes.","The mesangium is between capillaries.","The capsule is outside."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Lamina rara interna, towards the glomerular capillaries and lamina rara externa towards the podocytes."},
  {"id":"histo.s.h1-43","t":"histo6","c":"H1-43","src":"Histology handout, p. 25","page":25,"q":"The intraglomerular mesangium ......... the glomerulus.","o":["Supports","Drains","Secretes portion","Lines"],"a":0,"e":"It supports the glomerulus.","why":["Correct: It supports the glomerulus.","It does not drain.","No secretion is described.","It does not line the tuft."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Glomerular capillary Intraglomerular mesangium: - It supports the glomerulus."},
  {"id":"histo.s.h1-44","t":"histo6","c":"H1-44","src":"Histology handout, p. 25","page":25,"q":"Internal mesangial cells are stellate cells resembling .........","o":["Fibroblasts","Myocytes","Macrophages","Endothelial cells"],"a":0,"e":"They resemble fibroblasts and are supportive, contractile and phagocytic.","why":["Correct: They resemble fibroblasts and are supportive, contractile and phagocytic.","They are not myocytes.","They are phagocytic but not macrophages.","They are not endothelial."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"*Internal mesangial cells; are stellate cells “resembling fibroblasts” found between the glomerular capillaries."},
  {"id":"histo.s.h1-45","t":"histo6","c":"H1-45","src":"Histology handout, p. 26","page":26,"q":"The filtration barrier lies between blood in the capillaries and urine in .........","o":["Bowman's space","The proximal tubule","The collecting tubule","The pelvis"],"a":0,"e":"It lies between blood and urine in Bowman's space.","why":["Correct: It lies between blood and urine in Bowman's space.","The proximal tubule is downstream.","The collecting tubule is far downstream.","The pelvis is far downstream."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Glomerular filtration barrier: is the barrier between blood in the glomerular capillaries & urine in the Bowman's space."},
  {"id":"histo.s.h1-46","t":"histo6","c":"H1-46","src":"Histology handout, p. 26","page":26,"q":"The filtration barrier is fenestrated capillaries, the glomerular BM and the .........","o":["Slit membrane","Mesangial matrix","Podocyte body","Basal lamina"],"a":0,"e":"The third component is the filtration slit membrane.","why":["Correct: The third component is the filtration slit membrane.","The matrix supports the tuft.","The podocyte body is outside.","The basal lamina is part of the BM."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"3- Filtration slit membrane."},
  {"id":"histo.s.h1-47","t":"histo6","c":"H1-47","src":"Histology handout, p. 26","page":26,"q":"The fenestrated capillaries hold back the blood .........","o":["Cells","Proteins","Water","Ions"],"a":0,"e":"They hold back the blood cells.","why":["Correct: They hold back the blood cells.","Proteins are held by the charge barrier.","Water passes.","Ions pass."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Components; 1- Fenestrated glomerular capillaries without pore diaphragm, hold blood cells."},
  {"id":"histo.s.h1-48","t":"histo6","c":"H1-48","src":"Histology handout, p. 26","page":26,"q":"The glomerular BM repels plasma proteins by its ......... charges.","o":["Negative","Positive charges","Neutral","Mixed"],"a":0,"e":"Its negative charges repel the negatively charged proteins.","why":["Correct: Its negative charges repel the negatively charged proteins.","Positive charges would attract them.","Neutral would not repel.","Mixed is not described."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"it forms both a physical barrier (the only continuous barrier) and a charge barrier (-ve charges) that repels the negatively charged plasma proteins."},
  {"id":"histo.s.h1-49","t":"histo6","c":"H1-49","src":"Histology handout, p. 26","page":26,"q":"The filtration slit membrane lies between the .........","o":["Pedicles","Fenestrae","Laminae rarae","Endothelial cells"],"a":0,"e":"It lies between the pedicles of podocytes.","why":["Correct: It lies between the pedicles of podocytes.","Fenestrae are in the capillary.","The laminae rarae are BM layers.","Endothelial cells line the lumen."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"3- Filtration slit membrane; between pedicles of podocytes."},
  {"id":"histo.s.h1-50","t":"histo6","c":"H1-50","src":"Histology handout, p. 26","page":26,"q":"Podocytes and mesangial cells share in the barrier by their ......... activity.","o":["Phagocytic","Secretory","Absorptive activity","Endocrine"],"a":0,"e":"Both share by phagocytic activity.","why":["Correct: Both share by phagocytic activity.","No secretory role here.","Absorption is tubular.","No endocrine role here."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"*Both podocytes and mesangial cells share in the barrier by their phagocytic activity."},
  {"id":"histo.s.h1-51","t":"histo7","c":"H1-51","src":"Histology handout, p. 27","page":27,"q":"The proximal tubules are continuous with the corpuscles at the ......... pole.","o":["Vascular","Urinary","Cortical","Medullary"],"a":1,"e":"They continue at the urinary pole.","why":["The vascular pole carries the arterioles.","Correct: They continue at the urinary pole.","No cortical pole exists.","No medullary pole exists."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Renal tubules Proximal tubules (PTs); they are continuous with the renal corpuscles at the urinary pole."},
  {"id":"histo.s.h1-52","t":"histo7","c":"H1-52","src":"Histology handout, p. 27","page":27,"q":"The most abundant tubules in the cortical labyrinth are the ......... tubules.","o":["Collecting","Distal","Proximal","Thin"],"a":2,"e":"Proximal tubules are the most abundant in the labyrinth.","why":["Collecting tubules are mainly medullary.","Distal tubules are fewer.","Correct: Proximal tubules are the most abundant in the labyrinth.","Thin segments are medullary."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Renal tubules Proximal tubules (PTs); they are continuous with the renal corpuscles at the urinary pole."},
  {"id":"histo.s.h1-53","t":"histo7","c":"H1-53","src":"Histology handout, p. 27","page":27,"q":"The proximal tubule measures ......... um in transverse section.","o":["60-100","20-50","15-20","40-50"],"a":3,"e":"The proximal tubule is 40-50 um across.","why":["60-100 nm is the fenestra width.","20-50 um is the distal tubule.","Too small for the proximal tubule.","Correct: The proximal tubule is 40-50 um across."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"By L.M., in TS, diameter is “40-50 μm”."},
  {"id":"histo.s.h1-54","t":"histo7","c":"H1-54","src":"Histology handout, p. 27","page":27,"q":"The proximal tubule is lined by simple cuboidal epithelium of ......... cells.","o":["5-8","3-5","1-2","10-12"],"a":1,"e":"It has 3-5 large cells per section.","why":["5-8 is the distal tubule.","Correct: It has 3-5 large cells per section.","Too few.","Too many."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Lining epithelium is simple cuboidal. Number of cells is 3-5 ."},
  {"id":"histo.s.h1-55","t":"histo7","c":"H1-55","src":"Histology handout, p. 27","page":27,"q":"The proximal tubule cytoplasm is acidophilic and .........","o":["Basophilic","Clear","Granular","Vacuolated"],"a":2,"e":"It is acidophilic and granular.","why":["It is acidophilic, not basophilic.","Clear cells are collecting tubules.","Correct: It is acidophilic and granular.","Vacuoles are not described."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Cytoplasm is acidophilic & granular."},
  {"id":"histo.s.h1-56","t":"histo7","c":"H1-56","src":"Histology handout, p. 27","page":27,"q":"The proximal tubule nucleus is large, rounded and .........","o":["Dark","Flat","Elongated portion","Vesicular"],"a":3,"e":"The nucleus is large, rounded, central and vesicular.","why":["Dark nuclei are not described here.","Flat nuclei are squamous.","Elongated nuclei are not described here.","Correct: The nucleus is large, rounded, central and vesicular."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Nucleus is large rounded central vesicular."},
  {"id":"histo.s.h1-57","t":"histo7","c":"H1-57","src":"Histology handout, p. 27","page":27,"q":"The brush border of the proximal tubule is formed of microvilli with .........","o":["Cilia","Glycocalyx","Stereocilia","Keratin"],"a":1,"e":"The microvilli are covered with glycocalyx.","why":["No cilia are described.","Correct: The microvilli are covered with glycocalyx.","No stereocilia are described.","Keratin is not on the border."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"By EM; - The apical brush border shows numerous microvilli covered with glycocalyx."},
  {"id":"histo.s.h1-58","t":"histo7","c":"H1-58","src":"Histology handout, p. 27","page":27,"q":"The basal striations of the proximal tubule are infoldings with .........","o":["Vesicles","Lysosomes portion","Mitochondria","Golgi"],"a":2,"e":"The infoldings hold longitudinally oriented mitochondria.","why":["Vesicles are apical.","Lysosomes are apical.","Correct: The infoldings hold longitudinally oriented mitochondria.","Golgi is supranuclear."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- The basal acidophilic striations shows basal infoldings containing longitudinally oriented mitochondria."},
  {"id":"histo.s.h1-59","t":"histo7","c":"H1-59","src":"Histology handout, p. 27","page":27,"q":"Microvilli, infoldings and interdigitations are criteria of ......... cells.","o":["Stem","Secretory","Phagocytic","Transport"],"a":3,"e":"They are the criteria of ion and water transport cells.","why":["No stem cell criteria are given.","Secretory cells show rER and Golgi.","Phagocytes show lysosomes.","Correct: They are the criteria of ion and water transport cells."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- These are the criteria of ion and water transport cells."},
  {"id":"histo.s.h1-60","t":"histo7","c":"H1-60","src":"Histology handout, p. 27","page":27,"q":"The apical cytoplasm of the proximal tubule shows pinocytic vesicles and .........","o":["Mitochondria","Lysosomes","Golgi","Keratin"],"a":1,"e":"It shows pinocytic vesicles and lysosomes.","why":["Mitochondria are basal.","Correct: It shows pinocytic vesicles and lysosomes.","Golgi is supranuclear.","No keratin here."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- The apical cytoplasm shows numerous pinocytic & endocytic vesicles (for reabsorption),and numerous lysosomes (to degrade macromolecules)."},
  {"id":"histo.s.h1-61","t":"histo7","c":"H1-61","src":"Histology handout, p. 27","page":27,"q":"The supranuclear cytoplasm of the proximal tubule shows well developed .........","o":["Tonofibrils","Myofibrils","Golgi","Desmosomes"],"a":2,"e":"Well developed Golgi bodies release lysosomes and vesicles.","why":["Tonofibrils are not described here.","Myofibrils are muscle.","Correct: Well developed Golgi bodies release lysosomes and vesicles.","Desmosomes are junctions."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- The supranuclear cytoplasm shows well-developed Golgi bodies that release lysosomes and other vesicles."},
  {"id":"histo.s.h1-62","t":"histo7","c":"H1-62","src":"Histology handout, p. 27","page":27,"q":"The proximal tubules are surrounded by a network of ......... capillaries.","o":["Lymphatic","Glomerular portion","Sinusoidal","Peritubular"],"a":3,"e":"They are surrounded by peritubular capillaries.","why":["No lymphatics described.","Glomerular capillaries are in the tuft.","No sinusoids here.","Correct: They are surrounded by peritubular capillaries."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The tubules are surrounded by network of peritubular capillaries"},
  {"id":"histo.s.h1-63","t":"histo8","c":"H1-63","src":"Histology handout, p. 28","page":28,"q":"Distal tubules are shorter and less convoluted, so fewer ......... appear in the cortex.","o":["Cells","Sections","Nuclei","Vesicles portion"],"a":1,"e":"Fewer sections of distal tubules appear in the cortex.","why":["Cells per section are more, not fewer.","Correct: Fewer sections of distal tubules appear in the cortex.","Nuclei are not the count used.","Vesicles are not counted."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Distal tubules (DTs); they are shorter and less convoluted than PTs, so there are fewer sections of DTs than PTs in the renal cortex."},
  {"id":"histo.s.h1-64","t":"histo8","c":"H1-64","src":"Histology handout, p. 28","page":28,"q":"The distal tubule measures ......... um in transverse section.","o":["15-20","40-50","20-50","60-100"],"a":2,"e":"The distal tubule is 20-50 um across.","why":["Too small.","40-50 um is the proximal tubule.","Correct: The distal tubule is 20-50 um across.","60-100 nm is the fenestra width."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"LM: in TS; diameter is “20-50 μM”."},
  {"id":"histo.s.h1-65","t":"histo8","c":"H1-65","src":"Histology handout, p. 28","page":28,"q":"The distal tubule has ......... cells per section.","o":["10-12","3-5","1-2","5-8"],"a":3,"e":"The distal tubule shows 5-8 cells per section.","why":["Too many.","3-5 is the proximal tubule.","Too few.","Correct: The distal tubule shows 5-8 cells per section."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"more cells in TS (5-8 cells/ section)"},
  {"id":"histo.s.h1-66","t":"histo8","c":"H1-66","src":"Histology handout, p. 28","page":28,"q":"The distal tubule cells are ......... acidophilic than proximal cells.","o":["More","Less","Equally","Not"],"a":1,"e":"Distal cells are less acidophilic.","why":["They are less, not more.","Correct: Distal cells are less acidophilic.","They differ.","The comparison is stated."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"The cells are less acidophilic than those of PTs"},
  {"id":"histo.s.h1-67","t":"histo8","c":"H1-67","src":"Histology handout, p. 28","page":28,"q":"The distal tubule cells are ion transport cells with ......... criteria.","o":["No","More prominent portion","Less prominent","Only basal"],"a":2,"e":"They show less prominent criteria than proximal cells.","why":["They still show the criteria.","Less, not more.","Correct: They show less prominent criteria than proximal cells.","All criteria are reduced."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"EM: cells are ion transport cells but with “less prominent criteria” than those of PTs."},
  {"id":"histo.s.h1-68","t":"histo8","c":"H1-68","src":"Histology handout, p. 28","page":28,"q":"The distal tubule has fewer microvilli, fewer mitochondria and fewer .........","o":["Junctions","Nuclei","Lysosomes portion","Interdigitations"],"a":3,"e":"It has fewer interdigitations as well.","why":["Junctions are present.","Cell number is higher.","Lysosomes are not the comparison.","Correct: It has fewer interdigitations as well."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Apical microvilli are less, basal infoldings are less with less mitochondria, and lateral interdigitations are also less."},
  {"id":"histo.s.h1-69","t":"histo8","c":"H1-69","src":"Histology handout, p. 28","page":28,"q":"Adjacent distal tubule cells are joined by ......... junctions.","o":["Gap","Tripartite","Tight","Gap and tight"],"a":1,"e":"They are joined by tripartite junctions.","why":["The handout names tripartite.","Correct: They are joined by tripartite junctions.","The handout names tripartite.","The handout names tripartite."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Adjacent cells are interconnected with tripartite junctions."},
  {"id":"histo.s.h1-70","t":"histo9","c":"H1-70","src":"Histology handout, p. 28","page":28,"q":"The JGA forms where the distal tubule touches the ......... pole.","o":["Cortical","Urinary","Vascular","Medullary"],"a":2,"e":"It forms at the vascular pole of the corpuscle.","why":["No cortical pole.","The urinary pole is the tubular end.","Correct: It forms at the vascular pole of the corpuscle.","No medullary pole."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"2- Autoregulation of the glomerular filtration rate due to its critical site in the vascular pole of the renal corpuscle."},
  {"id":"histo.s.h1-71","t":"histo9","c":"H1-71","src":"Histology handout, p. 28","page":28,"q":"The JGA controls blood pressure mainly through .........","o":["Erythropoietin","Aldosterone","ADH","Renin"],"a":3,"e":"It acts mainly through renin secretion.","why":["Erythropoietin is not described here.","Aldosterone is not from the JGA.","ADH acts on collecting tubules.","Correct: It acts mainly through renin secretion."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Function of JGA: its basic functions are; 1- Control both the glomerular & arterial blood pressure secretion mainly through the secretion of renin."},
  {"id":"histo.s.h1-72","t":"histo9","c":"H1-72","src":"Histology handout, p. 28","page":28,"q":"The JGA autoregulates GFR because of its site at the .........","o":["Urinary pole","Vascular pole","Medullary ray portion","Papilla"],"a":1,"e":"Its critical site is the vascular pole.","why":["The urinary pole is tubular.","Correct: Its critical site is the vascular pole.","The ray is cortical.","The papilla is medullary."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"2- Autoregulation of the glomerular filtration rate due to its critical site in the vascular pole of the renal corpuscle."},
  {"id":"histo.s.h1-73","t":"histo9","c":"H1-73","src":"Histology handout, p. 29","page":29,"q":"The JGA has ......... elements.","o":["Four portion","Two","Three","Five"],"a":2,"e":"It has three elements.","why":["Not four.","Not two.","Correct: It has three elements.","Not five."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Components of JGA: (it has 3 elements)"},
  {"id":"histo.s.h1-74","t":"histo9","c":"H1-74","src":"Histology handout, p. 29","page":29,"q":"The JG cells are modified ......... cells.","o":["Smooth muscle","Endothelial cell","Epithelial","Fibroblast"],"a":0,"e":"They are modified smooth muscle cells of the afferent arteriole.","why":["Correct: They are modified smooth muscle cells of the afferent arteriole.","Not endothelial.","Not epithelial.","Fibroblasts describe mesangial cells."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Components of JGA: (it has 3 elements); 1-Vascular element (JG cells); they are modified smooth muscle cells of the tunica media of the afferent arteriole."},
  {"id":"histo.s.h1-75","t":"histo9","c":"H1-75","src":"Histology handout, p. 29","page":29,"q":"The JG cell granules are ......... and contain renin.","o":["Acidophilic","Basophilic","Neutral","Metachromatic"],"a":0,"e":"They are acidophilic renin granules.","why":["Correct: They are acidophilic renin granules.","Not basophilic.","Not neutral.","Not metachromatic."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"M: cells become rounded instead of the fusiform muscle cells and are filled with acidophilic granules (renin granules)."},
  {"id":"histo.s.h1-76","t":"histo9","c":"H1-76","src":"Histology handout, p. 29","page":29,"q":"The JG cells show the criteria of ......... cells.","o":["Protein secreting","Steroid secreting portion","Mucus secreting","Ion transporting"],"a":0,"e":"They show protein secreting criteria.","why":["Correct: They show protein secreting criteria.","No steroid criteria.","No mucus secretion.","Ion transport is tubular."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"By EM: JG cells show criteria of protein secreting cells (vesicular nucleus with prominent nucleolus, rER, well developed Golgi, and secretory granules)."},
  {"id":"histo.s.h1-77","t":"histo9","c":"H1-77","src":"Histology handout, p. 29","page":29,"q":"The JG cells act as .........","o":["Baroreceptors","Chemoreceptors","Photoreceptors","Thermoreceptors"],"a":0,"e":"They monitor stretch of the arteriolar wall as baroreceptors.","why":["Correct: They monitor stretch of the arteriolar wall as baroreceptors.","The macula densa is the chemoreceptor.","No photoreceptor role.","No thermoreceptor role."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Functions; these cells act as baroreceptors that monitor the degree of stretch of the arteriolar wall which changes according to the change in the blood pressure, and secrete renin in response to low blood pressure."},
  {"id":"histo.s.h1-78","t":"histo9","c":"H1-78","src":"Histology handout, p. 29","page":29,"q":"The macula densa cells are cells of the ......... tubule.","o":["Distal","Proximal","Collecting","Thin"],"a":0,"e":"They are distal tubule cells at the vascular pole.","why":["Correct: They are distal tubule cells at the vascular pole.","The proximal tubule is not there.","Collecting tubules are medullary.","Thin segments are medullary."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"2-Tubular element (macula densa); they are cells of the DT that are in contact the vascular pole of the renal corpuscle."},
  {"id":"histo.s.h1-79","t":"histo9","c":"H1-79","src":"Histology handout, p. 29","page":29,"q":"The macula densa cells are tall columnar and .........","o":["Crowded","Flat","Clear","Binucleated"],"a":0,"e":"They are narrow, crowded, with apical nuclei.","why":["Correct: They are narrow, crowded, with apical nuclei.","They are tall, not flat.","Clear cells are collecting tubules.","Binucleation is urothelial."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"By LM: macula densa cells appear tall columnar narrow closely packed (crowded) cells, and with apically located very crowded nuclei that may appear superimposed over each others."},
  {"id":"histo.s.h1-80","t":"histo9","c":"H1-80","src":"Histology handout, p. 29","page":29,"q":"The macula densa cells act as ......... sensitive to ion concentration.","o":["Chemoreceptors","Baroreceptors","Photoreceptors","Thermoreceptors"],"a":0,"e":"They are chemoreceptors sensitive to ions.","why":["Correct: They are chemoreceptors sensitive to ions.","JG cells are the baroreceptors.","No photoreceptor role.","No thermoreceptor role."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"they act as chemoreceptors (osmoreceptors) that are sensitive to change in the ion concentration of the tubular lumen"},
  {"id":"histo.s.h1-81","t":"histo9","c":"H1-81","src":"Histology handout, p. 29","page":29,"q":"The lacis cells lie between the two arterioles and the ......... tubule.","o":["Distal","Proximal","Collecting","Thin"],"a":0,"e":"They occupy the triangle with the distal tubule.","why":["Correct: They occupy the triangle with the distal tubule.","The proximal tubule is not there.","Collecting tubules are not there.","Thin segments are medullary."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"they occupy the triangular area between the afferent and efferent arterioles, and the DT."},
  {"id":"histo.s.h1-82","t":"histo9","c":"H1-82","src":"Histology handout, p. 29","page":29,"q":"The lacis cells are mainly .........","o":["Supportive","Secretory","Absorptive activity","Endocrine"],"a":0,"e":"They are mainly supportive, and also phagocytic and contractile.","why":["Correct: They are mainly supportive, and also phagocytic and contractile.","No secretion is described.","No absorption is described.","No endocrine role is described."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Function; mainly supportive, they are also phagocytic and contractile"},
  {"id":"histo.s.h2-01","t":"histo10","c":"H2-01","src":"Histology handout, p. 30","page":30,"q":"The loop of Henle is a ......... shaped loop between the proximal and distal tubules.","o":["S type","U","J","C"],"a":1,"e":"It is the U-shaped portion of the nephron.","why":["Not S shaped.","Correct: It is the U-shaped portion of the nephron.","Not J shaped.","Not C shaped."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"it is the portion of the nephron that forms a U-shaped loop between the PTs and the DTs."},
  {"id":"histo.s.h2-02","t":"histo10","c":"H2-02","src":"Histology handout, p. 30","page":30,"q":"The loop of Henle has ......... segments.","o":["Three","Two","Four","Five"],"a":2,"e":"It has thick descending, thin descending, thin ascending and thick ascending segments.","why":["Three is too few.","Two is too few.","Correct: It has thick descending, thin descending, thin ascending and thick ascending segments.","Five is too many."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"It is formed of a thick descending, thin descending, thin ascending, and thick ascending segments."},
  {"id":"histo.s.h2-03","t":"histo10","c":"H2-03","src":"Histology handout, p. 30","page":30,"q":"The thick segments of the loop are lined by simple ......... epithelium.","o":["Transitional","Squamous","Columnar","Cuboidal"],"a":3,"e":"Thick segments are simple cuboidal.","why":["Transitional lines the passages.","Thin segments are squamous.","Columnar is not described here.","Correct: Thick segments are simple cuboidal."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Thick segments are lined by simple cuboidal epithelium."},
  {"id":"histo.s.h2-04","t":"histo10","c":"H2-04","src":"Histology handout, p. 30","page":30,"q":"The thin segments of the loop measure .........","o":["25 nm","15 um","40-50 um","240 nm"],"a":1,"e":"Thin segments are 15 um and simple squamous.","why":["25 nm is the filtration slit.","Correct: Thin segments are 15 um and simple squamous.","40-50 um is the proximal tubule.","240 nm is the BM lower limit."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Thin segments “15 μm” are lined by simple squamous epithelium."},
  {"id":"histo.s.h2-05","t":"histo10","c":"H2-05","src":"Histology handout, p. 30","page":30,"q":"Thin segments are told from capillaries by a rounded lumen and .........","o":["Fenestrae","A brush border type","Bulging nuclei","Striations"],"a":2,"e":"They show a regularly rounded lumen, bulging nuclei and no RBCs.","why":["Fenestrae are in glomerular capillaries.","No brush border in thin segments.","Correct: They show a regularly rounded lumen, bulging nuclei and no RBCs.","No striations here."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"2- bulging nuclei of their epithelium."},
  {"id":"histo.s.h2-06","t":"histo10","c":"H2-06","src":"Histology handout, p. 30","page":30,"q":"The loop of Henle maintains the hyperosmolarity of the medullary .........","o":["Pelvis","Cortex","Capsule type layer","Interstitium"],"a":3,"e":"It maintains medullary interstitial hyperosmolarity and so urine concentration.","why":["The pelvis collects urine.","The cortex is not hyperosmolar.","The capsule is outside.","Correct: It maintains medullary interstitial hyperosmolarity and so urine concentration."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Function; they are important in maintaining the hyperosmolarity of the medullary interstitium and therefore in urine concentration."},
  {"id":"histo.s.h2-07","t":"histo10","c":"H2-07","src":"Histology handout, p. 30","page":30,"q":"Cortical nephrons are ......... percent of nephrons.","o":["15 type","85","50","60"],"a":1,"e":"Cortical nephrons are 85 percent.","why":["Juxtamedullary are 15 percent.","Correct: Cortical nephrons are 85 percent.","Not half.","Not 60."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"1-Cortical nephrons (85%)"},
  {"id":"histo.s.h2-08","t":"histo10","c":"H2-08","src":"Histology handout, p. 30","page":30,"q":"Juxtamedullary nephrons lie at the ......... junction.","o":["Pelvicalyceal","Capsulomedullary type","Corticomedullary","Corticosinus"],"a":2,"e":"They lie at the corticomedullary junction with a long loop.","why":["No such junction is described.","No such junction is described.","Correct: They lie at the corticomedullary junction with a long loop.","No such junction is described."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"2- Juxtamedullary nephrons (15%): their renal corpuscles are located at the corticomedullary junction, they have long loop of Henle that descends deep in the medulla."},
  {"id":"histo.s.h2-09","t":"histo10","c":"H2-09","src":"Histology handout, p. 30","page":30,"q":"Juxtamedullary nephrons maintain medullary hyperosmolarity by the ......... multiplier.","o":["Pressure","Counter flow type","Ion exchange","Counter current"],"a":3,"e":"They act through the counter current multiplier.","why":["Not pressure.","Not counter flow.","Not ion exchange.","Correct: They act through the counter current multiplier."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"they play the main role in maintaining the medullary hyperosmolarity through the counter current multiplier mechanism due to their special pattern of blood supply."},
  {"id":"histo.s.h2-10","t":"histo11","c":"H2-10","src":"Histology handout, p. 31","page":31,"q":"Collecting tubules measure ......... um.","o":["20-50 type","40-200","40-50","15-25"],"a":1,"e":"Collecting tubules are 40-200 um long.","why":["20-50 um is the distal tubule.","Correct: Collecting tubules are 40-200 um long.","40-50 um is the proximal tubule.","15 um is the thin segment."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"They are long tubules “40-200 μm” lined by simple cuboidal epithelium."},
  {"id":"histo.s.h2-11","t":"histo11","c":"H2-11","src":"Histology handout, p. 31","page":31,"q":"Collecting tubule cells are clear with ......... boundaries.","o":["Absent","Ill distinct type","Well distinct","Fused"],"a":2,"e":"Their cells are clear with well distinct boundaries.","why":["Borders are present.","Ill distinct borders are the proximal tubule.","Correct: Their cells are clear with well distinct boundaries.","Borders are not fused."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Cells are clear with well distinct boundaries."},
  {"id":"histo.s.h2-12","t":"histo11","c":"H2-12","src":"Histology handout, p. 31","page":31,"q":"Collecting tubules are found mainly in the medulla and the medullary .........","o":["Papilla","Columns","Sinus","Rays"],"a":3,"e":"They lie in the medulla or the medullary rays.","why":["The papilla is the medullary apex.","Columns are cortical tissue.","The sinus is the hilum space.","Correct: They lie in the medulla or the medullary rays."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- They are found mainly in the medulla or in the medullary rays."},
  {"id":"histo.s.h2-13","t":"histo11","c":"H2-13","src":"Histology handout, p. 31","page":31,"q":"Collecting tubules share in water reabsorption, concentration and ......... balance.","o":["Calcium type","Acid base","Iron","Glucose"],"a":1,"e":"They share in acid base homeostasis as well.","why":["No calcium balance is described.","Correct: They share in acid base homeostasis as well.","No iron balance is described.","No glucose balance is described."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Function; they share in the process of water reabsorption, urine concentration, and acid-base homeostasis."},
  {"id":"histo.s.h2-14","t":"histo11","c":"H2-14","src":"Histology handout, p. 31","page":31,"q":"Collecting tubules are under the control of .........","o":["Aldosterone","Renin","ADH","Insulin"],"a":2,"e":"They are under the control of antidiuretic hormone.","why":["Aldosterone is not named here.","Renin comes from JG cells.","Correct: They are under the control of antidiuretic hormone.","Insulin is not named here."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"They are under the control of antidiuretic hormone (ADH)."},
  {"id":"histo.s.h2-15","t":"histo11","c":"H2-15","src":"Histology handout, p. 31","page":31,"q":"The wall of the urinary passages is mucosa, musculosa and .........","o":["Perimysium","Serosa only","Endothelium","Adventitia"],"a":3,"e":"The layers are mucosa, musculosa and adventitia, called serosa when covered by peritoneum.","why":["Perimysium is muscle connective tissue.","Serosa replaces adventitia only where peritoneum covers it.","Endothelium is a lining, not a wall layer.","Correct: The layers are mucosa, musculosa and adventitia, called serosa when covered by peritoneum."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"their wall shows the following layers, mucosa (transitional epithelium & underlying CT; lamina propria), musculosa, adventitia"},
  {"id":"histo.s.h2-16","t":"histo12","c":"H2-16","src":"Histology handout, p. 32","page":32,"q":"The ureter has a narrow ......... shaped lumen.","o":["Slit","Star","Round","Oval"],"a":1,"e":"The ureter lumen is narrow and star shaped.","why":["Not slit shaped.","Correct: The ureter lumen is narrow and star shaped.","Not round.","Not oval."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Ureter - Has a narrow star-shaped lumen."},
  {"id":"histo.s.h2-17","t":"histo12","c":"H2-17","src":"Histology handout, p. 32","page":32,"q":"The ureter mucosa is folded and lined by ......... epithelium.","o":["Cuboidal","Simple squamous","Transitional","Columnar"],"a":2,"e":"It is lined by transitional epithelium over a lamina propria.","why":["Cuboidal is not the ureter lining.","Squamous is not the ureter lining.","Correct: It is lined by transitional epithelium over a lamina propria.","Columnar is not the ureter lining."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"-mucosa : Folded lined by transitional epithelium with, underlaying lamina propria -Musculosa, is formed of an outer & inner longitudinal, and a middle circular muscle fibers."},
  {"id":"histo.s.h2-18","t":"histo12","c":"H2-18","src":"Histology handout, p. 32","page":32,"q":"The ureter musculosa has inner and outer longitudinal and a middle ......... layer.","o":["Radial","Oblique type","Spiral","Circular"],"a":3,"e":"It has outer and inner longitudinal with a middle circular layer.","why":["No radial layer is described.","No oblique layer is described.","No spiral layer is described.","Correct: It has outer and inner longitudinal with a middle circular layer."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"-mucosa : Folded lined by transitional epithelium with, underlaying lamina propria -Musculosa, is formed of an outer & inner longitudinal, and a middle circular muscle fibers."},
  {"id":"histo.s.h2-19","t":"histo12","c":"H2-19","src":"Histology handout, p. 32","page":32,"q":"The ureter is mostly covered with .........","o":["Adventitia","Serosa","Endothelium","Peritoneum"],"a":1,"e":"The ureter is mostly covered with serosa.","why":["Adventitia covers most of the bladder.","Correct: The ureter is mostly covered with serosa.","Endothelium lines vessels.","Peritoneum is the serosa's source."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- It is mostly covered with serosa."},
  {"id":"histo.s.h2-20","t":"histo12","c":"H2-20","src":"Histology handout, p. 33","page":33,"q":"The bladder has a ......... lumen than the ureter.","o":["Star","Narrower","Wider","Folded"],"a":2,"e":"The bladder lumen is wider.","why":["Star shaped is the ureter.","It is wider, not narrower.","Correct: The bladder lumen is wider.","Folded describes the mucosa."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Urinary Bladder - Has a wider lumen."},
  {"id":"histo.s.h2-21","t":"histo12","c":"H2-21","src":"Histology handout, p. 33","page":33,"q":"The bladder mucosa is highly folded with primary and ......... folds.","o":["Longitudinal","Tertiary","Radial","Secondary"],"a":3,"e":"It shows primary and secondary folds.","why":["Not longitudinal folds.","No tertiary folds are described.","Not radial folds.","Correct: It shows primary and secondary folds."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Highly folded mucosa (primary & secondary folds) lined by transitional epithelium with underlaying lamina propria."},
  {"id":"histo.s.h2-22","t":"histo12","c":"H2-22","src":"Histology handout, p. 33","page":33,"q":"The bladder musculosa is thick with ......... fibres.","o":["Parallel","Interdigitating","Circular only","Longitudinal only"],"a":1,"e":"It has interdigitating longitudinal and circular fibres.","why":["They are not parallel.","Correct: It has interdigitating longitudinal and circular fibres.","Not circular only.","Not longitudinal only."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Musculosa, is thick with interdigitating longitudinal and circular muscle fibers."},
  {"id":"histo.s.h2-23","t":"histo12","c":"H2-23","src":"Histology handout, p. 33","page":33,"q":"Only the bladder ......... is covered with serosa.","o":["Apex","Body type","Fundus","Neck"],"a":2,"e":"The fundus only is covered with serosa; the rest has adventitia.","why":["The apex has adventitia.","The body has adventitia.","Correct: The fundus only is covered with serosa; the rest has adventitia.","The neck has adventitia."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Its fundus only covered with serosa, the rest is covered with adventitia."},
  {"id":"histo.s.h2-24","t":"histo12","c":"H2-24","src":"Histology handout, p. 33","page":33,"q":"Transitional epithelium of the urinary passages is called .........","o":["Epithelium","Endothelium","Mesothelium","Urothelium"],"a":3,"e":"It is the urothelium.","why":["Epithelium is the general term.","Endothelium lines vessels.","Mesothelium lines serous cavities.","Correct: It is the urothelium."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Transitional epithelium: - It is a special type of stretchable stratified epithelium lines the urinary passages so called urothelium."},
  {"id":"histo.s.h2-25","t":"histo12","c":"H2-25","src":"Histology handout, p. 33","page":33,"q":"In the empty bladder the urothelium has ......... layers.","o":["3-4","5-6","1-2","8-10"],"a":1,"e":"The empty bladder has 5-6 layers.","why":["3-4 layers is the distended bladder.","Correct: The empty bladder has 5-6 layers.","Too few.","Too many."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"In empty bladder the normal non stretched is formed of 5-6 layers of cells"},
  {"id":"histo.s.h2-26","t":"histo12","c":"H2-26","src":"Histology handout, p. 33","page":33,"q":"The basal layer of the urothelium is a single layer of cuboidal or ......... cells.","o":["Low columnar","Squamous","Dome","Sometimes binucleated"],"a":0,"e":"The basal layer is cuboidal or low columnar.","why":["Correct: The basal layer is cuboidal or low columnar.","Squamous is the parietal layer.","Dome cells are superficial.","Binucleation is superficial."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"In empty bladder the normal non stretched is formed of 5-6 layers of cells arranged in ; - Basal layer; a single layer of cuboidal or low columnar cells."},
  {"id":"histo.s.h2-27","t":"histo12","c":"H2-27","src":"Histology handout, p. 33","page":33,"q":"The intermediate layers of the urothelium are layers of ......... cells.","o":["Polyhedral","Simple squamous","Cuboidal","Columnar"],"a":0,"e":"They are multiple layers of polyhedral cells.","why":["Correct: They are multiple layers of polyhedral cells.","Not squamous.","Not cuboidal.","Not columnar."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Intermediate layers; multiple layers of polyhedral cells."},
  {"id":"histo.s.h2-28","t":"histo12","c":"H2-28","src":"Histology handout, p. 34","page":34,"q":"The superficial urothelial cells are ......... shaped.","o":["Dome","Flat","Columnar","Cuboidal"],"a":0,"e":"They are dome shaped or umbrella cells bulging into the lumen.","why":["Correct: They are dome shaped or umbrella cells bulging into the lumen.","They flatten only on distension.","Not columnar.","Not cuboidal."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"- Superficial layer; a single layer of large cuboidal cells with a rounded, dome-shaped apex that bulges into the lumen; these cells are called dome-shaped or umbrella cells."},
  {"id":"histo.s.h2-29","t":"histo12","c":"H2-29","src":"Histology handout, p. 34","page":34,"q":"Umbrella cells have a large rounded vesicular nucleus and are sometimes .........","o":["Binucleated","Multinucleated","Anucleate","Folded"],"a":0,"e":"They may be binucleated.","why":["Correct: They may be binucleated.","Not multinucleated.","They are nucleated.","Not folded nuclei."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"They have large rounded vesicular nucleus & sometimes binucleated."},
  {"id":"histo.s.h2-30","t":"histo12","c":"H2-30","src":"Histology handout, p. 34","page":34,"q":"In the distended bladder the urothelium is reduced to ......... layers.","o":["3-4","5-6","1-2","8-10"],"a":0,"e":"It is reduced to 3-4 layers by cells sliding over each other.","why":["Correct: It is reduced to 3-4 layers by cells sliding over each other.","5-6 is the empty bladder.","Too few.","Too many."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"In distended bladder the epithelium is stretched, its layers are reduced to 3-4 cell layers"},
  {"id":"histo.s.h2-31","t":"histo12","c":"H2-31","src":"Histology handout, p. 34","page":34,"q":"Superficial cells are covered by plaques of cuticle ......... thick.","o":["12 nm","25 nm","60 nm","240 nm"],"a":0,"e":"The cuticle plaques are 12 nm thick, with glycocalyx.","why":["Correct: The cuticle plaques are 12 nm thick, with glycocalyx.","25 nm is the filtration slit.","60 nm is the fenestra lower limit.","240 nm is the BM lower limit."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"superficial cells are covered by thick plates or plaques of cuticle (12nm thick)"},
  {"id":"histo.s.h2-32","t":"histo12","c":"H2-32","src":"Histology handout, p. 34","page":34,"q":"The apical cytoplasm of superficial cells has fusiform vesicles formed in .........","o":["Golgi","rER","Mitochondria","Lysosomes"],"a":0,"e":"The fusiform vesicles are assembled in Golgi bodies.","why":["Correct: The fusiform vesicles are assembled in Golgi bodies.","Not in rER.","Not in mitochondria.","Not in lysosomes."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"These vesicles are formed (assembled) in Golgi bodies, and serve as reserve membrane plaques that join the apical membrane during stretch in an accordion-like manner."},
  {"id":"histo.s.h2-33","t":"histo12","c":"H2-33","src":"Histology handout, p. 34","page":34,"q":"The fusiform vesicles act as ......... membrane plaques during stretch.","o":["Reserve","Digestive","Secretory","Contractile"],"a":0,"e":"They are reserve plaques that join the apical membrane in an accordion manner.","why":["Correct: They are reserve plaques that join the apical membrane in an accordion manner.","No digestive role.","No secretory role.","No contractile role."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"These vesicles are formed (assembled) in Golgi bodies, and serve as reserve membrane plaques that join the apical membrane during stretch in an accordion-like manner."},
  {"id":"histo.s.h2-34","t":"histo12","c":"H2-34","src":"Histology handout, p. 34","page":34,"q":"Apical junctions in the urothelium prevent urine ......... into the intercellular space.","o":["Leakage","Filtration","Reabsorption","Secretion"],"a":0,"e":"The junctions prevent urine leakage; they are supported by keratin filaments.","why":["Correct: The junctions prevent urine leakage; they are supported by keratin filaments.","Filtration is a glomerular term.","Reabsorption is tubular.","Secretion is tubular."],"diff":"easy","shape":"direct","cog":"recall","fam":"same-class siblings","sweep":true,"quote":"Junctions prevents urine leakage in the intercellular space."}
];
const MCQ_HISTO = EN_HISTO.concat(EN_HISTO_SWEEP);

const NOTES_PHYSIO = [];

const MCQ_PHYSIO_AR = [
Q('physio1',1,'الحمل الأنبوبي لمادة = ',
 ['GFR × تركيزها في البلازما','كمية البول × تركيز البول','RPF × تركيز البول','GFR ÷ تركيز البلازما'],0,'Tubular load.'),
Q('physio1',1,'TmG للجلوكوز:',
 ['125 مجم/دقيقة','180 مجم/دقيقة','375 مجم/دقيقة','425 مجم/دقيقة'],2,'TmG = 375، والعتبة 180 مجم/دل.'),
Q('physio1',2,'لماذا العتبة الكلوية للجلوكوز أقل من TmG؟',
 ['لأن النيفرونات لا تتساوى في سعتها','لأن الجلوكوز يُفرز','لأن GFR يتغير','لأن الأنسولين يؤثر'],0,'بعض النيفرونات يبدأ الإخراج قبل تشبّع الباقي.'),
Q('physio1',2,'إفراز الهيدروجين في النبيب القريب:',
 ['نقل معاكس ثانوي نشط','انتشار بسيط','نقل نشط أولي بمضخة H-ATPase','التقام'],0,'Secondary active counter-transport.'),
Q('physio1',3,'مريض سكري تركيز الجلوكوز في بلازما 250 مجم/دل، المتوقع:',
 ['لا جلوكوز في البول','جلوكوز في البول مع كثرة بول أسموزية','نقص بول','وقف الترشيح'],1,'فوق العتبة 180 ← إخراج مع البول.'),

Q('physio2',1,'كمية الماء المُعاد امتصاصها من النازل الرقيق:',
 ['5%','20%','25%','65%'],1,'~20% من الماء المرشَّح.'),
Q('physio2',1,'الصاعد الرقيق بالنسبة للماء:',
 ['نفّاذ جداً','غير نفّاذ تماماً','نفّاذ بشرط ADH','نفّاذ للماء فقط في وجود ألدوستيرون'],1,'Impermeable to water.'),
Q('physio2',2,'كمية الصوديوم والبوتاسيوم والكلوريد المُعاد امتصاصها نشطاً في الصاعد السميك:',
 ['5%','20%','25%','65%'],2,'25% من الحمل المرشَّح.'),
Q('physio2',2,'أسمولية السائل عند قمة الحلقة في حالة تركيز البول:',
 ['300','600','1200–1400','50'],2,'تصل إلى 1200 وحتى 1400 mOsm/L.'),
Q('physio2',3,'السائل الذي يخرج من الحلقة إلى النبيب البعيد يكون:',
 ['فرط التوتر','متساوي التوتر','منخفض التوتر','بلا أسمولية'],2,'بعد امتصاص الملح دون ماء.'),

Q('physio3',1,'حلقة هنلي تعمل كـ:',
 ['مبادل تيار معاكس','مضاعف تيار معاكس','مضخة صوديوم فقط','مُرشِّح'],1,'المضاعف = الحلقة، والمبادل = vasa recta.'),
Q('physio3',1,'أهم سبب لفرط أسمولالية النخاع:',
 ['النقل النشط في الصاعد السميك','انتشار اليوريا','امتصاص الماء','النقل من القناة الجامعة'],0,'أول الأسباب وأهمها.'),
Q('physio3',2,'أي مما يلي ليس من أسباب فرط أسمولالية النخاع؟',
 ['النقل النشط في الصاعد السميك','الامتصاص السلبي لـNaCl في الصاعد الرقيق','انتشار اليوريا الميسّر','إفراز الجلوكوز في القناة الجامعة'],3,'الجلوكوز لا علاقة له.'),
Q('physio3',2,'وظيفة نظام التيار المعاكس:',
 ['إنشاء والحفاظ على فرط أسمولالية النخاع','إفراز الرينين','ترشيح البروتين','إفراز البوتاسيوم'],0,'الأساس لتركيز البول.'),

Q('physio4',1,'أسمولية البلازما عند قاع vasa recta:',
 ['300','600','1200','50'],2,'تساوي النسيج البيني.'),
Q('physio4',1,'عند صعود الدم في vasa recta:',
 ['يكتسب ملحاً ويفقد ماءً','يفقد ملحاً ويكتسب ماءً','لا يتبادل شيئاً','يفقد ملحاً وماءً'],1,'الملح يخرج والماء يعود.'),
Q('physio4',2,'زيادة تدفق الدم في vasa recta بشدة تؤدي إلى:',
 ['زيادة التركيز','غسل المذاب ونقص التركيز','لا تأثير','زيادة اليوريا'],1,'Washout.'),
Q('physio4',2,'لماذا يحافظ vasa recta على التدرّج؟',
 ['لأن التدفق قليل وبطيء والتبادل سلبي','لأنه يضخ الصوديوم نشطاً','لأنه غير نفّاذ للماء','لأنه يفرز ADH'],0,'احتجاز المذاب وإزالة الماء.'),

Q('physio5',1,'نسبة الصوديوم المُعاد امتصاصها في النبيب البعيد المبكر:',
 ['1%','5%','25%','65%'],1,'5% بنقل نشط أولي.'),
Q('physio5',1,'يُسمى النبيب البعيد المبكر diluting segment لأنه:',
 ['يمتص المذاب ولا يسمح بمرور الماء','يفرز الماء','يمتص الماء فقط','يفرز اليوريا'],0,'فينخفض توتر السائل.'),
Q('physio5',2,'إفراز H+ في النبيب البعيد المبكر:',
 ['نقل نشط ثانوي','نقل نشط أولي','انتشار','لا يفرز'],0,'كما في النبيب القريب.'),

Q('physio6',1,'الخلايا الرئيسية في القناة القشرية:',
 ['تعيد امتصاص الصوديوم وتفرز البوتاسيوم','تفرز الهيدروجين','تعيد امتصاص البيكربونات','تفرز الرينين'],0,'تحت تحكم الألدوستيرون.'),
Q('physio6',1,'الخلايا البينية تفرز الهيدروجين بواسطة:',
 ['H-ATPase (نقل نشط أولي)','تبادل مع الصوديوم','انتشار بسيط','AQP-2'],0,'Primary active transport.'),
Q('physio6',2,'في غياب ADH، النبيب البعيد المتأخر والقناة القشرية:',
 ['غير نفّاذة للماء','نفّاذة للماء','نفّاذة لليوريا فقط','نفّاذة للصوديوم فقط'],0,'الماء يحتاج ADH.'),
Q('physio6',2,'نفاذية الغشاء في النبيب البعيد المتأخر والقناة القشرية لليوريا:',
 ['عالية','متوسطة','غير نفّاذ تماماً','تعتمد على ADH'],2,'اليوريا تُنقل في القناة النخاعية فقط.'),
Q('physio6',3,'مريض يتناول مضاداً للألدوستيرون، المتوقع:',
 ['زيادة إخراج الصوديوم واحتباس البوتاسيوم','احتباس الصوديوم وفقد البوتاسيوم','زيادة إفراز الحمض','لا تأثير'],0,'عكس عمل الألدوستيرون.'),

Q('physio7',1,'إعادة امتصاص الصوديوم في القناة الجامعة النخاعية يتم بـ:',
 ['نقل نشط أولي','انتشار بسيط','تبادل مع البوتاسيوم فقط','لا يحدث'],0,'Primary active transport.'),
Q('physio7',1,'ناقلات اليوريا تُنشَّط بواسطة:',
 ['ADH','الألدوستيرون','PTH','ANP'],0,'ADH ينشّط أحد الناقلات.'),
Q('physio7',2,'إعادة تدوير اليوريا تعني:',
 ['عودة اليوريا من النسيج البيني إلى الحلقة','إفراز اليوريا في البول فقط','تحويل اليوريا لجلوكوز','امتصاص اليوريا في PCT'],0,'تمنع غسلها من النخاع.'),
Q('physio7',3,'إذا مُنع خروج اليوريا من القناة النخاعية:',
 ['نقص أسمولالية النخاع وضعف التركيز','زيادة التركيز','زيادة GFR','زيادة إفراز البوتاسيوم'],0,'اليوريا مسؤولة عن جزء كبير من التدرّج.'),

Q('physio8',1,'شرطان لتركيز البول:',
 ['ADH عالٍ + نخاع فرط أسمولي','ADH منخفض + نخاع فرط أسمولي','ANP عالٍ + نخاع متساوي','ألدوستيرون عالٍ فقط'],0,'الشرطان معاً.'),
Q('physio8',1,'أسمولية البول في أقصى تخفيف:',
 ['50–150 mOsm/L','300 mOsm/L','600 mOsm/L','1200 mOsm/L'],0,'وقد يصل الحجم إلى 10% من GFR اليومي.'),
Q('physio8',2,'في nephrogenic diabetes insipidus:',
 ['ADH طبيعي والكلية لا تستجيب','ADH منخفض والكلية تستجيب','ADH مرتفع مع بول مركّز','لا علاقة بـADH'],0,'مشكلة استجابة لا إفراز.'),
Q('physio8',2,'في الفشل الكلوي المزمن مع تلف النخاع:',
 ['زيادة قدرة التركيز','ضعف التركيز وبول مخفّف كثير','بول مركّز جداً','انعدام البول'],1,'فقد فرط أسمولالية النخاع.'),
Q('physio8',3,'مريض يشرب 4 لترات ماء بسرعة، المتوقع:',
 ['نقص ADH وبول مخفّف كثير','زيادة ADH وبول مركّز','لا تغيّر','زيادة الألدوستيرون'],0,'تثبيط ADH.'),

Q('physio9',1,'Glomerulotubular balance هي:',
 ['آلية داخلية بارزة في النبيب القريب','هرمونية في القناة الجامعة','عصبية في الحلقة','آلية في الكبيبة فقط'],0,'زيادة الامتصاص مع زيادة الحمل.'),
Q('physio9',1,'أقوى هرمون ممسك للصوديوم:',
 ['الألدوستيرون','أنجيوتنسين II','ADH','ANP'],1,'بثلاث آليات.'),
Q('physio9',2,'أي آلية ليست من آليات أنجيوتنسين II الممسكة للصوديوم؟',
 ['تنبيه الألدوستيرون','تقليص الشريان الصادر','تنبيه مباشر لإعادة الامتصاص الأنبوبي','تثبيط الرينين'],3,'هو يُحفّز الرينين لا يثبّطه.'),
Q('physio9',2,'ADH يُدخل AQP-2 في الغشاء:',
 ['القمي','القاعدي','كلاهما','النووي'],0,'وAQP-3/4 قاعدياً.'),
Q('physio9',2,'تأثير PTH على الفوسفات:',
 ['يزيد إعادة امتصاصه في PCT','يثبّط إعادة امتصاصه في PCT','لا تأثير','يزيد إفرازه في الحلقة'],1,'وينشّط امتصاص Ca وMg.'),
Q('physio9',3,'تنبيه ودّي شديد يؤثر على إخراج الصوديوم بـ:',
 ['زيادته','نقصه بسبب نقص GFR','لا تأثير','زيادة إفراز البوتاسيوم فقط'],1,'تقليص الشرايين يقلل GFR.')
];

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
const PHYSIO_CONCEPTS = [
  {id:"ph.load",t:"physio1",n:"Tubular load"},{id:"ph.glucose",t:"physio1",n:"Glucose Tm and threshold"},
  {id:"ph.hsecretion",t:"physio1",n:"Hydrogen secretion in the PCT"},
  {id:"ph.thinDesc",t:"physio2",n:"Thin descending limb"},{id:"ph.thinAsc",t:"physio2",n:"Thin ascending limb"},
  {id:"ph.thickAsc",t:"physio2",n:"Thick ascending limb"},{id:"ph.looposm",t:"physio2",n:"Osmolality along the loop"},
  {id:"ph.ccm",t:"physio3",n:"Countercurrent mechanism"},{id:"ph.gradient",t:"physio3",n:"Causes of medullary hyperosmolarity"},
  {id:"ph.vasaDesc",t:"physio4",n:"Vasa recta"},{id:"ph.vasaWash",t:"physio4",n:"Washout of the gradient"},
  {id:"ph.earlyDistal",t:"physio5",n:"Early distal tubule"},{id:"ph.diluting",t:"physio5",n:"The diluting segment"},
  {id:"ph.principal",t:"physio6",n:"Principal cells"},{id:"ph.intercalated",t:"physio6",n:"Intercalated cells"},
  {id:"ph.waterPerm",t:"physio6",n:"Water permeability without ADH"},
  {id:"ph.medCollect",t:"physio7",n:"Medullary collecting duct"},{id:"ph.urea",t:"physio7",n:"Urea recycling"},
  {id:"ph.concentrate",t:"physio8",n:"Concentrating the urine"},{id:"ph.dilute",t:"physio8",n:"Diluting the urine"},
  {id:"ph.disease",t:"physio8",n:"Diabetes insipidus and CKD"},
  {id:"ph.gtb",t:"physio9",n:"Glomerulotubular balance"},{id:"ph.hormones",t:"physio9",n:"Hormonal control"},
  {id:"ph.sympathetic",t:"physio9",n:"Sympathetic control"}
];

const EN_PHYSIO = [];

const DIFF_NUM_P = {easy:1, medium:2, hard:3};
const MCQ_PHYSIO = EN_PHYSIO.map(function(x){
  return {t:x.t, d:DIFF_NUM_P[x.diff] || 1, q:x.q, o:x.o, a:x.a, e:x.e,
    c:x.c, why:x.why, diff:x.diff, shape:x.shape, cog:x.cog, fam:x.fam, src:x.src, page:x.page, sweep:!!x.sweep};
});

/* PHYSIOLOGY · Tubular Transport (printed pages 49-57). New section, separate from the original 38. */
const EN_PHYSIO_TT = [
  {"id":"tt5.01","t":"physioTT","c":"tt.cotransport","src":"Physiology, p. 49","page":49,"q":"The brush-border carrier that moves glucose into the proximal cell also binds:","o":["Sodium","Potassium","Bicarbonate ions","Calcium"],"a":0,"e":"The brush-border carrier binds one sodium ion and one glucose molecule together and moves both into the cell by secondary active co-transport. Its energy is the sodium gradient, not ATP.","why":["Correct.","Potassium is handled in the distal nephron, not by this carrier.","Bicarbonate has no binding site on the glucose carrier.","Calcium is reabsorbed by separate pathways."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"1- A specific carrier protein in the brush border of the luminal cell membrane bind to sodium ion and a glucose or an amino acid molecule at the same time."},
  {"id":"tt5.02","t":"physioTT","c":"tt.cotransport","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"Glucose entry at the luminal membrane of the proximal tubule is driven by:","o":["ATP hydrolysis","A proton gradient","The sodium gradient","Negative cell charge"],"a":2,"e":"The stored sodium gradient across the luminal membrane is what pulls glucose inward. The basolateral sodium-potassium pump maintains that gradient, so the pump drives glucose uptake only indirectly.","why":["ATP is spent at the basolateral pump, not at this step.","Hydrogen gradients drive counter-transport, not glucose entry.","Correct.","Membrane potential alone cannot move glucose against its gradient."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"A specific carrier protein in the brush border of the luminal cell membrane bind to sodium ion and a glucose or an amino acid molecule at the same time. It transports them to the inside of the cell by secondary active transport or co-transport."},
  {"id":"tt5.03","t":"physioTT","c":"tt.basolateral","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"At the basolateral membrane the proximal cell releases glucose by:","o":["Active pumping against gradient","Facilitated diffusion","Co-transport","Endocytosis"],"a":1,"e":"Once glucose has accumulated inside the proximal cell, it leaves across the basolateral membrane down its own concentration gradient by facilitated diffusion into the interstitial fluid.","why":["Glucose leaves down its gradient, not against it.","Correct.","Co-transport belongs to the luminal membrane.","Vesicular uptake is for proteins, not glucose exit."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"As the glucose or amino acids molecules accumulate in the cell cytoplasm, this result in passive diffusion of these molecules at the basolateral membrane to the interstitial fluid."},
  {"id":"tt5.04","t":"physioTT","c":"tt.bulkflow","src":"Physiology, p. 49","page":49,"q":"Reabsorbed glucose and amino acids are carried into the peritubular blood by:","o":["Active transport","Pinocytosis","Counter-transport with sodium","Bulk flow"],"a":3,"e":"Glucose and amino acids pass from the interstitial fluid into the peritubular capillaries with the bulk movement of fluid, carried by the reabsorbing force of the peritubular capillaries.","why":["The capillaries receive solutes by flow, not by pumping.","That is a luminal uptake mechanism.","Counter-transport here is reserved for hydrogen secretion.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"3- The glucose and AA molecules move by bulk flow from the interstitial into the peritubular capillaries."},
  {"id":"tt5.05","t":"physioTT","c":"tt.hsecretion","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"The proximal tubule secretes hydrogen against a gradient using:","o":["Counter-transport with sodium","Primary active proton pump there","Simple diffusion","Vesicular transport"],"a":0,"e":"Hydrogen secretion in the proximal tubule is secondary active counter-transport: hydrogen leaves the cell in exchange for sodium entering, using the sodium gradient rather than direct ATP hydrolysis.","why":["Correct.","Primary hydrogen pumps belong to the intercalated cells further along.","Hydrogen is secreted against its gradient.","No vesicular route is described for hydrogen."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"Hydrogen secretion in the proximal tubule is a form of secondary active counter-transport."},
  {"id":"tt5.06","t":"physioTT","c":"tt.pinocytosis","src":"Physiology, p. 49","page":49,"q":"Which substance is taken up by the proximal tubule in vesicles?","o":["Glucose","Sodium","Protein","Urea"],"a":2,"e":"Filtered proteins are taken back into the proximal cell by pinocytosis, an active process in which the membrane engulfs the protein and forms a vesicle. Small solutes such as glucose and sodium use carriers instead.","why":["Glucose is reabsorbed by co-transport.","Sodium moves through its own carriers and channels.","Correct.","Urea is handled mainly in the medulla."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"1- A specific carrier protein in the brush border of the luminal cell membrane bind to sodium ion and a glucose or an amino acid molecule at the same time."},
  {"id":"tt5.07","t":"physioTT","c":"tt.load","src":"Physiology, p. 49","page":49,"q":"The tubular load of a solute is calculated as glomerular filtration rate multiplied by:","o":["Its concentration in urine","Its plasma concentration","Its clearance","Its excretion rate"],"a":1,"e":"The tubular load is the amount of a substance filtered into the tubules each minute, and it equals the glomerular filtration rate multiplied by the plasma concentration of that substance.","why":["Urine concentration reflects what was left behind.","Correct.","Clearance describes removal from plasma, not the filtered amount.","Excretion is the end result, not the load presented to the tubules."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"Tubular load = GFR x plasma concentration of the substance."},
  {"id":"tt5.08","t":"physioTT","c":"tt.tm","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"The transport maximum describes the point at which tubular cells:","o":["Stop filtering","Begin secreting","Lose their gradient","Saturate carriers"],"a":3,"e":"The transport maximum is reached when every carrier available to a substance is occupied. Any additional filtered load beyond that point cannot be reabsorbed.","why":["Filtration continues in the glomerulus regardless.","Secretion is a separate process.","The gradient is maintained by the basolateral pump.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"tt5.09","t":"physioTT","c":"tt.loadNormal","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"With a GFR of 125 ml/min and plasma glucose 1 mg/ml, the filtered load is:","o":["125 mg/min","375 mg/min","250 mg/min","500 mg/min"],"a":0,"e":"Load equals filtration rate multiplied by plasma concentration: 125 ml/min multiplied by 1 mg/ml gives 125 mg/min. That is well below the transport maximum, so no glucose is lost.","why":["Correct.","That is the transport maximum itself.","That corresponds to a plasma concentration of 2 mg/ml.","That corresponds to a plasma concentration of 4 mg/ml."],"diff":"medium","shape":"","cog":"apply","fam":"","sweep":false,"quote":"The load of the glucose = GFR x plasma concentration of glucose = 125 ml/min x 1 mg/ml = 125 mg/min."},
  {"id":"tt5.10","t":"physioTT","c":"tt.tmg","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"Glucose reabsorption stops rising above a transport maximum of:","o":["125 mg/min","180 mg/dl","375 mg/min","250 mg/min"],"a":2,"e":"Glucose reabsorption rises with the filtered load only until the carriers saturate, and that ceiling is 375 mg/min. Above it the excess passes into the urine.","why":["That is the ordinary filtered load, not the ceiling.","That is the renal threshold expressed in plasma units.","Correct.","That is not the published maximum."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"The TmG is maximal amount of glucose that absorbed by the tubular cells per minute. It = 375 mg /min."},
  {"id":"tt5.11","t":"physioTT","c":"tt.overflow","src":"Physiology, p. 49","page":49,"q":"Glucose appears in the urine once the filtered load passes:","o":["The glomerular filtration rate","The transport maximum","Plasma clearance","Urine flow"],"a":1,"e":"Glucose escapes into the urine as soon as the filtered load passes the transport maximum, because there are no free carriers left to reclaim it.","why":["Filtration rate sets the load but is not the limit itself.","Correct.","Clearance is a derived measure, not a threshold.","Urine flow follows the osmotic effect, it does not set the limit."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Tubular transport maximum for glucose (TmG) The load of the glucose = GFR x plasma concentration of glucose = 125 ml/min x 1 mg/ml = 125 mg/min."},
  {"id":"tt5.12","t":"physioTT","c":"tt.threshold","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"The plasma glucose at which glucose first appears in urine is about:","o":["100 mg/dl","300 mg/dl","375 mg/dl","180 mg/dl"],"a":3,"e":"The renal threshold for glucose is about 180 mg/dl. At that plasma level the first nephrons have saturated and begin to spill glucose.","why":["Well below the threshold.","Well above the threshold.","That figure is the transport maximum, not the threshold.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"It equals 180 mg/dl which is less than TmG."},
  {"id":"tt5.13","t":"physioTT","c":"tt.thresholdWhy","src":"Physiology, Tubular transport (pp. 49-57)","page":49,"q":"Why does glucose appear in urine before every nephron is saturated?","o":["The filtration rate rises","ADH secretion falls","Unequal nephron capacities","Glucose is secreted distally"],"a":2,"e":"Nephrons do not all reach their transport maximum at the same filtered load. Some saturate early and spill glucose while others are still reabsorbing fully, which is why the threshold appears below the overall maximum.","why":["Glucose does not raise the filtration rate.","ADH governs water, not glucose handling.","Correct.","Glucose is not secreted by the tubule."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"This is because that not all the nephrons have the same transport maximum for glucose, and some of the nephrons begin to excrete glucose before others have reached their transport maximum."},
  {"id":"tt5.14","t":"physioTT","c":"tt.waterDesc","src":"Physiology, Tubular transport (pp. 49-57)","page":50,"q":"How much of the filtered water leaves the thin descending limb?","o":["About a tenth","About a fifth","About a quarter","About half"],"a":1,"e":"About one fifth of the filtered water is reclaimed in the thin descending segment. The segment is freely permeable to water but poorly permeable to solutes, so water follows the medullary gradient out of the lumen.","why":["Less than the source states.","Correct.","That is the share of sodium reclaimed by the thick ascending limb.","More than the source states."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"tt5.15","t":"physioTT","c":"tt.waterDesc","src":"Physiology, Tubular transport (pp. 49-57)","page":50,"q":"The thin descending limb lets water leave because it is:","o":["Actively pumping water outward","Impermeable to water","Permeable to plasma protein","Freely permeable to water"],"a":3,"e":"The thin descending limb is freely permeable to water and only poorly permeable to sodium and urea, so water leaves while solute stays behind and the tubular fluid becomes progressively more concentrated.","why":["Water is never pumped actively.","That describes the ascending limb.","Protein does not cross into the tubular fluid.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"1- The thin descending segment is highly permeable to water."},
  {"id":"tt5.16","t":"physioTT","c":"tt.thinAsc","src":"Physiology, Tubular transport (pp. 49-57)","page":50,"q":"Salt leaves the thin ascending limb by:","o":["Passive diffusion","Primary active transport","Co-transport with glucose","Vesicular transport"],"a":0,"e":"Sodium chloride leaves the thin ascending limb passively, driven by the high concentration created when water was removed in the descending limb. No active transport occurs in this thin segment.","why":["Correct.","Active salt transport is a feature of the thick segment.","Glucose handling is finished in the proximal tubule.","Salt moves through the membrane, not in vesicles."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"b. Passively diffuses of sodium chloride into the medullary interstitium."},
  {"id":"tt5.17","t":"physioTT","c":"tt.thinAsc","src":"Physiology, Tubular transport (pp. 49-57)","page":50,"q":"Urea moves from the medullary interstitium back into the:","o":["Thick ascending limb","Proximal tubule","Thin ascending limb","Collecting duct"],"a":2,"e":"Part of the medullary urea diffuses back into the thin ascending limb, returning it to the tubular system. This recycling keeps urea in the medulla instead of washing it away.","why":["The thick limb reabsorbs salt, not urea.","Too far from the medullary gradient.","Correct.","The collecting duct releases urea into the medulla, it does not take it back."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"c. Diffuses some of the urea from the medullary instrstitium into the tubular lumen"},
  {"id":"tt5.18","t":"physioTT","c":"tt.naThick","src":"Physiology, p. 50","page":50,"q":"The thick ascending limb reabsorbs a quarter of the filtered:","o":["Water and urea","Glucose, amino acids and protein","Protein and calcium","Sodium, potassium, chloride"],"a":3,"e":"The thick ascending limb reclaims about a quarter of the filtered sodium, potassium and chloride by active transport while remaining completely impermeable to water.","why":["This segment is impermeable to water.","Those are handled in the proximal tubule.","Protein reabsorption is a proximal event.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"25% of the filtered load of sodium, potassium and chloride are reabsorbed by active transport."},
  {"id":"tt5.19","t":"physioTT","c":"tt.naThick","src":"Physiology, Tubular transport (pp. 49-57)","page":50,"q":"Which segment is completely impermeable to water yet reabsorbs salt actively?","o":["Thin descending limb","Thick ascending limb","Proximal tubule","Medullary collecting duct"],"a":1,"e":"The thick ascending limb is the segment that is watertight yet actively transports salt out of the lumen. That combination removes solute without water and dilutes the tubular fluid.","why":["Water crosses this segment freely.","Correct.","It reabsorbs large volumes of water.","It becomes water permeable under ADH."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"tt5.20","t":"physioTT","c":"tt.loopOsm","src":"Physiology, Tubular transport (pp. 49-57)","page":51,"q":"Osmolarity of the fluid along the descending limb:","o":["Rises towards the papilla","Stays exactly isotonic throughout","Falls towards the papilla","Equals plasma at the tip"],"a":0,"e":"Osmolarity rises steadily along the descending limb as water is withdrawn, reaching its highest value at the papillary tip where the loop bends.","why":["Correct.","Osmolarity changes as water leaves.","It rises, not falls.","At the tip it is far above plasma."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Its hypertonicity increase as it flows downwards, reaching 1200 (up to 1400) mOsm / litre at the tips of the renal pyramids."},
  {"id":"tt5.21","t":"physioTT","c":"tt.loopOsm","src":"Physiology, Tubular transport (pp. 49-57)","page":51,"q":"Fluid leaving the loop of Henle for the distal tubule is:","o":["Hypertonic","Isotonic","Hypotonic","Protein rich"],"a":2,"e":"The fluid leaving the loop for the distal tubule is hypotonic, because salt has been removed in the ascending limb while water could not follow.","why":["That describes the tip of the loop.","It has become dilute by this point.","Correct.","Filtered protein is reclaimed proximally."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"In the ascending segment of the loop of Henle, the tubular fluid becomes firstly isotonic then hypotonic"},
  {"id":"tt5.22","t":"physioTT","c":"tt.tipOsm","src":"Physiology, p. 51","page":51,"q":"At the tip of the loop the fluid can reach an osmolarity of:","o":["About 300 mOsm/L","About 100 mOsm/L","About 600 mOsm/L","1200-1400 mOsm/L"],"a":3,"e":"At the bend of the loop the fluid can reach 1200 to 1400 mOsm/L, the highest osmolarity anywhere in the body and the source of the concentrating gradient.","why":["That is plasma osmolarity.","That is dilute urine.","That is only half way to the tip.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"Its hypertonicity increase as it flows downwards, reaching 1200 (up to 1400) mOsm / litre at the tips of the renal pyramids."},
  {"id":"tt5.23","t":"physioTT","c":"tt.ccm","src":"Physiology, Tubular transport (pp. 49-57)","page":51,"q":"A countercurrent arrangement means flow in the two limbs runs:","o":["In the same direction throughout","In opposite directions","At right angles","Intermittently"],"a":1,"e":"A countercurrent arrangement means the two limbs carry fluid in opposite directions while lying close together, so exchanges between them are amplified along the length.","why":["That would be a concurrent arrangement.","Correct.","The limbs run parallel, not perpendicular.","Flow is continuous."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"It is a system in which the inflow runs parallel to, opposite to and in close to the outflow."},
  {"id":"tt5.24","t":"physioTT","c":"tt.ccm","src":"Physiology, p. 51","page":51,"q":"The countercurrent system exists to build and hold:","o":["Medullary hyperosmolarity","Cortical blood flow and pressure","Glomerular pressure","Tubular secretion"],"a":0,"e":"The purpose of the countercurrent system is to create and maintain a hyperosmolar medullary interstitium, which the collecting duct then uses to withdraw water and concentrate urine.","why":["Correct.","The system works in the medulla.","The glomerulus is not part of the loop system.","Secretion does not build the gradient."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Function: This system is responsible for creation and maintenance of hyperosmolarity in the medullary interstitium which is used by the collecting duct to concentrate urine."},
  {"id":"tt5.25","t":"physioTT","c":"tt.multiplier","src":"Physiology, Tubular transport (pp. 49-57)","page":51,"q":"Which nephrons supply the loops that multiply the gradient?","o":["Superficial cortical nephrons","Midcortical nephrons","Juxtamedullary nephrons","All nephrons equally"],"a":2,"e":"Only the long loops of the juxtamedullary nephrons descend into the medulla far enough to multiply the gradient. Superficial nephrons have short loops and contribute little.","why":["Their loops are too short to reach the papillae.","Their loops are intermediate and contribute less.","Correct.","Only the long juxtamedullary loops multiply the gradient."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"The loop of Henle of juxtamedullary nephrons acts as countercurrent multiplier"},
  {"id":"tt5.26","t":"physioTT","c":"tt.multiplier","src":"Physiology, Tubular transport (pp. 49-57)","page":51,"q":"The multiplier works because the two limbs differ in their:","o":["Blood supply and flow","Cell number","Nerve supply","Water permeability"],"a":3,"e":"Multiplication depends on the two limbs having opposite water permeabilities: the descending limb lets water out, the ascending limb does not, and the difference is what steps up the gradient.","why":["Blood flow maintains the gradient, it does not multiply it.","Cell count is not the principle.","Nerves do not generate the gradient.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"tt5.27","t":"physioTT","c":"tt.exchanger","src":"Physiology, p. 51","page":51,"q":"The vasa recta are described as a countercurrent:","o":["Exchanger","Multiplier","Filter","Pump"],"a":0,"e":"The vasa recta act as the countercurrent exchanger. Their hairpin shape and slow flow let them take up and give back solute without washing the medullary gradient away.","why":["Correct.","The loop of Henle is the multiplier.","Capillaries do not filter.","No active pumping occurs here."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"B) The vasa recta act as countercurrent exchanger."},
  {"id":"tt5.28","t":"physioTT","c":"tt.vasa","src":"Physiology, Tubular transport (pp. 49-57)","page":52,"q":"The vasa recta follow the:","o":["Short loops in the cortex","Long loops into the medulla","Collecting ducts in the pelvis","Renal artery branches"],"a":1,"e":"The vasa recta are U-shaped peritubular capillaries that follow the long loops of Henle down into the medulla and back up again.","why":["They accompany the long loops into the medulla.","Correct.","Their course is alongside the loops.","They are peritubular capillaries, not arteries."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"a specialized U shape peritubular capillaries accompanies the long LH"},
  {"id":"tt5.29","t":"physioTT","c":"tt.vasaFlow","src":"Physiology, Tubular transport (pp. 49-57)","page":52,"q":"The vasa recta keep medullary solutes in place because their blood flow is:","o":["Rapid and large","Pulsatile","Slow and small","Higher than cortical"],"a":2,"e":"Because the vasa recta blood flow is relatively little and slow, the passive exchange of salt and water traps solutes in the medulla by continuous recirculation while excess water is carried away. The vessel is an exchanger, not a filter: it preserves the gradient rather than creating it.","why":["Fast flow would wash the solute away.","Not the feature that matters here.","Correct.","Medullary flow is lower than cortical flow."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Because of the passive exchange of salt and water between the vasa recta and the medullary interstitial fluid and the fact that the blood flow is relatively little and slow, the solutes are trapped in the medullary (by continuous recirculation)"},
  {"id":"tt5.30","t":"physioTT","c":"tt.vasaBottom","src":"Physiology, p. 52","page":52,"q":"Plasma at the bend of the vasa recta matches the interstitium at about:","o":["About 300 mOsm/L","About 100 mOsm/L","About 600 mOsm/L","1200 mOsm/L"],"a":3,"e":"At the bend of the capillary loop the plasma osmolarity equals that of the surrounding interstitium, about 1200 mOsm/L, because water and solute have equilibrated.","why":["That is systemic plasma.","That is maximally dilute urine.","That is part way down the loop.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"At the bottom of the capillary loop the plasma osmolarity is identical to that of the surrounding interstitial fluid (about 1200 mOsm / liter)."},
  {"id":"tt5.31","t":"physioTT","c":"tt.vasaTraps","src":"Physiology, Tubular transport (pp. 49-57)","page":52,"q":"Solutes stay in the medulla because the vasa recta:","o":["Recirculate them","Filter them into the urine","Secrete them","Destroy them"],"a":0,"e":"Solutes are held in the medulla by continuous recirculation between the interstitium and the vasa recta, while the excess water is carried away.","why":["Correct.","Capillaries do not filter.","No secretion occurs from these vessels.","Solutes are conserved, not destroyed."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"the solutes are trapped in the medullary (by continuous recirculation)"},
  {"id":"tt5.32","t":"physioTT","c":"tt.vasaTraps","src":"Physiology, p. 52","page":52,"q":"Water is removed from the medulla mainly by the:","o":["Loop of Henle","Vasa recta","Collecting duct","Renal pelvis"],"a":1,"e":"The vasa recta remove the water that leaves the tubules while leaving the solute behind, which is what keeps the medulla hyperosmolar.","why":["The loop adds solute; the vessels remove water.","Correct.","It reabsorbs water under ADH but does not clear the medulla.","Not a site of exchange."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"2- As blood flows down the descending vessel of the vasa recta, it becomes hyperosmotic as it pick sodium and chloride ions and losses some water."},
  {"id":"tt5.33","t":"physioTT","c":"tt.gradient","src":"Physiology, Tubular transport (pp. 49-57)","page":51,"q":"Four factors build the medullary gradient; the strongest is:","o":["Passive diffusion of urea","Water reabsorption","Thick limb salt transport","Collecting duct secretion"],"a":2,"e":"Four factors contribute to the medullary gradient, and active transport of sodium with potassium and chloride out of the thick ascending limb is the most important of them.","why":["Real, but the least powerful of the four.","Water movement dilutes rather than builds the gradient.","Correct.","A minor contributor at best."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Active transport of sodium and co-transport of potassium and chloride out of the thick portion of the ascending limb of the loop of Henle into the medullary interstitium. It is the most important cause."},
  {"id":"tt5.34","t":"physioTT","c":"tt.gradientOthers","src":"Physiology, Tubular transport (pp. 49-57)","page":51,"q":"Which contributes to the medullary gradient besides the thick limb?","o":["Glucose from proximal tubules","Protein from the loop","Water from the collecting duct","Urea from inner medulla"],"a":3,"e":"Besides thick-limb transport, the gradient is fed by passive salt diffusion from the thin ascending limb, ion transport out of the collecting ducts, and facilitated diffusion of urea from the inner medullary ducts.","why":["Glucose is not part of the medullary gradient.","Filtered protein is reclaimed proximally.","Water movement lowers the gradient.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"tt5.35","t":"physioTT","c":"tt.gradientMain","src":"Physiology, p. 51","page":51,"q":"The single most important contributor to medullary hyperosmolarity is:","o":["Active sodium transport","Passive diffusion of urea","Water reabsorption","Potassium secretion"],"a":0,"e":"The single most important contributor is active sodium transport, accompanied by potassium and chloride, out of the thick ascending limb into the medullary interstitium.","why":["Correct.","Important but not the leading cause.","It reduces the gradient.","Not one of the four causes."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Causes of hyperosmotic medullary interstitium: 1- Active transport of sodium and co-transport of potassium and chloride out of the thick portion of the ascending limb of the loop of Henle into the medullary interstitium."},
  {"id":"tt5.36","t":"physioTT","c":"tt.earlyDistal","src":"Physiology, Tubular transport (pp. 49-57)","page":53,"q":"The early distal tubule reabsorbs about what share of filtered sodium?","o":["20%","5%","25%","10%"],"a":1,"e":"The early distal tubule reclaims about five per cent of the filtered sodium, along with chloride and potassium, by primary active transport.","why":["That is the water share of the thin descending limb.","Correct.","That is the thick ascending limb share.","Not the figure given."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"5 % of sodium, chloride and potassium is reabsorbed by primary active transport."},
  {"id":"tt5.37","t":"physioTT","c":"tt.earlyDistal","src":"Physiology, Tubular transport (pp. 49-57)","page":53,"q":"The early distal tubule behaves most like the:","o":["Thin descending limb","Proximal tubule","Thick ascending limb","Collecting duct"],"a":2,"e":"The early distal tubule behaves like the thick ascending limb: it transports salt actively and remains impermeable to water, so it continues to dilute the tubular fluid.","why":["That segment is water permeable.","It performs co-transport of glucose and amino acids.","Correct.","It responds to ADH."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"It has properties similar to those of the thick ascending loop of Henle."},
  {"id":"tt5.38","t":"physioTT","c":"tt.diluting","src":"Physiology, Tubular transport (pp. 49-57)","page":53,"q":"The distal tubule dilutes tubular fluid because it reabsorbs solute and:","o":["Reabsorbs water freely and quickly","Secretes water","Secretes protein","Stays impermeable to water"],"a":3,"e":"Because it keeps removing solute while water cannot follow, the early distal tubule lowers the osmolarity of the fluid further. That is why it is called the diluting segment.","why":["That would concentrate the fluid.","Water is not secreted.","Protein is not handled here.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"tt5.39","t":"physioTT","c":"tt.principal","src":"Physiology, p. 53","page":53,"q":"Principal cells of the collecting duct reabsorb sodium and:","o":["Secrete potassium","Secrete hydrogen","Reabsorb urea","Reabsorb filtered protein"],"a":0,"e":"Principal cells reabsorb sodium and secrete potassium, and both movements are driven by the basolateral sodium-potassium pump under the control of aldosterone.","why":["Correct.","Hydrogen secretion belongs to the intercalated cells.","Urea handling belongs to the medullary duct.","Protein is reclaimed in the proximal tubule."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"They have two types of cells: A) Principle cells: reabsorb sodium and secrete potassium."},
  {"id":"tt5.40","t":"physioTT","c":"tt.principal","src":"Physiology, Tubular transport (pp. 49-57)","page":53,"q":"Which cells carry the aldosterone-driven sodium pump?","o":["Intercalated cells","Principal cells","Podocytes","Mesangial cells"],"a":1,"e":"The principal cells of the cortical collecting duct are the main site of aldosterone action, which is why they carry the aldosterone-sensitive sodium pump.","why":["They secrete hydrogen and reabsorb bicarbonate.","Correct.","They belong to the glomerulus.","They sit within the glomerular tuft."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"A) Principle cells: reabsorb sodium and secrete potassium. It is controlled by hormones mainly aldosterone."},
  {"id":"tt5.41","t":"physioTT","c":"tt.kSecret","src":"Physiology, Tubular transport (pp. 49-57)","page":53,"q":"Potassium enters the lumen of the collecting duct by:","o":["Luminal primary active transport there","Paracellular drag","Diffusion after basolateral pumping","Vesicular release"],"a":2,"e":"Potassium is pumped into the principal cell by the basolateral sodium-potassium pump, which keeps intracellular potassium high, and it then diffuses down its gradient through the luminal membrane into the tubular fluid.","why":["Active transport is at the basolateral side.","Potassium crosses through the cell, not between cells.","Correct.","No vesicular route is involved."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"1- At the basolateral cell membrane (primary active transport) sodium-potassium ATPase pump maintains high intracellular potassium. 2- Diffusion of potassium from inside the cells down its concentration gradient across the luminal membrane into the tubular fluid."},
  {"id":"tt5.42","t":"physioTT","c":"tt.intercalated","src":"Physiology, p. 53","page":53,"q":"Intercalated cells return which ion to the blood along with bicarbonate?","o":["Sodium","Bicarbonate ions","Calcium","Potassium"],"a":3,"e":"Intercalated cells secrete hydrogen by primary active transport and, in exchange, return bicarbonate and potassium to the blood.","why":["Sodium handling is the work of the principal cells.","Bicarbonate is reabsorbed, so it cannot also be the answer to what returns with it.","Calcium is adjusted further upstream.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"B) The intercalated cells: secrete hydrogen and reabsorb bicarbonate and potassium ions."},
  {"id":"tt5.43","t":"physioTT","c":"tt.adhWater","src":"Physiology, p. 54","page":54,"q":"Without ADH the late distal tubule is:","o":["Impermeable to water","Freely permeable","Permeable to urea","Permeable to protein"],"a":0,"e":"Without ADH the late distal tubule and the cortical collecting duct are impermeable to water, so whatever fluid arrives leaves the kidney dilute.","why":["Correct.","That is the state with ADH present.","These segments are also impermeable to urea.","Protein does not cross here."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"In the absence of ADH, they are impermeable to water."},
  {"id":"tt5.44","t":"physioTT","c":"tt.adhWater","src":"Physiology, Tubular transport (pp. 49-57)","page":57,"q":"ADH lets water cross the collecting duct by inserting:","o":["Aquaporin-1","Aquaporin-2","Sodium channels","Urea carriers"],"a":1,"e":"ADH acting through V2 receptors moves aquaporin-2 containing vesicles to the luminal membrane, where they fuse and form water channels.","why":["Not the channel inserted by ADH.","Correct.","These are water channels, not sodium channels.","Urea transport is a separate effect of ADH."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"This stimulates the movement of intracellular protein called aquaporine 2 (AQP-2) to the luminal side of the cell membranes."},
  {"id":"tt5.45","t":"physioTT","c":"tt.aqp2","src":"Physiology, Tubular transport (pp. 49-57)","page":57,"q":"The basolateral exit of water from collecting duct cells uses:","o":["Aquaporin-2","Sodium pumps","Aquaporin-3 and 4","Urea transporters"],"a":2,"e":"Water leaves the collecting duct cell across the basolateral membrane through aquaporin-3 and aquaporin-4, which provide a rapid exit into the interstitium.","why":["That one sits on the luminal side.","They move ions, not water.","Correct.","They carry urea."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"The aquaporine 3 and 4 (AQP-3 and AQP-4) in the basolateral side of the cell membrane provide a rapid path for water exit from the cells."},
  {"id":"tt5.46","t":"physioTT","c":"tt.aqp2","src":"Physiology, Tubular transport (pp. 49-57)","page":57,"q":"ADH binds which receptor on the collecting duct cell?","o":["V1","AT1","Beta-1","V2"],"a":3,"e":"ADH binds the V2 receptor on the basolateral membrane of the collecting duct cell, and that binding is what triggers aquaporin-2 insertion.","why":["Not the renal water receptor described.","That is an angiotensin receptor.","Not a renal water receptor.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"ADH binds to a specific V2 receptors in the renal tubules."},
  {"id":"tt5.47","t":"physioTT","c":"tt.ureaImpermeable","src":"Physiology, p. 54","page":54,"q":"The cortical collecting duct is completely impermeable to:","o":["Urea","Sodium","Bicarbonate ions","Water"],"a":0,"e":"The late distal tubule and the cortical collecting duct are completely impermeable to urea, so urea stays in the lumen until the medullary segment.","why":["Correct.","Sodium is reabsorbed there.","Bicarbonate is reabsorbed rather than being impermeant.","Water crosses when ADH is present."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"4- Urea reabsorption: The medullary collecting duct is permeable to urea."},
  {"id":"tt5.48","t":"physioTT","c":"tt.medullaryCD","src":"Physiology, p. 54","page":54,"q":"The medullary collecting duct reabsorbs sodium by:","o":["Passive diffusion","Primary active transport","Co-transport","Counter-transport with sodium"],"a":1,"e":"The medullary collecting duct is the final site of urine processing, and it reabsorbs sodium by primary active transport.","why":["Sodium is moved actively here.","Correct.","No co-transport is described.","No counter-transport is described for sodium here."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"3-Sodium ions reabsorption occurs by primary active transport."},
  {"id":"tt5.49","t":"physioTT","c":"tt.urea","src":"Physiology, Tubular transport (pp. 49-57)","page":54,"q":"Urea crosses the medullary collecting duct through:","o":["Water channels","The tight junctions between cells","Specific transporters","Vesicles"],"a":2,"e":"Urea crosses the medullary collecting duct through specific urea transporters, moving down its concentration gradient into the medullary interstitium.","why":["Those carry water only.","Urea passes through transporters in the cell membrane.","Correct.","No vesicular route is involved."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"It has special urea transporters."},
  {"id":"tt5.50","t":"physioTT","c":"tt.urea","src":"Physiology, Tubular transport (pp. 49-57)","page":54,"q":"Urea reabsorption from the inner medullary duct is increased by:","o":["Aldosterone from the cortex","ANP","PTH","ADH"],"a":3,"e":"ADH increases urea reabsorption from the inner medullary duct by activating one of the urea transporters, at the same time as it raises water permeability.","why":["It acts on sodium and potassium.","It inhibits sodium reabsorption.","It acts on calcium and phosphate.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"ADH also, activates one of the urea transporters."},
  {"id":"tt5.51","t":"physioTT","c":"tt.ureaRecycle","src":"Physiology, p. 54","page":54,"q":"Urea returns to the tubular fluid through the:","o":["Ascending limb","Descending limb","Distal tubule","Collecting duct"],"a":0,"e":"Some urea diffuses from the medullary interstitium back into the ascending limb of the loop, returning it to the tubular system and preventing it from being washed out of the medulla.","why":["Correct.","Water leaves there, urea does not enter.","Too far from the medullary gradient.","That is where urea leaves the tubule."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Urea recycling Some of the urea diffuses from the medullary interstitium into the ascending limb of Henle's loop."},
  {"id":"tt5.52","t":"physioTT","c":"tt.facultative","src":"Physiology, p. 55","page":55,"q":"Which water reabsorption is adjustable by hormones?","o":["Proximal tubule and thin limb","Late distal, collecting ducts","The thick ascending limb","The glomerulus"],"a":1,"e":"Water reabsorption in the proximal tubule and the loop is obligatory; only the late distal tubule and the collecting ducts adjust their permeability under hormonal control.","why":["That reabsorption is obligatory.","Correct.","It is impermeable to water.","It filters, it does not reabsorb."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Since water reabsorption is obligatory in the proximal tubule and loop of Henle, so, the final adjustment of urine volume and osmolarity depends only on the facultative water reabsorption in the late distal tubules and collecting ducts."},
  {"id":"tt5.53","t":"physioTT","c":"tt.concentrate","src":"Physiology, Tubular transport (pp. 49-57)","page":55,"q":"Concentrated urine requires ADH plus:","o":["A high GFR","A dilute medulla","A hyperosmolar medulla","A low plasma osmolarity"],"a":2,"e":"Concentrated urine needs two things together: a high level of ADH and a hyperosmolar medullary interstitium to provide the osmotic gradient that ADH makes use of.","why":["Not a requirement for concentration.","That would prevent concentration.","Correct.","Dehydration raises, not lowers, plasma osmolarity."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"(2) A high osmolarity of renal medullary interstitial fluid (produced by the countercurrent multiplying system), which provides the osmotic gradient necessary for water reabsorption to occur in the presence of high levels of ADH."},
  {"id":"tt5.54","t":"physioTT","c":"tt.dilute","src":"Physiology, Tubular transport (pp. 49-57)","page":55,"q":"With low ADH the final urine osmolarity falls to:","o":["About 300 mOsm/L","About 600 mOsm/L","1200 mOsm/L","50-150 mOsm/L"],"a":3,"e":"With low ADH the collecting ducts stay watertight, and the final urine reaches an osmolarity of only 50 to 150 mOsm/L while its volume can approach a tenth of the daily filtrate.","why":["That is isotonic urine.","That is concentrated urine.","That is the osmolarity of the medullary interstitium.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"tt5.55","t":"physioTT","c":"tt.di","src":"Physiology, p. 55","page":55,"q":"Normal ADH with a kidney that cannot respond describes:","o":["Nephrogenic diabetes insipidus","Central diabetes insipidus, low ADH","Osmotic diuresis","SIADH"],"a":0,"e":"Nephrogenic diabetes insipidus means the ADH level is normal but the kidney cannot respond to it, so large volumes of dilute urine are passed.","why":["Correct.","There the hormone itself is deficient.","That is driven by solute in the lumen.","That concentrates the urine and lowers its volume."],"diff":"medium","shape":"","cog":"apply","fam":"","sweep":false,"quote":"Nephrogenic diabetes insipidus: In this condition, the plasma level of ADH is normal but the kidney can not respond to it."},
  {"id":"tt5.56","t":"physioTT","c":"tt.crf","src":"Physiology, p. 55","page":55,"q":"Medullary damage in chronic renal failure removes:","o":["Glomerular filtration","The osmotic gradient","Tubular secretion","Renal blood flow"],"a":1,"e":"Chronic renal failure damages the medulla, so the hyperosmolar interstitium is lost. Without the gradient the kidney cannot concentrate urine even if ADH is normal.","why":["Filtration failure is a later feature.","Correct.","Secretion is not the limiting factor here.","Flow changes, but the lost gradient is what removes concentrating power."],"diff":"medium","shape":"","cog":"apply","fam":"","sweep":false,"quote":"(2) A high osmolarity of renal medullary interstitial fluid (produced by the countercurrent multiplying system), which provides the osmotic gradient necessary for water reabsorption to occur in the presence of high levels of ADH."},
  {"id":"tt5.57","t":"physioTT","c":"tt.gtb","src":"Physiology, Tubular transport (pp. 49-57)","page":56,"q":"Glomerulotubular balance is an intrinsic property of the:","o":["Collecting duct","Glomerulus","Proximal tubule","Renal pelvis"],"a":2,"e":"Glomerulotubular balance is an intrinsic ability of the tubules, most prominent in the proximal tubule, to raise reabsorption when the filtered load rises.","why":["Its water permeability is hormonally controlled.","That is the site of filtration.","Correct.","Not a reabsorbing segment."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"It is an intrinsic mechanism. It is prominent in proximal tubules."},
  {"id":"tt5.58","t":"physioTT","c":"tt.gtb","src":"Physiology, Tubular transport (pp. 49-57)","page":56,"q":"Glomerulotubular balance buffers the effect of spontaneous changes in:","o":["Blood pressure","Plasma glucose","Urine pH","GFR"],"a":3,"e":"The value of glomerulotubular balance is that it buffers the effect of spontaneous changes in glomerular filtration rate on the final urine output.","why":["It influences GFR but is not what is buffered.","Unrelated to this mechanism.","Unrelated to this mechanism.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Buffer the effect of spontaneous changes in GFR on urine output."},
  {"id":"tt5.59","t":"physioTT","c":"tt.gtbWhy","src":"Physiology, Tubular transport (pp. 49-57)","page":56,"q":"The reabsorbing force that rises with glomerulotubular balance is:","o":["Peritubular oncotic pressure","Tubular hydrostatic pressure","Glomerular capillary pressure","Bladder pressure"],"a":0,"e":"When filtration rises, more protein-rich plasma leaves by the efferent arteriole, peritubular oncotic pressure rises, and that increased reabsorbing force pulls more solute and water back from the proximal tubule.","why":["Correct.","It opposes reabsorption.","It drives filtration, not peritubular uptake.","Irrelevant here."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"the osmotic pressure in the peritubular capillaries (reabsorbing force) is increased"},
  {"id":"tt5.60","t":"physioTT","c":"tt.hormones","src":"Physiology, p. 56","page":56,"q":"Aldosterone raises sodium reabsorption and increases:","o":["Water retention only","Potassium secretion","Calcium reabsorption","Phosphate excretion"],"a":1,"e":"Aldosterone acts on the principal cells to increase sodium reabsorption and, at the same time, to increase potassium secretion into the lumen.","why":["It acts on sodium and potassium directly.","Correct.","That is a parathyroid effect.","That is also a parathyroid effect."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"B) Hormonal control of tubular reabsorption I- Aldosterone It increases sodium reabsorption and stimulates potassium secretion."},
  {"id":"tt5.61","t":"physioTT","c":"tt.hormones","src":"Physiology, Tubular transport (pp. 49-57)","page":57,"q":"The most powerful sodium-retaining hormone named in the source is:","o":["Aldosterone from the cortex","ADH","Angiotensin II","ANP"],"a":2,"e":"Angiotensin II is the most powerful sodium-retaining hormone described: it stimulates aldosterone, constricts the efferent arteriole, and acts directly on tubular sodium transport.","why":["Powerful, but the source ranks angiotensin II above it.","It governs water permeability.","Correct.","It promotes sodium loss."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"C) Effect of sympathetic nervous system -Mild stimulation leads to increase renin secretion with formation of angiotensin II, increasing tubular reabsorption of sodium and water."},
  {"id":"tt5.62","t":"physioTT","c":"tt.gtbWhy","src":"Physiology, Tubular transport (pp. 49-57)","page":57,"q":"Angiotensin II constricts the efferent arteriole, which raises:","o":["Tubular hydrostatic pressure","Glomerular filtration rate","Urine output","Peritubular oncotic pressure"],"a":3,"e":"Constriction of the efferent arteriole lowers peritubular hydrostatic pressure and raises peritubular oncotic pressure, and together these increase the reabsorbing force.","why":["It falls rather than rises.","Efferent constriction reduces renal plasma flow.","It decreases.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"tt5.63","t":"physioTT","c":"tt.anp","src":"Physiology, Tubular transport (pp. 49-57)","page":57,"q":"ANP lowers sodium reabsorption and inhibits:","o":["Renin release","Aldosterone release","ADH release","Potassium loss"],"a":0,"e":"Atrial natriuretic peptide reduces sodium and water reabsorption, especially in the collecting duct, and it inhibits renin release, which lowers angiotensin II and aldosterone.","why":["Correct.","That effect is indirect, through renin.","Not its principal action here.","Not the described action."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"It also inhibits renin secretion."},
  {"id":"tt5.64","t":"physioTT","c":"tt.symp","src":"Physiology, Tubular transport (pp. 49-57)","page":57,"q":"Severe sympathetic stimulation reduces sodium excretion by lowering:","o":["Renin release","GFR","ADH release","Aldosterone from the cortex"],"a":1,"e":"Severe sympathetic stimulation constricts the renal arterioles and lowers the glomerular filtration rate, so less sodium and water are filtered and less are excreted.","why":["Renin rises with mild stimulation.","Correct.","Not the mechanism described for severe stimulation.","Sympathetic activity raises, not lowers, aldosterone."],"diff":"medium","shape":"","cog":"apply","fam":"","sweep":false},
  {"id":"tt5.65","t":"physioTT","c":"tt.pth","src":"Physiology, p. 57","page":57,"q":"PTH raises calcium reabsorption and lowers phosphate reabsorption in the:","o":["The medullary collecting duct only","Thin descending limb","Distal and proximal tubules","Glomerulus"],"a":2,"e":"Parathyroid hormone raises calcium reabsorption, mainly in the distal tubule and the loop of Henle, while inhibiting phosphate reabsorption in the proximal tubule and stimulating magnesium reabsorption in the loop.","why":["Calcium is adjusted earlier in the nephron.","That segment handles water.","Correct.","It filters rather than reabsorbs."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"3- It directly stimulates sodium reabsorption in proximal tubules, the loops of Henle, the distal tubules and the collecting tubules."}
];

const MCQ_PHYSIO_TT = EN_PHYSIO_TT.map(function(x){
  return {t:x.t, d:{easy:1,medium:2,hard:3}[x.diff] || 2, q:x.q, o:x.o, a:x.a, e:x.e,
    c:x.c, why:x.why, diff:x.diff, shape:x.shape, cog:x.cog, fam:x.fam, src:x.src, page:x.page, quote:x.quote, sweep:false};
});
MCQ_PHYSIO.push.apply(MCQ_PHYSIO, MCQ_PHYSIO_TT);

NOTES_PHYSIO.push({id:'physioTT', t:'Tubular Transport · pp. 49⁠–⁠57', en:'Tubular load to regulation of reabsorption', blocks:[
 {h:'Tubular load and Tm', li:[
  'الحمل الأنبوبي = GFR × تركيز المادة في البلازما. الـ Tm = أقصى كمية تنقلها الخلايا في الدقيقة.',
  'TmG = 375 مجم/دقيقة، والعتبة الكلوية 180 مجم/دل لأن النيفرونات مختلفة في الـ Tm.'
 ]},
 {h:'Loop of Henle', li:[
  'الرقيق الهابط: نفاذ للماء (20% من الماء المفلتر)، قليل النفاذية للمذابات.',
  'الرقيق الصاعد: غير نفاذ للماء، انتشار سلبي لكلوريد الصوديوم، ورجوع يوريا للسائل.',
  'السميك الصاعد: غير نفاذ للماء، 25% من الصوديوم والبوتاسيوم والكلور بنقل نشط.'
 ]},
 {h:'Countercurrent mechanism', li:[
  'العروة مضاعف تيار متعاكس، والشعيرات المستقيمة مبادل تيار متعاكس.',
  'أهم سبب للتوتر النخاعي: النقل النشط من الجزء السميك الصاعد.'
 ]},
 {h:'Distal nephron', li:[
  'القناة البعيدة المبكرة = diluting segment (5% بنقل نشط أولي).',
  'الخلايا الرئيسية: صوديوم داخل وبوتاسيوم خارج (ألدوستيرون). الخلايا الرائقة: H+ خارج وبيكربونات وبوتاسيوم داخل.',
  'الماء في القناة البعيدة المتأخرة والجامعة بيمر بـ ADH فقط، واليوريا بتتدور من النخاع للجزء الصاعد.'
 ]},
 {h:'Concentration, dilution, regulation', li:[
  'بول مركّز: ADH عالي + توتر نخاعي عالي. بول مخفف: ADH منخفض، 50-150 ملي أوسمول/لتر.',
  'موازنة كبيبية أنبوبية: ميكانيزم داخلي في القناة القريبة عن طريق الضغط الغروي حول الأنبوبي.',
  'ألدوستيرون، أنجيوتنسين II، ADH عبر V2 و AQP-2، ANP، PTH، والسمبثاوي.'
 ]}
]});

const EN_PHYSIO_PRE = [
  {"id":"rf.01","t":"physioPre","c":"pre.unit","src":"Physiology, p. 36","page":36,"q":"The basic structural and functional unit of the kidney is the:","o":["Renal pelvis","Renal lobule","Nephron","Minor calyx"],"a":2,"e":"The nephron is the kidney's basic structural and functional unit, and each kidney holds about one million of them. The pelvis and the calyces only collect the urine the nephrons have already made.","why":["The pelvis collects urine, it does not form it.","A lobule is a cortical grouping of tubules, not the unit itself.","Correct.","The calyx is a collecting space at the papilla."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"The nephron composed of the glomerulus and renal tubules."},
  {"id":"rf.02","t":"physioPre","c":"pre.number","src":"Physiology, Renal function (pp. 35-48)","page":36,"q":"According to the chapter, each kidney contains about how many filtering units?","o":["One thousand","One hundred thousand","Ten million","One million"],"a":3,"e":"Each kidney holds roughly one million nephrons, which is why the pair can filter 180 litres a day. The figure is per kidney, not for the two together.","why":["Far too few to produce the quoted daily filtrate.","That is a tenth of the stated figure.","Ten times the stated figure.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"Each kidney Consists of about one million filtering units termed nephron (basic structural and functional unit)."},
  {"id":"rf.03","t":"physioPre","c":"pre.cortexUrine","src":"Physiology, Renal function (pp. 35-48)","page":36,"q":"The cortex is paired in the chapter with urine that is:","o":["Hypertonic","Isotonic","Albumin free","Sugar free"],"a":1,"e":"The chapter pairs the cortex with isotonic urine and the medulla with hypertonic urine, because only the medullary gradient can concentrate fluid. Cortex alone cannot concentrate, so its fluid leaves at plasma osmolarity.","why":["Hypertonic urine is the medulla's product.","Correct.","Protein-free urine comes from the filter, not from a region.","Absence of sugar depends on the filtered load."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"It composed of two parts; cortex (isotonic urine) and medulla (hypertonic urine)"},
  {"id":"rf.04","t":"physioPre","c":"pre.loop","src":"Physiology, p. 37","page":37,"q":"The loop of Henle is described as which shape in the medulla?","o":["Coiled ball","Straight duct","U-shaped","Branched sac"],"a":2,"e":"The loop is a hair-pin or U-shaped segment that dips into the medulla for a variable distance. Its two limbs run side by side, which is what allows countercurrent flow.","why":["Coiling belongs to the convoluted tubules.","A straight duct could not carry countercurrent flow.","Correct.","The loop does not branch."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"b) Loop of Henle (LH): This is a U-shaped (or a hair-pin) segment of the renal tubule that extend into the medulla for a variable lengths: It receives the fluid from the proximal tubule."},
  {"id":"rf.05","t":"physioPre","c":"pre.loop","src":"Physiology, p. 37","page":37,"q":"The thick wall of the loop of Henle belongs to the:","o":["Lower ascending limb","Descending limb throughout","Upper ascending limb","Whole loop equally"],"a":2,"e":"The descending limb and the lower part of the ascending limb are thin, and only the upper part of the ascending limb is thick. The thick part is where active salt transport happens.","why":["The lower part of the ascending limb is thin.","The descending limb is thin along its whole length.","Correct.","Wall thickness changes along the loop."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"The wall of the upper part of the ascending limb is thick."},
  {"id":"rf.06","t":"physioPre","c":"pre.dctSite","src":"Physiology, p. 37","page":37,"q":"The distal convoluted tubule lies in which part of the kidney?","o":["The outer medulla","The cortex","The inner medulla","The renal pelvis"],"a":1,"e":"The distal convoluted tubule receives fluid from the ascending limb and lies in the cortex, where it joins the cortical collecting duct. Only the loop descends into the medulla.","why":["The medulla holds the loop and the collecting ducts.","Correct.","The inner medulla holds only the deepest structures.","The pelvis collects finished urine."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"It lies in the cortex."},
  {"id":"rf.07","t":"physioPre","c":"pre.endocrine","src":"Physiology, p. 37","page":37,"q":"Which of these is secreted by the kidney as an endocrine function?","o":["Aldosterone","Antidiuretic hormone","Atrial natriuretic peptide","Erythropoietin"],"a":3,"e":"The kidney's endocrine output is renin, erythropoietin and prostaglandin E2. Aldosterone comes from the adrenal cortex and antidiuretic hormone from the posterior pituitary.","why":["Aldosterone is secreted by the adrenal cortex.","Antidiuretic hormone is released by the posterior pituitary.","Atrial natriuretic peptide comes from the heart atria.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"3-Endocrine function: it secretes Renin, erythropoietin and prostaglandin E2 4- Metabolic function:"},
  {"id":"rf.08","t":"physioPre","c":"pre.metabolic","src":"Physiology, Renal function (pp. 35-48)","page":37,"q":"The kidney's metabolic function includes the metabolism of which of these vitamins?","o":["Vitamin B12","Vitamin K","Vitamin D","Vitamin C"],"a":2,"e":"The kidney completes the activation of vitamin D, which is why renal failure lowers calcium absorption from the gut. The other vitamins are not metabolised by the kidney.","why":["B12 is handled in the gut and the liver.","Vitamin K acts in the liver as a clotting cofactor.","Correct.","Vitamin C is not activated in the kidney."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"4- Metabolic function: it responsible of metabolism of vitamin D and hormones"},
  {"id":"rf.09","t":"physioPre","c":"pre.nephronTypes","src":"Physiology, p. 38","page":38,"q":"Cortical nephrons make up what share of the total number of nephrons?","o":["About 25%","About 50%","About 90%","About 75%"],"a":3,"e":"Cortical nephrons are about 75% and juxtamedullary about 25%. The smaller quarter, with its long loops, is the one that concentrates urine.","why":["That is the juxtamedullary share.","The split is not even.","That leaves almost nothing for the long-looped nephrons.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"They constitute about 75% of the total number of the nephrons."},
  {"id":"rf.10","t":"physioPre","c":"pre.nephronTypes","src":"Physiology, p. 38","page":38,"q":"In which position are the glomeruli of juxtamedullary nephrons found?","o":["In the outer cortex","Near the medulla","Inside the medulla","At the renal hilum"],"a":1,"e":"Their glomeruli sit in the inner portion of the cortex, close to the medulla, and their long loops then run deep into the medulla. No glomerulus lies inside the medulla itself.","why":["The outer cortex holds the cortical nephrons.","Correct.","Glomeruli never lie inside the medulla.","The hilum carries vessels, not glomeruli."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"They responsible for urine formation 2) Juxtamedullary nephrons: They have their glomeruli in the inner portions of the renal cortex near the medulla, They constitute only 25%."},
  {"id":"rf.11","t":"physioPre","c":"pre.corticalJob","src":"Physiology, p. 38","page":38,"q":"Cortical nephrons are described in the chapter as mainly responsible for:","o":["Urine concentration","Urine formation","Renin storage","Sodium conservation"],"a":1,"e":"Cortical nephrons form urine, while the juxtamedullary ones with long loops are essential for concentration. Renin storage belongs to the juxtaglomerular cells of the arterioles.","why":["Concentration needs the long medullary loops.","Correct.","Renin is stored in the arteriolar cells.","Sodium conservation is a tubular task of every nephron."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"They responsible for urine formation 2) Juxtamedullary nephrons: They have their glomeruli in the inner portions of the renal cortex near the medulla, They constitute only 25%."},
  {"id":"rf.12","t":"physioPre","c":"pre.vasaRecta","src":"Physiology, Renal function (pp. 35-48)","page":38,"q":"The vasa recta are specialised peritubular capillaries that accompany the:","o":["Long loops of Henle","Proximal convoluted tubules","Cortical collecting ducts","Glomerular tufts"],"a":0,"e":"The vasa recta follow the long loops of the juxtamedullary nephrons down through the medulla and return upwards to drain into the cortical veins. Their hair-pin course lets them serve the medullary gradient without washing it away.","why":["Correct.","Proximal tubules are wrapped by the cortical network.","Cortical ducts lie outside the medulla.","The glomerular tuft is fed by the afferent arteriole."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"b) Vasa recta which is a specialized peritubular capillaries that accompany the long LH throughout the medulla"},
  {"id":"rf.13","t":"physioPre","c":"pre.jmEfferent","src":"Physiology, Renal function (pp. 35-48)","page":38,"q":"Efferent arterioles of juxtamedullary nephrons give rise to how many capillary sets?","o":["One","Three","Two","Four"],"a":2,"e":"Their efferent arterioles give a cortical network around the proximal and distal tubules plus the vasa recta. Cortical nephrons give only the peritubular network.","why":["That is the cortical nephron pattern.","The chapter describes two sets, not three.","Correct.","No fourth set is described."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"Their efferent arterioles give rise to 2 types of peritubular capillaries"},
  {"id":"rf.14","t":"physioPre","c":"pre.jga","src":"Physiology, p. 39","page":39,"q":"The juxtaglomerular apparatus lies between the afferent and efferent arterioles and the:","o":["Proximal convoluted tubule","Thin descending limb","Collecting duct","Distal convoluted tubule"],"a":3,"e":"The apparatus sits where the distal convoluted tubule comes to lie against its own afferent and efferent arterioles. That contact is what lets the tubule signal the vessels of the same nephron.","why":["The proximal tubule is nowhere near the vascular pole.","The thin limb is deep in the medulla.","The collecting duct is downstream of the macula densa.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"(2) The macula densa in the early portion of the distal convoluted tubule."},
  {"id":"rf.15","t":"physioPre","c":"pre.jga","src":"Physiology, Renal function (pp. 35-48)","page":39,"q":"The juxtaglomerular apparatus is responsible for keeping which two quantities constant?","o":["Pressure and pH","Sodium and potassium","Volume and osmolarity","RBF and GFR"],"a":3,"e":"The apparatus regulates both renal blood flow and glomerular filtration rate and holds them constant. It does this through the macula densa signal and through renin.","why":["Blood pressure and pH are regulated elsewhere.","Electrolyte balance is a tubular task, not the apparatus's stated job.","Volume and osmolarity follow ADH and aldosterone.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.16","t":"physioPre","c":"pre.jgCells","src":"Physiology, p. 39","page":39,"q":"The juxtaglomerular cells of the afferent and efferent arterioles are considered the:","o":["Sensory arm","Filtering barrier","Effector arm","Stretch receptor"],"a":2,"e":"They synthesise and store renin, so they act as the effector arm of the apparatus. The macula densa is the sensory arm that detects the sodium chloride signal.","why":["The sensory arm is the macula densa.","The filtering barrier is the glomerular membrane.","Correct.","Stretch reception is not their described role."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"They sense decreased Na Cl reach to the distal tubule which renin, They considered as \"effector arm\" results in dilatation of the afferent arteriole and increased renin release."},
  {"id":"rf.17","t":"physioPre","c":"pre.maculaDensa","src":"Physiology, Renal function (pp. 35-48)","page":39,"q":"The macula densa senses which change in the distal tubule?","o":["Rising potassium","Falling glucose","Rising urea","Falling sodium chloride"],"a":3,"e":"The macula densa senses decreased sodium chloride reaching the distal tubule and responds by dilating the afferent arteriole and raising renin release. It is a salt sensor, not a glucose or urea sensor.","why":["Potassium is not the signal it reads.","Glucose is fully reabsorbed long before this point.","Urea is not sensed here.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"rf.18","t":"physioPre","c":"pre.mesangial","src":"Physiology, p. 39","page":39,"q":"The mesangial cells of the juxtaglomerular apparatus allow selective changes in:","o":["Sodium reabsorption","Renin storage","Protein filtration","Vasoconstriction or vasodilation"],"a":3,"e":"The mesangial cells allow selective vasoconstriction or vasodilation of the afferent and efferent arterioles. That gives the apparatus a second way to adjust glomerular pressure.","why":["Sodium handling belongs to the tubular cells.","Renin is stored in the juxtaglomerular cells.","Protein filtration is set by the barrier's charge and size.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"(3) The mesangial cells allow selective vasoconstriction or vasodilation of the renal afferent and efferent arterioles."},
  {"id":"rf.19","t":"physioPre","c":"pre.rbfShare","src":"Physiology, Renal function (pp. 35-48)","page":39,"q":"The two kidneys together receive what share of the cardiac output?","o":["About 10%","About 25%","About 50%","About 5%"],"a":1,"e":"The kidneys take about a quarter of the cardiac output, roughly 1300 ml/min, far more than their small mass would suggest. That flow is what makes filtration possible.","why":["Too small for the quoted flow.","Correct.","Half the output would starve every other organ.","Far below the stated figure."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.20","t":"physioPre","c":"pre.arterialOrder","src":"Physiology, p. 39","page":39,"q":"After the interlobar arteries the renal arterial tree continues with the:","o":["Afferent arterioles","Interlobular arteries","Arcuate arteries","Segmental arteries"],"a":2,"e":"The order is renal, segmental, interlobar, arcuate, interlobular, then afferent arteriole. The arcuate arteries come straight after the interlobar ones, at the corticomedullary junction.","why":["The afferent arteriole is the last step, not the next one.","Interlobular arteries follow the arcuate, not the interlobar.","Correct.","Segmental arteries come before the interlobar."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"NB: The interlobar arteries then supply blood to the arcuate arteries that supplies several The kidneys receive approximately 25% of the cardiac output= 1300ml/min."},
  {"id":"rf.21","t":"physioPre","c":"pre.efferentDest","src":"Physiology, p. 40","page":40,"q":"The efferent arteriole leads blood into a second set of capillaries called:","o":["Glomerular capillary tuft","Interlobular veins","Arcuate arteries","Peritubular capillaries"],"a":3,"e":"The efferent arteriole leads to the peritubular capillaries that surround the tubules. That second capillary bed is where reabsorbed material returns to the blood.","why":["The tuft is upstream of the efferent arteriole.","Veins drain the peritubular bed, they are not it.","Arteries supply the glomerulus, they do not follow it.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"The distal ends of the glomerular capillaries coalesce to form efferent arteriole which lead to a second set of capillaries, peritubular capillaries that surround renal tubules."},
  {"id":"rf.22","t":"physioPre","c":"pre.autoRange","src":"Physiology, Renal function (pp. 35-48)","page":40,"q":"Renal autoregulation holds blood flow constant between which arterial pressures?","o":["40 and 100 mm Hg","100 and 200 mm Hg","75 and 160 mm Hg","60 and 180 mm Hg"],"a":2,"e":"Autoregulation keeps renal blood flow, and so GFR, constant while arterial pressure stays between 75 and 160 mm Hg. Outside that band the mechanisms are overwhelmed.","why":["The lower bound is below the stated range.","The upper bound is above the stated range.","Correct.","Both bounds are wrong for the stated range."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"maintenance of renal blood flow (and in turn GFR) constant despite changes of arterial blood pressure within 75-160 mm Hg by mechanisms inside the kidney"},
  {"id":"rf.23","t":"physioPre","c":"pre.autoWhy","src":"Physiology, p. 40","page":40,"q":"Autoregulation protects the kidney from large changes in which two quantities?","o":["Body temperature","Plasma protein","GFR and excretion","Urine pH"],"a":2,"e":"Autoregulation prevents large swings in GFR and in the renal excretion of water and solutes. Without it, every change in blood pressure would change the urine.","why":["Temperature is not the stated concern.","Plasma protein is not regulated by renal blood flow.","Correct.","Urine pH is set by tubular secretion."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Importance: It prevents large changes in the glomerular filtration rate (GFR) and renal excretion of water and solutes that would occur with changes in blood pressure."},
  {"id":"rf.24","t":"physioPre","c":"pre.tgfAfferent","src":"Physiology, Renal function (pp. 35-48)","page":40,"q":"In tubuloglomerular feedback the signal from the macula densa dilates the:","o":["Efferent arteriole","Afferent arteriole","Interlobar artery","Peritubular vein"],"a":1,"e":"Dilating the afferent arteriole raises glomerular hydrostatic pressure and GFR back toward normal. This is the first of the two effects of the feedback signal.","why":["Efferent constriction is the second effect, through renin.","Correct.","An interlobar artery is too large to adjust filtration.","A vein has no role in setting glomerular pressure."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"1-VD of afferent arterioles, which raises the glomerular hydrostatic pressure and GFR."},
  {"id":"rf.25","t":"physioPre","c":"pre.tgfRenin","src":"Physiology, p. 40","page":40,"q":"The second limb of tubuloglomerular feedback raises renin to constrict the:","o":["Afferent arteriole","Efferent arteriole","Arcuate artery","Vasa recta"],"a":1,"e":"Renin leads to angiotensin II, which constricts the efferent arteriole, raises glomerular hydrostatic pressure and returns GFR to normal. Constricting the afferent would defeat the correction.","why":["Constricting the afferent would lower pressure further.","Correct.","An arcuate artery feeds a whole region.","The vasa recta serve the medulla, not filtration."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"The distal ends of the glomerular capillaries coalesce to form efferent arteriole which lead to a second set of capillaries, peritubular capillaries that surround renal tubules."},
  {"id":"rf.26","t":"physioPre","c":"pre.autoSite","src":"Physiology, p. 40","page":40,"q":"Autoregulation of renal blood flow is achieved by mechanisms located:","o":["In the brainstem","In the adrenal gland","Inside the kidney","In the carotid sinus"],"a":2,"e":"The definition insists the mechanisms lie inside the kidney, which is what separates autoregulation from nervous and hormonal control. Tubuloglomerular feedback and the myogenic response are both intrinsic.","why":["The brainstem handles extrinsic nervous control.","The adrenal gland supplies hormones, not autoregulation.","Correct.","The carotid sinus senses systemic pressure."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"Definition: It means maintenance of renal blood flow (and in turn GFR) constant despite changes of arterial blood pressure within 75-160 mm Hg by mechanisms inside the kidney."},
  {"id":"rf.27","t":"physioPre","c":"pre.threeProcesses","src":"Physiology, Renal function (pp. 35-48)","page":41,"q":"The mechanism of urine formation is divided into which three basic processes?","o":["Filtration, diffusion, osmosis","Secretion, excretion, concentration","Reabsorption, dilution, concentration","Filtration, reabsorption, secretion"],"a":3,"e":"The three processes are glomerular filtration, tubular reabsorption and tubular secretion. Excretion is the net result of all three, not one of them.","why":["Diffusion and osmosis are transport mechanisms, not the three processes.","Excretion is the outcome, concentration is a later adjustment.","Dilution and concentration are consequences, not processes.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"Mechanism Of Urine Formation Urinary excretion rate = GFR - (Tubular reabsorption) + (tubular secretion). The mechanism of urine formation can be divided into 3 basic processes: 1-glomerular filtration."},
  {"id":"rf.28","t":"physioPre","c":"pre.excretionFormula","src":"Physiology, p. 41","page":41,"q":"In the excretion formula, urinary excretion rate equals GFR minus reabsorption plus:","o":["Filtration","Secretion","Clearance","Reabsorption"],"a":1,"e":"Excretion equals what is filtered, minus what is reabsorbed, plus what is secreted. Dropping the plus term is the commonest error, and it is what makes secretion matter.","why":["Filtration is already the first term.","Correct.","Clearance is a derived volume, not a term in the balance.","Reabsorption is already subtracted."],"diff":"medium","shape":"","cog":"apply","fam":"","sweep":false,"quote":"Urinary excretion rate = GFR - (Tubular reabsorption) + (tubular secretion)."},
  {"id":"rf.29","t":"physioPre","c":"pre.firstStep","src":"Physiology, p. 41","page":41,"q":"Which of the three processes is the first step in urine formation?","o":["Tubular secretion","Glomerular filtration","Tubular reabsorption","Urine concentration step"],"a":1,"e":"Glomerular filtration comes first: plasma is filtered into Bowman's capsule before any tubule can modify it. Secretion and reabsorption act on that filtrate afterwards.","why":["Secretion is the third process, not the first.","Correct.","Reabsorption acts on fluid that has already been filtered.","Concentration is the last adjustment of all."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"The mechanism of urine formation can be divided into 3 basic processes: 1-glomerular filtration."},
  {"id":"rf.30","t":"physioPre","c":"pre.filtrate","src":"Physiology, p. 42","page":42,"q":"The glomerular filtrate has the composition of plasma without which component?","o":["Proteins","Sodium","Filtered glucose","Urea"],"a":0,"e":"The filtrate is all of plasma except the plasma proteins, which the membrane holds back by size and charge. Small solutes such as sodium, glucose and urea pass freely.","why":["Correct.","Sodium passes freely into the filtrate.","Glucose is filtered and then reabsorbed.","Urea is filtered without restriction."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"- The composition of the filtrate is all the plasma except plasma proteins."},
  {"id":"rf.31","t":"physioPre","c":"pre.gfrValue","src":"Physiology, Renal function (pp. 35-48)","page":42,"q":"The glomerular filtration rate of both kidneys is about how much per day?","o":["125 litres","1.5 litres","180 litres","18 litres"],"a":2,"e":"GFR is about 180 litres a day, which is the same as 125 ml/min. The 1.5 litres figure is the daily urine volume, not the filtered volume.","why":["That confuses the per-minute figure with the daily one.","1.5 litres is the urine produced, not the filtrate.","Correct.","Ten times too small."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.32","t":"physioPre","c":"pre.ffRange","src":"Physiology, Renal function (pp. 35-48)","page":42,"q":"The filtration fraction is said to normally range between which two values?","o":["0.30 and 0.40","0.16 and 0.20","0.05 and 0.10","0.45 and 0.55"],"a":1,"e":"The fraction is GFR divided by renal plasma flow, 125 over 650, which is about 0.19, so the normal range is 0.16 to 0.20. A fraction near 0.4 would mean most plasma is filtered in one pass.","why":["That is about twice the normal fraction.","Correct.","That is about half the normal fraction.","That is far above the stated range."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.33","t":"physioPre","c":"pre.fenestrae","src":"Physiology, Renal function (pp. 35-48)","page":42,"q":"The glomerular endothelial cells are pierced by fenestrae of what size?","o":["4 to 6 nm","70 to 90 nm","170 to 190 nm","700 to 900 nm"],"a":1,"e":"The fenestrae measure 70 to 90 nm. The 4 nm figure belongs to the size cut-off for neutral molecules at the whole barrier, not to the pores.","why":["That is the size cut-off for molecules, not the pore size.","Correct.","Twice the stated pore size.","Ten times the stated pore size."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.34","t":"physioPre","c":"pre.gbmCharge","src":"Physiology, p. 42","page":42,"q":"Which layer of the glomerular membrane carries the strong negative charge?","o":["Endothelial cells","Podocyte foot processes","Bowman's capsule","Basement membrane"],"a":3,"e":"The proteoglycans of the basement membrane carry the strong negative charge that repels plasma proteins. The podocytes contribute the slit pores, not the charge barrier.","why":["The endothelium is fenestrated, its charge is not the barrier described.","Podocytes form the slit pores.","Bowman's capsule is a collecting space.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"3) Podocytes: It is a layer of epithelial cells line the outer surface of glomerular basement membrane and form part of Bowman's capsule lining."},
  {"id":"rf.35","t":"physioPre","c":"pre.slitPores","src":"Physiology, p. 42","page":42,"q":"Filtered fluid crosses the outermost podocyte layer through which structures?","o":["Slit pores","Fenestrae","Tight junctions","Gap junctions"],"a":0,"e":"Podocyte foot processes are separated by slit pores, the last barrier before Bowman's space. Fenestrae belong to the endothelium, one layer deeper.","why":["Correct.","Fenestrae are in the endothelial cells.","Tight junctions join tubular cells, not podocytes.","Gap junctions are not part of the filtration barrier."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"These processes are separated by slit pores through which the fluid filters."},
  {"id":"rf.36","t":"physioPre","c":"pre.permeability","src":"Physiology, Renal function (pp. 35-48)","page":43,"q":"The glomerular membrane is how many times more permeable than usual capillaries?","o":["Five times","Five hundred times","Ten times","Fifty times"],"a":3,"e":"The glomerular membrane is about fifty times more permeable than an ordinary capillary. Three things explain it: its special structure, the high hydrostatic pressure with leakier capillaries, and the high filtration coefficient.","why":["Ten times too low.","Ten times too high.","Well below the stated figure.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.37","t":"physioPre","c":"pre.permeability","src":"Physiology, p. 43","page":43,"q":"Which of these is given as a reason for the high glomerular permeability?","o":["Thickened basement membrane wall","Low hydrostatic pressure","High filtration coefficient","Small surface area"],"a":2,"e":"The three stated reasons are the special membrane structure, the high glomerular hydrostatic pressure with leakier capillaries, and the high filtration coefficient. A thick membrane would lower permeability, not raise it.","why":["A thick membrane lowers permeability.","Low pressure would reduce filtration.","Correct.","A small surface area reduces filtration."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"3) High capillary filtration coefficient (Kf)."},
  {"id":"rf.38","t":"physioPre","c":"pre.sizeCutoff","src":"Physiology, Renal function (pp. 35-48)","page":43,"q":"Neutral molecules are freely filtered below a diameter of what size?","o":["8 nm","4 nm","2 nm","40 nm"],"a":1,"e":"Neutral molecules smaller than 4 nm pass freely through the barrier. Above that, size begins to restrict passage, and charge restricts it further.","why":["That is above the free-filtration cut-off.","Correct.","That is below it, so it is not the cut-off.","Ten times the stated cut-off."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.39","t":"physioPre","c":"pre.chargeBarrier","src":"Physiology, p. 43","page":43,"q":"Negatively charged plasma substances are filtered less because the membrane is:","o":["Positively charged","Electrically neutral","Negatively charged","Highly porous"],"a":2,"e":"The membrane's strong negative charge repels negatively charged plasma substances, which is why albumin is held back even though its size alone might let some through. Like charges repel.","why":["A positive membrane would attract anions.","A neutral membrane would filter by size alone.","Correct.","High porosity would raise filtration, not lower it for anions."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"These charges repel negatively charged substances in the plasma and thus decrease their filtration."},
  {"id":"rf.40","t":"physioPre","c":"pre.forces","src":"Physiology, Renal function (pp. 35-48)","page":43,"q":"The hydrostatic pressure inside the glomerular capillaries is given as about:","o":["60 mm Hg","18 mm Hg","32 mm Hg","10 mm Hg"],"a":0,"e":"Sixty is the driving force, and it is the only helping force of consequence. The 18 and 32 mm Hg figures are the two opposing pressures.","why":["Correct.","That is the pressure in Bowman's capsule.","That is the colloid osmotic pressure of the capillary plasma.","That is the net pressure after subtraction."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.41","t":"physioPre","c":"pre.forces","src":"Physiology, Renal function (pp. 35-48)","page":43,"q":"Which two pressures are listed as opposing filtration at the glomerulus?","o":["Glomerular and capsular pressure","Capsular and oncotic pressure","Oncotic and glomerular pressure","Arterial and venous pressure"],"a":1,"e":"Capsular hydrostatic pressure, 18 mm Hg, and capillary colloid osmotic pressure, 32 mm Hg, oppose the 60 mm Hg driving pressure. Together they leave a net of 10 mm Hg.","why":["Glomerular pressure drives filtration, it does not oppose it.","Correct.","The same mistake, the driving force is included.","Arterial and venous pressures act across the whole kidney."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.42","t":"physioPre","c":"pre.nfp","src":"Physiology, Renal function (pp. 35-48)","page":43,"q":"Using the stated figures, net filtration pressure at the glomerulus works out to:","o":["60 mm Hg","10 mm Hg","50 mm Hg","28 mm Hg"],"a":1,"e":"Sixty minus the sum of 18 and 32 gives 10 mm Hg of net filtration pressure. The 50 figure is the opposing forces added together before the subtraction.","why":["That is the driving pressure before subtraction.","Correct.","That is the opposing forces added, not the net.","That is 60 minus 32, which ignores the capsular pressure."],"diff":"medium","shape":"","cog":"apply","fam":"","sweep":false},
  {"id":"rf.43","t":"physioPre","c":"pre.kfDepends","src":"Physiology, Renal function (pp. 35-48)","page":44,"q":"The filtration coefficient Kf depends on capillary surface area and capillary:","o":["Conductance","Wall thickness","Blood pressure","Oncotic pressure"],"a":0,"e":"Kf is the product of capillary surface area and hydraulic conductance. Disease lowers it either by losing working capillaries or by thickening the wall and reducing conductance.","why":["Correct.","Thickness acts through conductance, it is not the second term.","Pressure is a force, not part of the coefficient.","Oncotic pressure is one of the forces, not the coefficient."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.44","t":"physioPre","c":"pre.kfDisease","src":"Physiology, p. 44","page":44,"q":"Which conditions lower Kf by reducing working capillaries and thickening the membrane?","o":["Anaemia and fever","Hypertension and diabetes","Cirrhosis and sepsis","Dehydration and starvation"],"a":1,"e":"Chronic uncontrolled hypertension and diabetes mellitus are the two named conditions that reduce the number of functional glomerular capillaries and thicken the membrane. Both lower Kf and so filtration.","why":["Anaemia and fever do not thicken the glomerular membrane.","Correct.","Liver disease and sepsis do not act this way.","Volume depletion changes pressure, not the coefficient."],"diff":"medium","shape":"","cog":"apply","fam":"","sweep":false,"quote":": Chronic uncontrolled hypertension and diabetes mellitus."},
  {"id":"rf.45","t":"physioPre","c":"pre.sympathetic","src":"Physiology, p. 44","page":44,"q":"Sympathetic stimulation of the kidney tends to have what effect on GFR?","o":["Decrease it","Increase it","Leave it unchanged","Abolish filtration"],"a":0,"e":"Sympathetic fibres release norepinephrine, which constricts the renal arterioles and so tends to decrease GFR. That is why strong sympathetic drive reduces urine output.","why":["Correct.","Constriction of the arterioles lowers, not raises, GFR.","The effect is a real change, not none.","Filtration continues, it is only reduced."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"These actions will lead to constriction of renal arterioles, therefore, will tend to decrease GFR."},
  {"id":"rf.46","t":"physioPre","c":"pre.aiiSite","src":"Physiology, Renal function (pp. 35-48)","page":44,"q":"Angiotensin II raises GFR mainly by constricting which of the arterioles?","o":["Afferent arteriole","Efferent arteriole","Arcuate artery","Interlobular vein"],"a":1,"e":"Angiotensin II constricts mainly the efferent arteriole, which raises glomerular hydrostatic pressure and so raises GFR. Afferent constriction would lower the pressure instead.","why":["Afferent constriction lowers glomerular pressure.","Correct.","An arcuate artery supplies a whole region.","A vein cannot raise glomerular pressure."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.47","t":"physioPre","c":"pre.no","src":"Physiology, Renal function (pp. 35-48)","page":44,"q":"Endothelial derived nitric oxide has which effect on the kidney?","o":["Vasoconstriction and lower GFR","No effect on resistance","Reduced filtration coefficient","Vasodilation and higher GFR"],"a":3,"e":"Nitric oxide decreases renal vascular resistance and increases GFR, the vasodilator side of the balance against endothelin. It acts on resistance, not on the filtration coefficient.","why":["That is the endothelin pattern.","It has a clear effect on resistance.","The coefficient is not what it changes.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.48","t":"physioPre","c":"pre.pg","src":"Physiology, Renal function (pp. 35-48)","page":44,"q":"Prostaglandins E2 and I2 normally have what effect on renal blood flow?","o":["A marked decrease","No measurable effect","A slight increase","A complete block"],"a":2,"e":"Prostaglandins E2 and I2 and bradykinin cause vasodilation with increased renal blood flow and GFR, but normally their effect is small. They matter most when vasoconstrictor tone is high.","why":["They dilate, they do not constrict.","The chapter states a small but real effect.","Correct.","Flow is increased, not blocked."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.49","t":"physioPre","c":"pre.reabsorption","src":"Physiology, p. 45","page":45,"q":"Tubular reabsorption reclaims what share of the daily glomerular filtrate?","o":["About 65%","About 80%","About 75%","About 99%"],"a":3,"e":"Reabsorption is quantitatively large, reclaiming about 99% of the filtrate, which is 178.5 litres a day. What remains is the 1.5 litres of urine.","why":["65% is the proximal share of the filtrate, not the whole.","80% leaves too much to be excreted.","75% would mean 45 litres of urine a day.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"-These substances are water, glucose, amino acids, vitamins, bicarbonate ions, and the chloride salts of calcium, magnesium, -Amount: Tubular reabsorption is quantitatively large (about 99% of the glomerular filtrate = 178."},
  {"id":"rf.50","t":"physioPre","c":"pre.reabsSite","src":"Physiology, p. 45","page":45,"q":"Reabsorption of filtered fluid begins in which part of the nephron?","o":["Proximal tubule","Loop of Henle","Distal tubule","Collecting duct"],"a":0,"e":"Reabsorption starts in the proximal tubule and continues through the loop, the distal tubule and the collecting ducts. Starting it later would waste most of the filtrate.","why":["Correct.","The loop comes after the proximal tubule.","The distal tubule handles the fine adjustment.","The collecting duct is the last site, not the first."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"-Site: Reabsorption starts in the proximal tubules and continues through the Henle's loop, to the distal tubule and then to the collecting tubules."},
  {"id":"rf.51","t":"physioPre","c":"pre.secondStep","src":"Physiology, Renal function (pp. 35-48)","page":45,"q":"The second step of reabsorption moves substances from interstitial fluid into the:","o":["Peritubular capillaries","Tubular lumen","Bowman's capsule","Renal interstitial fluid space"],"a":0,"e":"First the substance crosses the tubular epithelium into the interstitial fluid, then it is carried by bulk flow into the peritubular capillaries. Both steps are needed before the substance is back in the blood.","why":["Correct.","The lumen is where reabsorption starts, not where it ends.","Bowman's capsule is upstream of the tubule.","The pelvis collects urine, not reabsorbed material."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.52","t":"physioPre","c":"pre.reabsorption","src":"Physiology, p. 45","page":45,"q":"Tubular reabsorption is described in the chapter as quantitatively large and:","o":["Entirely passive","Hormonally independent","Highly selective","Confined to water"],"a":2,"e":"Reabsorption is large and highly selective: useful substances are kept and waste is left to pass. It uses both active and passive transport, and hormones adjust parts of it.","why":["Both active and passive transport are used.","Several parts of it are hormonally adjusted.","Correct.","Many substances besides water are reclaimed."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"5 liter/day) and highly selective."},
  {"id":"rf.53","t":"physioPre","c":"pre.secretion","src":"Physiology, Renal function (pp. 35-48)","page":46,"q":"Tubular secretion adds substances to the tubular fluid from the blood or by:","o":["Tubular synthesis","Glomerular filtration","Pinocytosis","Osmosis"],"a":0,"e":"Secreted substances either come from the blood or are made in the tubular cell itself, as ammonia is. Filtration is a separate process at the glomerulus.","why":["Correct.","Filtration is the first process, not secretion.","Pinocytosis is a reabsorptive mechanism.","Osmosis moves water, it does not add solutes."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.54","t":"physioPre","c":"pre.secretion","src":"Physiology, p. 46","page":46,"q":"Which of these is added to the tubular fluid by secretion?","o":["Ammonium ions","Glucose","Amino acids","Filtered bicarbonate ions"],"a":0,"e":"Ammonium, potassium, hydrogen, creatinine and some drugs are secreted into the tubule. Glucose and amino acids are reabsorbed completely, and bicarbonate is reclaimed rather than added.","why":["Correct.","Glucose is reabsorbed, not secreted.","Amino acids are reabsorbed completely.","Bicarbonate is reabsorbed, mainly in the proximal tubule."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"from the blood (potassium ions (K+), hydrogen ions (H+), ammonium ions (NH4+), Function creatinine, urea, some hormones, and of Proximal some drugs)Tubules or synthesized by the renal tubular A) Reabsorption epithelium as NH ."},
  {"id":"rf.55","t":"physioPre","c":"pre.proxNa","src":"Physiology, Renal function (pp. 35-48)","page":46,"q":"The proximal tubule reabsorbs what share of the filtered sodium?","o":["65%","25%","85%","50%"],"a":0,"e":"Sixty five per cent of the filtered sodium and potassium are actively reabsorbed in the proximal tubule, and 65% of the chloride passively with them. The loop then takes about a quarter of the sodium.","why":["Correct.","That is the thick ascending limb's share.","That is the bicarbonate figure, not sodium.","That is the calcium figure."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.56","t":"physioPre","c":"pre.clPassive","src":"Physiology, Renal function (pp. 35-48)","page":46,"q":"Chloride is reabsorbed in the proximal tubule by which process?","o":["Primary active transport","Pinocytosis","Counter-transport","Passive transport"],"a":3,"e":"Chloride follows the electrical gradient that sodium creates, so its reabsorption there is passive. Only sodium and potassium are actively moved in the proximal tubule.","why":["Primary active transport there is for sodium and potassium.","Pinocytosis is for proteins.","Counter-transport moves hydrogen, not chloride.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.57","t":"physioPre","c":"pre.obligatory","src":"Physiology, Renal function (pp. 35-48)","page":46,"q":"Water reabsorption in the proximal tubule is called obligatory because it is:","o":["Independent of hormones","Driven by ADH","Under aldosterone control","Actively pumped"],"a":0,"e":"Obligatory means the water follows the reabsorbed solutes by osmosis whatever the hormonal state. The facultative kind, later in the nephron, is the ADH-dependent part.","why":["Correct.","ADH acts on the late distal tubule and collecting duct.","Aldosterone governs sodium and potassium, not this water.","Water is never actively pumped."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false},
  {"id":"rf.58","t":"physioPre","c":"pre.glucoseSite","src":"Physiology, p. 46","page":46,"q":"Glucose and amino acids leave the filtrate completely at which segment?","o":["Proximal tubule","Thick ascending limb","Distal tubule","Collecting duct"],"a":0,"e":"Glucose and amino acids are completely reabsorbed in the proximal tubule, so none reaches the loop in health. Only when the load exceeds the transport maximum does any appear further down.","why":["Correct.","The thick limb handles salt, not glucose.","Nothing is left for the distal tubule normally.","The collecting duct never sees glucose in health."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"3 - 65% of filtrate is reabsorbed by the proximal tubule."},
  {"id":"rf.59","t":"physioPre","c":"pre.bicarb","src":"Physiology, Renal function (pp. 35-48)","page":47,"q":"What percentage of filtered bicarbonate is reabsorbed in the proximal tubule?","o":["65%","50%","85%","25%"],"a":2,"e":"Eighty five per cent of the filtered bicarbonate is reclaimed in the proximal tubule, by an indirect mechanism. That is why the proximal tubule dominates acid-base handling.","why":["65% is the sodium figure.","50% is the urea figure.","Correct.","25% is the magnesium figure."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.60","t":"physioPre","c":"pre.ureaProx","src":"Physiology, p. 47","page":47,"q":"Half of the filtered urea is reabsorbed in the proximal tubule by:","o":["Solvent drag","Active transport","Counter-transport","Pinocytosis"],"a":0,"e":"Half of the filtered urea follows the reabsorbed water passively, which is solvent drag. Urea has no active carrier in the proximal tubule.","why":["Correct.","Urea is not actively transported there.","Counter-transport moves hydrogen and sodium.","Pinocytosis is for proteins."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"- 50% of the filtered urea is passively reabsorbed in the proximal tubules with the reabsorption of water (solvent drag)."},
  {"id":"rf.61","t":"physioPre","c":"pre.caPTH","src":"Physiology, p. 47","page":47,"q":"The proximal reabsorption of about 60% of filtered calcium is controlled by:","o":["Parathyroid hormone","Aldosterone","Vitamin D","No hormone"],"a":3,"e":"Proximal calcium reabsorption is not under parathyroid control, even though 60% of the filtered calcium is taken there. Parathyroid hormone acts on calcium handling further along the nephron.","why":["Parathyroid hormone acts distally and in the loop.","Aldosterone governs sodium and potassium.","Vitamin D acts on the gut, not on this step.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"The proximal tubule reabsorption of calcium is not under the control of parathyroid hormone."},
  {"id":"rf.62","t":"physioPre","c":"pre.phosphate","src":"Physiology, p. 47","page":47,"q":"Parathyroid hormone inhibits the proximal reabsorption of which of these ions?","o":["Phosphate","Calcium","Magnesium","Sodium"],"a":0,"e":"Eighty per cent of the filtered phosphate is reabsorbed proximally by secondary active transport, and parathyroid hormone inhibits it. That inhibition is how parathyroid hormone lowers plasma phosphate.","why":["Correct.","Parathyroid hormone raises, not lowers, calcium reabsorption distally.","Magnesium is not its proximal target.","Sodium reabsorption is not inhibited by it here."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"- 80% of the filtered phosphate ions are reabsorbed in the proximal tubules by secondary active transport."},
  {"id":"rf.63","t":"physioPre","c":"pre.magnesium","src":"Physiology, Renal function (pp. 35-48)","page":47,"q":"How much of the filtered magnesium is reabsorbed in the proximal tubule?","o":["60%","25%","80%","85%"],"a":1,"e":"Only 25% of the filtered magnesium is taken up proximally; most of it is handled in the loop. The proximal share is the smallest of the divalent cations listed.","why":["That is the calcium figure.","Correct.","That is the phosphate figure.","That is the bicarbonate figure."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false},
  {"id":"rf.64","t":"physioPre","c":"pre.isotonic","src":"Physiology, p. 47","page":47,"q":"The fluid leaving the proximal tubule stays isotonic with plasma at about:","o":["300 mOsm/L","100 mOsm/L","600 mOsm/L","1200 mOsm/L"],"a":0,"e":"Solutes and water leave the proximal tubule in equal proportion, so osmolarity does not change and stays near 300 mOsm/L. Concentration only begins in the loop.","why":["Correct.","That is dilute fluid, which the proximal tubule does not produce.","Concentration starts later, in the loop.","That is deep medullary osmolarity, not proximal fluid."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"The proximal tubule fluid remains isotonic to the plasma, with an osmolarity of about 300 mOsm/L."},
  {"id":"rf.65","t":"physioPre","c":"pre.pumpMv","src":"Physiology, p. 47","page":47,"q":"The basolateral sodium pump leaves the tubular cell interior at about:","o":["-20 millivolts","+70 millivolts","-70 millivolts","Zero potential"],"a":2,"e":"Pumping sodium out and potassium in leaves the cell interior about 70 millivolts negative, and that voltage is the electrical gradient sodium follows inward. A positive interior would expel sodium.","why":["Too small to drive sodium entry.","The interior is negative, not positive.","Correct.","The interior is not neutral."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"b- Net negative charge of about -70 millivolts within the cell."},
  {"id":"rf.66","t":"physioPre","c":"pre.naLuminal","src":"Physiology, p. 48","page":48,"q":"At the luminal membrane sodium enters the cell by which process?","o":["Primary active transport","Pinocytosis","Osmosis","Facilitated diffusion"],"a":3,"e":"The active work is done by the basolateral pump; at the luminal side sodium simply diffuses down its electrochemical gradient by facilitated diffusion. Calling it primary active confuses the two membranes.","why":["Primary active transport is at the basolateral side.","Pinocytosis is for proteins.","Osmosis moves water, not sodium.","Correct."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"This occurs by facilitated diffusion."},
  {"id":"rf.67","t":"physioPre","c":"pre.tightJunction","src":"Physiology, p. 48","page":48,"q":"A large part of proximal water reabsorption passes through which structure?","o":["Tight junctions","Aquaporin channels","Pinocytotic vesicles","Slit pores"],"a":0,"e":"Most proximal osmotic flow crosses the tight junctions, which are very permeable to water and much less so to ions. Slit pores belong to the glomerulus, not the tubule.","why":["Correct.","The chapter describes the tight junction route for this water.","Vesicles carry protein, not water.","Slit pores are in the glomerular barrier."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"A large part of osmotic flow of water in the proximal tubule occurs through the tight junctions between the epithelial cells."},
  {"id":"rf.68","t":"physioPre","c":"pre.tightJunction","src":"Physiology, p. 48","page":48,"q":"The term solvent drag refers to water carrying which substances with it?","o":["Plasma proteins","Blood cells","Hormones","Some solutes"],"a":3,"e":"As water moves through the tight junctions by osmosis it carries some dissolved solutes along, and that is solvent drag. Proteins and cells are far too large to be dragged this way.","why":["Proteins cannot cross the tight junction.","Cells never cross into the tubular fluid.","Hormones are not carried this way.","Correct."],"diff":"medium","shape":"","cog":"remember","fam":"","sweep":false,"quote":"The solvent drag: it is the carrying of water to some of the solutes as it moves through the tight junctions by osmosis."},
  {"id":"rf.69","t":"physioPre","c":"pre.gradients","src":"Physiology, p. 48","page":48,"q":"Chloride reabsorption is helped by a concentration gradient that is created when:","o":["Water is reabsorbed","Sodium is actively secreted","Urea is filtered","Glucose is split"],"a":0,"e":"As water is reabsorbed, chloride left behind becomes more concentrated in the lumen, and that gradient drives its passive reabsorption. Secretion would dilute it rather than concentrate it.","why":["Correct.","Sodium secretion would not concentrate chloride.","Filtration of urea does not set a chloride gradient.","Glucose is not split in the tubule."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"Additional reabsorption of chloride ions occurs because of a chloride concentration gradient that develops when water is reabsorbed by osmosis resulting in increased chloride concentration in the tubular lumen."},
  {"id":"rf.70","t":"physioPre","c":"pre.gradients","src":"Physiology, p. 48","page":48,"q":"Passive urea reabsorption in the proximal tubule is driven by a:","o":["An electrical potential gradient","Concentration gradient","Pressure gradient","pH gradient"],"a":1,"e":"Water removal raises the urea concentration in the lumen, and that concentration gradient pulls urea across. Urea reabsorption is therefore passive and less than that of chloride.","why":["Urea is uncharged, so charge does not drive it.","Correct.","Pressure gradients drive bulk flow, not this.","Urea reabsorption does not depend on pH."],"diff":"medium","shape":"","cog":"understand","fam":"","sweep":false,"quote":"This creates concentration gradient for urea reabsorption."}
];
const MCQ_PHYSIO_PRE = EN_PHYSIO_PRE.map(function(x){
  return {t:x.t, d:{easy:1,medium:2,hard:3}[x.diff] || 2, q:x.q, o:x.o, a:x.a, e:x.e,
    c:x.c, why:x.why, diff:x.diff, shape:x.shape, cog:x.cog, fam:x.fam, src:x.src, page:x.page, quote:x.quote, sweep:false};
});
MCQ_PHYSIO.push.apply(MCQ_PHYSIO, MCQ_PHYSIO_PRE);

NOTES_PHYSIO.push({id:'physioPre', t:'Renal Function \u00b7 pp. 35\u201348', en:'Organization, nephron types, JGA, autoregulation, GFR, reabsorption', blocks:[
 {h:'Organization and nephron types', li:[
  'Each kidney: about 1 million nephrons. Nephron = glomerulus (tuft of 50 capillaries in Bowman capsule) + tubule.',
  'Cortical nephrons 75% \u2014 glomeruli in outer cortex, short loops, peritubular network, form urine.',
  'Juxtamedullary 25% \u2014 glomeruli near the medulla, long loops, vasa recta, essential for concentration.'
 ]},
 {h:'JGA and renal blood flow', li:[
  'JGA: juxtaglomerular cells (effector arm, store renin), macula densa (sensory arm, senses decreased NaCl), mesangial cells (selective vasoconstriction/dilatation).',
  'Kidneys receive 25% of cardiac output = 1300 ml/min. Renal \u2192 segmental \u2192 interlobar \u2192 arcuate \u2192 interlobular \u2192 afferent \u2192 glomerular \u2192 efferent \u2192 peritubular.',
  'Autoregulation: RBF and GFR constant between 75 and 160 mm Hg. TGF: afferent dilatation + renin \u2192 angiotensin II \u2192 efferent constriction.'
 ]},
 {h:'GFR and its forces', li:[
  'GFR = 125 ml/min = 180 L/day. Filtration fraction = GFR/RPF = 125/650 = 0.16\u20130.20.',
  'Membrane: fenestrae 70\u201390 nm, basement membrane with negative charge, podocyte slit pores. 50 times more permeable than ordinary capillaries.',
  'Forces: 60 helping, opposed by 18 capsular + 32 oncotic = net 10 mm Hg. Kf = 125/10 = 12.5 ml/min/mm Hg.'
 ]},
 {h:'Reabsorption and secretion', li:[
  'Reabsorption = 99% of filtrate (178.5 L/day), two steps: lumen \u2192 interstitium \u2192 peritubular capillary (bulk flow).',
  'Proximal: 65% of filtrate, Na and K active, Cl passive, water obligatory; glucose and amino acids completely; protein by pinocytosis.',
  'Proximal shares: HCO3 85%, urea 50% (solvent drag), Ca 60% (not PTH), phosphate 80% (PTH inhibits), Mg 25%. Fluid stays 300 mOsm/L.'
 ]}
]});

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

const MCQ_PATHO_AR = [
Q('patho1',1,'مرض الحوض والكؤوس يُصنّف:',
 ['كأمراض كبيبية','كفئة pelvi-caliceal مستقلة','كأمراض أنبوبية بينية','كأورام مثانة'],1,'فئة مستقلة في تصنيف أمراض الكلية.'),
Q('patho1',1,'ترتيب الطبقات من الخارج للداخل:',
 ['محفظة ← قشرة ← لب','قشرة ← محفظة ← لب','لب ← قشرة ← محفظة','محفظة ← لب ← قشرة'],0,'والأهرام في اللب.'),
Q('patho1',2,'الأهرام الكلوية تصب مباشرة في:',
 ['الحوض','الكؤوس الصغيرة','الحالب','القناة الجامعة'],1,'كأس صغير ثم كبير ثم حوض.'),

Q('patho2',1,'ترتيب طبقات الحاجز الترشيحي:',
 ['بطانة ← GBM ← podocytes','podocytes ← بطانة ← GBM','GBM ← بطانة ← podocytes','بطانة ← podocytes ← GBM'],0,'ثم فراغ بومان.'),
Q('patho2',2,'وظائف الخلايا المسراقية تشمل:',
 ['الدعم وعوامل النمو والبلعمة','إفراز الرينين','الترشيح الفائق','إفراز الألبومين'],0,'ليست في الحاجز مباشرة.'),
Q('patho2',2,'الدم يدخل الكبيبة عبر:',
 ['الشريان الوارد','الشريان الصادر','الشريان القوسي','الشريان بين الفصيصات'],0,'ويخرج عبر الصادر.'),

Q('patho3',1,'ترسّب المعقّدات تحت الظهارة يظهر بـ:',
 ['humps','خط متصل','تليف','تكهفات'],0,'Subepithelial humps على EM.'),
Q('patho3',1,'أي فحص يحدد موقع الترسب؟',
 ['الضوئي','الإلكتروني','التألق المناعي','العياني'],1,'EM يحدد الموقع.'),
Q('patho3',2,'الترسّب تحت البطاني يثير:',
 ['صورة نفريتية بالتهاب','صورة نفروزية صافية','تليفاً بلا التهاب','لا شيء'],0,'لأنه يلامس الدم والخلايا.'),
Q('patho3',3,'نمط التألق الخطي يشير إلى:',
 ['Goodpasture (anti-GBM)','PSGN','IgA','السكري'],0,'Linear = anti-GBM.'),

Q('patho4',1,'أهم مجموعة في الامتحان:',
 ['Glomerulonephritis','Tubulointerstitial','Pelvi-caliceal','Bladder'],0,'تحمل معظم الدرجات.'),
Q('patho4',1,'أشهر سببين ثانويين لالتهاب الكبيبة:',
 ['السكري وSLE','الحمل والضغط','العدوى والحمى','الحصوات والانسداد'],0,'Diabetes mellitus وSLE.'),
Q('patho4',2,'أي عبارة صحيحة عن الكبيبات؟',
 ['تتجدد بعد التلف','لا تتجدد والتلف يتحول لتليف','تتجدد في الأطفال فقط','تتجدد مع الستيرويد'],1,'Fibrosis is permanent.'),
Q('patho4',2,'الفحص العياني يفيد أساساً في:',
 ['الأورام','التهاب الكبيبة','الأنبوبي البيني','الأمراض الوراثية'],0,'لأن العضو يُستأصل كاملاً.'),

Q('patho5',1,'الخزعة المستخدمة في أمراض الكلية الطبية:',
 ['إبرية','شقّية','استئصال كامل','مسحة'],0,'Needle core biopsy.'),
Q('patho5',1,'التألق الحُبيبي يعني:',
 ['معقّدات مناعية','anti-GBM','تليف','نخر'],0,'نقاط متناثرة.'),
Q('patho5',2,'أي عمود يبيّن فرط الخلوية والتليف؟',
 ['الضوئي','الإلكتروني','التألق المناعي','الجيني'],0,'LM.'),

Q('patho6',1,'أي مما يلي ليس من عناصر المتلازمة النفروزية؟',
 ['بروتينية غزيرة','نقص ألبومين','فرط دهون الدم','قلة البول'],3,'قلة البول من المتلازمة النفريتية.'),
Q('patho6',2,'العنصر الذي يفرّق وذمة النفروزي عن وذمة القلب:',
 ['وذمة حول العين صباحاً','وذمة الأطراف','ضيق النفس','ارتفاع الضغط'],0,'Periorbital morning oedema.'),
Q('patho6',2,'الدهون في البول تنتج من:',
 ['تعويض الكبد بإنتاج بروتينات دهنية','تلف الأنابيب فقط','نقص الألدوستيرون','زيادة ADH'],0,'فرع الكبد في الآلية.'),

Q('patho7',1,'الحدث الأول في وذمة النفروزي:',
 ['تلف الحاجز وفقد الألبومين','احتباس الصوديوم','زيادة ADH','فشل القلب'],0,'ثم تتالى الباقي.'),
Q('patho7',2,'لماذا تزداد الوذمة بدل أن تتحسن؟',
 ['لأن احتباس السائل يغذي الوذمة عبر RAAS','لأن الألبومين يرتفع','لأن الضغط ينخفض فقط','لأن الكلية تفرز ماءً'],0,'حلقة مغلقة.'),
Q('patho7',2,'ترتيب السلسلة الصحيح:',
 ['حاجز ← ألبومين ← أسموزية ← وذمة ← RAAS','RAAS ← وذمة ← ألبومين ← حاجز','ألبومين ← حاجز ← RAAS ← وذمة','وذمة ← حاجز ← ألبومين'],0,'المنطق المطلوب حفظه.'),

Q('patho8',1,'أي مما يلي ليس من عناصر المتلازمة النفريتية؟',
 ['بيلة دموية','ارتفاع ضغط','قلة بول','فرط دهون الدم'],3,'فرط الدهون للنفروزي.'),
Q('patho8',2,'البول الدخاني يشير إلى:',
 ['متلازمة نفريتية','متلازمة نفروزية','حصوة','التهاب مثانة'],0,'التوقيع النفريتي.'),
Q('patho8',2,'الوذمة في النفريتي تكون:',
 ['خفيفة إلى متوسطة','شديدة معممة','غائبة تماماً','حول العين فقط'],0,'ليست العنصر المميز.'),

Q('patho9',1,'تكوّن الأسطوانات في النفريتي يؤدي إلى:',
 ['انسداد الأنابيب وقلة البول','زيادة البول','شفاء تلقائي','نقص الكرياتينين'],0,'Casts block tubules.'),
Q('patho9',2,'ارتفاع الضغط في النفريتي ينتج من:',
 ['نقص GFR وتنشيط RAAS واحتباس الملح والماء','زيادة ADH فقط','نقص الألدوستيرون','تلف الكبد'],0,'سلسلة الضغط.'),
Q('patho9',3,'أي تسلسل صحيح؟',
 ['تلف الشعيرة ← تسرب ← أسطوانات ← انسداد ← يوريميا','يوريميا ← انسداد ← تسرب','أسطوانات ← تلف ← يوريميا','تسرب ← يوريميا ← أسطوانات'],0,'سلسلة الأنبوب.'),

Q('patho10',1,'في النفروزي، ضغط الدم عادةً:',
 ['طبيعي','مرتفع دائماً','منخفض','متغيّر بلا معنى'],0,'الضغط المرتفع من النفريتي.'),
Q('patho10',1,'في النفريتي، الوظيفة الكلوية أولاً:',
 ['طبيعية','مصابة بيوريميا','محفوظة تماماً','لا تُقاس'],1,'يوريميا مبكرة.'),
Q('patho10',2,'أي عنصر يفرّق الجدولين؟',
 ['الدهون في البول','لون الجلد','الحرارة','عدد الكريات البيضاء'],0,'فرط الدهون ودهون البول للنفروزي.'),

Q('patho11',1,'PSGN تتبع عدوى بـ:',
 ['Streptococcus group A','Staph aureus','E. coli','Klebsiella'],0,'بيتا-هيموليتيك مجموعة A.'),
Q('patho11',1,'الفترة بين العدوى وأعراض PSGN:',
 ['ساعات','1–2 أسبوع','شهر','3 أشهر'],1,'1–2 أسبوع.'),
Q('patho11',2,'Diffuse في PSGN تعني:',
 ['أكثر من 50% من الكبيبات','كل الكبيبة','كبيبة واحدة','القشرة كلها'],0,'وGlobal = الكبيبة كلها.'),
Q('patho11',2,'أي ترسب يستدعي الخلايا الالتهابية؟',
 ['تحت البطاني','تحت الظهاري','داخل الغشاء','في المسراق فقط'],0,'الملامسة للدم تُثير الخلايا.'),

Q('patho12',1,'الـhumps تحت الظهارة تُرى بـ:',
 ['الميكروسكوب الإلكتروني','الضوئي','العيني','الأشعة'],0,'EM فقط.'),
Q('patho12',1,'نمط التألق في PSGN:',
 ['حبيبي IgG وC3','خطي IgG','سلبي','IgA فقط'],0,'Starry-sky granular.'),
Q('patho12',2,'أسطوانات كريات الدم الحمراء في الأنابيب تعني:',
 ['مصدراً كبيوياً للدم','عدوى مثانة','حصوة','ورم'],0,'RBC casts = glomerular.'),
Q('patho12',3,'الأهلة (crescents) تنتج من:',
 ['تكاثر خلايا بريتوانية ووحيدات','تليف كبيبي','ترسب دهون','تكاثر بكتيري'],0,'وضغط على الكبيبة ← RPGN.'),
Q('patho12',3,'نسبة شفاء الأطفال في PSGN:',
 ['50%','70%','95%','100%'],2,'95% يشفون.')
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

/* Renal pathology · Lecture 3 (pp. 1-5) - imported from his own JSON, one set of its own.
   Every field is carried through: source page, verbatim quote, difficulty,
   the explanation and the rationale for each distractor. */
const MCQ_PATHO_L3 = [
 {"id":"patho-7yir1i","t":"pathoL3","c":"L17","src":"Renal pathology · Lecture 3","page":3,"q":"At autopsy the kidneys are enlarged and soft with a pale cortex. The most likely lesion is:","o":["chronic glomerulonephritis","toxic tubular necrosis","acute pyelonephritis","chronic pyelonephritis"],"a":1,"e":"Two steps: the gross description matches the toxic tubular necrosis picture given in the lecture, enlarged and soft kidneys with a pale cortex. Chronic GN gives contracted firm kidneys, acute pyelonephritis gives enlarged congested kidneys with abscesses, and chronic pyelonephritis gives a reduced kidney with an adherent capsule and surface scars.","why":["Chronic GN gives contracted firm kidneys.","Correct: Two steps: the gross description matches the toxic tubular necrosis picture given in the lecture, enlarged and soft kidneys with a pale cortex. Chronic GN gives contracted firm kidneys, acute pyelonephritis gives enlarged congested kidneys with abscesses, and chronic pyelonephritis gives a reduced kidney with an adherent capsule and surface scars.","Acute pyelonephritis gives enlarged congested kidneys with abscesses.","Chronic pyelonephritis gives a shrunken kidney with surface scarring."],"diff":"hard","shape":"The lesion is:","cog":"application","fam":"gross picture to diagnosis","sweep":false,"quote":"enlarged and soft"},
 {"id":"patho-jlte9c","t":"pathoL3","c":"L18","src":"Renal pathology · Lecture 3","page":3,"q":"In acute tubular injury, anuria results from:","o":["crescent formation in the glomerular tuft","tubular obstruction with reabsorption of filtrate","obstruction of the renal pelvis by stones","loss of bladder muscle contraction and tone"],"a":1,"e":"The reference explains anuria by obstruction of the tubules with necrotic cells and by the return or reabsorption of glomerular filtrate through the damaged epithelium via the peritubular plexus. Crescents are a glomerular lesion, stones cause obstructive hydronephrosis, and bladder contraction is not the mechanism given.","why":["Crescents belong to proliferative glomerulonephritis.","Correct: The reference explains anuria by obstruction of the tubules with necrotic cells and by the return or reabsorption of glomerular filtrate through the damaged epithelium via the peritubular plexus. Crescents are a glomerular lesion, stones cause obstructive hydronephrosis, and bladder contraction is not the mechanism given.","Stones produce hydronephrosis, not this mechanism.","Bladder contraction is not the mechanism given."],"diff":"medium","shape":"Anuria results from:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"anuria"},
 {"id":"patho-12n84ke","t":"pathoL3","c":"L42","src":"Renal pathology · Lecture 3","page":5,"q":"A patient has progressive dilatation of the renal pelvis and calyces by retained urine with atrophy of the parenchyma. The diagnosis is:","o":["pyonephrosis","chronic pyelonephritis","hydronephrosis","acute tubular necrosis"],"a":2,"e":"Two steps: the definition given for hydronephrosis is progressive dilatation of the renal pelvis and calyces by retained urine with atrophy of the renal parenchyma, and this patient matches it. Pyonephrosis adds suppuration, chronic pyelonephritis is an inflammatory scarring disease, and acute tubular injury is tubular necrosis.","why":["Pyonephrosis adds suppuration to the dilatation.","Chronic pyelonephritis is inflammatory scarring.","Correct: Two steps: the definition given for hydronephrosis is progressive dilatation of the renal pelvis and calyces by retained urine with atrophy of the renal parenchyma, and this patient matches it. Pyonephrosis adds suppuration, chronic pyelonephritis is an inflammatory scarring disease, and acute tubular injury is tubular necrosis.","Acute tubular injury is tubular necrosis without dilatation."],"diff":"hard","shape":"The diagnosis is:","cog":"application","fam":"definition to diagnosis","sweep":false,"quote":"Progressive dilatation of the renal pelvis"},
 {"id":"patho-9jclaa","t":"pathoL3","c":"L23","src":"Renal pathology · Lecture 3","page":3,"q":"A patient with long-standing diabetes develops renal papillary necrosis. The lecture attributes this to:","o":["renal ischaemia in diabetes","ascending bacterial infection","toxic injury by myoglobin","obstruction at the ureteric orifice"],"a":0,"e":"Two steps: the lecture warned about papillary necrosis in diabetic patients, and the section in which it appears is the ischaemic form of tubular injury, where the underlying problem is renal ischaemia. Ascending infection produces pyelonephritis, myoglobin causes toxic injury, and orifice obstruction produces hydronephrosis.","why":["Correct: Two steps: the lecture warned about papillary necrosis in diabetic patients, and the section in which it appears is the ischaemic form of tubular injury, where the underlying problem is renal ischaemia. Ascending infection produces pyelonephritis, myoglobin causes toxic injury, and orifice obstruction produces hydronephrosis.","Ascending infection produces pyelonephritis, not papillary necrosis here.","Myoglobin causes toxic tubular necrosis.","Orifice obstruction produces hydronephrosis."],"diff":"hard","shape":"It is attributed to:","cog":"application","fam":"finding to mechanism","sweep":false,"quote":"papillary necrosis"},
 {"id":"patho-1rdvrje","t":"pathoL3","c":"L27","src":"Renal pathology · Lecture 3","page":3,"q":"Urinary obstruction predisposes to pyelonephritis because it produces:","o":["glomerular sclerosis","urinary stasis","papillary necrosis","renal artery stenosis"],"a":1,"e":"The lecture listed any obstruction causing urinary stasis, such as stones, fibrosis or stricture, tumour, enlarged prostate or congenital malformation, among the predisposing factors. Glomerular sclerosis, papillary necrosis and arterial stenosis are not the mechanism given for infection.","why":["Sclerosis is a chronic glomerular change.","Correct: The lecture listed any obstruction causing urinary stasis, such as stones, fibrosis or stricture, tumour, enlarged prostate or congenital malformation, among the predisposing factors. Glomerular sclerosis, papillary necrosis and arterial stenosis are not the mechanism given for infection.","Papillary necrosis is described in diabetes and ischaemia.","Arterial stenosis is not the mechanism given."],"diff":"medium","shape":"It produces:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"obstruction"},
 {"id":"patho-s3wxs9","t":"pathoL3","c":"L36","src":"Renal pathology · Lecture 3","page":4,"q":"The main effects of chronic pyelonephritis are:","o":["nephrotic syndrome and recurrent haematuria","pyonephrosis with perinephric spread","hydronephrosis with hydroureter formation","secondary hypertension and chronic renal failure"],"a":3,"e":"The reference gives secondary hypertension and chronic renal failure as the main effects. Nephrotic syndrome and haematuria are SLE presentations, pyonephrosis and perinephritis are complications of suppuration rather than the effects of chronic pyelonephritis itself, and hydronephrosis with hydroureter is obstructive disease.","why":["Nephrotic syndrome and haematuria are SLE presentations.","Pyonephrosis and perinephritis are suppurative complications.","Hydronephrosis and hydroureter are obstructive changes.","Correct: The reference gives secondary hypertension and chronic renal failure as the main effects. Nephrotic syndrome and haematuria are SLE presentations, pyonephrosis and perinephritis are complications of suppuration rather than the effects of chronic pyelonephritis itself, and hydronephrosis with hydroureter is obstructive disease."],"diff":"medium","shape":"The main effects are:","cog":"understanding","fam":"complications","sweep":false,"quote":"secondary hypertension"},
 {"id":"patho-1en61d","t":"pathoL3","c":"L40","src":"Renal pathology · Lecture 3","page":4,"q":"In pyonephrosis the mucosa of the dilated pelvis and calyces is:","o":["congested, ulcerated, with walls thickened by fibrosis","pale and normal, with thin fibrotic walls","replaced by stratified squamous epithelium","dilated and filled with clear fluid only, without pus"],"a":0,"e":"Two steps: the suppurative obstruction leads to retention of pus, and the reference describes the pelvis and calyces as dilated and full of pus with congested ulcerated mucosa and walls thickened by fibrosis. A pale normal mucosa belongs to no lesion described here, squamous change is a bladder finding, and clear fluid alone describes advanced hydronephrosis without suppuration.","why":["Correct: Two steps: the suppurative obstruction leads to retention of pus, and the reference describes the pelvis and calyces as dilated and full of pus with congested ulcerated mucosa and walls thickened by fibrosis. A pale normal mucosa belongs to no lesion described here, squamous change is a bladder finding, and clear fluid alone describes advanced hydronephrosis without suppuration.","A pale normal mucosa is not the pyonephrosis picture.","Squamous change is described in the bladder, not the pelvis.","Clear fluid without pus is advanced hydronephrosis."],"diff":"hard","shape":"The mucosa is:","cog":"application","fam":"finding to description","sweep":false,"quote":"congested and ulcerated"},
 {"id":"patho-x140ts","t":"pathoL3","c":"L1","src":"Renal pathology · Lecture 3","page":1,"q":"Class IV lupus nephritis is best described as:","o":["diffuse proliferative GN","focal proliferative GN","membranous glomerulonephritis","advanced sclerosing GN","mesangial proliferation only"],"a":0,"e":"The table gives class IV as diffuse proliferative GN, and the lecture added that it is the most aggressive class and is also called active lupus nephritis. Focal proliferative is class III, membranous is class V, and advanced sclerosing is class VI.","why":["Correct: The table gives class IV as diffuse proliferative GN, and the lecture added that it is the most aggressive class and is also called active lupus nephritis. Focal proliferative is class III, membranous is class V, and advanced sclerosing is class VI.","Focal proliferative GN is class III.","Membranous GN is class V.","Advanced sclerosing GN is class VI.","Class II is mesangial proliferation."],"diff":"easy","shape":"Class IV is:","cog":"recall","fam":"classification","sweep":false,"quote":"Class IV"},
 {"id":"patho-1pebkae","t":"pathoL3","c":"L4","src":"Renal pathology · Lecture 3","page":1,"q":"The terms global and segmental describe:","o":["how many glomeruli are affected","how much of a single glomerulus is affected","the type of cells proliferating","the degree of tubular atrophy"],"a":1,"e":"The lecture used global when the lesion involves the whole glomerulus and segmental when it involves part of the glomerular tuft, so both describe the extent within one glomerulus. How many glomeruli are affected is described by focal and diffuse.","why":["Focal and diffuse describe how many glomeruli are affected.","Correct: The lecture used global when the lesion involves the whole glomerulus and segmental when it involves part of the glomerular tuft, so both describe the extent within one glomerulus. How many glomeruli are affected is described by focal and diffuse.","The cell type is not what these two terms describe.","Tubular atrophy is described separately."],"diff":"medium","shape":"These terms describe:","cog":"understanding","fam":"terminology","sweep":false,"quote":"global"},
 {"id":"patho-1aznm5u","t":"pathoL3","c":"L1c","src":"Renal pathology · Lecture 3","page":1,"q":"Class I lupus nephritis is described as:","o":["mesangial proliferation only","focal proliferative change","membranous change only","advanced sclerosing change","minimal mesangial, light-negative"],"a":4,"e":"The table gives class I as minimal mesangial, light-negative. Mesangial proliferation is class II, focal proliferative is class III and membranous is class V.","why":["Mesangial proliferation is class II.","Focal proliferative GN is class III.","Membranous GN is class V.","Advanced sclerosing GN is class VI.","Correct: The table gives class I as minimal mesangial, light-negative. Mesangial proliferation is class II, focal proliferative is class III and membranous is class V."],"diff":"easy","shape":"Class I is:","cog":"recall","fam":"classification","sweep":false,"quote":"Light-negative (minimal"},
 {"id":"patho-1cxa09y","t":"pathoL3","c":"L14a","src":"Renal pathology · Lecture 3","page":2,"q":"Which of the following is an exogenous cause of toxic tubular necrosis?","o":["Myoglobin","Haemoglobin","Radiocontrast dye","Immunoglobulin light chains"],"a":2,"e":"The lecture named drugs, radiocontrast dye and heavy metals as exogenous agents, and myoglobin and haemoglobin as the main endogenous examples. The reference adds immunoglobulin light chains and bile or bilirubin to the endogenous list.","why":["Myoglobin is an endogenous agent.","Haemoglobin is an endogenous agent.","Correct: The lecture named drugs, radiocontrast dye and heavy metals as exogenous agents, and myoglobin and haemoglobin as the main endogenous examples. The reference adds immunoglobulin light chains and bile or bilirubin to the endogenous list.","Light chains are endogenous agents."],"diff":"easy","shape":"Which is exogenous:","cog":"recall","fam":"classification of causes","sweep":false,"quote":"radiocontrast dye"},
 {"id":"patho-eufk1r","t":"pathoL3","c":"L31","src":"Renal pathology · Lecture 3","page":4,"q":"A patient has fever, rigors, renal tenderness, frequency, dysuria and pyuria. The expected renal lesion is:","o":["acute tubular necrosis","chronic glomerulonephritis","acute pyelonephritis","pyonephrosis"],"a":2,"e":"Two steps: fever with rigors, renal tenderness and pyuria indicate urinary infection, and this is the clinical picture the reference gives for acute pyelonephritis. Acute tubular injury presents with oliguria after a toxic or ischaemic insult, chronic GN is a glomerular end-stage disease, and pyonephrosis adds obstruction with a pus-filled dilated pelvis.","why":["Acute tubular injury presents with oliguria after a toxic or ischaemic insult.","Chronic GN is a glomerular disease.","Correct: Two steps: fever with rigors, renal tenderness and pyuria indicate urinary infection, and this is the clinical picture the reference gives for acute pyelonephritis. Acute tubular injury presents with oliguria after a toxic or ischaemic insult, chronic GN is a glomerular end-stage disease, and pyonephrosis adds obstruction with a pus-filled dilated pelvis.","Pyonephrosis requires obstruction with a dilated pus-filled pelvis."],"diff":"hard","shape":"The lesion is:","cog":"application","fam":"clinical picture to lesion","sweep":false,"quote":"pyuria"},
 {"id":"patho-1hv7fnu","t":"pathoL3","c":"L8","src":"Renal pathology · Lecture 3","page":1,"q":"The peri-pelvic fat appears increased in chronic glomerulonephritis because:","o":["the kidney itself has shrunk","fat has proliferated in the sinus","the renal sinus is oedematous","the pelvis is dilated"],"a":0,"e":"The lecture explained that the fat has not actually increased: the kidney became smaller, so the fat around it looks more prominent. Fat proliferation, sinus oedema and pelvic dilatation are not the explanation given.","why":["Correct: The lecture explained that the fat has not actually increased: the kidney became smaller, so the fat around it looks more prominent. Fat proliferation, sinus oedema and pelvic dilatation are not the explanation given.","The source states the fat has not actually increased.","Sinus oedema is not described.","Pelvic dilatation belongs to hydronephrosis."],"diff":"medium","shape":"It appears increased because:","cog":"understanding","fam":"apparent versus real change","sweep":false,"quote":"peri-pelvic fat"},
 {"id":"patho-1ebjtwt","t":"pathoL3","c":"L41","src":"Renal pathology · Lecture 3","page":4,"q":"Spread of infection from the kidney into the surrounding perinephric tissue produces:","o":["pyonephrosis","hydronephrosis","papillary necrosis","perinephritis"],"a":3,"e":"The reference states that infection may spread directly from the kidney to the surrounding tissue and produce perinephritis, after which healing with fibrosis may fix the kidney to the surrounding structures. Pyonephrosis is suppurative dilatation of the pelvis, hydronephrosis is dilatation by retained urine, and papillary necrosis is an ischaemic lesion described in diabetes.","why":["Pyonephrosis is suppurative dilatation of the pelvis.","Hydronephrosis is dilatation by retained urine.","Papillary necrosis is an ischaemic lesion.","Correct: The reference states that infection may spread directly from the kidney to the surrounding tissue and produce perinephritis, after which healing with fibrosis may fix the kidney to the surrounding structures. Pyonephrosis is suppurative dilatation of the pelvis, hydronephrosis is dilatation by retained urine, and papillary necrosis is an ischaemic lesion described in diabetes."],"diff":"easy","shape":"This produces:","cog":"recall","fam":"complications","sweep":false,"quote":"perinephritis"},
 {"id":"patho-19qsgd","t":"pathoL3","c":"L14","src":"Renal pathology · Lecture 3","page":2,"q":"A worker exposed to arsenic at his factory develops acute renal failure with necrosis of the proximal tubular epithelium. This lesion is classified as:","o":["ischaemic tubular necrosis","acute pyelonephritis","chronic glomerulonephritis","toxic tubular necrosis"],"a":3,"e":"Two steps: arsenic is named as an exogenous toxic agent, and toxic injury produces extensive necrosis of the tubular epithelium, most marked in the proximal tubule. Ischaemic necrosis follows reduced blood flow, pyelonephritis is bacterial interstitial inflammation, and chronic GN is a glomerular end-stage lesion.","why":["Ischaemic necrosis follows reduced renal blood flow.","Pyelonephritis is bacterial interstitial inflammation.","Chronic GN is a glomerular lesion.","Correct: Two steps: arsenic is named as an exogenous toxic agent, and toxic injury produces extensive necrosis of the tubular epithelium, most marked in the proximal tubule. Ischaemic necrosis follows reduced blood flow, pyelonephritis is bacterial interstitial inflammation, and chronic GN is a glomerular end-stage lesion."],"diff":"hard","shape":"This lesion is:","cog":"application","fam":"cause to lesion","sweep":false,"quote":"arsenic"},
 {"id":"patho-uofqlc","t":"pathoL3","c":"L6","src":"Renal pathology · Lecture 3","page":1,"q":"On electron microscopy of diffuse proliferative lupus nephritis, the deposits are found:","o":["in subepithelial positions only","in subendothelial and mesangial positions","within the tubular basement membrane","inside the epithelial crescents"],"a":1,"e":"The reference states that electron microscopy shows large subendothelial and mesangial electron-dense deposits. Subepithelial deposits only, tubular basement membrane deposits and deposits inside crescents are not what the source describes for this lesion.","why":["The source gives subendothelial and mesangial deposits, not subepithelial only.","Correct: The reference states that electron microscopy shows large subendothelial and mesangial electron-dense deposits. Subepithelial deposits only, tubular basement membrane deposits and deposits inside crescents are not what the source describes for this lesion.","Tubular basement membrane deposits are not described here.","Crescents are cellular, not the site of the described deposits."],"diff":"medium","shape":"The deposits are:","cog":"understanding","fam":"microscopic findings","sweep":false,"quote":"large subendothelial and mesangial electron-dense deposits"},
 {"id":"patho-2ckdkk","t":"pathoL3","c":"L49","src":"Renal pathology · Lecture 3","page":5,"q":"In advanced hydronephrosis the kidney is converted into:","o":["a small contracted kidney with an adherent capsule","an enlarged soft kidney with a pale cortex","a thin-walled multilocular sac containing clear fluid","a kidney destroyed by suppuration and filled with pus"],"a":2,"e":"The reference states that with progression the kidney becomes a thin-walled multilocular sac containing clear watery fluid. A contracted kidney with an adherent capsule is chronic glomerulonephritis, an enlarged soft kidney with a pale cortex is toxic tubular necrosis, and destruction by suppuration describes pyonephrosis.","why":["A contracted kidney with an adherent capsule is chronic GN.","An enlarged soft kidney with a pale cortex is toxic tubular necrosis.","Correct: The reference states that with progression the kidney becomes a thin-walled multilocular sac containing clear watery fluid. A contracted kidney with an adherent capsule is chronic glomerulonephritis, an enlarged soft kidney with a pale cortex is toxic tubular necrosis, and destruction by suppuration describes pyonephrosis.","Destruction by suppuration describes pyonephrosis."],"diff":"easy","shape":"The kidney becomes:","cog":"recall","fam":"gross pathology","sweep":false,"quote":"thin-walled multilocular sac"},
 {"id":"patho-21i7vx","t":"pathoL3","c":"L33","src":"Renal pathology · Lecture 3","page":4,"q":"Chronic pyelonephritis produces a small kidney because:","o":["the pelvis dilates and compresses the cortex","glomeruli undergo compensatory hypertrophy","chronic inflammation and fibrosis cause scarring","fat progressively replaces the cortex"],"a":2,"e":"The lecture explained that in chronic pyelonephritis the essential changes are chronic inflammation and fibrosis, which is why the kidney shrinks and shows scarring. Pelvic dilatation with compression is hydronephrosis, compensatory hypertrophy enlarges rather than shrinks tissue, and fat replacement is not the mechanism given.","why":["Dilatation with compression describes hydronephrosis.","Compensatory hypertrophy does not shrink the kidney.","Correct: The lecture explained that in chronic pyelonephritis the essential changes are chronic inflammation and fibrosis, which is why the kidney shrinks and shows scarring. Pelvic dilatation with compression is hydronephrosis, compensatory hypertrophy enlarges rather than shrinks tissue, and fat replacement is not the mechanism given.","Fat replacement is not the mechanism given."],"diff":"medium","shape":"It shrinks because:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"fibrosis"},
 {"id":"patho-1emrh6u","t":"pathoL3","c":"L7","src":"Renal pathology · Lecture 3","page":1,"q":"Chronic glomerulonephritis is best described as:","o":["a primary disease of the renal tubules","a bacterial inflammation of the interstitium","a complication of urinary obstruction","the end stage of various glomerulonephritides","a congenital malformation of the collecting system"],"a":3,"e":"The lecture introduced chronic GN as the end stage of various forms of glomerulonephritis. Tubular disease, bacterial interstitial inflammation and obstruction describe acute tubular injury, pyelonephritis and hydronephrosis respectively.","why":["Tubular disease describes acute tubular injury.","Bacterial interstitial inflammation describes pyelonephritis.","Obstruction leads to hydronephrosis.","Correct: The lecture introduced chronic GN as the end stage of various forms of glomerulonephritis. Tubular disease, bacterial interstitial inflammation and obstruction describe acute tubular injury, pyelonephritis and hydronephrosis respectively.","Congenital malformation causes hydronephrosis, not chronic GN."],"diff":"easy","shape":"X is:","cog":"recall","fam":"definition","sweep":false,"quote":"Chronic Glomerulonephritis"},
 {"id":"patho-1psux8c","t":"pathoL3","c":"L16","src":"Renal pathology · Lecture 3","page":2,"q":"The proximal tubules are the part most affected in toxic injury because they:","o":["receive the filtrate first after the glomerulus","have the richest blood supply of any segment","cannot regenerate after injury at all","lie closest to the renal medulla and papilla"],"a":0,"e":"The lecture explained that the proximal tubule is the first part of the tubule to receive the filtrate after the glomerulus, so it meets the toxic agent first, and extensive necrosis of its epithelium follows. Blood supply, absence of regeneration and position relative to the medulla are not the explanation given.","why":["Correct: The lecture explained that the proximal tubule is the first part of the tubule to receive the filtrate after the glomerulus, so it meets the toxic agent first, and extensive necrosis of its epithelium follows. Blood supply, absence of regeneration and position relative to the medulla are not the explanation given.","The explanation given is exposure to the filtrate, not blood supply.","The source discusses regeneration separately and does not say it is impossible.","Position near the medulla is not the reason given."],"diff":"medium","shape":"They are most affected because:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"هي أكتر جزء بيتأثر"},
 {"id":"patho-11p3226","t":"pathoL3","c":"L13","src":"Renal pathology · Lecture 3","page":2,"q":"Acute tubular injury is described in the reference as the most common cause of:","o":["chronic renal failure","nephrotic syndrome","secondary hypertension","Acute pyelonephritis","acute renal failure"],"a":4,"e":"The reference states that acute tubular injury is the most common cause of acute renal failure, also called acute kidney injury. Chronic renal failure follows chronic glomerulonephritis and chronic pyelonephritis, and nephrotic syndrome and secondary hypertension are not the association given.","why":["Chronic renal failure follows chronic glomerulonephritis and chronic pyelonephritis.","Nephrotic syndrome is not the association given.","Secondary hypertension is a complication of chronic pyelonephritis and hydronephrosis.","Acute pyelonephritis is an infection, not the outcome named here.","Correct: The reference states that acute tubular injury is the most common cause of acute renal failure, also called acute kidney injury. Chronic renal failure follows chronic glomerulonephritis and chronic pyelonephritis, and nephrotic syndrome and secondary hypertension are not the association given."],"diff":"easy","shape":"The most common cause of:","cog":"recall","fam":"epidemiology","sweep":false,"quote":"أكتر سبب شائع"},
 {"id":"patho-15gv6sz","t":"pathoL3","c":"L18","src":"Renal pathology · Lecture 3","page":3,"q":"A patient with acute tubular injury has oliguria. The expected laboratory change is:","o":["low blood urea with high creatinine only","normal urea with proteinuria","raised blood urea and creatinine","low potassium with alkalosis"],"a":2,"e":"Two steps: oliguria or anuria in acute tubular injury reduces excretion, and the reference states that this raises blood urea and creatinine and may lead to acute renal failure. The source does not describe low urea with high creatinine, normal urea with proteinuria, or low potassium; it describes potassium retention and hyperkalaemia.","why":["The reference gives a rise in both urea and creatinine.","Normal urea with proteinuria is not the pattern described.","Correct: Two steps: oliguria or anuria in acute tubular injury reduces excretion, and the reference states that this raises blood urea and creatinine and may lead to acute renal failure. The source does not describe low urea with high creatinine, normal urea with proteinuria, or low potassium; it describes potassium retention and hyperkalaemia.","Potassium is retained, not lowered."],"diff":"hard","shape":"The expected change is:","cog":"application","fam":"finding to laboratory result","sweep":false,"quote":"blood urea"},
 {"id":"patho-1vjnbgs","t":"pathoL3","c":"L4","src":"Renal pathology · Lecture 3","page":1,"q":"In the classification of lupus nephritis, focal involvement means that:","o":["more than 50% of glomeruli are affected","the whole glomerulus is affected","the basement membrane alone is affected","less than 50% of glomeruli are affected"],"a":3,"e":"The lecture defined focal as involvement of less than 50% of glomeruli and diffuse as involvement of more than 50%. Global and segmental describe how much of a single glomerulus is affected, and the basement membrane is the target in the membranous class.","why":["More than 50% of glomeruli defines diffuse involvement.","The whole glomerulus being affected is the meaning of global.","Basement membrane involvement describes the membranous class.","Correct: The lecture defined focal as involvement of less than 50% of glomeruli and diffuse as involvement of more than 50%. Global and segmental describe how much of a single glomerulus is affected, and the basement membrane is the target in the membranous class."],"diff":"easy","shape":"Focal means:","cog":"recall","fam":"terminology","sweep":false,"quote":"focal"},
 {"id":"patho-zseli4","t":"pathoL3","c":"L21","src":"Renal pathology · Lecture 3","page":3,"q":"A patient receives an incompatible blood transfusion and develops acute renal failure. The mechanism is:","o":["renal ischaemia causing tubular necrosis","direct toxic injury by light chains","bacterial interstitial inflammation","glomerular crescent formation"],"a":0,"e":"Two steps: incompatible transfusion is listed among the causes of ischaemic tubular necrosis, and the mechanism in that group is reduced renal blood flow producing ischaemic damage. Light chains act as an endogenous toxin, bacteria cause pyelonephritis, and crescents are a proliferative glomerular lesion.","why":["Correct: Two steps: incompatible transfusion is listed among the causes of ischaemic tubular necrosis, and the mechanism in that group is reduced renal blood flow producing ischaemic damage. Light chains act as an endogenous toxin, bacteria cause pyelonephritis, and crescents are a proliferative glomerular lesion.","Light chains are an endogenous toxic agent.","Bacteria cause pyelonephritis.","Crescents belong to proliferative glomerulonephritis."],"diff":"hard","shape":"The mechanism is:","cog":"application","fam":"cause to mechanism","sweep":false,"quote":"incompatible blood transfusion"},
 {"id":"patho-efjx5w","t":"pathoL3","c":"L38","src":"Renal pathology · Lecture 3","page":4,"q":"A renal biopsy report describes fibrosis and scarring together with abscesses and acute inflammatory activity. This indicates:","o":["chronic pyelonephritis alone","acute pyelonephritis alone","pyonephrosis with obstruction","acute on top of chronic pyelonephritis"],"a":3,"e":"Two steps: fibrosis and scarring are the chronic features, and abscesses with acute inflammatory activity are the acute features, so the report describes acute disease on top of chronic, which the lecture called active chronic pyelonephritis. Either feature alone would not explain both, and pyonephrosis requires a dilated pus-filled pelvis due to obstruction.","why":["Chronic disease alone would not show abscesses and acute activity.","Acute disease alone would not show fibrosis and scarring.","Pyonephrosis requires obstruction with a dilated pelvis.","Correct: Two steps: fibrosis and scarring are the chronic features, and abscesses with acute inflammatory activity are the acute features, so the report describes acute disease on top of chronic, which the lecture called active chronic pyelonephritis. Either feature alone would not explain both, and pyonephrosis requires a dilated pus-filled pelvis due to obstruction."],"diff":"hard","shape":"This indicates:","cog":"application","fam":"report to diagnosis","sweep":false,"quote":"active chronic"},
 {"id":"patho-jjb6ml","t":"pathoL3","c":"L47","src":"Renal pathology · Lecture 3","page":5,"q":"The bladder wall in long-standing outlet obstruction shows:","o":["atrophy followed by dense fibrosis","squamous metaplasia followed by carcinoma","hypertrophy then dilatation, with trabeculation","necrosis followed by calcification of the wall"],"a":2,"e":"Two steps: obstruction raises the pressure the bladder must work against, so the wall first hypertrophies and then dilates, and the reference describes trabeculation and small diverticulae as a result. Atrophy with fibrosis, metaplasia with carcinoma and necrosis with calcification are not the described sequence for obstruction.","why":["Atrophy with fibrosis is not the obstructive sequence.","Squamous metaplasia with carcinoma belongs to chronic schistosomiasis.","Correct: Two steps: obstruction raises the pressure the bladder must work against, so the wall first hypertrophies and then dilates, and the reference describes trabeculation and small diverticulae as a result. Atrophy with fibrosis, metaplasia with carcinoma and necrosis with calcification are not the described sequence for obstruction.","Necrosis with calcification is not described."],"diff":"hard","shape":"The wall shows:","cog":"application","fam":"cause to change","sweep":false,"quote":"trabeculation"},
 {"id":"patho-vqgnzj","t":"pathoL3","c":"L39","src":"Renal pathology · Lecture 3","page":4,"q":"A kidney shows chronic suppurative pyelonephritis with marked dilatation of the pelvis secondary to obstruction. The correct term is:","o":["pyonephrosis","hydronephrosis","chronic pyelonephritis","perinephritis","Acute tubular necrosis"],"a":0,"e":"Two steps: chronic suppuration plus obstruction with a markedly dilated pelvis is the definition the lecture repeated for pyonephrosis. Hydronephrosis is dilatation by retained urine without the suppuration, chronic pyelonephritis alone does not carry the marked pelvic dilatation from obstruction, and perinephritis is spread of infection to the surrounding tissue.","why":["Correct: Two steps: chronic suppuration plus obstruction with a markedly dilated pelvis is the definition the lecture repeated for pyonephrosis. Hydronephrosis is dilatation by retained urine without the suppuration, chronic pyelonephritis alone does not carry the marked pelvic dilatation from obstruction, and perinephritis is spread of infection to the surrounding tissue.","Hydronephrosis is dilatation by retained urine without suppuration.","Chronic pyelonephritis alone does not include obstruction with marked dilatation.","Perinephritis is spread to surrounding tissue.","Acute tubular necrosis is tubular injury, not suppurative dilatation."],"diff":"hard","shape":"The term is:","cog":"application","fam":"definition from findings","sweep":false,"quote":"Chronic suppurative pyelonephritis"},
 {"id":"patho-xh6hih","t":"pathoL3","c":"L43","src":"Renal pathology · Lecture 3","page":5,"q":"A pregnant woman develops obstruction of the ureter at the pelvic brim. The mechanism is:","o":["a stone within the ureteric lumen","post-inflammatory stricture","pressure from outside the ureter","fibrosis of the ureteric orifice"],"a":2,"e":"Two steps: the table lists external pressure from a gravid uterus or a pelvic tumour among ureteric causes, and the reference adds that the enlarged pregnant uterus presses on the ureters at the pelvic brim. A luminal stone, a stricture and orifice fibrosis are separate ureteric and bladder causes.","why":["A luminal stone is a separate ureteric cause.","A post-inflammatory stricture is a separate cause.","Correct: Two steps: the table lists external pressure from a gravid uterus or a pelvic tumour among ureteric causes, and the reference adds that the enlarged pregnant uterus presses on the ureters at the pelvic brim. A luminal stone, a stricture and orifice fibrosis are separate ureteric and bladder causes.","Orifice fibrosis acts at the bladder level."],"diff":"hard","shape":"The mechanism is:","cog":"application","fam":"cause to mechanism","sweep":false,"quote":"gravid uterus"},
 {"id":"patho-jxf5y","t":"pathoL3","c":"L14c","src":"Renal pathology · Lecture 3","page":2,"q":"Bile or bilirubin and immunoglobulin light chains are classified in the reference as:","o":["exogenous toxic agents","ischaemic causes","endogenous toxic agents","obstructive causes"],"a":2,"e":"The reference adds light chains and bile or bilirubin to the endogenous agents, alongside myoglobin and haemoglobin. They are not external substances, not ischaemic causes and not obstructive causes.","why":["They are produced within the body, so they are not exogenous.","They act as toxins, not through ischaemia.","Correct: The reference adds light chains and bile or bilirubin to the endogenous agents, alongside myoglobin and haemoglobin. They are not external substances, not ischaemic causes and not obstructive causes.","They do not act by obstruction."],"diff":"medium","shape":"They are classified as:","cog":"understanding","fam":"classification","sweep":false,"quote":"immunoglobulin light chains"},
 {"id":"patho-1rysyi9","t":"pathoL3","c":"L48","src":"Renal pathology · Lecture 3","page":5,"q":"A ureter that becomes wide, elongated and tortuous after obstruction is called:","o":["hydronephrosis","hydroureter","pyonephrosis","perinephritis","Vesicoureteric reflux"],"a":1,"e":"Two steps: obstruction dilates the ureter after a phase of hypertrophy, and this dilatation with elongation and tortuosity is named hydroureter. Hydronephrosis is the renal pelvic and calyceal dilatation, pyonephrosis adds suppuration, and perinephritis is spread of infection around the kidney.","why":["Hydronephrosis is dilatation of pelvis and calyces.","Correct: Two steps: obstruction dilates the ureter after a phase of hypertrophy, and this dilatation with elongation and tortuosity is named hydroureter. Hydronephrosis is the renal pelvic and calyceal dilatation, pyonephrosis adds suppuration, and perinephritis is spread of infection around the kidney.","Pyonephrosis is suppurative dilatation of the pelvis.","Perinephritis is infection around the kidney.","Reflux is backward flow, not dilatation."],"diff":"hard","shape":"This is called:","cog":"application","fam":"definition from findings","sweep":false,"quote":"hydroureter"},
 {"id":"patho-z3x6zf","t":"pathoL3","c":"L11","src":"Renal pathology · Lecture 3","page":2,"q":"The prognosis of chronic glomerulonephritis depends mainly on:","o":["the patient's age at the time of diagnosis","how much functioning renal tissue remains","the degree of proteinuria at presentation","whether the renal capsule is adherent"],"a":1,"e":"The lecture stated that prognosis is not a fixed figure: it depends on how much renal tissue still works, whether compensation is good, and whether the lesion is focal or diffuse. Age, proteinuria and capsular adherence are not the factors given.","why":["Age is not the factor given.","Correct: The lecture stated that prognosis is not a fixed figure: it depends on how much renal tissue still works, whether compensation is good, and whether the lesion is focal or diffuse. Age, proteinuria and capsular adherence are not the factors given.","Proteinuria is not the factor given.","Capsular adherence is a gross finding, not a prognostic factor here."],"diff":"medium","shape":"Prognosis depends on:","cog":"understanding","fam":"prognostic factors","sweep":false,"quote":"prognosis"},
 {"id":"patho-1rs1xim","t":"pathoL3","c":"L34","src":"Renal pathology · Lecture 3","page":4,"q":"The irregular depressions on the surface of a kidney with chronic pyelonephritis are caused by:","o":["multiple small cortical abscesses","dilatation of the renal calyces","thickening of the capsule alone, without scarring","cortical scarring that retracts unevenly"],"a":3,"e":"The lecture explained that fibrosis does not contract the surface evenly, producing irregularity and scars. Small abscesses are the acute lesion, calyceal dilatation affects the pelvis and calyces rather than the surface, and capsular thickening alone does not create depressions.","why":["Abscesses belong to the acute phase.","Calyceal dilatation is an internal change.","Capsular thickening alone does not produce depressions.","Correct: The lecture explained that fibrosis does not contract the surface evenly, producing irregularity and scars. Small abscesses are the acute lesion, calyceal dilatation affects the pelvis and calyces rather than the surface, and capsular thickening alone does not create depressions."],"diff":"medium","shape":"They are caused by:","cog":"understanding","fam":"mechanism of gross change","sweep":false,"quote":"irregular depressions"},
 {"id":"patho-1710h6e","t":"pathoL3","c":"L8","src":"Renal pathology · Lecture 3","page":1,"q":"The gross appearance of the kidneys in chronic glomerulonephritis is:","o":["enlarged and soft, with a pale cortex","enlarged and congested with tiny abscesses","a thin-walled sac filled with clear fluid","unilaterally enlarged with a dilated pelvis","symmetrically contracted and firm, capsule adherent"],"a":4,"e":"The reference describes both kidneys as symmetrically contracted and firm, with a capsule that is adherent and not easily stripped because of fibrosis. Enlarged soft kidneys with a pale cortex are seen in toxic tubular necrosis, enlarged congested kidneys with abscesses in acute pyelonephritis, and a thin-walled sac in advanced hydronephrosis.","why":["Enlarged soft kidneys with a pale cortex are the toxic tubular necrosis picture.","Enlarged congested kidneys with abscesses are acute pyelonephritis.","A thin-walled fluid-filled sac is advanced hydronephrosis.","A unilateral enlarged kidney with a dilated pelvis suggests obstruction.","Correct: The reference describes both kidneys as symmetrically contracted and firm, with a capsule that is adherent and not easily stripped because of fibrosis. Enlarged soft kidneys with a pale cortex are seen in toxic tubular necrosis, enlarged congested kidneys with abscesses in acute pyelonephritis, and a thin-walled sac in advanced hydronephrosis."],"diff":"easy","shape":"The kidneys are:","cog":"recall","fam":"gross pathology","sweep":false,"quote":"symmetrically contracted and firm"},
 {"id":"patho-1xzolh5","t":"pathoL3","c":"L9","src":"Renal pathology · Lecture 3","page":2,"q":"Tubules attached to fibrosed glomeruli are atrophic, while tubules attached to functioning glomeruli show:","o":["compensatory hypertrophy and dilatation","necrosis with leucocytic casts in the lumen","squamous metaplasia of the epithelium","hyaline arteriolosclerosis of the vessels"],"a":0,"e":"The reference states that tubules connected to fibrosed glomeruli become atrophic, while those connected to functioning glomeruli may show hypertrophy, dilatation, cyst formation and hyaline or granular casts, as compensation for lost function. Necrosis with leucocytic casts is acute pyelonephritis, metaplasia is not described in tubules, and hyaline arteriolosclerosis is not the change named.","why":["Correct: The reference states that tubules connected to fibrosed glomeruli become atrophic, while those connected to functioning glomeruli may show hypertrophy, dilatation, cyst formation and hyaline or granular casts, as compensation for lost function. Necrosis with leucocytic casts is acute pyelonephritis, metaplasia is not described in tubules, and hyaline arteriolosclerosis is not the change named.","Necrosis with leucocytic casts belongs to acute pyelonephritis.","Squamous metaplasia is described in the bladder, not in tubules.","Arteriolosclerosis is not the tubular change described."],"diff":"medium","shape":"They show:","cog":"understanding","fam":"compensatory change","sweep":false,"quote":"compensatory hypertrophy"},
 {"id":"patho-1o5gjap","t":"pathoL3","c":"L24","src":"Renal pathology · Lecture 3","page":3,"q":"Pyelonephritis differs from glomerulonephritis in that its inflammation is primarily:","o":["glomerular, sparing the interstitium","confined to the renal capsule and fat","confined to the renal tubules only","interstitial, involving pelvis, medulla, cortex"],"a":3,"e":"The reference defines pyelonephritis as bacterial inflammation of the renal interstitial tissue involving the pelvis, medulla and cortex, and the lecture stressed that the infection is not primarily glomerular. Sparing the interstitium, capsular confinement and purely tubular involvement are the opposite of that definition.","why":["The lecture stressed that the lesion is not primarily glomerular.","The capsule is not the site of the inflammation.","The interstitium is involved, not the tubules alone.","Correct: The reference defines pyelonephritis as bacterial inflammation of the renal interstitial tissue involving the pelvis, medulla and cortex, and the lecture stressed that the infection is not primarily glomerular. Sparing the interstitium, capsular confinement and purely tubular involvement are the opposite of that definition."],"diff":"medium","shape":"The inflammation is:","cog":"understanding","fam":"contrast of diseases","sweep":false,"quote":"renal interstitial tissue"},
 {"id":"patho-1wi6jkp","t":"pathoL3","c":"L27","src":"Renal pathology · Lecture 3","page":3,"q":"Females are more prone to pyelonephritis because of the:","o":["long narrow urethra","small bladder capacity","thick-walled ureter","Longer ureter","short wide urethra"],"a":4,"e":"The lecture marked the short wide urethra as the reason females are more susceptible. A long narrow urethra, small bladder capacity and a thick ureter are not the explanation given.","why":["A long narrow urethra would offer more resistance, not less.","Bladder capacity is not the factor given.","Ureteric thickness is not the factor given.","A longer ureter is not the factor given.","Correct: The lecture marked the short wide urethra as the reason females are more susceptible. A long narrow urethra, small bladder capacity and a thick ureter are not the explanation given."],"diff":"easy","shape":"The reason is the:","cog":"recall","fam":"predisposing factors","sweep":false,"quote":"short wide urethra"},
 {"id":"patho-s73ttn","t":"pathoL3","c":"L45","src":"Renal pathology · Lecture 3","page":5,"q":"Weak contraction of the bladder muscle may lead to vesicoureteric reflux, which means that urine:","o":["is retained within the bladder only","passes back from bladder to ureter and kidney","flows from kidney to bladder faster than normal","leaks out into the perinephric fat"],"a":1,"e":"The lecture linked weak bladder muscle contraction to vesicoureteric reflux, in which urine returns from the bladder to the ureter and may then reach the kidney. Retention alone, accelerated forward flow and leakage into perinephric fat are not what reflux means.","why":["Reflux means backward flow, not retention only.","Correct: The lecture linked weak bladder muscle contraction to vesicoureteric reflux, in which urine returns from the bladder to the ureter and may then reach the kidney. Retention alone, accelerated forward flow and leakage into perinephric fat are not what reflux means.","Forward flow is not reflux.","Leakage into fat is perinephric spread, not reflux."],"diff":"medium","shape":"Reflux means urine:","cog":"understanding","fam":"terminology","sweep":false,"quote":"vesicoureteric reflux"},
 {"id":"patho-4x8zbo","t":"pathoL3","c":"L22","src":"Renal pathology · Lecture 3","page":3,"q":"In ischaemic tubular necrosis the necrosis is:","o":["focal, at multiple points along the nephron","confined to the proximal tubule only","confined to the collecting ducts","uniform along the whole nephron"],"a":0,"e":"The reference describes focal necrosis at multiple points along the nephron, with the lumen obstructed by necrotic cells and haematin casts, and the rest of the picture close to toxic necrosis. It is not confined to the proximal tubule, not confined to the collecting ducts, and not uniform.","why":["Correct: The reference describes focal necrosis at multiple points along the nephron, with the lumen obstructed by necrotic cells and haematin casts, and the rest of the picture close to toxic necrosis. It is not confined to the proximal tubule, not confined to the collecting ducts, and not uniform.","Toxic injury is the pattern that favours the proximal tubule.","The collecting ducts are not the site described.","The necrosis is focal, not uniform."],"diff":"medium","shape":"The necrosis is:","cog":"understanding","fam":"distribution of lesion","sweep":false,"quote":"focal necrosis"},
 {"id":"patho-5z27sb","t":"pathoL3","c":"L25","src":"Renal pathology · Lecture 3","page":3,"q":"The most common organism causing pyelonephritis is:","o":["Staphylococcus","E. coli","Streptococcus","Bacillus proteus","Aerobacter aerogenes"],"a":1,"e":"The lecture marked E. coli as the most common organism and added that Staphylococcus and Streptococcus may also be found. The reference also lists Streptococcus faecalis, Bacillus proteus, Aerobacter aerogenes and typhoid bacilli, with mixed infection common, so Bacillus proteus is a real organism but not the commonest.","why":["Staphylococcus is a possible but not the commonest organism.","Correct: The lecture marked E. coli as the most common organism and added that Staphylococcus and Streptococcus may also be found. The reference also lists Streptococcus faecalis, Bacillus proteus, Aerobacter aerogenes and typhoid bacilli, with mixed infection common, so Bacillus proteus is a real organism but not the commonest.","Streptococcus is a possible but not the commonest organism.","Bacillus proteus is listed in the reference but is not the commonest.","Aerobacter aerogenes is listed in the reference but is not the commonest."],"diff":"easy","shape":"The commonest organism is:","cog":"recall","fam":"causative organisms","sweep":false,"quote":"E. coli"},
 {"id":"patho-beyrer","t":"pathoL3","c":"L26","src":"Renal pathology · Lecture 3","page":3,"q":"Haematogenous pyelonephritis arises from:","o":["a distant focus such as tonsillitis or an abscess","the urethra ascending through bladder and ureter","the periureteric lymphatics along the ureter","the subepithelial tissues of the bladder"],"a":0,"e":"The reference gives haematogenous spread as bacteria reaching the kidney in the blood from a focus elsewhere, such as an abscess, tonsillitis or otitis media, and adds sinusitis, bronchiectasis, cervicitis and prostatitis. The other three options are the ascending route and its pathways.","why":["Correct: The reference gives haematogenous spread as bacteria reaching the kidney in the blood from a focus elsewhere, such as an abscess, tonsillitis or otitis media, and adds sinusitis, bronchiectasis, cervicitis and prostatitis. The other three options are the ascending route and its pathways.","The ascending route starts in the urethra.","Periureteric lymphatics are part of the ascending route.","Bladder subepithelial tissue is part of the ascending route."],"diff":"medium","shape":"It arises from:","cog":"understanding","fam":"routes of infection","sweep":false,"quote":"Haematogenous spread"},
 {"id":"patho-vxxb6k","t":"pathoL3","c":"L13","src":"Renal pathology · Lecture 3","page":2,"q":"Acute tubular injury is divided into:","o":["focal and diffuse types","global and segmental types","toxic and ischaemic types","acute and chronic types"],"a":2,"e":"The lecture divides acute tubular injury into toxic tubular injury or necrosis and ischaemic tubular injury or necrosis. Focal and diffuse, and global and segmental, are terms used for glomerular lesions, and acute and chronic are not the division used here.","why":["Focal and diffuse describe glomerular involvement.","Global and segmental describe how much of one glomerulus is affected.","Correct: The lecture divides acute tubular injury into toxic tubular injury or necrosis and ischaemic tubular injury or necrosis. Focal and diffuse, and global and segmental, are terms used for glomerular lesions, and acute and chronic are not the division used here.","Acute and chronic is not the division used for acute tubular injury."],"diff":"easy","shape":"It is divided into:","cog":"recall","fam":"classification","sweep":false,"quote":"toxic tubular injury/necrosis"},
 {"id":"patho-19swxb7","t":"pathoL3","c":"L5","src":"Renal pathology · Lecture 3","page":1,"q":"Renal involvement in SLE may present as:","o":["painless terminal haematuria alone","haematuria, nephritic or nephrotic syndrome","frothy discharge together with dysuria","hydrocele together with chyluria"],"a":1,"e":"The reference states that SLE may present with recurrent haematuria, nephritic syndrome, nephrotic syndrome or both together, and may end in ESRD. The other options are the presentations of other diseases and are not the renal presentations of SLE.","why":["Painless terminal haematuria belongs to urinary schistosomiasis.","Correct: The reference states that SLE may present with recurrent haematuria, nephritic syndrome, nephrotic syndrome or both together, and may end in ESRD. The other options are the presentations of other diseases and are not the renal presentations of SLE.","Frothy discharge with dysuria belongs to trichomoniasis.","Hydrocele with chyluria belongs to filariasis."],"diff":"easy","shape":"It may present as:","cog":"recall","fam":"clinical presentation","sweep":false,"quote":"nephritic syndrome"},
 {"id":"patho-1udmm3s","t":"pathoL3","c":"L21","src":"Renal pathology · Lecture 3","page":3,"q":"A man trapped under rubble for hours develops oliguria and rising creatinine. The expected renal lesion is:","o":["ischaemic tubular necrosis","toxic tubular necrosis from radiocontrast","acute pyelonephritis","hydronephrosis"],"a":0,"e":"Two steps: crush injury is one of the causes of renal ischaemia named in the lecture, and ischaemia produces ischaemic tubular necrosis with focal necrosis along the nephron. No contrast was given, pyelonephritis is infective, and hydronephrosis requires obstruction.","why":["Correct: Two steps: crush injury is one of the causes of renal ischaemia named in the lecture, and ischaemia produces ischaemic tubular necrosis with focal necrosis along the nephron. No contrast was given, pyelonephritis is infective, and hydronephrosis requires obstruction.","No contrast agent was given.","Pyelonephritis is bacterial, not traumatic.","Hydronephrosis requires urinary obstruction."],"diff":"hard","shape":"The lesion is:","cog":"application","fam":"cause to lesion","sweep":false,"quote":"crush injuries"},
 {"id":"patho-m0r9tm","t":"pathoL3","c":"L43","src":"Renal pathology · Lecture 3","page":5,"q":"A man with benign prostatic hyperplasia develops bilateral hydronephrosis. The obstruction is at the:","o":["prostate","urethra","ureter","kidney","Bladder"],"a":0,"e":"Two steps: prostatic enlargement is listed as a cause of obstruction at the level of the prostate, and obstruction below the bladder produces bilateral hydronephrosis. Urethral causes such as stricture or phimosis are a separate site, and ureteric or renal causes usually give unilateral change.","why":["Correct: Two steps: prostatic enlargement is listed as a cause of obstruction at the level of the prostate, and obstruction below the bladder produces bilateral hydronephrosis. Urethral causes such as stricture or phimosis are a separate site, and ureteric or renal causes usually give unilateral change.","Urethral obstruction follows stricture, phimosis or tumour.","Ureteric obstruction is usually unilateral.","Renal causes such as calculi or aberrant vessels are a separate group.","The bladder is the next site up, not the obstructing level here."],"diff":"hard","shape":"The obstruction is at the:","cog":"application","fam":"cause to site","sweep":false,"quote":"Prostate"},
 {"id":"patho-haxuep","t":"pathoL3","c":"L18","src":"Renal pathology · Lecture 3","page":3,"q":"Retention of potassium in acute tubular injury is dangerous because it may cause:","o":["hypoglycaemia","jaundice","cardiac failure","nephrolithiasis"],"a":2,"e":"The reference states that retention of potassium produces hyperkalaemia, which may cause cardiac failure. Hypoglycaemia, jaundice and stone formation are not the consequences given for potassium retention.","why":["Hypoglycaemia is not linked to potassium retention here.","Jaundice is not linked to potassium retention here.","Correct: The reference states that retention of potassium produces hyperkalaemia, which may cause cardiac failure. Hypoglycaemia, jaundice and stone formation are not the consequences given for potassium retention.","Stones are not a consequence of potassium retention."],"diff":"medium","shape":"It may cause:","cog":"understanding","fam":"consequence","sweep":false,"quote":"hyperkalaemia"},
 {"id":"patho-td6fgg","t":"pathoL3","c":"L51","src":"Renal pathology · Lecture 3","page":5,"q":"A patient's obstruction is at the urethra. The expected finding is:","o":["hydronephrosis alone, without ureteric change","hydroureter alone, with a normal bladder","bladder dilatation with hypertrophy","unilateral renal atrophy with a normal bladder"],"a":2,"e":"Two steps: obstruction at the urethra lies below the bladder, so the bladder is the first structure to work against the obstruction and shows hypertrophy with dilatation, and the lecture marked this site-based reasoning as a written question. Hydronephrosis alone belongs to renal or ureteric obstruction, hydroureter alone to ureteric obstruction, and unilateral atrophy is not the pattern for an outlet obstruction.","why":["Hydronephrosis alone fits renal or ureteric obstruction.","Hydroureter alone fits ureteric obstruction.","Correct: Two steps: obstruction at the urethra lies below the bladder, so the bladder is the first structure to work against the obstruction and shows hypertrophy with dilatation, and the lecture marked this site-based reasoning as a written question. Hydronephrosis alone belongs to renal or ureteric obstruction, hydroureter alone to ureteric obstruction, and unilateral atrophy is not the pattern for an outlet obstruction.","Unilateral atrophy is not the pattern of an outlet obstruction."],"diff":"hard","shape":"The finding is:","cog":"application","fam":"site to consequence","sweep":false,"quote":"Written"},
 {"id":"patho-jq76a0","t":"pathoL3","c":"L46","src":"Renal pathology · Lecture 3","page":5,"q":"Obstruction in the bladder or below it usually produces:","o":["bilateral hydronephrosis","unilateral hydronephrosis","no change in the ureters","renal cortical scarring only"],"a":0,"e":"Two steps: an obstruction at or below the bladder affects the outflow of both kidneys, so the reference states that obstruction in the bladder usually produces bilateral hydronephrosis, while obstruction in the ureter or kidney usually produces unilateral change. Unilateral change, no ureteric change and cortical scarring only do not fit an obstruction at that level.","why":["Correct: Two steps: an obstruction at or below the bladder affects the outflow of both kidneys, so the reference states that obstruction in the bladder usually produces bilateral hydronephrosis, while obstruction in the ureter or kidney usually produces unilateral change. Unilateral change, no ureteric change and cortical scarring only do not fit an obstruction at that level.","Unilateral change usually follows ureteric or renal obstruction.","The ureters do change in obstruction.","Cortical scarring is a feature of chronic pyelonephritis."],"diff":"hard","shape":"It produces:","cog":"application","fam":"site to consequence","sweep":false,"quote":"bilateral"},
 {"id":"patho-ur1ue0","t":"pathoL3","c":"L1d","src":"Renal pathology · Lecture 3","page":1,"q":"In class V lupus nephritis the main effect is on the:","o":["mesangial cells","endothelial cells","basement membrane","tubular epithelium"],"a":2,"e":"The table states that the main effect in class V is on the basement membrane, which is why it is called membranous GN. Mesangial cells are the site of change in classes I and II, endothelial proliferation contributes to the proliferative classes, and the tubular epithelium is not the target in the classification.","why":["Mesangial cells are affected in classes I and II.","Endothelial cells contribute to hypercellularity in the proliferative classes.","Correct: The table states that the main effect in class V is on the basement membrane, which is why it is called membranous GN. Mesangial cells are the site of change in classes I and II, endothelial proliferation contributes to the proliferative classes, and the tubular epithelium is not the target in the classification.","The classification concerns glomerular changes, not the tubular epithelium."],"diff":"medium","shape":"The main effect is on the:","cog":"understanding","fam":"target of lesion","sweep":false,"quote":"Class V"},
 {"id":"patho-142rvt1","t":"pathoL3","c":"L12","src":"Renal pathology · Lecture 3","page":2,"q":"Glomerular fibrosis is more serious in the long term than tubular change because:","o":["tubules never recover at all","fibrosis spreads to the pelvis","it always raises blood pressure","glomeruli are not easily replaced"],"a":3,"e":"The lecture stressed that glomerular fibrosis is more dangerous in the long run because glomeruli themselves are not easily replaced, unlike some compensatory changes that can occur in tubules. The source does not say tubules never recover, does not describe spread to the pelvis, and does not make hypertension invariable.","why":["The source contrasts tubules as capable of some compensatory change.","Spread to the pelvis is not the mechanism given.","Hypertension is a complication, not the reason stated.","Correct: The lecture stressed that glomerular fibrosis is more dangerous in the long run because glomeruli themselves are not easily replaced, unlike some compensatory changes that can occur in tubules. The source does not say tubules never recover, does not describe spread to the pelvis, and does not make hypertension invariable."],"diff":"medium","shape":"X is more serious because:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"glomerular fibrosis"},
 {"id":"patho-oc2gvx","t":"pathoL3","c":"L8","src":"Renal pathology · Lecture 3","page":2,"q":"In chronic glomerulonephritis the renal pelvis and calyces are:","o":["dilated and filled with pus","thickened and distorted","not affected","ulcerated and congested"],"a":2,"e":"The reference states that the renal pelvis and calyces are not affected in chronic GN, because the disease is glomerular. Dilated pus-filled pelvis and calyces describe pyonephrosis, and thickened distorted or ulcerated calyces describe chronic pyelonephritis.","why":["Dilated pus-filled pelvis and calyces describe pyonephrosis.","Thickened distorted calyces describe chronic pyelonephritis.","Correct: The reference states that the renal pelvis and calyces are not affected in chronic GN, because the disease is glomerular. Dilated pus-filled pelvis and calyces describe pyonephrosis, and thickened distorted or ulcerated calyces describe chronic pyelonephritis.","Ulcerated congested mucosa describes pyonephrosis."],"diff":"easy","shape":"They are:","cog":"recall","fam":"spared structures","sweep":false,"quote":"renal pelvis and calyces"},
 {"id":"patho-k5fops","t":"pathoL3","c":"L4","src":"Renal pathology · Lecture 3","page":1,"q":"The term proliferative in lupus nephritis indicates:","o":["thickening of the basement membrane","hypercellularity within the glomerulus","fibrosis of the glomerular tuft","dilatation of the tubules"],"a":1,"e":"The lecture defined proliferative as hypercellularity, an increase in cells inside the glomerulus, including endothelial, epithelial and mesangial cells, with inflammatory cells possibly appearing. Thickening of the basement membrane belongs to the membranous class, fibrosis and sclerosis to class VI, and tubular dilatation is not part of this classification.","why":["Basement membrane thickening is the membranous change.","Correct: The lecture defined proliferative as hypercellularity, an increase in cells inside the glomerulus, including endothelial, epithelial and mesangial cells, with inflammatory cells possibly appearing. Thickening of the basement membrane belongs to the membranous class, fibrosis and sclerosis to class VI, and tubular dilatation is not part of this classification.","Fibrosis of the tuft is the sclerosing change of class VI.","Tubular dilatation is a tubular change, not a glomerular proliferative one."],"diff":"medium","shape":"Proliferative indicates:","cog":"understanding","fam":"terminology","sweep":false,"quote":"proliferative"},
 {"id":"patho-ecu4km","t":"pathoL3","c":"L14b","src":"Renal pathology · Lecture 3","page":2,"q":"Which pair is named as endogenous causes of toxic tubular necrosis?","o":["Radiocontrast dye and heavy metals","Myoglobin and haemoglobin","Gentamicin and mercury","Carbon tetrachloride and phenol","Light chains and bile"],"a":1,"e":"The lecture singled out myoglobin and haemoglobin as the important endogenous examples, deposited in tubules when their levels rise or breakdown is severe. The other pairs are exogenous agents: dye and heavy metals, gentamicin and mercury, and organic solvents.","why":["Radiocontrast dye and heavy metals are exogenous.","Correct: The lecture singled out myoglobin and haemoglobin as the important endogenous examples, deposited in tubules when their levels rise or breakdown is severe. The other pairs are exogenous agents: dye and heavy metals, gentamicin and mercury, and organic solvents.","Gentamicin and mercury are exogenous.","Carbon tetrachloride and phenol are organic solvents, listed as exogenous.","Light chains and bile are endogenous, but not the pair singled out in the lecture."],"diff":"easy","shape":"Which pair:","cog":"recall","fam":"classification of causes","sweep":false,"quote":"وhemoglobin"},
 {"id":"patho-12ey95h","t":"pathoL3","c":"L29","src":"Renal pathology · Lecture 3","page":4,"q":"Microscopically, acute pyelonephritis shows an interstitial infiltrate of:","o":["lymphocytes and plasma cells with fibrosis","granulomas around trapped schistosome eggs","epithelial crescents in the glomerular tuft","large hyaline colloid casts in the tubules","polymorphonuclear leucocytes with leucocytic casts"],"a":4,"e":"The reference describes the interstitial tissue containing polymorphonuclear leucocytes and pus cells forming abscesses, and tubules showing degeneration and necrosis with leucocytic casts. Lymphocytes and plasma cells with fibrosis describe chronic pyelonephritis, granulomas around eggs describe schistosomiasis, and crescents are glomerular.","why":["Lymphocytes and plasma cells with fibrosis describe chronic pyelonephritis.","Egg granulomas belong to schistosomiasis.","Crescents belong to proliferative glomerulonephritis.","Colloid casts belong to chronic pyelonephritis.","Correct: The reference describes the interstitial tissue containing polymorphonuclear leucocytes and pus cells forming abscesses, and tubules showing degeneration and necrosis with leucocytic casts. Lymphocytes and plasma cells with fibrosis describe chronic pyelonephritis, granulomas around eggs describe schistosomiasis, and crescents are glomerular."],"diff":"medium","shape":"The infiltrate is:","cog":"understanding","fam":"microscopic findings","sweep":false,"quote":"polymorphonuclear leucocytes"},
 {"id":"patho-323qjy","t":"pathoL3","c":"L28","src":"Renal pathology · Lecture 3","page":4,"q":"A woman with fever and loin pain has enlarged, congested kidneys whose capsule strips easily, with tiny abscesses on the surface. The diagnosis is:","o":["chronic pyelonephritis","acute pyelonephritis","chronic glomerulonephritis","hydronephrosis"],"a":1,"e":"Two steps: the fever with loin pain points to infection, and the gross picture of enlarged congested kidneys with a capsule that strips easily and tiny surface abscesses is the acute pyelonephritis description. Chronic pyelonephritis gives a shrunken kidney with a thick adherent capsule and scars, chronic GN gives symmetrically contracted firm kidneys, and hydronephrosis gives a dilated pelvis and calyces.","why":["Chronic pyelonephritis gives a small kidney with an adherent capsule and scars.","Correct: Two steps: the fever with loin pain points to infection, and the gross picture of enlarged congested kidneys with a capsule that strips easily and tiny surface abscesses is the acute pyelonephritis description. Chronic pyelonephritis gives a shrunken kidney with a thick adherent capsule and scars, chronic GN gives symmetrically contracted firm kidneys, and hydronephrosis gives a dilated pelvis and calyces.","Chronic GN gives symmetrically contracted firm kidneys.","Hydronephrosis gives pelvic and calyceal dilatation."],"diff":"hard","shape":"The diagnosis is:","cog":"application","fam":"gross picture to diagnosis","sweep":false,"quote":"multiple tiny abscesses"},
 {"id":"patho-1528awb","t":"pathoL3","c":"L35","src":"Renal pathology · Lecture 3","page":4,"q":"The casts characteristically found in chronic pyelonephritis are:","o":["haematin casts in the tubules","leucocytic casts in the tubules","granular casts in the tubules","large hyaline (colloid) casts"],"a":3,"e":"The reference describes the tubules as partly atrophic and partly dilated, containing large hyaline casts, also called colloid casts. Haematin casts belong to ischaemic tubular necrosis, and leucocytic casts to acute pyelonephritis.","why":["Haematin casts belong to ischaemic tubular necrosis.","Leucocytic casts belong to acute pyelonephritis.","The reference names hyaline (colloid) casts, not granular casts only.","Correct: The reference describes the tubules as partly atrophic and partly dilated, containing large hyaline casts, also called colloid casts. Haematin casts belong to ischaemic tubular necrosis, and leucocytic casts to acute pyelonephritis."],"diff":"medium","shape":"The casts are:","cog":"understanding","fam":"microscopic findings","sweep":false,"quote":"colloid casts"},
 {"id":"patho-eywctj","t":"pathoL3","c":"L7","src":"Renal pathology · Lecture 3","page":1,"q":"In more than 70% of cases of chronic glomerulonephritis:","o":["a preceding streptococcal infection is documented","the patient has known diabetes","no previous renal disease is known","both kidneys are of normal size"],"a":2,"e":"The reference states that in more than 70% of cases there is no known history of renal disease, although the disease may follow APSGN, MGN, MPGN or FGN. A documented streptococcal infection is only one of the possible antecedents, diabetes is not the point made here, and the kidneys are contracted rather than normal in size.","why":["APSGN is only one possible antecedent, not the finding in most cases.","Diabetes is not the point made in this statement.","Correct: The reference states that in more than 70% of cases there is no known history of renal disease, although the disease may follow APSGN, MGN, MPGN or FGN. A documented streptococcal infection is only one of the possible antecedents, diabetes is not the point made here, and the kidneys are contracted rather than normal in size.","The kidneys are contracted in chronic GN."],"diff":"medium","shape":"In most cases:","cog":"understanding","fam":"epidemiology and history","sweep":false,"quote":"من الحالات مابيكونش عندها تاريخ معروف"},
 {"id":"patho-19rrsvn","t":"pathoL3","c":"L22","src":"Renal pathology · Lecture 3","page":3,"q":"In ischaemic tubular necrosis the tubular casts are formed of:","o":["colloid","leucocytes","urate","Granular casts","haematin"],"a":4,"e":"The reference names casts of haematin in ischaemic tubular necrosis. Colloid casts are described in chronic pyelonephritis, leucocytic casts in acute pyelonephritis, and urate is not the cast material given.","why":["Colloid casts belong to chronic pyelonephritis.","Leucocytic casts belong to acute pyelonephritis.","Urate is not the cast material given.","Granular casts are described in chronic renal disease, not here.","Correct: The reference names casts of haematin in ischaemic tubular necrosis. Colloid casts are described in chronic pyelonephritis, leucocytic casts in acute pyelonephritis, and urate is not the cast material given."],"diff":"easy","shape":"The casts are:","cog":"recall","fam":"microscopic findings","sweep":false,"quote":"haematin"},
 {"id":"patho-4xn5yz","t":"pathoL3","c":"L26","src":"Renal pathology · Lecture 3","page":3,"q":"In ascending infection, bacteria reach the kidney by passing from the:","o":["tonsil to the kidney in the bloodstream","abscess to the kidney in the bloodstream","perinephric fat to the cortex","urethra to bladder and then up the ureter"],"a":3,"e":"The reference describes ascending infection as spread from the lower urinary tract upwards, from urethra to urinary bladder and then the ureter. The other two options describe haematogenous spread, and spread from the perinephric fat is not a route given.","why":["Tonsillar spread in blood is haematogenous.","Abscess spread in blood is haematogenous.","Spread from perinephric fat is not a described route.","Correct: The reference describes ascending infection as spread from the lower urinary tract upwards, from urethra to urinary bladder and then the ureter. The other two options describe haematogenous spread, and spread from the perinephric fat is not a route given."],"diff":"medium","shape":"It passes from the:","cog":"understanding","fam":"routes of infection","sweep":false,"quote":"Ascending infection"},
 {"id":"patho-3zwhua","t":"pathoL3","c":"L1b","src":"Renal pathology · Lecture 3","page":1,"q":"Which class of lupus nephritis is described as advanced sclerosing GN?","o":["Class III","Class VI","Class IV","Class V"],"a":1,"e":"The table gives class VI as advanced sclerosing GN, the stage in which sclerosis and fibrosis are evident. Class III is focal proliferative, class IV diffuse proliferative and class V membranous.","why":["Class III is focal proliferative GN.","Correct: The table gives class VI as advanced sclerosing GN, the stage in which sclerosis and fibrosis are evident. Class III is focal proliferative, class IV diffuse proliferative and class V membranous.","Class IV is diffuse proliferative GN.","Class V is membranous GN."],"diff":"easy","shape":"Which class:","cog":"recall","fam":"classification","sweep":false,"quote":"Class VI"},
 {"id":"patho-1h4jp7","t":"pathoL3","c":"L9","src":"Renal pathology · Lecture 3","page":2,"q":"Endarteritis obliterans in chronic glomerulonephritis means:","o":["a thin wall with a dilated lumen","a thick vessel wall with a narrow lumen","fibrinoid necrosis of the vessel wall","fibrosis limited to the perivascular space"],"a":1,"e":"The reference defines endarteritis obliterans as thickening of the wall with narrowing of the lumen. A thin dilated wall, fibrinoid necrosis and purely perivascular fibrosis are different vascular lesions.","why":["A thin dilated wall is the opposite of the described change.","Correct: The reference defines endarteritis obliterans as thickening of the wall with narrowing of the lumen. A thin dilated wall, fibrinoid necrosis and purely perivascular fibrosis are different vascular lesions.","Fibrinoid necrosis is not the lesion named here.","The change is in the vessel wall, not only around it."],"diff":"easy","shape":"Endarteritis obliterans means:","cog":"recall","fam":"vascular terms","sweep":false,"quote":"endarteritis obliterans"},
 {"id":"patho-1cj74xk","t":"pathoL3","c":"L6","src":"Renal pathology · Lecture 3","page":1,"q":"Wire loops in diffuse proliferative lupus nephritis refer to:","o":["irregular thickening of the basement membrane","large subendothelial immune deposits","epithelial crescents in Bowman space","haematoxylin bodies in the tuft","mesangial electron-dense deposits"],"a":0,"e":"The reference describes wire loops as irregular thickening of the GBM in diffuse proliferative lupus nephritis. Subendothelial and mesangial deposits are a separate electron-microscopy finding, crescents are a separate proliferative change, and haematoxylin bodies are distinct inclusions.","why":["Correct: The reference describes wire loops as irregular thickening of the GBM in diffuse proliferative lupus nephritis. Subendothelial and mesangial deposits are a separate electron-microscopy finding, crescents are a separate proliferative change, and haematoxylin bodies are distinct inclusions.","Subendothelial deposits are seen on electron microscopy, not as wire loops.","Crescents are a separate change of the proliferative classes.","Haematoxylin bodies are inclusions, not thickened membrane.","Mesangial deposits are a separate electron-microscopy finding."],"diff":"easy","shape":"Wire loops refer to:","cog":"recall","fam":"microscopic terms","sweep":false,"quote":"wire loops"},
 {"id":"patho-7zyfsd","t":"pathoL3","c":"L50","src":"Renal pathology · Lecture 3","page":5,"q":"A patient with long-standing hydronephrosis develops rising creatinine and a urinary infection with pus in the dilated pelvis. These are:","o":["complications of hydronephrosis","features of acute pyelonephritis alone","features of chronic glomerulonephritis","features of toxic tubular necrosis"],"a":0,"e":"Two steps: hydronephrosis causes pressure atrophy of the parenchyma and stasis of urine, so the reference lists renal failure, infection progressing to pyonephrosis and secondary hypertension as its complications. Acute pyelonephritis alone does not cause pelvic dilatation, chronic GN is glomerular, and toxic injury follows an exogenous or endogenous toxin.","why":["Correct: Two steps: hydronephrosis causes pressure atrophy of the parenchyma and stasis of urine, so the reference lists renal failure, infection progressing to pyonephrosis and secondary hypertension as its complications. Acute pyelonephritis alone does not cause pelvic dilatation, chronic GN is glomerular, and toxic injury follows an exogenous or endogenous toxin.","Acute pyelonephritis alone does not cause pelvic dilatation.","Chronic GN is a glomerular disease.","Toxic injury follows a toxin."],"diff":"hard","shape":"These are:","cog":"application","fam":"complication recognition","sweep":false,"quote":"renal failure"},
 {"id":"patho-1p1ryeg","t":"pathoL3","c":"L10","src":"Renal pathology · Lecture 3","page":2,"q":"In chronic glomerulonephritis the chronic inflammatory cells in the interstitium are:","o":["neutrophils and eosinophils","macrophages and giant cells","mast cells and basophils","lymphocytes and plasma cells"],"a":3,"e":"The reference names lymphocytes and plasma cells as the chronic inflammatory cells of the interstitium in chronic glomerulonephritis, together with fibrosis. Neutrophils belong to acute inflammation, giant cells to granulomas, and mast cells and basophils are not described here.","why":["Neutrophils belong to acute inflammation.","Giant cells belong to granulomatous inflammation.","Mast cells and basophils are not described here.","Correct: The reference names lymphocytes and plasma cells as the chronic inflammatory cells of the interstitium in chronic glomerulonephritis, together with fibrosis. Neutrophils belong to acute inflammation, giant cells to granulomas, and mast cells and basophils are not described here."],"diff":"easy","shape":"The cells are:","cog":"recall","fam":"inflammatory cell populations","sweep":false,"quote":"lymphocytes"}
];
const MCQ_PATHO_L3_TOPIC = {id:'pathoL3', t:'Renal pathology · المحاضرة ٣', en:'Renal pathology · Lecture 3 (pp. 1-5)', blocks:[]};

/* Pathology - rebuilt from Renal Pathology, Complete Illustrated Edition
   (DOC-20261227-WA0013). Every page and quote comes from that file. */
const MCQ_PATHO = [
  {"t": "pathoF1", "d": 1, "q": "Fenestrations of the glomerular filtration barrier are found in the:", "o": ["Fenestrated endothelium", "Lamina densa of the GBM", "Podocyte slit diaphragms", "Parietal epithelial layer"], "a": 0, "e": "The gaps called fenestrae belong to the fenestrated endothelium lining the capillary.", "why": ["Correct: the fenestrated endothelium.", "The lamina densa is the middle layer of the GBM.", "Slit diaphragms bridge podocyte foot processes, not endothelium.", "The parietal layer lines Bowman's space."], "src": "Renal pathology, Illustrated edition · p. 2", "page": 2, "c": "pathoF1", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "FENESTRATED ENDOTHELIUM (gaps = fenestrae)"},
  {"t": "pathoF1", "d": 2, "q": "Subepithelial deposits lie between the:", "o": ["Mesangial cells and matrix", "GBM and the podocyte", "GBM and the endothelium", "Two layers of the GBM"], "a": 1, "e": "Subepithelial means on the urine side, between the GBM and the podocyte.", "why": ["The mesangial matrix is the support core, site of IgA.", "Correct: between the GBM and the podocyte.", "That position is subendothelial, exposed to blood.", "Inside the GBM is intramembranous, as in MPGN II."], "src": "Renal pathology, Illustrated edition · p. 2", "page": 2, "c": "pathoF1", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Between GBM & podocyte (less inflammation)"},
  {"t": "pathoF1", "d": 2, "q": "Subendothelial deposits cause strong inflammation because they are:", "o": ["Trapped in the mesangium", "Inside the lamina densa", "Exposed to the blood", "Hidden by podocytes"], "a": 2, "e": "Subendothelial deposits face the capillary lumen, so blood-borne cells and complement reach them.", "why": ["The mesangium is the central stalk, a different site.", "Inside the GBM is intramembranous, seen in MPGN II.", "Correct: exposed to blood, so inflammation and proliferation follow.", "Podocytes cover the urine side, not this site."], "src": "Renal pathology, Illustrated edition · p. 2", "page": 2, "c": "pathoF1", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Exposed to blood → strong inflammation & proliferation"},
  {"t": "pathoF1", "d": 2, "q": "Intramembranous deposits inside the GBM are the lesion of:", "o": ["MPGN type I", "IgA nephropathy", "Membranous glomerulopathy", "MPGN type II (C3 dense)"], "a": 3, "e": "MPGN II is the dense deposit disease, with deposits inside the GBM itself.", "why": ["Type I deposits are subendothelial.", "IgA deposits sit in the mesangial matrix.", "Membranous deposits are subepithelial.", "Correct: MPGN II, the C3 dense disease."], "src": "Renal pathology, Illustrated edition · p. 2", "page": 2, "c": "pathoF1", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "MPGN II (C3 dense)"},
  {"t": "pathoF1", "d": 2, "q": "Deposits in the mesangial matrix are characteristic of:", "o": ["IgA nephropathy", "Membranous GN", "MPGN type II", "Acute post-strep GN"], "a": 0, "e": "The mesangial matrix is the support core, and IgA nephropathy deposits there.", "why": ["Correct: IgA nephropathy deposits in the mesangium.", "Membranous deposits are subepithelial.", "MPGN II deposits are intramembranous.", "Post-strep deposits are subepithelial humps."], "src": "Renal pathology, Illustrated edition · p. 6", "page": 6, "c": "pathoF1", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "immune complexes deposited in the mesangial matrix"},
  {"t": "pathoF1", "d": 3, "q": "Which microscope confirms the antibody class and its pattern?", "o": ["Polarising microscopy", "Immunofluorescence", "Light microscopy", "Electron microscopy"], "a": 1, "e": "IF confirms the antibody class (IgG, IgA, IgM, C3) and whether the pattern is granular or linear.", "why": ["Polarising light is not one of the three microscopes here.", "Correct: immunofluorescence does exactly that.", "Light microscopy shows hypercellularity, crescents and sclerosis.", "EM shows the exact site of deposits and effacement."], "src": "Renal pathology, Illustrated edition · p. 2", "page": 2, "c": "pathoF1", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Confirms antibody class (IgG, IgA, IgM, C3) and pattern (granular vs. linear)."},
  {"t": "pathoF1", "d": 2, "q": "Electron microscopy of a glomerulus is used to show the:", "o": ["Crescents in Bowman's space", "Sclerosis and hyalinosis", "Exact site of the deposits", "Antibody class and pattern"], "a": 2, "e": "EM is black-and-white ultrastructure, and it places the deposits precisely.", "why": ["Crescents and sclerosis are light microscopy findings.", "Hyalinosis is seen on light microscopy.", "Correct: the exact deposit site and foot-process effacement.", "Antibody class and pattern are an IF question."], "src": "Renal pathology, Illustrated edition · p. 2", "page": 2, "c": "pathoF1", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Black-and-white ultrastructure showing the exact site of deposits"},
  {"t": "pathoF1", "d": 2, "q": "A focal lesion involves:", "o": ["More than 50% of glomeruli", "Only part of a single tuft", "Every tuft of every glomerulus", "Fewer than 50% of glomeruli"], "a": 3, "e": "Focal counts how many glomeruli are sick, and focal means under 50%.", "why": ["That is diffuse, the other side of the axis.", "Part of one tuft is segmental, a different axis.", "That would be diffuse and global together.", "Correct: focal is under 50% of glomeruli."], "src": "Renal pathology, Illustrated edition · p. 3", "page": 3, "c": "pathoF1", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Focal / Diffuse counts how many glomeruli are sick (<50% vs >50%)"},
  {"t": "pathoF1", "d": 1, "q": "Segmental disease means the lesion involves:", "o": ["Part of an affected tuft", "Every tuft of the glomerulus", "Under 50% of glomeruli", "Over 50% of glomeruli"], "a": 0, "e": "Segmental measures how much of one tuft is involved: part, not the whole.", "why": ["Correct: part of the tuft, not all of it.", "That is global involvement.", "That describes focal distribution, not segmental.", "That describes diffuse distribution."], "src": "Renal pathology, Illustrated edition · p. 3", "page": 3, "c": "pathoF1", "diff": "easy", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Segmental / Global measures how much of one tuft is involved (part vs whole)"},
  {"t": "pathoF1", "d": 3, "q": "A smooth linear IgG ribbon on immunofluorescence means:", "o": ["ANCA-positive RPGN", "Goodpasture syndrome", "Post-streptococcal GN", "IgA nephropathy"], "a": 1, "e": "Linear staining is the anti-GBM exception; most immune-complex disease is granular.", "why": ["ANCA-positive RPGN is pauci-immune, with no deposits.", "Correct: the linear ribbon is anti-GBM, Goodpasture.", "PSGN gives granular lumpy-bumpy deposits.", "IgA gives a mesangial central stalk pattern."], "src": "Renal pathology, Illustrated edition · p. 3", "page": 3, "c": "pathoF1", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Smooth ribbon (IgG)"},
  {"t": "pathoF1", "d": 3, "q": "Which is NOT one of the five ways a glomerulus responds to injury?", "o": ["Crescent formation", "Capillary wall thickening", "Slit diaphragm renewal", "Hypercellularity"], "a": 2, "e": "The five responses are hypercellularity, leukocytic infiltration, wall thickening, crescents, sclerosis and hyalinosis.", "why": ["Crescent formation is the fourth of the five.", "Wall thickening is the third of the five.", "Correct: renewal is not one of the five responses listed.", "Hypercellularity is the first of the five."], "src": "Renal pathology, Illustrated edition · p. 3", "page": 3, "c": "pathoF1", "diff": "challenging", "shape": "negative", "cog": "understand", "fam": "", "sweep": false, "quote": "5 ways a glomerulus responds"},
  {"t": "pathoF1", "d": 1, "q": "Bilateral renal agenesis means absence of both kidneys and is:", "o": ["Compatible with normal life", "Seen only in adults", "Treated by dialysis alone", "Not compatible with life"], "a": 3, "e": "The file states bilateral agenesis is not compatible with life.", "why": ["One absent kidney is compatible; both are not.", "This is a congenital anomaly, not an adult finding.", "Dialysis is not the answer for agenesis of both.", "Correct: both kidneys absent, so life is not compatible."], "src": "Renal pathology, Illustrated edition · p. 3", "page": 3, "c": "pathoF1", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Bilateral renal agenesis: absence of both kidneys → not compatible with life."},
  {"t": "pathoN", "d": 1, "q": "ADPGN (PSGN) follows Group A streptococcal infection after about:", "o": ["1–4 weeks", "24–48 hours", "6–8 weeks", "2–3 days"], "a": 0, "e": "The file puts ADPGN at 1–4 weeks, often 1–2, after the strep infection.", "why": ["Correct: 1–4 weeks, often 1–2.", "24–48 hours is the IgA nephropathy timing.", "6–8 weeks is beyond the stated interval.", "2–3 days is far too early for PSGN."], "src": "Renal pathology, Illustrated edition · p. 5", "page": 5, "c": "pathoN", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "1–4 weeks (often 1–2)"},
  {"t": "pathoN", "d": 1, "q": "The hematuria of IgA nephropathy appears after a URI or GI infection within:", "o": ["1–4 weeks", "24–48 h", "6–8 weeks", "10–14 days"], "a": 1, "e": "IgA nephropathy is synpharyngitic: hematuria comes 24–48 hours after the infection.", "why": ["1–4 weeks belongs to post-streptococcal GN.", "Correct: 24–48 h, synpharyngitic.", "6–8 weeks is longer than either disease.", "10–14 days is the post-strep window, not IgA."], "src": "Renal pathology, Illustrated edition · p. 5", "page": 5, "c": "pathoN", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "IgA nephropathy: 24–48 hours (synpharyngitic, URI/GI, normal C3, no HTN early)"},
  {"t": "pathoN", "d": 1, "q": "Electron microscopy in ADPGN shows:", "o": ["Tram-track splitting", "Mesangial deposits", "Subepithelial humps", "Spike and dome"], "a": 2, "e": "The discrete subepithelial electron-dense humps are the ADPGN EM signature.", "why": ["Tram-track is the MPGN light microscopy sign.", "Mesangial deposits are the IgA nephropathy finding.", "Correct: discrete subepithelial humps.", "Spike and dome belongs to membranous GN."], "src": "Renal pathology, Illustrated edition · p. 5", "page": 5, "c": "pathoN", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "discrete subepithelial electron-dense “HUMPS”"},
  {"t": "pathoN", "d": 2, "q": "Immunofluorescence in ADPGN shows:", "o": ["Linear IgG on the GBM", "Mesangial IgA only", "No deposits at all", "Granular IgG and C3"], "a": 3, "e": "ADPGN is a granular lumpy-bumpy immune-complex disease with IgG, C3 and fibrin.", "why": ["Linear IgG is anti-GBM disease.", "Mesangial IgA is IgA nephropathy.", "No deposits means pauci-immune RPGN type III.", "Correct: granular IgG and C3, with fibrin."], "src": "Renal pathology, Illustrated edition · p. 5", "page": 5, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "IgG, C3 & fibrin."},
  {"t": "pathoN", "d": 2, "q": "The tuft in ADPGN looks bloodless because of:", "o": ["Endothelial and mesangial growth", "Fibrin plugs in Bowman's space", "Subepithelial humps alone", "Interstitial oedema and fibrosis"], "a": 0, "e": "Proliferation of endothelial and mesangial cells narrows the lumens, so the tuft looks bloodless.", "why": ["Correct: proliferation narrows the capillary lumens.", "Crescents fill Bowman's space, not the lumens.", "Humps are deposits, not the cause of narrowing.", "Interstitial change sits outside the tuft."], "src": "Renal pathology, Illustrated edition · p. 5", "page": 5, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "→ narrow lumens (bloodless tuft)"},
  {"t": "pathoN", "d": 2, "q": "The share of children who recover completely after ADPGN is about:", "o": ["75%", "95%", "50%", "20%"], "a": 1, "e": "The prognosis line gives about 95% complete recovery in children.", "why": ["75% is below the stated recovery share.", "Correct: about 95% recover completely.", "50% is the FSGS progression figure.", "20–50% is the IgA nephropathy ESRD range."], "src": "Renal pathology, Illustrated edition · p. 5", "page": 5, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Prognosis: ~95% of children recover completely."},
  {"t": "pathoN", "d": 3, "q": "Immunofluorescence in IgA nephropathy shows:", "o": ["IgG and C3 subepithelially", "No deposits, pauci-immune", "Granular mesangial IgA", "Linear IgA along the GBM"], "a": 2, "e": "The mesangial granular IgA deposit is the IgA nephropathy signature, never linear.", "why": ["Subepithelial IgG and C3 is membranous GN.", "Pauci-immune means no deposits, as in ANCA RPGN.", "Correct: granular mesangial IgA, not linear.", "The file stresses IgA is not linear."], "src": "Renal pathology, Illustrated edition · p. 6", "page": 6, "c": "pathoN", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "granular IgA in mesangium (NOT linear!)"},
  {"t": "pathoN", "d": 2, "q": "The serum C3 level in IgA nephropathy is:", "o": ["Low", "High", "Absent", "Normal"], "a": 3, "e": "IgA nephropathy keeps a normal serum C3, unlike post-strep GN.", "why": ["Low C3 is the post-strep pattern.", "C3 is not raised in this disease.", "Absent C3 is not the finding described.", "Correct: C3 is normal in IgA nephropathy."], "src": "Renal pathology, Illustrated edition · p. 6", "page": 6, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Labs: normal serum C3 · ANCA-negative · anti-GBM-negative."},
  {"t": "pathoN", "d": 2, "q": "IgA nephropathy is the isolated kidney form of:", "o": ["Henoch-Schönlein purpura", "Goodpasture syndrome", "Systemic lupus erythematosus", "Granulomatosis with polyangiitis"], "a": 0, "e": "The file calls IgA nephropathy the isolated kidney form of HSP, the IgA vasculitis.", "why": ["Correct: HSP, the skin, GI and joint IgA vasculitis.", "Goodpasture is anti-GBM disease.", "SLE is the secondary cause behind lupus nephritis.", "GPA is the pauci-immune ANCA disease."], "src": "Renal pathology, Illustrated edition · p. 6", "page": 6, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "isolated kidney form of Henoch-Schönlein purpura (HSP)"},
  {"t": "pathoN", "d": 2, "q": "RPGN is defined by crescents in:", "o": ["Every glomerulus of the kidney", "More than 50% of glomeruli", "Fewer than 50% of glomeruli", "One segment of one tuft"], "a": 1, "e": "Crescents must fill more than 50% of glomeruli for the diagnosis of RPGN.", "why": ["Every glomerulus is not the stated cut-off.", "Correct: crescents in over 50% of glomeruli.", "Under 50% would be a focal lesion.", "One segment describes a segmental lesion."], "src": "Renal pathology, Illustrated edition · p. 7", "page": 7, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "crescents in >50% of glomeruli"},
  {"t": "pathoN", "d": 2, "q": "The main epithelial cell forming a crescent is the:", "o": ["Mesangial cell of the stalk", "Endothelial cell of the tuft", "Parietal epithelial cell", "Visceral podocyte cell"], "a": 2, "e": "Crescents come from proliferated parietal epithelial cells of Bowman's capsule, not podocytes.", "why": ["Mesangial cells sit in the stalk, not the crescent.", "Endothelial cells line the capillary, not Bowman's space.", "Correct: parietal epithelial cells of the capsule.", "The file warns it is not the podocyte."], "src": "Renal pathology, Illustrated edition · p. 7", "page": 7, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Parietal epithelial cells proliferated, of Bowman’s capsule (NOT podocytes!)"},
  {"t": "pathoN", "d": 2, "q": "Type III RPGN shows on immunofluorescence:", "o": ["Linear IgG and C3", "Granular lumpy-bumpy deposits", "Mesangial IgA deposits", "No deposits on the GBM"], "a": 3, "e": "Type III is pauci-immune and ANCA-positive, so no deposits appear on the GBM.", "why": ["Linear IgG and C3 is type I, anti-GBM.", "Granular deposits belong to type II RPGN.", "Mesangial IgA is IgA nephropathy, not type III.", "Correct: pauci-immune means no deposits."], "src": "Renal pathology, Illustrated edition · p. 7", "page": 7, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Type III Pauci-immune (ANCA-positive)"},
  {"t": "pathoM", "d": 2, "q": "The name MPGN describes histology that combines:", "o": ["Thick GBM plus proliferation", "Thickened capsule plus fibrosis", "Hyaline nodules plus sclerosis", "Crescents plus necrosis"], "a": 0, "e": "Membrano- is the thickened GBM and proliferative is the mesangial and endothelial hypercellularity.", "why": ["Correct: thick GBM plus mesangial and endothelial proliferation.", "The capsule and fibrosis are not what the name describes.", "Hyaline nodules belong to diabetic nephropathy.", "Crescents and necrosis define RPGN."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Name = histology: Membrano- (thickened GBM) + Proliferative (mesangial & endothelial hypercellularity + leukocytes)."},
  {"t": "pathoM", "d": 2, "q": "The signature light microscopy sign of MPGN is called:", "o": ["Segmental scar with hyalinosis", "Double-contour tram-track", "Spike-and-dome", "Bloodless hypercellular tuft"], "a": 1, "e": "Mesangial interposition splits the GBM into a double contour, the tram-track sign.", "why": ["Segmental scarring with hyalinosis is FSGS.", "Correct: the double-contour or tram-track appearance.", "Spike-and-dome is the membranous EM sign.", "A bloodless tuft is ADPGN."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "mesangial cell interposition splits the GBM"},
  {"t": "pathoM", "d": 2, "q": "MPGN type I deposits are found:", "o": ["Subepithelially", "In the mesangial matrix", "Subendothelially", "Intramembranously"], "a": 2, "e": "Type I, the larger share, deposits subendothelially with IgG, C1, C3 and C4.", "why": ["Subepithelial deposits are membranous GN.", "Mesangial deposits are IgA nephropathy.", "Correct: type I deposits are subendothelial.", "Intramembranous deposits are type II."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Type I ~⅔ Subendothelial IgG + C1, C3, C4 (immune complex)"},
  {"t": "pathoM", "d": 3, "q": "MPGN type II (dense deposit disease) contains:", "o": ["IgG and C1", "IgA and C3", "IgG, IgM and C4", "C3 only"], "a": 3, "e": "Type II is C3 only, intramembranous, and is reclassified as C3 glomerulopathy.", "why": ["IgG with C1, C3 and C4 is type I.", "IgA in the mesangium is IgA nephropathy.", "IgG and IgM together are not the type II pattern.", "Correct: C3 only, with no immunoglobulin."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Type II (DDD) ~⅓ Intramembranous (inside GBM) C3 only (dense deposit disease"},
  {"t": "pathoM", "d": 1, "q": "Electron microscopy in minimal change disease shows:", "o": ["Diffuse foot-process effacement", "Subepithelial humps", "Intramembranous dense deposits", "Mesangial electron-dense deposits"], "a": 0, "e": "MCD flattens the podocyte foot processes diffusely, with no deposits.", "why": ["Correct: diffuse effacement of the foot processes.", "Subepithelial humps are ADPGN.", "Intramembranous dense deposits are MPGN II.", "Mesangial deposits are IgA nephropathy."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "diffuse effacement (flattening / loss) of podocyte foot processes."},
  {"t": "pathoM", "d": 1, "q": "Immunofluorescence in minimal change disease is:", "o": ["Positive for mesangial IgA", "Negative for deposits", "Granular for IgG and C3", "Linear for IgG"], "a": 1, "e": "MCD is light-negative and IF-negative: no immune-complex deposits at all.", "why": ["Mesangial IgA is IgA nephropathy.", "Correct: negative, with no immune-complex deposits.", "Granular IgG and C3 is membranous or PSGN.", "Linear IgG is Goodpasture disease."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Light-negative GN"},
  {"t": "pathoM", "d": 1, "q": "Minimal change disease is the leading cause of nephrotic syndrome in:", "o": ["Elderly patients over 60", "Neonates in the first month", "Children aged 2–3 years", "Adults aged 30–50 years"], "a": 2, "e": "MCD is the first cause in children, over 80% at ages two to three years.", "why": ["Elderly patients are not the stated peak.", "Neonates are not the group described.", "Correct: children, especially ages 2–3.", "Adults aged 30–50 are the membranous peak."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "#1 cause of nephrotic syndrome in children"},
  {"t": "pathoM", "d": 3, "q": "Immunofluorescence in FSGS shows IgM and C3 because they are:", "o": ["Deposited as immune complexes", "Bound to the GBM linearly", "Secreted by mesangial cells", "Trapped in the sclerotic scar"], "a": 3, "e": "FSGS traps IgM and C3 in the sclerotic areas; it is not true immune-complex deposition.", "why": ["The file states there are no true immune complexes.", "Linear GBM binding is anti-GBM disease.", "Mesangial secretion is not the mechanism given.", "Correct: non-specific trapping inside the sclerotic areas."], "src": "Renal pathology, Illustrated edition · p. 9", "page": 9, "c": "pathoM", "diff": "challenging", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "IgM & C3 trapped in sclerotic areas"},
  {"t": "pathoM", "d": 2, "q": "Electron microscopy in membranous glomerulopathy shows:", "o": ["Subepithelial spikes and domes", "Subendothelial tram-tracks", "Intramembranous dense bands", "Mesangial deposits with widening"], "a": 0, "e": "Dense subepithelial IgG deposits between the spikes give the spike-and-dome picture.", "why": ["Correct: subepithelial deposits with spike-and-dome.", "Subendothelial splitting is MPGN.", "Intramembranous bands are MPGN II.", "Mesangial deposits are IgA nephropathy."], "src": "Renal pathology, Illustrated edition · p. 9", "page": 9, "c": "pathoM", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "classic “spike-and-dome” appearance"},
  {"t": "pathoM", "d": 1, "q": "Membranous glomerulopathy is the leading cause of nephrotic syndrome in:", "o": ["Infants under one year", "Adults, peaking at 30–50", "Children, peaking at 2–3", "Adolescents at puberty"], "a": 1, "e": "Membranous is the first cause in adults, with a peak at 30 to 50 years.", "why": ["Infancy is not the group described.", "Correct: adults, peak 30–50 years.", "The 2–3 year peak belongs to MCD.", "Puberty is not the stated peak."], "src": "Renal pathology, Illustrated edition · p. 9", "page": 9, "c": "pathoM", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "#1 cause of nephrotic syndrome in adults (peak 30–50 yr; Male:Female ≈ 2:1)."},
  {"t": "pathoS", "d": 2, "q": "What share of FSGS patients progress to end-stage renal disease?", "o": ["About 5%", "About 95%", "About 50%", "About 20%"], "a": 2, "e": "The file puts FSGS progression to ESRD at about 50%, better in children.", "why": ["5% is far below the stated figure.", "95% is the childhood PSGN recovery rate.", "Correct: about 50% progress to ESRD.", "20% is the lower end of the IgA range."], "src": "Renal pathology, Illustrated edition · p. 9", "page": 9, "c": "pathoS", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "~50% progress to ESRD"},
  {"t": "pathoS", "d": 2, "q": "The proteinuria of minimal change disease is:", "o": ["Non-selective, all proteins", "Absent in most cases", "Heavy and mixed with fibrin", "Selective, albumin only"], "a": 3, "e": "MCD loses small negatively charged proteins, mainly albumin, so it is selective.", "why": ["Non-selective proteinuria is the FSGS pattern.", "MCD is a nephrotic disease, so proteinuria is heavy.", "Fibrin leak happens in severe injury such as RPGN.", "Correct: selective, mainly albumin."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoS", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "selective proteinuria (albumin) + lipiduria"},
  {"t": "pathoS", "d": 3, "q": "The pathognomonic nodule of diabetic nephropathy is called:", "o": ["Nodular glomerulosclerosis", "Diffuse mesangial sclerosis", "Segmental hyalinosis", "Crescentic proliferation"], "a": 0, "e": "Kimmelstiel-Wilson nodules are PAS-positive eosinophilic nodules at the tuft centre.", "why": ["Correct: nodular glomerulosclerosis, Kimmelstiel-Wilson.", "Diffuse sclerosis is the other diabetic lesion.", "Segmental hyalinosis is the FSGS lesion.", "Crescents are an RPGN finding."], "src": "Renal pathology, Illustrated edition · p. 10", "page": 10, "c": "pathoS", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Nodular glomerulosclerosis (Kimmelstiel-Wilson): one or more PAS-positive eosinophilic nodules"},
  {"t": "pathoS", "d": 3, "q": "Which is NOT one of the five classic diabetic kidney lesions?", "o": ["Atheroma of renal vessels", "Crescent formation", "Papillary necrosis", "Diffuse glomerulosclerosis"], "a": 1, "e": "The five are diffuse sclerosis, nodular sclerosis, papillary necrosis, pyelonephritis and atheroma.", "why": ["Atheroma of renal vessels is the fifth lesion.", "Correct: crescents are not one of the five lesions.", "Papillary necrosis is the third lesion.", "Diffuse glomerulosclerosis is the first lesion."], "src": "Renal pathology, Illustrated edition · p. 10", "page": 10, "c": "pathoS", "diff": "challenging", "shape": "negative", "cog": "understand", "fam": "", "sweep": false, "quote": "the 5 classic lesions of Diabetic Nephropathy (DM ≥12 yrs)"},
  {"t": "pathoS", "d": 2, "q": "Stage 1 of diabetic nephropathy is:", "o": ["Chronic renal failure", "Papillary necrosis", "Microalbuminuria", "Nephrotic syndrome"], "a": 2, "e": "Stage 1 is microalbuminuria, silent, before any symptom appears.", "why": ["CRF is stage 3, the ESRD cause.", "Papillary necrosis is a lesion, not a stage.", "Correct: microalbuminuria, and it is silent at this stage.", "Nephrotic syndrome is stage 2."], "src": "Renal pathology, Illustrated edition · p. 10", "page": 10, "c": "pathoS", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "STAGE 1 Microalbuminuria (silent!)"},
  {"t": "pathoS", "d": 3, "q": "Lupus nephritis Class IV is described as:", "o": ["Focal proliferative, <50%", "Mesangial proliferation only", "Advanced diffuse sclerosis", "Diffuse proliferative, >50%"], "a": 3, "e": "Class IV is diffuse proliferative, in more than 50% of glomeruli, and the most aggressive.", "why": ["Under 50% is Class III, the focal type.", "Mesangial proliferation alone is Class II.", "Advanced sclerosis is Class VI.", "Correct: diffuse proliferative in over 50% of glomeruli."], "src": "Renal pathology, Illustrated edition · p. 11", "page": 11, "c": "pathoS", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "MOST AGGRESSIVE (“Active Lupus Nephritis”)"},
  {"t": "pathoS", "d": 2, "q": "Wire loops in lupus nephritis are formed by:", "o": ["Large subendothelial deposits", "Subepithelial spikes and domes", "Mesangial IgA deposits", "Fibrin inside Bowman's space"], "a": 0, "e": "Wire loops are large subendothelial deposits that thicken the basement membrane.", "why": ["Correct: large subendothelial deposits thicken the BM.", "Spikes and domes are the membranous lesion.", "Mesangial IgA is IgA nephropathy.", "Fibrin in Bowman's space makes crescents."], "src": "Renal pathology, Illustrated edition · p. 11", "page": 11, "c": "pathoS", "diff": "moderate", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Wire loops: large subendothelial deposits thicken the BM."},
  {"t": "pathoS", "d": 3, "q": "Renal failure accounts for what share of SLE deaths?", "o": ["Nearly all of them", "More than one third", "Less than one tenth", "About three quarters"], "a": 1, "e": "The file states renal failure causes more than a third of SLE deaths.", "why": ["Nearly all is far above the stated share.", "Correct: more than one third of SLE deaths.", "Under a tenth is too low for the figure given.", "Three quarters is above the stated share."], "src": "Renal pathology, Illustrated edition · p. 11", "page": 11, "c": "pathoS", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Renal failure causes >⅓ of SLE deaths."},
  {"t": "pathoN", "d": 2, "q": "Which disease may progress to ESRD in 20–50% over 20 years?", "o": ["Acute post-strep GN", "Membranous glomerulopathy", "IgA nephropathy", "Minimal change disease"], "a": 2, "e": "The file puts IgA nephropathy at 20–50% progression to ESRD over 20 years.", "why": ["About 95% of PSGN children recover completely.", "Membranous is listed as progressive, without that figure.", "Correct: IgA nephropathy, 20–50% over 20 years.", "MCD is steroid-responsive with an excellent outcome."], "src": "Renal pathology, Illustrated edition · p. 6", "page": 6, "c": "pathoN", "diff": "moderate", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "20–50% may progress to ESRD over 20 years"},
  {"t": "pathoS", "d": 3, "q": "Immunofluorescence in diabetic nephropathy is:", "o": ["Granular for IgG and C3", "Linear for IgA", "Pauci-immune with no staining", "Negative for immune complexes"], "a": 3, "e": "Diabetes is negative for immune complexes, though non-specific linear IgG can appear and must not be read as anti-GBM.", "why": ["Granular IgG and C3 is membranous or PSGN.", "Linear IgA is not a described pattern here.", "Pauci-immune describes ANCA RPGN, not diabetes.", "Correct: negative, with no immune complexes."], "src": "Renal pathology, Illustrated edition · p. 13", "page": 13, "c": "pathoS", "diff": "challenging", "shape": "recall", "cog": "understand", "fam": "", "sweep": false, "quote": "Negative for immune complexes; non-specific linear IgG staining can be seen in diabetes"},
  {"t": "pathoN", "d": 3, "q": "Rapidly progressive GN is defined by loss of renal function leading to:", "o": ["Worst, ends in ARF", "Progressive, over decades", "Excellent with steroids", "Complete in 95% of cases"], "a": 0, "e": "RPGN means rapid loss of renal function to acute renal failure within weeks to months.", "why": ["Correct: acute renal failure, the worst course.", "Progressive over decades fits membranous.", "Steroid-responsive is MCD.", "95% recovery belongs to childhood PSGN."], "src": "Renal pathology, Illustrated edition · p. 7", "page": 7, "c": "pathoN", "diff": "challenging", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "rapid loss of renal function progressing to acute renal failure (ARF)"},
  {"t": "pathoM", "d": 1, "q": "The response of minimal change disease to corticosteroids is:", "o": ["Chronic renal failure", "Steroids work", "About 50% reach ESRD", "Progressive to sclerosis"], "a": 1, "e": "The file gives minimal change disease an excellent response to corticosteroids.", "why": ["Chronic renal failure is the MPGN outcome.", "Correct: steroid-responsive, marked with a tick.", "About 50% ESRD is the FSGS outcome.", "Progressive sclerosis fits membranous."], "src": "Renal pathology, Illustrated edition · p. 8", "page": 8, "c": "pathoM", "diff": "easy", "shape": "recall", "cog": "remember", "fam": "", "sweep": false, "quote": "Excellent response to corticosteroids"}
];

/* Urinary parasites · S. haematobium, W. bancrofti, T. vaginalis (pp. 1-5) - imported from his own JSON, one set of its own.
   Every field is carried through: source page, verbatim quote, difficulty,
   the explanation and the rationale for each distractor. */
const MCQ_PARASITO = [
 {"id":"parasito-1mo0jsn","t":"parasitoUrinary","c":"S6","src":"Parasitology · urinary parasites","page":1,"q":"Schistosome eggs are found in the urine because they:","o":["penetrate the bladder wall into its cavity","are filtered through the glomeruli","are carried from the portal vein in the blood","multiply within the bladder mucosa"],"a":0,"e":"Eggs laid in the tissues and veins around the bladder cross the bladder wall into the lumen and pass out with urine, which the lecture called the open lesion, and bladder wall contraction helps expel them. Eggs are not filtered by glomeruli, are not carried to the bladder in the bloodstream, and do not multiply there.","why":["Correct: Eggs laid in the tissues and veins around the bladder cross the bladder wall into the lumen and pass out with urine, which the lecture called the open lesion, and bladder wall contraction helps expel them. Eggs are not filtered by glomeruli, are not carried to the bladder in the bloodstream, and do not multiply there.","Glomerular filtration removes small solutes, not schistosome eggs.","The bloodstream carries the worms to the vesical plexus, not the eggs to the lumen.","The source describes egg deposition, not multiplication in the mucosa."],"diff":"medium","shape":"Eggs are found in urine because they:","cog":"understanding","fam":"route of egg excretion","sweep":false,"quote":"جزء من البيض بيخترق جدار المثانة"},
 {"id":"parasito-linhad","t":"parasitoUrinary","c":"W3","src":"Parasitology · urinary parasites","page":3,"q":"The mosquito injects the infective stage, whereas the microfilaria is the stage that:","o":["develops in the thoracic muscles of the mosquito","penetrates the skin of the next human host","is excreted in the urine and reaches water","circulates in blood and is taken up by a mosquito"],"a":3,"e":"The reference separates the two roles: the filariform larva is what the mosquito injects, while the microfilaria circulates in peripheral blood and is taken up by the next mosquito, in which it develops to L1 and L3. Development in the thoracic muscles happens after uptake, not before, and it neither penetrates skin nor is excreted in urine.","why":["Thoracic-muscle development happens after the mosquito takes the blood meal.","Skin penetration is the schistosome route.","Microfilariae are sought in blood, not in urine.","Correct: The reference separates the two roles: the filariform larva is what the mosquito injects, while the microfilaria circulates in peripheral blood and is taken up by the next mosquito, in which it develops to L1 and L3. Development in the thoracic muscles happens after uptake, not before, and it neither penetrates skin nor is excreted in urine."],"diff":"medium","shape":"The microfilaria is the stage that:","cog":"understanding","fam":"developmental stages","sweep":false,"quote":"الـ infective stage"},
 {"id":"parasito-10kp1sm","t":"parasitoUrinary","c":"S19","src":"Parasitology · urinary parasites","page":2,"q":"Chronic egg-induced irritation of the bladder leads to cancer through which sequence?","o":["Transitional epithelium, pre-cancer, adenocarcinoma","Squamous metaplasia, pre-cancer, squamous cell carcinoma","Chronic cystitis, granuloma, squamous cell carcinoma","Sandy patch, ulceration, transitional cell carcinoma"],"a":1,"e":"The lecture described transitional epithelium giving way to squamous metaplasia, then a pre-cancer stage, then squamous cell carcinoma, and the reference states that S. haematobium is carcinogenic. The other sequences skip the metaplastic step or keep the original transitional epithelium as the tumour type, which the source does not describe.","why":["Skips the squamous metaplasia the source places before the pre-cancer stage.","Correct: The lecture described transitional epithelium giving way to squamous metaplasia, then a pre-cancer stage, then squamous cell carcinoma, and the reference states that S. haematobium is carcinogenic. The other sequences skip the metaplastic step or keep the original transitional epithelium as the tumour type, which the source does not describe.","Replaces the metaplastic sequence with an unrelated chronic inflammatory path.","Keeps transitional epithelium as the tumour type, contrary to the metaplasia sequence."],"diff":"hard","shape":"Which sequence:","cog":"application","fam":"multi-step mechanism","sweep":false,"quote":"ممكن يوصل إلى squamous metaplasia"},
 {"id":"parasito-1bpywmt","t":"parasitoUrinary","c":"T6","src":"Parasitology · urinary parasites","page":4,"q":"Trichomonas vaginalis multiplies by:","o":["transverse binary fission","schizogony with nuclear division","longitudinal binary fission","budding of the trophozoite","multiple fission of the nucleus"],"a":2,"e":"The reference states longitudinal binary fission, and the whole cycle is completed in one host. Transverse fission, schizogony and budding are not described for this organism.","why":["Transverse fission is not the division described.","Schizogony is not described for this organism.","Correct: The reference states longitudinal binary fission, and the whole cycle is completed in one host. Transverse fission, schizogony and budding are not described for this organism.","Budding is not described for this organism.","The source gives longitudinal binary fission only."],"diff":"easy","shape":"X multiplies by:","cog":"recall","fam":"reproduction","sweep":false,"quote":"longitudinal binary fission"},
 {"id":"parasito-5h7kw2","t":"parasitoUrinary","c":"S12","src":"Parasitology · urinary parasites","page":2,"q":"The characteristic urinary symptom of the egg-deposition stage is:","o":["painless terminal haematuria","offensive frothy discharge","chyluria","oliguria with rising creatinine"],"a":0,"e":"The reference singles out painless terminal haematuria as the most important sign of egg deposition. A frothy offensive discharge belongs to trichomoniasis, chyluria to ruptured filarial lymph varices, and oliguria with rising creatinine to acute tubular injury. Chyluria is the nearest miss because it also makes the urine abnormal, but it comes from lymph in the urine in filariasis.","why":["Correct: The reference singles out painless terminal haematuria as the most important sign of egg deposition. A frothy offensive discharge belongs to trichomoniasis, chyluria to ruptured filarial lymph varices, and oliguria with rising creatinine to acute tubular injury. Chyluria is the nearest miss because it also makes the urine abnormal, but it comes from lymph in the urine in filariasis.","A frothy offensive discharge is the trichomoniasis presentation.","Chyluria follows rupture of filarial lymph varices.","Oliguria with rising creatinine is a feature of acute tubular injury."],"diff":"easy","shape":"The X is:","cog":"recall","fam":"clinical pictures","sweep":false,"quote":"painless terminal hematuria"},
 {"id":"parasito-1cxhr6","t":"parasitoUrinary","c":"T1","src":"Parasitology · urinary parasites","page":4,"q":"Trichomonas vaginalis is best described as a:","o":["a nematode transmitted by the bite of a mosquito","a trematode acquired by wading in canal water","a fungus colonising the vaginal mucosa","a protozoan causing a sexually transmitted disease"],"a":3,"e":"The reference defines it as a protozoan parasite causing trichomoniasis, a sexually transmitted disease. The mosquito-borne worm is W. bancrofti, the canal-water fluke is S. haematobium, and no fungus is described.","why":["A mosquito-borne nematode describes W. bancrofti.","A canal-water trematode describes S. haematobium.","No fungus is described in the source.","Correct: The reference defines it as a protozoan parasite causing trichomoniasis, a sexually transmitted disease. The mosquito-borne worm is W. bancrofti, the canal-water fluke is S. haematobium, and no fungus is described."],"diff":"easy","shape":"X is best described as:","cog":"recall","fam":"classification of parasites","sweep":false,"quote":"protozoan parasite"},
 {"id":"parasito-o1xsz0","t":"parasitoUrinary","c":"T13","src":"Parasitology · urinary parasites","page":5,"q":"A woman has an offensive frothy discharge and a wet mount shows motile flagellates. The treatment is:","o":["40 mg/kg orally as a single dose once","6 mg/kg orally for twelve consecutive days","2 g orally once or 500 mg twice daily for 7 days","150 µg/kg orally as a single dose, repeated","500 mg orally once weekly for four weeks"],"a":2,"e":"Two steps: the discharge and motile flagellates identify trichomoniasis, and the reference gives metronidazole 2 g orally once or 500 mg twice daily for 7 days. The other regimens belong to schistosomiasis, filariasis and the filarial alternative.","why":["40 mg/kg as a single dose is praziquantel.","6 mg/kg for 12 days is DEC.","Correct: Two steps: the discharge and motile flagellates identify trichomoniasis, and the reference gives metronidazole 2 g orally once or 500 mg twice daily for 7 days. The other regimens belong to schistosomiasis, filariasis and the filarial alternative.","150 µg/kg as a single dose is ivermectin.","No weekly regimen is given in the source."],"diff":"hard","shape":"The treatment is:","cog":"application","fam":"drug regimens","sweep":false,"quote":"كجرعة واحدة"},
 {"id":"parasito-si52iz","t":"parasitoUrinary","c":"S24","src":"Parasitology · urinary parasites","page":2,"q":"At high magnification, a viable schistosome egg may show:","o":["jerky twitching motility","longitudinal binary fission","four anterior flagella","flame-cell movement"],"a":3,"e":"The reference states that at high power the flame cells can be seen moving inside the miracidium of a viable egg. Jerky twitching motility, longitudinal binary fission and four anterior flagella are features of the Trichomonas trophozoite.","why":["Jerky twitching motility describes the Trichomonas trophozoite.","Longitudinal binary fission is how Trichomonas multiplies.","Four anterior flagella belong to the Trichomonas trophozoite.","Correct: The reference states that at high power the flame cells can be seen moving inside the miracidium of a viable egg. Jerky twitching motility, longitudinal binary fission and four anterior flagella are features of the Trichomonas trophozoite."],"diff":"easy","shape":"A viable egg may show:","cog":"recall","fam":"microscopic features","sweep":false,"quote":"مع التكبير العالي ممكن نشوف حركة الـ flame cells"},
 {"id":"parasito-1857nk3","t":"parasitoUrinary","c":"T11","src":"Parasitology · urinary parasites","page":5,"q":"The characteristic motility of Trichomonas trophozoites in a wet mount is:","o":["jerky and twitching","slow and gliding","corkscrew and lashing","sluggish and amoeboid","Darting and spinning"],"a":0,"e":"The reference describes the trophozoite's characteristic shape and motility as jerky and twitching in the saline wet mount. The other descriptions are not used for this organism in the source.","why":["Correct: The reference describes the trophozoite's characteristic shape and motility as jerky and twitching in the saline wet mount. The other descriptions are not used for this organism in the source.","Gliding motility is not the description used.","A corkscrew movement is not the description used.","An amoeboid movement is not the description used.","Not the motility described for this organism."],"diff":"easy","shape":"The motility is:","cog":"recall","fam":"microscopic features","sweep":false,"quote":"jerky and twitching motility"},
 {"id":"parasito-6v85pk","t":"parasitoUrinary","c":"S18","src":"Parasitology · urinary parasites","page":2,"q":"In chronic urinary schistosomiasis, inflammation of the bladder mucosa begins at the:","o":["trigone","dome","ureteric orifices","anterior wall"],"a":0,"e":"The reference states that the trigone is affected first and the inflammation may then extend to the whole bladder mucosa. No order is given for the other sites in the source.","why":["Correct: The reference states that the trigone is affected first and the inflammation may then extend to the whole bladder mucosa. No order is given for the other sites in the source.","The dome is not described as the starting point.","The ureteric orifices are not given this role in the source.","The anterior wall is not described as the starting point."],"diff":"medium","shape":"Inflammation begins at the:","cog":"understanding","fam":"topography of lesions","sweep":false,"quote":"في البداية الـ trigone"},
 {"id":"parasito-zxnb3s","t":"parasitoUrinary","c":"W17","src":"Parasitology · urinary parasites","page":4,"q":"A patient is given diethylcarbamazine 6 mg/kg for 12 days. The parasite being treated is:","o":["Schistosoma haematobium","Trichomonas vaginalis","Wuchereria bancrofti","Bulinus truncatus"],"a":2,"e":"Two steps: the regimen identifies the drug, and DEC is the drug of choice for bancroftian filariasis. Praziquantel treats schistosomiasis, metronidazole treats trichomoniasis, and Bulinus is the snail host.","why":["Schistosomiasis is treated with praziquantel.","Trichomoniasis is treated with metronidazole.","Correct: Two steps: the regimen identifies the drug, and DEC is the drug of choice for bancroftian filariasis. Praziquantel treats schistosomiasis, metronidazole treats trichomoniasis, and Bulinus is the snail host.","Bulinus is the intermediate host, not a parasite treated with DEC."],"diff":"hard","shape":"The parasite is:","cog":"application","fam":"regimen to organism","sweep":false,"quote":"Diethylcarbamazine"},
 {"id":"parasito-igy2ts","t":"parasitoUrinary","c":"S7","src":"Parasitology · urinary parasites","page":1,"q":"Hatching of Schistosoma haematobium eggs is stimulated by:","o":["centrifugation of the urine sample","dilution in fresh water in sunlight","addition of concentrated saline","storage of the sample in the dark"],"a":1,"e":"The reference states that when eggs reach fresh water and are exposed to dilution and sunlight they hatch and release miracidia. Centrifugation is only a step in preparing the deposit for microscopy, saline does not stimulate hatching, and darkness is the opposite of the stated stimulus.","why":["Centrifugation concentrates eggs; it does not trigger hatching.","Correct: The reference states that when eggs reach fresh water and are exposed to dilution and sunlight they hatch and release miracidia. Centrifugation is only a step in preparing the deposit for microscopy, saline does not stimulate hatching, and darkness is the opposite of the stated stimulus.","Saline is not the stimulus described.","Darkness is the opposite of the stated stimulus."],"diff":"medium","shape":"Hatching is stimulated by:","cog":"understanding","fam":"hatching requirements","sweep":false,"quote":"hatching"},
 {"id":"parasito-p0v89r","t":"parasitoUrinary","c":"S20","src":"Parasitology · urinary parasites","page":2,"q":"Stone formation in urinary schistosomiasis is favoured because egg deposits and blood clots:","o":["raise the acidity of the urine","obstruct the ureteric orifice partially","introduce bacteria into the bladder wall","a rise in the pH of the urine","act as a centre for crystal deposition"],"a":4,"e":"The reference states that egg deposits and blood clots can become a centre for stone formation and names oxalate and uric acid as the crystals deposited around them. It gives no role to urinary acidity, does not describe stone formation by orifice obstruction, and does not invoke bacteria.","why":["The source attaches no stone formation to urinary acidity.","Orifice obstruction is not the mechanism given for stone formation.","Bacteria cause chronic cystitis in the source, not stones.","The source attaches no stone formation to urinary pH.","Correct: The reference states that egg deposits and blood clots can become a centre for stone formation and names oxalate and uric acid as the crystals deposited around them. It gives no role to urinary acidity, does not describe stone formation by orifice obstruction, and does not invoke bacteria."],"diff":"medium","shape":"X is favoured because:","cog":"understanding","fam":"mechanism of complication","sweep":false,"quote":"ترسبات البيض والـ blood clots"},
 {"id":"parasito-oyph94","t":"parasitoUrinary","c":"T2","src":"Parasitology · urinary parasites","page":4,"q":"In the male, Trichomonas vaginalis lives in the:","o":["testis and epididymis","prostate and urethra","bladder and ureter","lymphatic vessels"],"a":1,"e":"The reference gives the urogenital tract as the habitat: vagina and urethra in the female, prostate and urethra in the male. The testis and epididymis appear only as sites of inflammation in filariasis, and the bladder, ureter and lymphatics are not habitats of this organism.","why":["The testis and epididymis are sites of inflammation in filariasis.","Correct: The reference gives the urogenital tract as the habitat: vagina and urethra in the female, prostate and urethra in the male. The testis and epididymis appear only as sites of inflammation in filariasis, and the bladder, ureter and lymphatics are not habitats of this organism.","The bladder and ureter are not the described habitat.","Lymphatic vessels house adult filarial worms."],"diff":"easy","shape":"X lives in the:","cog":"recall","fam":"habitat","sweep":false,"quote":"في الذكر الـ prostate"},
 {"id":"parasito-frxmvq","t":"parasitoUrinary","c":"S28","src":"Parasitology · urinary parasites","page":3,"q":"Which of the following is a biological method of snail control?","o":["Lining the canal banks with concrete","Closing the canals during the winter months","Drying the canals wherever possible","Placing palm-frond traps at canal entrances","Introducing ducks, geese, fish and Marisa snails"],"a":4,"e":"The reference groups ducks, geese, fish and Marisa snails as natural enemies used in biological control. Concrete lining, winter closure, drying and palm-frond traps are listed as physical measures.","why":["Concrete lining is a physical measure against aquatic plants.","Winter closure is a physical measure.","Drying canals is a physical measure.","Palm-frond traps are a physical measure.","Correct: The reference groups ducks, geese, fish and Marisa snails as natural enemies used in biological control. Concrete lining, winter closure, drying and palm-frond traps are listed as physical measures."],"diff":"medium","shape":"Which is biological:","cog":"understanding","fam":"classification of measures","sweep":false,"quote":"تشمل استخدام الأعداء الطبيعية زي البط والإوز"},
 {"id":"parasito-cpa9pz","t":"parasitoUrinary","c":"W14","src":"Parasitology · urinary parasites","page":3,"q":"Hydrocele fluid aspirated from a man in an endemic area may contain:","o":["microfilariae","schistosome eggs","trichomonas trophozoites","filariform larvae"],"a":0,"e":"Two steps: the hydrocele points to bancroftian filariasis, and the reference lists hydrocele fluid among the specimens in which microfilariae may be demonstrated. Schistosome eggs are sought in urine, trophozoites in genital secretions, and the filariform larva is the mosquito-borne infective stage.","why":["Correct: Two steps: the hydrocele points to bancroftian filariasis, and the reference lists hydrocele fluid among the specimens in which microfilariae may be demonstrated. Schistosome eggs are sought in urine, trophozoites in genital secretions, and the filariform larva is the mosquito-borne infective stage.","Schistosome eggs are sought in urine.","Trophozoites are sought in discharge, urine or prostatic secretions.","The filariform larva is injected by the mosquito."],"diff":"hard","shape":"The fluid may contain:","cog":"application","fam":"specimen and stage","sweep":false,"quote":"hydrocele"},
 {"id":"parasito-d67n58","t":"parasitoUrinary","c":"S26","src":"Parasitology · urinary parasites","page":2,"q":"Which of the following is NOT an immunological method of diagnosing urinary schistosomiasis?","o":["Circumoval precipitation test","ELISA on the urine sample","Indirect haemagglutination test","Egg hatching in fresh water"],"a":3,"e":"The reference lists the circumoval precipitation test, ELISA and indirect haemagglutination under immunodiagnosis, so all three are true immunological methods. Hatching after dilution with fresh water is a direct parasitological technique that demonstrates miracidia, not an immunological test.","why":["The circumoval precipitation test is listed under immunodiagnosis.","ELISA is listed under immunodiagnosis.","Indirect haemagglutination is listed under immunodiagnosis.","Correct: The reference lists the circumoval precipitation test, ELISA and indirect haemagglutination under immunodiagnosis, so all three are true immunological methods. Hatching after dilution with fresh water is a direct parasitological technique that demonstrates miracidia, not an immunological test."],"diff":"medium","shape":"Which is NOT:","cog":"understanding","fam":"diagnostic categories","sweep":false,"quote":"زي circumoval precipitation test"},
 {"id":"parasito-hpsl6c","t":"parasitoUrinary","c":"T3","src":"Parasitology · urinary parasites","page":4,"q":"Because no cyst is formed in its cycle, the stage that must survive transfer to a new host is the:","o":["egg","trophozoite","filariform larva","miracidium"],"a":1,"e":"The reference states that the trophozoite is the only stage in the life cycle and is also the infective stage, with no cyst required. The egg belongs to the schistosome, the filariform larva to the filaria, and the miracidium to the schistosome cycle in water.","why":["The egg is a schistosome stage.","Correct: The reference states that the trophozoite is the only stage in the life cycle and is also the infective stage, with no cyst required. The egg belongs to the schistosome, the filariform larva to the filaria, and the miracidium to the schistosome cycle in water.","The filariform larva is the filarial infective stage.","The miracidium is the stage that enters the snail."],"diff":"medium","shape":"X is the stage that:","cog":"understanding","fam":"developmental stages","sweep":false,"quote":"الـ infective stage"},
 {"id":"parasito-ohh26q","t":"parasitoUrinary","c":"S3","src":"Parasitology · urinary parasites","page":1,"q":"A boy bathes in an irrigation canal and weeks later has haematuria. The stage that entered his body at the canal is the:","o":["miracidium","filariform larva","furcocercous cercaria","trophozoite"],"a":2,"e":"Two steps: the canal contact points to schistosomiasis, and the reference names the furcocercous cercaria as the stage that penetrates human skin. The miracidium is the stage that enters the snail, the filariform larva is injected by a mosquito, and the trophozoite is the Trichomonas stage.","why":["The miracidium enters the snail, not humans.","The filariform larva is injected by Culex.","Correct: Two steps: the canal contact points to schistosomiasis, and the reference names the furcocercous cercaria as the stage that penetrates human skin. The miracidium is the stage that enters the snail, the filariform larva is injected by a mosquito, and the trophozoite is the Trichomonas stage.","The trophozoite is the Trichomonas stage."],"diff":"hard","shape":"The stage is the:","cog":"application","fam":"stage identification","sweep":false,"quote":"cercaria هي المرحلة اللي بتدخل الإنسان"},
 {"id":"parasito-1pjxdpn","t":"parasitoUrinary","c":"S11","src":"Parasitology · urinary parasites","page":2,"q":"A patient develops fever, rash, myalgia and arthralgia a few weeks after swimming in a canal. The likely diagnosis is:","o":["Chronic cystitis","Acute schistosomiasis","Bancroftian filariasis","Trichomoniasis"],"a":1,"e":"Two steps: the canal exposure points to schistosomiasis, and the serum-sickness-like picture with fever, rash, myalgia and arthralgia is how the reference describes the acute stage. Chronic cystitis is a late bladder complication, and the other two infections are acquired by mosquito bite and sexual contact.","why":["Chronic cystitis is a late bladder complication.","Correct: Two steps: the canal exposure points to schistosomiasis, and the serum-sickness-like picture with fever, rash, myalgia and arthralgia is how the reference describes the acute stage. Chronic cystitis is a late bladder complication, and the other two infections are acquired by mosquito bite and sexual contact.","Filariasis is acquired by a mosquito bite.","Trichomoniasis is sexually transmitted."],"diff":"hard","shape":"The diagnosis is:","cog":"application","fam":"clinical reasoning","sweep":false,"quote":"acute schistosomiasis"},
 {"id":"parasito-i380s1","t":"parasitoUrinary","c":"T6","src":"Parasitology · urinary parasites","page":4,"q":"The incubation period of trichomoniasis is about:","o":["10 days","3 days","12 days","6 months"],"a":0,"e":"The reference gives an incubation period of about 10 days. Twelve days is the duration of DEC treatment for filariasis and 6 months is the interval before repeating ivermectin; 3 days is not given in the source.","why":["Correct: The reference gives an incubation period of about 10 days. Twelve days is the duration of DEC treatment for filariasis and 6 months is the interval before repeating ivermectin; 3 days is not given in the source.","Three days is not given in the source.","Twelve days is the DEC course for filariasis.","Six months is the ivermectin repeat interval."],"diff":"easy","shape":"The incubation period is about:","cog":"recall","fam":"numerical facts","sweep":false,"quote":"فترة الحضانة حوالي 10"},
 {"id":"parasito-wfcevq","t":"parasitoUrinary","c":"S24","src":"Parasitology · urinary parasites","page":2,"q":"Which finding in a urine sample indicates that the schistosome eggs present are no longer viable?","o":["A transparent shell with surrounding red cells","Opaque contents with irregular dark structures","Flame-cell movement at high magnification","Hatching after distilled water is added"],"a":1,"e":"The reference describes dead eggs as opaque, holding irregular dark structures and failing to hatch, while viable eggs are transparent, may be surrounded by red cells, may show flame-cell movement and hatch after distilled water is added. The three other findings are the features of viable eggs.","why":["A transparent shell with red cells is a feature of viable eggs.","Correct: The reference describes dead eggs as opaque, holding irregular dark structures and failing to hatch, while viable eggs are transparent, may be surrounded by red cells, may show flame-cell movement and hatch after distilled water is added. The three other findings are the features of viable eggs.","Flame-cell movement shows the miracidium is alive.","Hatching after distilled water proves viability."],"diff":"hard","shape":"Which finding indicates:","cog":"application","fam":"interpretation of findings","sweep":false,"quote":"الـ dead eggs"},
 {"id":"parasito-1j73kxz","t":"parasitoUrinary","c":"T13","src":"Parasitology · urinary parasites","page":5,"q":"Both sexual partners are treated in trichomoniasis because:","o":["the drug acts only when two people take it","treating one partner alone allows return of infection","the parasite is transmitted by contaminated towels","resistance develops in the untreated partner"],"a":1,"e":"The reference states that treating both partners together is recommended because treating one side and leaving the other exposes the relationship to return of the infection. The drug's action does not depend on a second person taking it, and towels and resistance are not the reason given.","why":["The drug's effect does not depend on a second person taking it.","Correct: The reference states that treating both partners together is recommended because treating one side and leaving the other exposes the relationship to return of the infection. The drug's action does not depend on a second person taking it, and towels and resistance are not the reason given.","Towels are a possible route, not the reason for treating both partners.","Resistance is not the reason given."],"diff":"medium","shape":"Both partners are treated because:","cog":"understanding","fam":"rationale for management","sweep":false,"quote":"عودة العدوى"},
 {"id":"parasito-foz8aj","t":"parasitoUrinary","c":"S18","src":"Parasitology · urinary parasites","page":2,"q":"Cystoscopy shows sandy patches and biopsy shows squamous metaplasia. The expected history is:","o":["a recent attack of acute schistosomiasis","chronic trichomoniasis of the genital tract","long-standing S. haematobium infection","bancroftian filariasis of the lymphatics"],"a":2,"e":"Two steps: sandy patches with squamous metaplasia are the chronic bladder changes, and these follow long-standing urinary schistosomiasis. Acute schistosomiasis is a serum-sickness-like illness without these bladder changes, and the other two infections do not produce sandy patches.","why":["Acute schistosomiasis does not produce sandy patches or metaplasia.","Trichomoniasis affects the genital tract, not the bladder mucosa.","Correct: Two steps: sandy patches with squamous metaplasia are the chronic bladder changes, and these follow long-standing urinary schistosomiasis. Acute schistosomiasis is a serum-sickness-like illness without these bladder changes, and the other two infections do not produce sandy patches.","Filariasis affects lymphatics."],"diff":"hard","shape":"The history is:","cog":"application","fam":"findings to history","sweep":false,"quote":"sandy patch"},
 {"id":"parasito-3bi58w","t":"parasitoUrinary","c":"S12","src":"Parasitology · urinary parasites","page":2,"q":"Early schistosomal haematuria is easily overlooked because the blood is:","o":["confined to the first drops of urine","present only after exercise","microscopic","mixed with chyle"],"a":2,"e":"The lecture stressed that the blood is initially microscopic and need not be visible to the patient, becoming gross only in severe infection. The blood appears at the end of micturition rather than the start, the reference attaches no role to exercise, and chyle in urine is a filarial finding.","why":["The blood appears terminally, not in the first drops.","The source attaches no role to exercise.","Correct: The lecture stressed that the blood is initially microscopic and need not be visible to the patient, becoming gross only in severe infection. The blood appears at the end of micturition rather than the start, the reference attaches no role to exercise, and chyle in urine is a filarial finding.","Chyle in urine is filarial."],"diff":"medium","shape":"The blood is:","cog":"understanding","fam":"clinical reasoning","sweep":false,"quote":"الدم في البداية بيكون microscopic"},
 {"id":"parasito-1pg8uwk","t":"parasitoUrinary","c":"S6","src":"Parasitology · urinary parasites","page":1,"q":"A patient's terminal urine shows eggs with a terminal spine. The parasite is:","o":["Wuchereria bancrofti","Trichomonas vaginalis","Bulinus truncatus","Schistosoma haematobium"],"a":3,"e":"Two steps: the egg in terminal urine with a terminal spine identifies S. haematobium, whose adults lie in the vesical plexus. W. bancrofti is diagnosed by microfilariae in blood, Trichomonas by trophozoites in discharge, and Bulinus is the snail host.","why":["W. bancrofti is identified by microfilariae in blood.","Trichomonas is identified by trophozoites in discharge.","Bulinus is the intermediate host.","Correct: Two steps: the egg in terminal urine with a terminal spine identifies S. haematobium, whose adults lie in the vesical plexus. W. bancrofti is diagnosed by microfilariae in blood, Trichomonas by trophozoites in discharge, and Bulinus is the snail host."],"diff":"hard","shape":"The parasite is:","cog":"application","fam":"finding to organism","sweep":false,"quote":"terminal spine"},
 {"id":"parasito-1omp605","t":"parasitoUrinary","c":"S19","src":"Parasitology · urinary parasites","page":2,"q":"Squamous metaplasia of the bladder mucosa in chronic schistosomiasis represents:","o":["the normal lining of the bladder mucosa","a change from the normal transitional epithelium","a reaction to secondary bacterial infection","the earliest change after cercarial penetration"],"a":1,"e":"The reference states that the normal lining is transitional epithelium and that chronic irritation and inflammation change its nature, producing squamous metaplasia and later a pre-cancer stage. It is not the normal lining, it is not attributed to the secondary bacterial infection, and it is a late rather than an early change.","why":["The normal lining is transitional epithelium.","Correct: The reference states that the normal lining is transitional epithelium and that chronic irritation and inflammation change its nature, producing squamous metaplasia and later a pre-cancer stage. It is not the normal lining, it is not attributed to the secondary bacterial infection, and it is a late rather than an early change.","Secondary bacterial infection leads to chronic cystitis, not metaplasia.","Metaplasia is a chronic change, not an early one."],"diff":"medium","shape":"X represents:","cog":"understanding","fam":"epithelial types","sweep":false,"quote":"transitional epithelium"},
 {"id":"parasito-2lck9z","t":"parasitoUrinary","c":"S17","src":"Parasitology · urinary parasites","page":2,"q":"Sandy patches of the bladder are best demonstrated by:","o":["cystoscopy","urine culture","circumoval precipitation test","egg hatching technique","Plain abdominal radiograph"],"a":0,"e":"The lecture stressed that the sandy patch is very important in pathology and can be seen by cystoscopy or endoscope. Urine culture looks for bacteria, and the circumoval precipitation test and hatching technique are used on urine to demonstrate eggs or miracidia, not the mucosal surface.","why":["Correct: The lecture stressed that the sandy patch is very important in pathology and can be seen by cystoscopy or endoscope. Urine culture looks for bacteria, and the circumoval precipitation test and hatching technique are used on urine to demonstrate eggs or miracidia, not the mucosal surface.","Urine culture detects bacteria, not mucosal appearance.","The circumoval precipitation test works on eggs in urine.","The hatching technique demonstrates miracidia in water.","Imaging does not show the mucosal surface described as sandy."],"diff":"easy","shape":"X is demonstrated by:","cog":"recall","fam":"diagnostic methods","sweep":false,"quote":"ممكن تتشاف بالـ cystoscopy"},
 {"id":"parasito-185y6vw","t":"parasitoUrinary","c":"T9","src":"Parasitology · urinary parasites","page":5,"q":"The vaginal discharge of trichomoniasis is characteristically:","o":["odourless, white and curdy","blood-stained and terminal","clear and watery with chyle","offensive, yellowish-green and frothy","Yellowish-green and odourless"],"a":3,"e":"The reference describes an offensive, yellowish-green, often frothy discharge with severe pruritic vaginitis and dysuria. A curdy white discharge, terminal blood-stained urine and chyle in urine are not the description given for this infection.","why":["A curdy white discharge is not the description given here.","Terminal blood-stained urine is the schistosomal picture.","Chyle in urine is a filarial finding.","Correct: The reference describes an offensive, yellowish-green, often frothy discharge with severe pruritic vaginitis and dysuria. A curdy white discharge, terminal blood-stained urine and chyle in urine are not the description given for this infection.","Drops the offensive character the source states."],"diff":"medium","shape":"The discharge is:","cog":"understanding","fam":"clinical picture","sweep":false,"quote":"offensive, yellowish-green, often frothy discharge"},
 {"id":"parasito-d4vma6","t":"parasitoUrinary","c":"S11","src":"Parasitology · urinary parasites","page":2,"q":"Acute schistosomiasis may produce a serum-sickness-like illness with:","o":["painless haematuria and dysuria","sandy patches and bladder ulceration","hydrocele and chyluria","fever, rash, myalgia and arthralgia"],"a":3,"e":"The reference describes acute schistosomiasis as a serum-sickness-like picture with fever, rash, myalgia, arthralgia, cough, lymphadenopathy and hepatosplenomegaly. Haematuria and dysuria belong to egg deposition, sandy patches to chronic disease, and hydrocele and chyluria to filariasis.","why":["These belong to the egg-deposition stage.","These are chronic bladder changes, not the acute illness.","These are filarial manifestations.","Correct: The reference describes acute schistosomiasis as a serum-sickness-like picture with fever, rash, myalgia, arthralgia, cough, lymphadenopathy and hepatosplenomegaly. Haematuria and dysuria belong to egg deposition, sandy patches to chronic disease, and hydrocele and chyluria to filariasis."],"diff":"easy","shape":"X presents with:","cog":"recall","fam":"clinical pictures","sweep":false,"quote":"acute schistosomiasis"},
 {"id":"parasito-9hl3wz","t":"parasitoUrinary","c":"W15","src":"Parasitology · urinary parasites","page":3,"q":"Rupture of filarial lymph varices with escape of lymph or chyle may produce:","o":["haematuria","hydrocele","chyluria","pyuria"],"a":2,"e":"The reference defines lymphorrhagia as rupture of lymph varices with escape of lymph or chyle, which may lead to chyluria. Haematuria is the schistosomal urinary finding, hydrocele is a fluid collection around the testis in filariasis, and pyuria belongs to urinary infection.","why":["Haematuria is the schistosomal finding.","Hydrocele is a fluid collection, not the result of varix rupture.","Correct: The reference defines lymphorrhagia as rupture of lymph varices with escape of lymph or chyle, which may lead to chyluria. Haematuria is the schistosomal urinary finding, hydrocele is a fluid collection around the testis in filariasis, and pyuria belongs to urinary infection.","Pyuria belongs to urinary tract infection."],"diff":"easy","shape":"This may produce:","cog":"recall","fam":"filarial complications","sweep":false,"quote":"تمزق الـ lymph varices"},
 {"id":"parasito-15v9c93","t":"parasitoUrinary","c":"T5","src":"Parasitology · urinary parasites","page":4,"q":"The trophozoite of Trichomonas vaginalis, as described in the lecture, carries:","o":["a terminal spine and a miracidium","four anterior flagella and a nucleus","a sheath and a proboscis","hyaline and colloid casts"],"a":1,"e":"The lecture described the trophozoite as carrying four anterior flagella and a nucleus, and the reference drawing adds the costa, undulating membrane and axostyle. The terminal spine and miracidium belong to the schistosome egg, the sheath and proboscis to the filarial cycle, and hyaline and colloid casts to renal disease.","why":["The terminal spine and miracidium belong to the schistosome egg.","Correct: The lecture described the trophozoite as carrying four anterior flagella and a nucleus, and the reference drawing adds the costa, undulating membrane and axostyle. The terminal spine and miracidium belong to the schistosome egg, the sheath and proboscis to the filarial cycle, and hyaline and colloid casts to renal disease.","The sheath and proboscis belong to the filarial cycle.","Hyaline and colloid casts are renal findings."],"diff":"easy","shape":"The trophozoite carries:","cog":"recall","fam":"parasite morphology","sweep":false,"quote":"four anterior flagella"},
 {"id":"parasito-16517u8","t":"parasitoUrinary","c":"S2","src":"Parasitology · urinary parasites","page":1,"q":"In urinary schistosomiasis the adult worms live in the:","o":["lymphatic vessels of the lower limb","portal vein","vesical and pelvic venous plexuses","bladder lumen"],"a":2,"e":"The adults settle in the vesical and pelvic venous plexuses, which the reference gives as the reason the infection concentrates in the urinary tract and bladder. The portal vein is only a station on the migration route, the lower-limb lymphatics are the home of Wuchereria bancrofti, and the bladder lumen receives eggs rather than adults.","why":["The lower-limb lymphatics are where adult W. bancrofti live.","The portal vein is passed through during migration, not occupied permanently.","Correct: The adults settle in the vesical and pelvic venous plexuses, which the reference gives as the reason the infection concentrates in the urinary tract and bladder. The portal vein is only a station on the migration route, the lower-limb lymphatics are the home of Wuchereria bancrofti, and the bladder lumen receives eggs rather than adults.","The bladder lumen contains eggs that have crossed the wall, not adult worms."],"diff":"easy","shape":"The X is:","cog":"recall","fam":"sites of adult worms","sweep":false,"quote":"pelvic venous plexuses"},
 {"id":"parasito-1g39u35","t":"parasitoUrinary","c":"S5","src":"Parasitology · urinary parasites","page":1,"q":"After maturing in the liver and portal vein, the worms move to the:","o":["the trigone of the bladder mucosa","vesical plexus around the bladder","the renal parenchyma of both kidneys","the lower-limb lymphatic vessels"],"a":1,"e":"The reference follows the worms from the liver and portal vein to their final site in the vesical plexus around the bladder. The trigone is the part of the bladder mucosa affected first by inflammation, not a site of adult worms; the renal parenchyma is not given as a site of adult worms; and the lower-limb lymphatics belong to W. bancrofti.","why":["The trigone is where mucosal inflammation starts, not where adults live.","Correct: The reference follows the worms from the liver and portal vein to their final site in the vesical plexus around the bladder. The trigone is the part of the bladder mucosa affected first by inflammation, not a site of adult worms; the renal parenchyma is not given as a site of adult worms; and the lower-limb lymphatics belong to W. bancrofti.","The reference places no adult worms in the renal parenchyma.","The lower-limb lymphatics house adult W. bancrofti."],"diff":"medium","shape":"X is followed by:","cog":"understanding","fam":"migration route","sweep":false,"quote":"بتتحرك الديدان لمكانها النهائي في الـ vesical plexus"},
 {"id":"parasito-19mh1cf","t":"parasitoUrinary","c":"W6","src":"Parasitology · urinary parasites","page":3,"q":"In the mosquito, ingested microfilariae lose their sheath, reach the thoracic muscles and develop into:","o":["L1 and then L3 larvae","sporocysts and cercariae","trophozoites","eggs and miracidia"],"a":0,"e":"The reference describes microfilariae losing the sheath, moving to the thoracic muscles and changing to L1 then L3 before migrating to the proboscis. Sporocysts and cercariae belong to the schistosome cycle in the snail, trophozoites to Trichomonas, and eggs and miracidia to the schistosome cycle in water.","why":["Correct: The reference describes microfilariae losing the sheath, moving to the thoracic muscles and changing to L1 then L3 before migrating to the proboscis. Sporocysts and cercariae belong to the schistosome cycle in the snail, trophozoites to Trichomonas, and eggs and miracidia to the schistosome cycle in water.","Sporocysts and cercariae develop in the snail.","Trophozoites belong to Trichomonas.","Eggs and miracidia belong to the schistosome cycle."],"diff":"medium","shape":"They develop into:","cog":"understanding","fam":"developmental stages","sweep":false,"quote":"وتتحرك لعضلات الصدر وتتحول إلى L1"},
 {"id":"parasito-c7zm5r","t":"parasitoUrinary","c":"S1","src":"Parasitology · urinary parasites","page":1,"q":"A patient's urine deposit shows eggs with a terminal spine. The snail acting as intermediate host in his infection is:","o":["Culex pipiens","Marisa","The human host","A freshwater fish","Bulinus truncates"],"a":4,"e":"Two steps: the terminal spine identifies S. haematobium, and the reference names the freshwater snail Bulinus truncates as its intermediate host. Culex pipiens transmits W. bancrofti, Marisa is a snail used in biological control, and the human is the definitive host.","why":["Culex pipiens is the vector of Wuchereria bancrofti, not a schistosome host.","Marisa is named only as a predator snail used in biological control.","The human is the definitive host, where the adult worms live.","Fish are named as biological snail-control agents, not as a host.","Correct: Two steps: the terminal spine identifies S. haematobium, and the reference names the freshwater snail Bulinus truncates as its intermediate host. Culex pipiens transmits W. bancrofti, Marisa is a snail used in biological control, and the human is the definitive host."],"diff":"hard","shape":"A patient with X is:","cog":"application","fam":"parasite hosts and vectors","sweep":false,"quote":"Intermediate hostهو قوقع المياه العذبة"},
 {"id":"parasito-1uicb7s","t":"parasitoUrinary","c":"S14","src":"Parasitology · urinary parasites","page":2,"q":"The egg is the most damaging stage of schistosomiasis because it:","o":["penetrates the skin and provokes local dermatitis","multiplies within the bladder mucosa","hatches in the bladder and releases cercariae","becomes trapped and provokes a granuloma"],"a":3,"e":"The reference states that trapped eggs are treated as foreign bodies and provoke a granuloma, and the lecture stressed that the egg is the element producing the largest pathological response. The cercaria causes only the skin reaction at entry, the egg does not multiply in the mucosa, and hatching occurs in fresh water, not in the bladder.","why":["The cercaria, not the egg, causes the reaction at skin entry.","Eggs are deposited, not multiplied, in the mucosa.","Hatching happens in fresh water in sunlight.","Correct: The reference states that trapped eggs are treated as foreign bodies and provoke a granuloma, and the lecture stressed that the egg is the element producing the largest pathological response. The cercaria causes only the skin reaction at entry, the egg does not multiply in the mucosa, and hatching occurs in fresh water, not in the bladder."],"diff":"medium","shape":"X is the most damaging stage because:","cog":"understanding","fam":"which stage causes disease","sweep":false,"quote":"هي العنصر اللي بيعمل أكبر استجابة مرضية"},
 {"id":"parasito-1p2y2tv","t":"parasitoUrinary","c":"W16","src":"Parasitology · urinary parasites","page":4,"q":"Apart from blood, microfilariae may be demonstrated in:","o":["chylous urine, lymph exudate and hydrocele fluid","the centrifuged urine deposit and bladder mucosa","vaginal discharge and prostatic secretions","egg hatching preparations of canal water"],"a":0,"e":"The reference states that microfilariae may also be found in chylous urine, exudate from lymph vessels or hydrocele fluid. The centrifuged urine deposit and bladder mucosa are examined for schistosome eggs, vaginal discharge and prostatic secretions for Trichomonas, and hatching preparations for miracidia.","why":["Correct: The reference states that microfilariae may also be found in chylous urine, exudate from lymph vessels or hydrocele fluid. The centrifuged urine deposit and bladder mucosa are examined for schistosome eggs, vaginal discharge and prostatic secretions for Trichomonas, and hatching preparations for miracidia.","These are the schistosome diagnostic specimens.","These are the Trichomonas diagnostic specimens.","Hatching preparations demonstrate miracidia."],"diff":"medium","shape":"They may also be found in:","cog":"understanding","fam":"diagnostic specimens","sweep":false,"quote":"وممكن كمان نلاقيها في chylous urine"},
 {"id":"parasito-1yw3pz9","t":"parasitoUrinary","c":"S27","src":"Parasitology · urinary parasites","page":2,"q":"A patient's urine shows eggs with a terminal spine, and he is started on the drug of choice. The regimen is:","o":["Praziquantel 40 mg/kg as a single oral dose","Metronidazole 2 g as a single oral dose","Diethylcarbamazine 6 mg/kg for 12 days","Ivermectin 150 µg/kg as a single dose","Praziquantel 40 mg/kg daily for 12 days"],"a":0,"e":"Two steps: the terminal spine identifies S. haematobium, and the reference gives praziquantel 40 mg/kg orally as a single dose as its drug of choice. Metronidazole, DEC and ivermectin are the regimens of the other parasites in the source.","why":["Correct: Two steps: the terminal spine identifies S. haematobium, and the reference gives praziquantel 40 mg/kg orally as a single dose as its drug of choice. Metronidazole, DEC and ivermectin are the regimens of the other parasites in the source.","Metronidazole is the treatment for trichomoniasis.","DEC is the drug of choice for bancroftian filariasis.","Ivermectin is the listed filarial alternative.","Gives praziquantel an extended course it does not have in the source."],"diff":"hard","shape":"The regimen is:","cog":"application","fam":"drug regimens","sweep":false,"quote":"الـ Drug of choice"},
 {"id":"parasito-1j1zjkc","t":"parasitoUrinary","c":"W17","src":"Parasitology · urinary parasites","page":4,"q":"A man's night blood film shows microfilariae and he is started on the drug of choice. The regimen is:","o":["Praziquantel 40 mg/kg as a single dose","Metronidazole 500 mg twice daily for 7 days","Ivermectin 150 µg/kg as a single dose","Ivermectin 150 µg/kg repeated after 6 months","Diethylcarbamazine 6 mg/kg for 12 days"],"a":4,"e":"Two steps: microfilariae in night blood identify W. bancrofti, and the reference gives DEC 6 mg/kg orally for 12 days as the drug of choice. Praziquantel and metronidazole treat the other parasites, and ivermectin is the listed alternative.","why":["Praziquantel is the schistosomiasis treatment.","Metronidazole is the trichomoniasis treatment.","Ivermectin is the listed alternative, given as a single dose repeated after 6 months.","This is the listed alternative, not the drug of choice.","Correct: Two steps: microfilariae in night blood identify W. bancrofti, and the reference gives DEC 6 mg/kg orally for 12 days as the drug of choice. Praziquantel and metronidazole treat the other parasites, and ivermectin is the listed alternative."],"diff":"hard","shape":"The regimen is:","cog":"application","fam":"drug regimens","sweep":false,"quote":"6 mg/kg"},
 {"id":"parasito-1rf4i9r","t":"parasitoUrinary","c":"S6","src":"Parasitology · urinary parasites","page":1,"q":"The egg of Schistosoma haematobium is recognised by its:","o":["undulating membrane","terminal spine","four anterior flagella","hyaline cast","Costa"],"a":1,"e":"The terminal spine is repeated in the reference as the identifying feature of the egg, both in tissue and in the urine deposit. The undulating membrane and the four anterior flagella belong to the Trichomonas trophozoite, and a hyaline cast is a tubular cast seen in renal disease.","why":["The undulating membrane is a structure of the Trichomonas trophozoite.","Correct: The terminal spine is repeated in the reference as the identifying feature of the egg, both in tissue and in the urine deposit. The undulating membrane and the four anterior flagella belong to the Trichomonas trophozoite, and a hyaline cast is a tubular cast seen in renal disease.","Four anterior flagella belong to the Trichomonas trophozoite.","A hyaline cast is a tubular cast, not part of an egg.","The costa is part of the Trichomonas trophozoite."],"diff":"easy","shape":"The X is recognised by its:","cog":"recall","fam":"parasite morphology","sweep":false,"quote":"terminal spine"},
 {"id":"parasito-s1q0xk","t":"parasitoUrinary","c":"T4","src":"Parasitology · urinary parasites","page":4,"q":"The main route of transmission of trichomoniasis is:","o":["direct sexual contact","penetration of the skin by cercariae","the bite of Culex pipiens","ingestion of contaminated food"],"a":0,"e":"The reference gives direct sexual contact between male and female as the main route, and adds birth and contaminated towels or latrines as possible routes in the book. Cercarial skin penetration transmits schistosomiasis and the mosquito bite transmits filariasis.","why":["Correct: The reference gives direct sexual contact between male and female as the main route, and adds birth and contaminated towels or latrines as possible routes in the book. Cercarial skin penetration transmits schistosomiasis and the mosquito bite transmits filariasis.","Cercarial penetration transmits schistosomiasis.","The Culex bite transmits filariasis.","No food-borne route is described."],"diff":"easy","shape":"The main route is:","cog":"recall","fam":"modes of transmission","sweep":false,"quote":"direct sexual contact"},
 {"id":"parasito-uys1p7","t":"parasitoUrinary","c":"S18","src":"Parasitology · urinary parasites","page":2,"q":"Secondary bacterial infection of the affected bladder may lead to:","o":["squamous metaplasia of the mucosa","stone formation around eggs","chronic cystitis","granuloma formation around eggs"],"a":2,"e":"The reference states that secondary bacterial infection may lead to chronic cystitis. Metaplasia, stones and granulomas are consequences of egg deposition and chronic irritation, not of the secondary bacterial infection.","why":["Metaplasia follows chronic irritation by eggs, not bacterial infection.","Stones form around eggs and clots as a nidus.","Correct: The reference states that secondary bacterial infection may lead to chronic cystitis. Metaplasia, stones and granulomas are consequences of egg deposition and chronic irritation, not of the secondary bacterial infection.","Granulomas form around deposited eggs."],"diff":"easy","shape":"X may lead to:","cog":"recall","fam":"complications","sweep":false,"quote":"chronic cystitis"},
 {"id":"parasito-18b7fgt","t":"parasitoUrinary","c":"S3","src":"Parasitology · urinary parasites","page":1,"q":"Infection with Schistosoma haematobium occurs when cercariae penetrate:","o":["intact skin during contact with canal water","the bladder mucosa through contaminated urine","the gut wall after swallowing larvae","skin only at a visible wound"],"a":0,"e":"The reference states that the furcocercous cercariae pierce the skin while the person bathes or wades in canals and channels, and the lecture stressed that penetration can occur without a visible wound. The bladder is reached later by eggs, infection is not acquired by swallowing, and no wound is required. The nearest miss is the wound option, because it keeps the correct route but adds a condition the source explicitly denies.","why":["Correct: The reference states that the furcocercous cercariae pierce the skin while the person bathes or wades in canals and channels, and the lecture stressed that penetration can occur without a visible wound. The bladder is reached later by eggs, infection is not acquired by swallowing, and no wound is required. The nearest miss is the wound option, because it keeps the correct route but adds a condition the source explicitly denies.","Urine carries eggs, not the infecting stage, and the bladder is not the portal of entry.","The source describes skin penetration only; no oral route is given.","Penetration of unbroken skin is stated explicitly, so a wound is not needed."],"diff":"medium","shape":"X occurs when:","cog":"understanding","fam":"portal of entry","sweep":false,"quote":"furcocercous cercaria"},
 {"id":"parasito-1ykclnw","t":"parasitoUrinary","c":"W7","src":"Parasitology · urinary parasites","page":3,"q":"Night blood for microfilariae is best collected between:","o":["6 am and noon","noon and 6 pm","4 am and 10 am","10 pm and 4 am","8 pm and 2 am"],"a":3,"e":"The reference gives the full night range of 10 pm to 4 am as the best time for collecting night blood, and the file notes that this full range should be memorised for a question about the reference timing. The lecture mentioned a narrower time close to 2 to 4 am, so the discrepancy is recorded rather than tested.","why":["This daytime window does not overlap the stated range.","This evening window does not overlap the stated range.","This window misses the evening part of the stated range.","Correct: The reference gives the full night range of 10 pm to 4 am as the best time for collecting night blood, and the file notes that this full range should be memorised for a question about the reference timing. The lecture mentioned a narrower time close to 2 to 4 am, so the discrepancy is recorded rather than tested.","Starts before the stated night range."],"diff":"easy","shape":"Best collected between:","cog":"recall","fam":"sampling timing","sweep":false,"quote":"night blood"},
 {"id":"parasito-cn1eo","t":"parasitoUrinary","c":"S7","src":"Parasitology · urinary parasites","page":1,"q":"Inside the snail, Schistosoma haematobium develops through sporocysts into:","o":["miracidia","filariform larvae","trophozoites","furcocercous cercariae"],"a":3,"e":"The miracidium enters the snail and passes through sporocyst stages before furcocercous cercariae are formed and released to reinfect humans. Miracidia are what enter the snail, filariform larvae are the infective stage of W. bancrofti, and trophozoites are the stage of Trichomonas.","why":["The miracidium is the stage that enters the snail, not the product of the snail.","The filariform larva develops in the mosquito.","The trophozoite is the stage of Trichomonas vaginalis.","Correct: The miracidium enters the snail and passes through sporocyst stages before furcocercous cercariae are formed and released to reinfect humans. Miracidia are what enter the snail, filariform larvae are the infective stage of W. bancrofti, and trophozoites are the stage of Trichomonas."],"diff":"medium","shape":"X develops into:","cog":"understanding","fam":"developmental stages","sweep":false,"quote":"الـ furcocercous cercaria"},
 {"id":"parasito-utivdw","t":"parasitoUrinary","c":"S13","src":"Parasitology · urinary parasites","page":2,"q":"Frequency and dysuria in urinary schistosomiasis are attributed to:","o":["stone formation within the bladder lumen","hyperplasia and inflammation of the bladder mucosa","squamous metaplasia of the bladder mucosa","egg deposition in the renal pelvis tissue"],"a":1,"e":"The reference links frequency, burning and dysuria to hyperplasia and inflammation of the bladder mucosa. Stones and squamous metaplasia are later chronic changes, and the reference places egg deposition in the tissues and veins around the bladder, not in the renal pelvis.","why":["Stones are a chronic complication, not the cause of these early symptoms.","Correct: The reference links frequency, burning and dysuria to hyperplasia and inflammation of the bladder mucosa. Stones and squamous metaplasia are later chronic changes, and the reference places egg deposition in the tissues and veins around the bladder, not in the renal pelvis.","Squamous metaplasia is a late epithelial change.","Egg deposition is described around the bladder, not in the renal pelvis."],"diff":"medium","shape":"X is attributed to:","cog":"understanding","fam":"mechanism of symptoms","sweep":false,"quote":"frequency of micturition"},
 {"id":"parasito-1xblpy9","t":"parasitoUrinary","c":"S9","src":"Parasitology · urinary parasites","page":1,"q":"Which sequence gives the stages of urinary schistosomiasis in the order used in the lecture?","o":["Egg deposition and extrusion, skin penetration, tissue proliferation and repair","Tissue proliferation and repair, egg deposition and extrusion, skin penetration","Skin penetration, tissue proliferation and repair, egg deposition and extrusion","Egg deposition, tissue proliferation and repair, skin penetration","Skin penetration, egg deposition and extrusion, tissue proliferation and repair"],"a":4,"e":"The lecture orders the disease as skin penetration and incubation, then egg deposition and extrusion, then tissue proliferation and repair, and the following sections keep that order.","why":["Puts egg deposition before the worms have entered the skin.","Reverses the whole sequence.","Places the chronic tissue reaction before the eggs have been laid.","Places the chronic stage before entry of the parasite.","Correct: The lecture orders the disease as skin penetration and incubation, then egg deposition and extrusion, then tissue proliferation and repair, and the following sections keep that order."],"diff":"easy","shape":"Which sequence:","cog":"recall","fam":"disease stage order","sweep":false,"quote":"Egg deposition and extrusion"},
 {"id":"parasito-n1cipz","t":"parasitoUrinary","c":"T11","src":"Parasitology · urinary parasites","page":5,"q":"In men, trophozoites of Trichomonas may be found in:","o":["urine or prostatic secretions","peripheral blood films","the centrifuged urine deposit after hatching","lymph node aspirates"],"a":0,"e":"The reference states that in men trophozoites may be found in the urine or prostatic secretions. Peripheral blood films are used for microfilariae, hatching preparations for schistosome eggs, and lymph node aspirates are not a method described here.","why":["Correct: The reference states that in men trophozoites may be found in the urine or prostatic secretions. Peripheral blood films are used for microfilariae, hatching preparations for schistosome eggs, and lymph node aspirates are not a method described here.","Peripheral blood films are used for microfilariae.","Hatching preparations demonstrate schistosome miracidia.","Lymph node aspirates are not described as a method here."],"diff":"medium","shape":"They may be found in:","cog":"understanding","fam":"diagnostic specimens","sweep":false,"quote":"prostatic secretions"},
 {"id":"parasito-79x43z","t":"parasitoUrinary","c":"W17","src":"Parasitology · urinary parasites","page":4,"q":"The alternative drug listed for bancroftian filariasis is:","o":["Praziquantel 40 mg/kg as a single dose","Metronidazole 2 g as a single dose","Diethylcarbamazine 6 mg/kg for 12 days","Ivermectin 150 µg/kg as a single dose"],"a":3,"e":"The reference lists ivermectin 150 µg/kg orally as a single dose, repeated after 6 months, as the alternative. Praziquantel and metronidazole treat the other two parasites, and DEC is the drug of choice rather than the alternative.","why":["Praziquantel treats schistosomiasis.","Metronidazole treats trichomoniasis.","DEC is the drug of choice, not the alternative.","Correct: The reference lists ivermectin 150 µg/kg orally as a single dose, repeated after 6 months, as the alternative. Praziquantel and metronidazole treat the other two parasites, and DEC is the drug of choice rather than the alternative."],"diff":"easy","shape":"The alternative is:","cog":"recall","fam":"drug regimens","sweep":false,"quote":"150 µg/kg"},
 {"id":"parasito-y0a8lq","t":"parasitoUrinary","c":"W2","src":"Parasitology · urinary parasites","page":3,"q":"Adult Wuchereria bancrofti worms live in the:","o":["the vesical and pelvic venous plexuses","lymphatic vessels and nodes of the lower limbs","the vagina and the urethra of the female","the prostate and urethra of the male","the spermatic cord and its lymphatics"],"a":1,"e":"The reference places the adults in lymphatic vessels and lymph nodes, especially those of the lower limbs. The vesical and pelvic plexuses house adult schistosomes, and the vagina, urethra and prostate are the habitat of Trichomonas vaginalis.","why":["The vesical and pelvic plexuses house adult schistosomes.","Correct: The reference places the adults in lymphatic vessels and lymph nodes, especially those of the lower limbs. The vesical and pelvic plexuses house adult schistosomes, and the vagina, urethra and prostate are the habitat of Trichomonas vaginalis.","The vagina and urethra are the habitat of Trichomonas in the female.","The prostate and urethra are the habitat of Trichomonas in the male.","The spermatic cord lymphatics are where hydrocele-producing obstruction occurs."],"diff":"easy","shape":"Adult worms live in the:","cog":"recall","fam":"habitats of adult worms","sweep":false,"quote":"الديدان البالغة بتعيش في الـ lymphatic vessels"},
 {"id":"parasito-b8if45","t":"parasitoUrinary","c":"S15","src":"Parasitology · urinary parasites","page":2,"q":"The granuloma that forms around a trapped schistosome egg contains an infiltrate of:","o":["neutrophils and pus cells forming abscesses","necrotic tubular cells and haematin casts","lymphocytes, plasma cells and eosinophils","fibroblasts with hyaline and colloid casts"],"a":2,"e":"The reference describes the granulomatous response to trapped eggs as a delayed-type hypersensitivity with infiltration by lymphocytes, plasma cells and eosinophils, sometimes forming pseudo-abscesses. Neutrophils with pus cells describe acute pyelonephritis, and the other two options are renal tubular and cast findings.","why":["Neutrophils and pus cells form the abscesses of acute pyelonephritis.","Necrotic tubular cells and haematin casts belong to ischaemic tubular necrosis.","Correct: The reference describes the granulomatous response to trapped eggs as a delayed-type hypersensitivity with infiltration by lymphocytes, plasma cells and eosinophils, sometimes forming pseudo-abscesses. Neutrophils with pus cells describe acute pyelonephritis, and the other two options are renal tubular and cast findings.","Fibroblasts with hyaline casts describe chronic renal scarring, not the egg granuloma."],"diff":"medium","shape":"The granuloma contains:","cog":"understanding","fam":"inflammatory cell populations","sweep":false,"quote":"pseudo-abscesses"},
 {"id":"parasito-trpnbk","t":"parasitoUrinary","c":"S17","src":"Parasitology · urinary parasites","page":2,"q":"The sandy appearance of the bladder mucosa in chronic schistosomiasis is due to:","o":["deposited oxalate crystals","acute bacterial inflammation","squamous metaplasia","Deposited uric acid crystals","hyperplasia and fibrosis"],"a":4,"e":"The reference defines the sandy patch as an area of bladder mucosa with a sandy look caused by hyperplasia and fibrosis. Oxalate crystals are described around eggs and clots as a stone nidus, acute bacterial inflammation causes chronic cystitis, and squamous metaplasia is a later epithelial change.","why":["Oxalate crystals form stones around eggs and clots, not the sandy mucosa.","Acute bacterial inflammation produces chronic cystitis.","Squamous metaplasia is an epithelial change, not the sandy appearance.","Uric acid crystals are described around eggs and clots as a stone nidus.","Correct: The reference defines the sandy patch as an area of bladder mucosa with a sandy look caused by hyperplasia and fibrosis. Oxalate crystals are described around eggs and clots as a stone nidus, acute bacterial inflammation causes chronic cystitis, and squamous metaplasia is a later epithelial change."],"diff":"medium","shape":"X is due to:","cog":"understanding","fam":"pathological composition","sweep":false,"quote":"sandy patch"},
 {"id":"parasito-18xx77t","t":"parasitoUrinary","c":"W16","src":"Parasitology · urinary parasites","page":4,"q":"The basic diagnostic method for bancroftian filariasis is demonstration of microfilariae in:","o":["a saline wet mount of discharge","a thick blood film","the centrifuged urine deposit","an egg hatching preparation"],"a":1,"e":"The reference gives the thick blood film, with attention to night timing, as the basic method. The saline wet mount is used for Trichomonas, the centrifuged urine deposit for schistosome eggs, and hatching preparations demonstrate miracidia.","why":["The saline wet mount is the Trichomonas method.","Correct: The reference gives the thick blood film, with attention to night timing, as the basic method. The saline wet mount is used for Trichomonas, the centrifuged urine deposit for schistosome eggs, and hatching preparations demonstrate miracidia.","The centrifuged urine deposit is used for schistosome eggs.","Hatching preparations demonstrate miracidia."],"diff":"easy","shape":"Microfilariae are shown in:","cog":"recall","fam":"diagnostic specimens","sweep":false,"quote":"التشخيص الأساسي هو إظهار الـ microfilaria"},
 {"id":"parasito-152lo8y","t":"parasitoUrinary","c":"T13","src":"Parasitology · urinary parasites","page":5,"q":"A patient is given metronidazole 2 g as a single oral dose. The infection being treated is:","o":["Trichomoniasis","Urinary schistosomiasis","Bancroftian filariasis","Chronic cystitis"],"a":0,"e":"Two steps: the regimen identifies the drug, and metronidazole is the treatment given for trichomoniasis. Schistosomiasis is treated with praziquantel, filariasis with DEC, and chronic cystitis is a complication of schistosomal bladder disease rather than an indication for this regimen in the source.","why":["Correct: Two steps: the regimen identifies the drug, and metronidazole is the treatment given for trichomoniasis. Schistosomiasis is treated with praziquantel, filariasis with DEC, and chronic cystitis is a complication of schistosomal bladder disease rather than an indication for this regimen in the source.","Urinary schistosomiasis is treated with praziquantel.","Bancroftian filariasis is treated with DEC.","Chronic cystitis is a complication, not the infection this regimen treats."],"diff":"hard","shape":"The infection is:","cog":"application","fam":"regimen to organism","sweep":false,"quote":"Metronidazole"},
 {"id":"parasito-1658h5m","t":"parasitoUrinary","c":"W5","src":"Parasitology · urinary parasites","page":3,"q":"The diagnostic stage of Wuchereria bancrofti in human blood is the:","o":["filariform larva","adult worm","microfilaria","egg"],"a":2,"e":"The female produces microfilariae, and the reference names the microfilaria as the diagnostic stage, found in peripheral blood. The filariform larva is the infective stage injected by the mosquito, adults live in the lymphatics, and this parasite has no egg stage in humans.","why":["The filariform larva is the infective stage.","The adult worm is not the stage sought in blood films.","Correct: The female produces microfilariae, and the reference names the microfilaria as the diagnostic stage, found in peripheral blood. The filariform larva is the infective stage injected by the mosquito, adults live in the lymphatics, and this parasite has no egg stage in humans.","No egg stage occurs in the human host."],"diff":"medium","shape":"The diagnostic stage is the:","cog":"understanding","fam":"stages and their roles","sweep":false,"quote":"diagnostic stage"},
 {"id":"parasito-7cx45x","t":"parasitoUrinary","c":"S28","src":"Parasitology · urinary parasites","page":2,"q":"Which physical measure is used specifically to prevent aquatic plant growth in canals?","o":["Using palm-frond traps","Lining the canal sides with concrete","Closing canals in winter","Introducing Marisa snails"],"a":1,"e":"The reference gives lining the canal sides with concrete as the physical measure that prevents plants from growing. Palm-frond traps catch snails at canal entrances, winter closure is a separate physical measure, and Marisa snails are a biological method.","why":["Palm-frond traps catch snails, not plant growth.","Correct: The reference gives lining the canal sides with concrete as the physical measure that prevents plants from growing. Palm-frond traps catch snails at canal entrances, winter closure is a separate physical measure, and Marisa snails are a biological method.","Winter closure is a separate physical measure.","Marisa snails are a biological control agent."],"diff":"easy","shape":"Which measure:","cog":"recall","fam":"control measures","sweep":false,"quote":"وتبطين جوانب القنوات بالخرسانة لمنع نمو النباتات"},
 {"id":"parasito-66q85f","t":"parasitoUrinary","c":"W1","src":"Parasitology · urinary parasites","page":3,"q":"Bancroftian filariasis is transmitted by:","o":["penetration of cercariae through the skin","direct sexual contact between partners","the bite of a female Culex pipiens mosquito","ingestion of water contaminated with larvae"],"a":2,"e":"The reference names the female Culex pipiens mosquito as the intermediate host and vector, transmitting the filariform larva in its bite. Cercarial skin penetration is the route for schistosomes, direct sexual contact is the route for trichomoniasis, and no water-borne route is described.","why":["Cercarial skin penetration transmits schistosomiasis.","Direct sexual contact transmits trichomoniasis.","Correct: The reference names the female Culex pipiens mosquito as the intermediate host and vector, transmitting the filariform larva in its bite. Cercarial skin penetration is the route for schistosomes, direct sexual contact is the route for trichomoniasis, and no water-borne route is described.","No water-borne route is described for this parasite."],"diff":"medium","shape":"X is transmitted by:","cog":"understanding","fam":"modes of transmission","sweep":false,"quote":"بعوضة Culex pipiens"},
 {"id":"parasito-dkn92a","t":"parasitoUrinary","c":"T9","src":"Parasitology · urinary parasites","page":5,"q":"An infected man with no symptoms matters clinically because he:","o":["will develop prostatitis later","cannot be diagnosed by a wet mount","can transmit the infection to his partner","clears the infection without treatment"],"a":2,"e":"The reference states that the infection may be asymptomatic in men and that both partners must be treated because treating one side exposes the relationship to return of the infection. The reference does not say prostatitis always follows, trophozoites can be found in his urine or prostatic secretions, and no spontaneous cure is described.","why":["Prostatitis is one possible presentation, not an inevitable outcome.","Trophozoites can be found in urine or prostatic secretions in men.","Correct: The reference states that the infection may be asymptomatic in men and that both partners must be treated because treating one side exposes the relationship to return of the infection. The reference does not say prostatitis always follows, trophozoites can be found in his urine or prostatic secretions, and no spontaneous cure is described.","No spontaneous clearance is described."],"diff":"medium","shape":"An asymptomatic man matters because he:","cog":"understanding","fam":"clinical pictures","sweep":false,"quote":"العدوى ممكن تكون"},
 {"id":"parasito-qkbm6x","t":"parasitoUrinary","c":"S27","src":"Parasitology · urinary parasites","page":2,"q":"A patient is given praziquantel 40 mg/kg as a single oral dose. The parasite being treated is:","o":["Schistosoma haematobium","Wuchereria bancrofti","Trichomonas vaginalis","Culex pipiens"],"a":0,"e":"Two steps: the regimen identifies the drug, and praziquantel is the drug of choice for S. haematobium. DEC treats filariasis, metronidazole treats trichomoniasis, and Culex is the vector.","why":["Correct: Two steps: the regimen identifies the drug, and praziquantel is the drug of choice for S. haematobium. DEC treats filariasis, metronidazole treats trichomoniasis, and Culex is the vector.","Bancroftian filariasis is treated with DEC.","Trichomoniasis is treated with metronidazole.","Culex pipiens is the vector, not the parasite."],"diff":"hard","shape":"The parasite is:","cog":"application","fam":"regimen to organism","sweep":false,"quote":"Praziquantel"},
 {"id":"parasito-4mekrm","t":"parasitoUrinary","c":"S25","src":"Parasitology · urinary parasites","page":2,"q":"A urine sample is diluted with fresh water, left in sunlight and then examined with a hand lens. The motile structures seen are:","o":["cercariae","miracidia","microfilariae","trophozoites"],"a":1,"e":"Two steps: dilution with fresh water in sunlight induces hatching, and the stage released from the egg is the miracidium, which the reference says can be seen with a hand lens. Cercariae are released from the snail, microfilariae circulate in blood, and trophozoites are the Trichomonas stage.","why":["Cercariae develop in the snail.","Correct: Two steps: dilution with fresh water in sunlight induces hatching, and the stage released from the egg is the miracidium, which the reference says can be seen with a hand lens. Cercariae are released from the snail, microfilariae circulate in blood, and trophozoites are the Trichomonas stage.","Microfilariae are found in blood.","Trophozoites belong to Trichomonas."],"diff":"hard","shape":"The structures are:","cog":"application","fam":"technique and product","sweep":false,"quote":"hand lens"},
 {"id":"parasito-c0hh6","t":"parasitoUrinary","c":"W14","src":"Parasitology · urinary parasites","page":3,"q":"A man with bancroftian filariasis develops a hydrocele. The fluid collects because of lymphatic obstruction in the:","o":["lower limb","renal lymphatics","thoracic duct","spermatic cord"],"a":3,"e":"The reference explains hydrocele as fluid collecting because of obstruction of the lymphatics in the spermatic cord, together with exudate from the inflamed testis and epididymis. Lower-limb lymphatics explain limb oedema, and no role is given to renal lymphatics or the thoracic duct.","why":["Lower-limb lymphatic obstruction explains limb oedema, not hydrocele.","Renal lymphatics are not implicated in hydrocele here.","The thoracic duct is not given a role in hydrocele here.","Correct: The reference explains hydrocele as fluid collecting because of obstruction of the lymphatics in the spermatic cord, together with exudate from the inflamed testis and epididymis. Lower-limb lymphatics explain limb oedema, and no role is given to renal lymphatics or the thoracic duct."],"diff":"hard","shape":"The obstruction is in the:","cog":"application","fam":"applied anatomy","sweep":false,"quote":"spermatic cord"},
 {"id":"parasito-16mcu06","t":"parasitoUrinary","c":"S19","src":"Parasitology · urinary parasites","page":2,"q":"A man with long-standing urinary schistosomiasis has a bladder biopsy showing squamous metaplasia and pre-cancerous change. The tumour he is at risk of is:","o":["Transitional cell carcinoma","Adenocarcinoma","Small cell carcinoma","Squamous cell carcinoma"],"a":3,"e":"Two steps: the chronic egg-induced irritation produces squamous metaplasia, then a pre-cancer stage, then squamous cell carcinoma, and the reference states that S. haematobium is carcinogenic. A tumour retaining the transitional lining is not the pathway the source describes, and neither adenocarcinoma nor small cell carcinoma follows from squamous metaplasia.","why":["Transitional cell carcinoma keeps the original lining rather than the metaplastic one.","Adenocarcinoma is glandular and does not follow squamous metaplasia.","Small cell carcinoma is not part of the described sequence.","Correct: Two steps: the chronic egg-induced irritation produces squamous metaplasia, then a pre-cancer stage, then squamous cell carcinoma, and the reference states that S. haematobium is carcinogenic. A tumour retaining the transitional lining is not the pathway the source describes, and neither adenocarcinoma nor small cell carcinoma follows from squamous metaplasia."],"diff":"hard","shape":"The tumour is:","cog":"application","fam":"consequence of a change","sweep":false,"quote":"Squamous cell carcinoma of the bladder"},
 {"id":"parasito-q2nifh","t":"parasitoUrinary","c":"S23","src":"Parasitology · urinary parasites","page":2,"q":"A patient has painless terminal haematuria and the laboratory must confirm urinary schistosomiasis. The specimen to examine is:","o":["the terminal few drops after centrifugation","a midstream clean-catch urine sample","a complete 24-hour urine collection","an early-morning first-void urine sample"],"a":0,"e":"Two steps: the symptom points to the egg-deposition stage, and the reference specifies the last few drops of urine, centrifuged, examined for eggs with a terminal spine. A midstream sample, a 24-hour collection and a first-void sample are not the specimens described.","why":["Correct: Two steps: the symptom points to the egg-deposition stage, and the reference specifies the last few drops of urine, centrifuged, examined for eggs with a terminal spine. A midstream sample, a 24-hour collection and a first-void sample are not the specimens described.","A midstream sample is not the specimen specified.","A 24-hour collection is not described for this diagnosis.","A first-void sample is not what the source specifies."],"diff":"hard","shape":"The specimen should be:","cog":"application","fam":"specimen collection","sweep":false,"quote":"فحص آخر كام نقطة من البول بعد عمل centrifugation"}
];
const MCQ_PARASITO_TOPIC = {id:'parasitoUrinary', t:'الطفيليات البولية', en:'Urinary parasites · S. haematobium, W. bancrofti, T. vaginalis (pp. 1-5)', blocks:[]};

/* Renal stones · Biochemistry lecture (pp. 1-5) - imported from his own JSON, one set of its own.
   Every field is carried through: source page, verbatim quote, difficulty,
   the explanation and the rationale for each distractor. */
const MCQ_BIOCHEM_STONES = [
 {"id":"biochem-15rm76g","t":"biochemStones","c":"R2","src":"Biochemistry · renal stones","page":1,"q":"In the lecture's classification of factors, citrate is:","o":["a promoter of stone formation","a stone constituent","a marker of infection","a marker of urease activity","an inhibitor of stone formation"],"a":4,"e":"The lecture divided the factors into promoters, which encourage stones, and inhibitors, which reduce them, and named citrate among the inhibitors; hypocitraturia therefore encourages stone formation. Citrate is not a promoter, not a constituent of the stone and not a marker of infection.","why":["Citrate reduces formation, so it is not a promoter.","Citrate is not part of the stone crystal.","No infection marker is described.","Urease activity marks struvite stones, not citrate.","Correct: The lecture divided the factors into promoters, which encourage stones, and inhibitors, which reduce them, and named citrate among the inhibitors; hypocitraturia therefore encourages stone formation. Citrate is not a promoter, not a constituent of the stone and not a marker of infection."],"diff":"easy","shape":"Citrate is:","cog":"recall","fam":"promoters and inhibitors","sweep":false,"quote":"citrate"},
 {"id":"biochem-h9vin8","t":"biochemStones","c":"R5","src":"Biochemistry · renal stones","page":1,"q":"Which dietary factor is named as raising stone risk?","o":["a high intake of fruit and vegetables","a plant-based protein pattern","high salt intake","a high fluid intake","a high citrate intake"],"a":2,"e":"The lecture lists excess animal-derived protein, high salt intake and oxalate-rich food among the dietary risks, and the reference adds that a high sodium intake raises urinary calcium and calcium oxalate crystal deposition. Fruit and vegetables, plant protein and high fluid intake are protective.","why":["Fruit and vegetables are protective and raise citrate.","Plant protein is preferred to animal protein.","Correct: The lecture lists excess animal-derived protein, high salt intake and oxalate-rich food among the dietary risks, and the reference adds that a high sodium intake raises urinary calcium and calcium oxalate crystal deposition. Fruit and vegetables, plant protein and high fluid intake are protective.","High fluid intake is protective.","Citrate is protective."],"diff":"easy","shape":"Which factor raises risk:","cog":"recall","fam":"dietary factors","sweep":false,"quote":"high salt intake"},
 {"id":"biochem-dsntx8","t":"biochemStones","c":"R12","src":"Biochemistry · renal stones","page":2,"q":"Roux-en-Y gastric bypass and sleeve gastrectomy raise the risk of calcium oxalate stones by about:","o":["three times","ten per cent","twice","five times"],"a":0,"e":"The reference states that these two operations may increase the risk of calcium oxalate stones about threefold, through increased urinary oxalate, reduced urine output and low urine citrate. The other figures are not given.","why":["Correct: The reference states that these two operations may increase the risk of calcium oxalate stones about threefold, through increased urinary oxalate, reduced urine output and low urine citrate. The other figures are not given.","Ten per cent is not the figure given.","Twice is not the figure given.","Five times is not the figure given."],"diff":"easy","shape":"The risk rises about:","cog":"recall","fam":"numerical risk","sweep":false,"quote":"Roux-en-Y"},
 {"id":"biochem-wya48e","t":"biochemStones","c":"R50","src":"Biochemistry · renal stones","page":4,"q":"The most common type of renal stone is:","o":["struvite","calcium oxalate","uric acid","cystine","calcium phosphate"],"a":1,"e":"The lecture and the reference both give calcium oxalate as the most common type, forming with high urinary calcium together with oxalate or uric acid, especially when citrate is low. Struvite, uric acid and cystine are the other types described, each with its own conditions.","why":["Struvite is associated with urease-producing infection.","Correct: The lecture and the reference both give calcium oxalate as the most common type, forming with high urinary calcium together with oxalate or uric acid, especially when citrate is low. Struvite, uric acid and cystine are the other types described, each with its own conditions.","Uric acid stones form with an acid urine.","Cystine stones are rare and hereditary.","Calcium phosphate is less common than calcium oxalate."],"diff":"easy","shape":"The commonest type is:","cog":"recall","fam":"stone types","sweep":false,"quote":"calcium oxalate"},
 {"id":"biochem-1ngoued","t":"biochemStones","c":"R52","src":"Biochemistry · renal stones","page":4,"q":"The characteristic crystal shape of uric acid stones is:","o":["coffin lid","hexagonal","picket fence","rhomboid"],"a":3,"e":"The reference gives rhomboid crystals for uric acid. Coffin lid describes struvite, hexagonal describes cystine, and picket fence is one of the forms of calcium oxalate monohydrate.","why":["Coffin lid describes struvite.","Hexagonal describes cystine.","Picket fence describes calcium oxalate.","Correct: The reference gives rhomboid crystals for uric acid. Coffin lid describes struvite, hexagonal describes cystine, and picket fence is one of the forms of calcium oxalate monohydrate."],"diff":"easy","shape":"The shape is:","cog":"recall","fam":"crystal shapes","sweep":false,"quote":"rhomboid"},
 {"id":"biochem-1w5t7or","t":"biochemStones","c":"R32","src":"Biochemistry · renal stones","page":5,"q":"All of the following are named as medications for preventing stone recurrence EXCEPT:","o":["potassium citrate","metronidazole","allopurinol","acetohydroxamic acid"],"a":1,"e":"The reference lists diuretics, potassium citrate, potassium bicarbonate, sodium bicarbonate, allopurinol, tiopronin and acetohydroxamic acid among the drugs used to prevent recurrence according to stone type. Metronidazole is an antimicrobial and is not among them.","why":["Potassium citrate is listed.","Correct: The reference lists diuretics, potassium citrate, potassium bicarbonate, sodium bicarbonate, allopurinol, tiopronin and acetohydroxamic acid among the drugs used to prevent recurrence according to stone type. Metronidazole is an antimicrobial and is not among them.","Allopurinol is listed.","Acetohydroxamic acid is listed."],"diff":"easy","shape":"Which is EXCEPT:","cog":"recall","fam":"drug list","sweep":false,"quote":"acetohydroxamic acid"},
 {"id":"biochem-lz66z5","t":"biochemStones","c":"R6","src":"Biochemistry · renal stones","page":1,"q":"Primary hyperoxaluria is caused by a defect in:","o":["pancreatic enzymes that digest fat","liver enzymes of glyoxylate metabolism","renal tubular transporters of cystine","intestinal absorption of calcium"],"a":1,"e":"The reference states that primary hyperoxaluria results from a defect in the liver enzymes responsible for glyoxylate metabolism, so oxalate is not broken down normally and an excess is formed; this is why liver disease can be linked to the primary type. Pancreatic enzymes, cystine transporters and calcium absorption belong to other mechanisms.","why":["Pancreatic enzymes are not the defect described.","Correct: The reference states that primary hyperoxaluria results from a defect in the liver enzymes responsible for glyoxylate metabolism, so oxalate is not broken down normally and an excess is formed; this is why liver disease can be linked to the primary type. Pancreatic enzymes, cystine transporters and calcium absorption belong to other mechanisms.","Cystine transporters relate to cystine stones.","Calcium absorption relates to the secondary type."],"diff":"medium","shape":"The defect is in:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"Primary hyperoxaluria"},
 {"id":"biochem-76ve23","t":"biochemStones","c":"R10","src":"Biochemistry · renal stones","page":1,"q":"A low dietary calcium intake raises stone risk because:","o":["less calcium is filtered by the glomerulus","oxalate absorption falls in the gut","less calcium in the gut binds oxalate","urinary citrate rises in the urine"],"a":2,"e":"The lecture explained the point that runs against the common belief: calcium in the gut binds oxalate, and both leave in the stool; when dietary calcium falls, oxalate stays free, its absorption rises and more reaches the urine. The effect is in the gut, not at the glomerulus, and oxalate absorption rises rather than falls.","why":["The effect described is in the gut, not at the glomerulus.","Oxalate absorption rises when calcium is low.","Correct: The lecture explained the point that runs against the common belief: calcium in the gut binds oxalate, and both leave in the stool; when dietary calcium falls, oxalate stays free, its absorption rises and more reaches the urine. The effect is in the gut, not at the glomerulus, and oxalate absorption rises rather than falls.","Citrate is not the mechanism described here."],"diff":"medium","shape":"It raises risk because:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"dietary calcium"},
 {"id":"biochem-15f74ub","t":"biochemStones","c":"R18","src":"Biochemistry · renal stones","page":3,"q":"Colicky pain from a ureteric stone is attributed to:","o":["direct erosion of the ureteric mucosa","infection spreading along the bladder wall","raised luminal tension with prostaglandin release","obstruction of the opposite kidney by a stone"],"a":2,"e":"The reference explains that increased luminal tension together with hydronephrosis leads to prostaglandin release, which produces colicky pain, and the lecture linked prostaglandin release to increased inflammation and a heightened pain sensation. Erosion, bladder infection and obstruction of the other kidney are not the mechanism given.","why":["Erosion is not the mechanism described.","Bladder infection is not the mechanism.","Correct: The reference explains that increased luminal tension together with hydronephrosis leads to prostaglandin release, which produces colicky pain, and the lecture linked prostaglandin release to increased inflammation and a heightened pain sensation. Erosion, bladder infection and obstruction of the other kidney are not the mechanism given.","The pain comes from the obstructed side, not the opposite kidney."],"diff":"medium","shape":"It is attributed to:","cog":"understanding","fam":"mechanism of pain","sweep":false,"quote":"prostaglandins"},
 {"id":"biochem-150mxty","t":"biochemStones","c":"R22","src":"Biochemistry · renal stones","page":4,"q":"Calcium phosphate stones are favoured by:","o":["an alkaline urine pH","an acid urine pH","a low urine volume alone","a urease-negative infection"],"a":0,"e":"The lecture explained that calcium phosphate stone formation is linked to an alkaline urine pH, and named hyperparathyroidism and renal tubular acidosis among the conditions that contribute. Acid urine favours uric acid stones, low volume is a general factor rather than the specific one here, and infection is linked to struvite.","why":["Correct: The lecture explained that calcium phosphate stone formation is linked to an alkaline urine pH, and named hyperparathyroidism and renal tubular acidosis among the conditions that contribute. Acid urine favours uric acid stones, low volume is a general factor rather than the specific one here, and infection is linked to struvite.","Acid urine favours uric acid stones.","Low volume is a general promoting factor.","Infection with urease producers favours struvite."],"diff":"medium","shape":"They are favoured by:","cog":"understanding","fam":"pH dependence","sweep":false,"quote":"alkaline"},
 {"id":"biochem-1vhbju8","t":"biochemStones","c":"R28","src":"Biochemistry · renal stones","page":4,"q":"A low urine pH favours uric acid stones because it:","o":["it increases the solubility of uric acid","it encourages precipitation of uric acid crystals","it raises the urinary citrate level","it promotes calcium phosphate deposition"],"a":1,"e":"The reference states that a low pH encourages the precipitation of uric acid crystals, and adds that the stone appears with a high uric acid level, a low urine volume and a low or acid urine pH. A low pH does not increase solubility, does not raise citrate, and favours calcium phosphate the other way round.","why":["Low pH reduces solubility.","Correct: The reference states that a low pH encourages the precipitation of uric acid crystals, and adds that the stone appears with a high uric acid level, a low urine volume and a low or acid urine pH. A low pH does not increase solubility, does not raise citrate, and favours calcium phosphate the other way round.","Citrate is not raised by a low pH.","Calcium phosphate is favoured by an alkaline pH."],"diff":"medium","shape":"A low pH:","cog":"understanding","fam":"pH dependence","sweep":false,"quote":"low urine pH"},
 {"id":"biochem-1g1c73g","t":"biochemStones","c":"R30","src":"Biochemistry · renal stones","page":5,"q":"Animal protein raises stone risk because it:","o":["it raises the acid load and lowers citrate","it increases urinary citrate and lowers calcium","it reduces the acid load of the diet overall","it raises the daily urine volume"],"a":0,"e":"The reference explains that animal protein increases the dietary acid load, which affects calcium and citrate metabolism, so urinary calcium rises and citrate excretion falls; plant protein has a protective effect instead. It does not raise citrate, reduce the acid load or raise urine volume.","why":["Correct: The reference explains that animal protein increases the dietary acid load, which affects calcium and citrate metabolism, so urinary calcium rises and citrate excretion falls; plant protein has a protective effect instead. It does not raise citrate, reduce the acid load or raise urine volume.","The effect on citrate is a fall, not a rise.","Animal protein raises the acid load.","It does not raise urine volume."],"diff":"medium","shape":"It acts by:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"animal protein"},
 {"id":"biochem-d2qrk0","t":"biochemStones","c":"R33","src":"Biochemistry · renal stones","page":5,"q":"In stone disease, blood in the urine is:","o":["visible to the patient in about 90% of cases","always absent","present only with infection","microscopic in about 90% of cases"],"a":3,"e":"The reference states that about 90% of cases with blood have it microscopically on urinalysis, so a patient may not see it. Visible blood in most cases, constant absence and a link only to infection are not what the source describes.","why":["The reference gives microscopic blood in most cases.","Blood is not described as always absent.","Blood is not confined to infected cases.","Correct: The reference states that about 90% of cases with blood have it microscopically on urinalysis, so a patient may not see it. Visible blood in most cases, constant absence and a link only to infection are not what the source describes."],"diff":"medium","shape":"The blood is:","cog":"understanding","fam":"clinical findings","sweep":false,"quote":"microscopic"},
 {"id":"biochem-152amoo","t":"biochemStones","c":"R42","src":"Biochemistry · renal stones","page":4,"q":"In struvite stone disease the urine pH may rise above:","o":["5.5","6.5","7","4.5","8"],"a":4,"e":"The reference states that in struvite stones the urine pH may rise above 8, because urease breaks urea into ammonia, which alkalinises the urine and makes magnesium ammonium phosphate precipitate. The lower figures are acid or neutral and do not describe the alkaline urine of this stone.","why":["5.5 is acid and favours uric acid stones.","6.5 is acid.","7 is neutral, below the alkaline range described.","4.5 is strongly acid and favours uric acid stones.","Correct: The reference states that in struvite stones the urine pH may rise above 8, because urease breaks urea into ammonia, which alkalinises the urine and makes magnesium ammonium phosphate precipitate. The lower figures are acid or neutral and do not describe the alkaline urine of this stone."],"diff":"medium","shape":"The pH may rise above:","cog":"understanding","fam":"pH dependence","sweep":false,"quote":"urine pH"},
 {"id":"biochem-e5u75w","t":"biochemStones","c":"R20","src":"Biochemistry · renal stones","page":3,"q":"A stone is found attached to a calcific deposit deep in the loop of Henle basement membrane. This illustrates:","o":["the fixed particle mechanism","the free particle mechanism","nucleation within the bladder","struvite stone formation"],"a":0,"e":"Two steps: the attachment to a calcific deposit identifies a Randall plaque, and attachment to a plaque is the definition of the fixed particle mechanism, in which the stone is fixed rather than growing freely in tubular urine. The free particle mechanism grows in the urine itself, nucleation in the bladder is not described, and struvite formation requires a urease-producing infection.","why":["Correct: Two steps: the attachment to a calcific deposit identifies a Randall plaque, and attachment to a plaque is the definition of the fixed particle mechanism, in which the stone is fixed rather than growing freely in tubular urine. The free particle mechanism grows in the urine itself, nucleation in the bladder is not described, and struvite formation requires a urease-producing infection.","Free particles grow in the tubular urine, not on a plaque.","No nucleation in the bladder is described.","Struvite formation requires a urease-producing infection."],"diff":"hard","shape":"This illustrates:","cog":"application","fam":"finding to mechanism","sweep":false,"quote":"Randall plaques"},
 {"id":"biochem-pej64m","t":"biochemStones","c":"R23","src":"Biochemistry · renal stones","page":4,"q":"A woman with recurrent urinary infection has a large staghorn stone. The organism most likely responsible is:","o":["E. coli","Staphylococcus","Candida","Proteus"],"a":3,"e":"Two steps: a staghorn stone in a woman with recurrent urinary infection points to a struvite stone, and struvite is associated with urease-producing organisms, classically Proteus and Klebsiella. E. coli is not named as urease producing in the source, and Staphylococcus and Candida are not the organisms given for this stone.","why":["E. coli is not the organism named for struvite.","Staphylococcus is not the organism named.","Candida is not the organism named.","Correct: Two steps: a staghorn stone in a woman with recurrent urinary infection points to a struvite stone, and struvite is associated with urease-producing organisms, classically Proteus and Klebsiella. E. coli is not named as urease producing in the source, and Staphylococcus and Candida are not the organisms given for this stone."],"diff":"hard","shape":"The organism is:","cog":"application","fam":"organism to stone type","sweep":false,"quote":"urease"},
 {"id":"biochem-1pef1qh","t":"biochemStones","c":"R35","src":"Biochemistry · renal stones","page":4,"q":"A man with gout has a stone, a persistently acid urine and a low urine volume. The stone type is:","o":["struvite","uric acid","cystine","calcium phosphate","calcium oxalate"],"a":1,"e":"Two steps: gout with a persistently acid urine and a low volume is the setting the source gives for uric acid stones, since a low pH encourages uric acid crystal precipitation. Struvite needs a urease infection and an alkaline urine, cystine needs a transport defect, and calcium phosphate is favoured by an alkaline pH.","why":["Struvite requires a urease infection and alkaline urine.","Correct: Two steps: gout with a persistently acid urine and a low volume is the setting the source gives for uric acid stones, since a low pH encourages uric acid crystal precipitation. Struvite needs a urease infection and an alkaline urine, cystine needs a transport defect, and calcium phosphate is favoured by an alkaline pH.","Cystine requires a transport defect.","Calcium phosphate is favoured by alkaline urine.","Calcium oxalate needs hyperoxaluria or low citrate, not an acid urine with gout."],"diff":"hard","shape":"The stone type is:","cog":"application","fam":"findings to stone type","sweep":false,"quote":"low urine pH"},
 {"id":"biochem-16i7su8","t":"biochemStones","c":"R38","src":"Biochemistry · renal stones","page":5,"q":"A patient with recurrent calcium oxalate stones has hypocitraturia. The dietary advice the lecture gave is:","o":["reduce fluid intake to concentrate the urine","increase animal protein in the diet","increase salt intake to raise urine output","increase fruit, vegetables and citrus intake"],"a":3,"e":"Two steps: low urinary citrate is a promoting factor because citrate inhibits stone formation, and the lecture and reference point to fruit and vegetables as citrate sources, with grapefruit juice having the highest citrate concentration, followed by lemon juice. Reducing fluid, increasing animal protein and increasing salt all raise risk.","why":["Reducing fluid raises risk.","Animal protein raises the acid load and lowers citrate.","High salt raises urinary calcium.","Correct: Two steps: low urinary citrate is a promoting factor because citrate inhibits stone formation, and the lecture and reference point to fruit and vegetables as citrate sources, with grapefruit juice having the highest citrate concentration, followed by lemon juice. Reducing fluid, increasing animal protein and increasing salt all raise risk."],"diff":"hard","shape":"The advice is:","cog":"application","fam":"dietary management","sweep":false,"quote":"citrate"},
 {"id":"biochem-1i9hsvu","t":"biochemStones","c":"R47","src":"Biochemistry · renal stones","page":4,"q":"A patient with a lymphoma develops a uric acid stone after chemotherapy. The mechanism is:","o":["a urease-producing infection raising the pH","a cystine transport defect in the tubule","increased cell breakdown raising uric acid","excess vitamin C raising urinary oxalate"],"a":2,"e":"Two steps: the source links uric acid stones to tumours, increased cell breakdown and the period after chemotherapy, and the stone needs a high uric acid level with a low urine volume and an acid pH. A urease infection raises the pH towards struvite, a transport defect gives cystine, and vitamin C raises oxalate.","why":["A urease infection raises the pH and favours struvite.","A transport defect gives cystine stones.","Correct: Two steps: the source links uric acid stones to tumours, increased cell breakdown and the period after chemotherapy, and the stone needs a high uric acid level with a low urine volume and an acid pH. A urease infection raises the pH towards struvite, a transport defect gives cystine, and vitamin C raises oxalate.","Vitamin C raises oxalate, not uric acid."],"diff":"hard","shape":"The mechanism is:","cog":"application","fam":"cause to mechanism","sweep":false,"quote":"gout"},
 {"id":"biochem-1bk42je","t":"biochemStones","c":"R45","src":"Biochemistry · renal stones","page":3,"q":"A stone forms from crystals that grow and aggregate freely in the urine within the tubules and block the tubular openings. This is:","o":["the free particle mechanism","the fixed particle mechanism","Randall plaque formation","struvite stone formation"],"a":0,"e":"Two steps: growth of free crystals in tubular urine with blockage of tubular openings is the definition of the free particle mechanism. The fixed particle mechanism depends on attachment to a calcific plaque, Randall plaques are the substrate in that mechanism, and struvite formation requires a urease-producing infection.","why":["Correct: Two steps: growth of free crystals in tubular urine with blockage of tubular openings is the definition of the free particle mechanism. The fixed particle mechanism depends on attachment to a calcific plaque, Randall plaques are the substrate in that mechanism, and struvite formation requires a urease-producing infection.","The fixed mechanism depends on attachment to a plaque.","Randall plaques are the substrate of the fixed mechanism.","Struvite formation requires infection."],"diff":"hard","shape":"This is:","cog":"application","fam":"mechanism recognition","sweep":false,"quote":"Free particle mechanism"},
 {"id":"biochem-hw7qme","t":"biochemStones","c":"R4","src":"Biochemistry · renal stones","page":1,"q":"The first risk factor the lecture emphasised is:","o":["low fluid intake and dehydration","a low dietary calcium intake","excess dietary citrate intake","a plant-rich dietary pattern"],"a":0,"e":"The lecture opened the risk factors with low fluid intake and dehydration: when fluid intake falls, urine volume falls, the solutes become more concentrated and are more likely to aggregate into a stone. Low dietary calcium is also a risk factor but is discussed later, while citrate and plant-rich diets are protective.","why":["Correct: The lecture opened the risk factors with low fluid intake and dehydration: when fluid intake falls, urine volume falls, the solutes become more concentrated and are more likely to aggregate into a stone. Low dietary calcium is also a risk factor but is discussed later, while citrate and plant-rich diets are protective.","Low dietary calcium is a risk factor, but not the first one named.","Citrate is protective.","A plant-rich diet is protective."],"diff":"easy","shape":"The first risk factor is:","cog":"recall","fam":"risk factors","sweep":false,"quote":"Dehydration"},
 {"id":"biochem-1ieaf83","t":"biochemStones","c":"R7","src":"Biochemistry · renal stones","page":1,"q":"Which of the following is listed among the sources of oxalate?","o":["white rice","spinach","chicken breast","olive oil"],"a":1,"e":"The reference lists the oxalate sources as beans, raspberries, chocolate, nuts and almonds, some teas including black tea, fizzy drinks, spinach, soy products, potatoes especially the peel, beetroot and dates. Rice, chicken and olive oil are not among them.","why":["Rice is not in the listed sources.","Correct: The reference lists the oxalate sources as beans, raspberries, chocolate, nuts and almonds, some teas including black tea, fizzy drinks, spinach, soy products, potatoes especially the peel, beetroot and dates. Rice, chicken and olive oil are not among them.","Chicken is not in the listed sources.","Olive oil is not in the listed sources."],"diff":"easy","shape":"Which is a source:","cog":"recall","fam":"oxalate sources","sweep":false,"quote":"oxalate"},
 {"id":"biochem-17r5tz1","t":"biochemStones","c":"R17","src":"Biochemistry · renal stones","page":3,"q":"The most common site at which a stone obstructs the ureter is the:","o":["point where the ureter crosses the iliac vessels","ureterovesical junction","bladder neck","the renal pelvis","ureteropelvic junction"],"a":4,"e":"The lecture gave three narrow points and marked the ureteropelvic junction as the most common because the ureter is narrowest there, followed by the crossing over the iliac vessels and then the ureterovesical junction. The bladder neck is not one of the three.","why":["The iliac crossing is the second site, not the most common.","The ureterovesical junction is the third site.","The bladder neck is not one of the three described.","The pelvis is not one of the three narrow points.","Correct: The lecture gave three narrow points and marked the ureteropelvic junction as the most common because the ureter is narrowest there, followed by the crossing over the iliac vessels and then the ureterovesical junction. The bladder neck is not one of the three."],"diff":"easy","shape":"The commonest site is the:","cog":"recall","fam":"anatomical sites","sweep":false,"quote":"ureteropelvic junction"},
 {"id":"biochem-1jlw9s8","t":"biochemStones","c":"R51","src":"Biochemistry · renal stones","page":4,"q":"The organisms most associated with struvite stones are:","o":["E. coli and Enterococcus","Staphylococcus and Streptococcus","Candida and viruses","Pseudomonas","Proteus and Klebsiella"],"a":4,"e":"The lecture named Proteus and Klebsiella as the organisms associated with struvite stones because they produce urease. The other organisms are not the ones given for this stone type.","why":["E. coli is not the organism named for struvite.","Staphylococcus and Streptococcus are not named here.","Candida and viruses are not named here.","Pseudomonas is not named in the source for struvite.","Correct: The lecture named Proteus and Klebsiella as the organisms associated with struvite stones because they produce urease. The other organisms are not the ones given for this stone type."],"diff":"easy","shape":"The organisms are:","cog":"recall","fam":"causative organisms","sweep":false,"quote":"Proteus"},
 {"id":"biochem-18md0l4","t":"biochemStones","c":"R25","src":"Biochemistry · renal stones","page":4,"q":"Hereditary cystinuria is associated with mutations in:","o":["the genes for liver glyoxylate enzymes","the gene for urease","the genes for parathyroid hormone","SLC3A1 and SLC7A9"],"a":3,"e":"The reference names mutations in SLC3A1 and SLC7A9 as the cause of the defective cystine transport that leads to cystinuria and cystine stones. Liver glyoxylate enzymes relate to primary hyperoxaluria, urease is bacterial, and parathyroid hormone relates to calcium phosphate stones.","why":["Liver glyoxylate enzymes relate to primary hyperoxaluria.","Urease is produced by bacteria.","Parathyroid hormone relates to calcium phosphate stones.","Correct: The reference names mutations in SLC3A1 and SLC7A9 as the cause of the defective cystine transport that leads to cystinuria and cystine stones. Liver glyoxylate enzymes relate to primary hyperoxaluria, urease is bacterial, and parathyroid hormone relates to calcium phosphate stones."],"diff":"easy","shape":"The genes are:","cog":"recall","fam":"genetics","sweep":false,"quote":"SLC3A1"},
 {"id":"biochem-1yqof7g","t":"biochemStones","c":"R41","src":"Biochemistry · renal stones","page":4,"q":"Struvite stones are composed of:","o":["magnesium ammonium phosphate","calcium oxalate monohydrate","uric acid crystals","cystine crystals"],"a":0,"e":"The lecture and the reference give the composition of struvite as magnesium ammonium phosphate. Calcium oxalate monohydrate, uric acid and cystine are the constituents of the other stone types.","why":["Correct: The lecture and the reference give the composition of struvite as magnesium ammonium phosphate. Calcium oxalate monohydrate, uric acid and cystine are the constituents of the other stone types.","Calcium oxalate monohydrate is the commonest stone type.","Uric acid stones form in acid urine.","Cystine stones are hereditary."],"diff":"easy","shape":"Struvite is composed of:","cog":"recall","fam":"stone composition","sweep":false,"quote":"magnesium"},
 {"id":"biochem-17eiyvz","t":"biochemStones","c":"R8","src":"Biochemistry · renal stones","page":1,"q":"Secondary hyperoxaluria occurs with:","o":["high oxalate intake or malabsorption","a congenital defect of liver enzymes","primary hyperparathyroidism with stones","a defect of renal cystine transport"],"a":0,"e":"The reference gives two types: primary, from the liver enzyme defect, and secondary, from a high intake of oxalate or its precursors, or from increased intestinal absorption in malabsorption syndrome. The other options belong to primary hyperoxaluria, calcium phosphate stones and cystine stones.","why":["Correct: The reference gives two types: primary, from the liver enzyme defect, and secondary, from a high intake of oxalate or its precursors, or from increased intestinal absorption in malabsorption syndrome. The other options belong to primary hyperoxaluria, calcium phosphate stones and cystine stones.","A liver enzyme defect is the primary type.","Hyperparathyroidism relates to calcium phosphate stones.","Cystine transport relates to cystine stones."],"diff":"medium","shape":"It occurs with:","cog":"understanding","fam":"classification","sweep":false,"quote":"malabsorption syndrome"},
 {"id":"biochem-1s2y8t7","t":"biochemStones","c":"R15","src":"Biochemistry · renal stones","page":3,"q":"Stone formation begins when the urine reaches a state of:","o":["complete stasis","a pH above 8","hypocitraturia alone","supersaturation"],"a":3,"e":"The lecture defined the start of urolithiasis as supersaturation, in which the concentration of the stone-forming substances exceeds their capacity to stay dissolved, after which crystals aggregate and deposit in the renal tissue. Stasis, a high pH and hypocitraturia are contributing factors rather than the starting condition.","why":["Stasis contributes but is not the starting condition.","A high pH favours struvite and phosphate stones specifically.","Hypocitraturia is a promoting factor, not the definition.","Correct: The lecture defined the start of urolithiasis as supersaturation, in which the concentration of the stone-forming substances exceeds their capacity to stay dissolved, after which crystals aggregate and deposit in the renal tissue. Stasis, a high pH and hypocitraturia are contributing factors rather than the starting condition."],"diff":"medium","shape":"The urine reaches:","cog":"understanding","fam":"pathophysiology","sweep":false,"quote":"supersaturation"},
 {"id":"biochem-19tii0j","t":"biochemStones","c":"R19","src":"Biochemistry · renal stones","page":3,"q":"In the fixed particle mechanism, crystals attach to:","o":["free crystals growing in tubular urine","calcific Randall plaques in the loop of Henle","the glomerular capillary basement membrane","the mucosa of the ureter and bladder"],"a":1,"e":"The reference describes the fixed particle mechanism as crystals or stone fixing onto calcific deposits called Randall plaques, which lie deep in the basement membrane of the loop of Henle. Free growth in tubular urine is the free particle mechanism, and the glomerular wall and ureteric mucosa are not the site described.","why":["Free growth in tubular urine is the free particle mechanism.","Correct: The reference describes the fixed particle mechanism as crystals or stone fixing onto calcific deposits called Randall plaques, which lie deep in the basement membrane of the loop of Henle. Free growth in tubular urine is the free particle mechanism, and the glomerular wall and ureteric mucosa are not the site described.","The glomerular capillary wall is not the site described.","The ureteric mucosa is not the site described."],"diff":"medium","shape":"They attach to:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"Randall plaques"},
 {"id":"biochem-1rmv6a4","t":"biochemStones","c":"R27","src":"Biochemistry · renal stones","page":4,"q":"Urease-producing organisms raise the urine pH by breaking urea into:","o":["oxalate","citrate","cystine","ammonia"],"a":3,"e":"The lecture explained that urease breaks the urea in the urine and forms ammonia, which raises the urine pH and makes the precipitation of magnesium ammonium phosphate easier. Oxalate, citrate and cystine are not products of urease action.","why":["Oxalate is not a product of urease.","Citrate is an inhibitor, not a urease product.","Cystine relates to a transport defect.","Correct: The lecture explained that urease breaks the urea in the urine and forms ammonia, which raises the urine pH and makes the precipitation of magnesium ammonium phosphate easier. Oxalate, citrate and cystine are not products of urease action."],"diff":"medium","shape":"Urea is broken into:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"ammonia"},
 {"id":"biochem-1lilryr","t":"biochemStones","c":"R29","src":"Biochemistry · renal stones","page":4,"q":"In hereditary cystinuria the stones form because mutations in the named genes cause:","o":["overproduction of oxalate by liver enzymes","excess ammonia production in the urine","a defect in cystine transport","precipitation of uric acid in acid urine"],"a":2,"e":"The reference states that mutations in SLC3A1 and SLC7A9 cause a defect in the transport and metabolism of cystine, so cystine rises in the urine and cystinuria with stones follows. Oxalate overproduction is primary hyperoxaluria, ammonia production is urease activity, and uric acid precipitation belongs to uric acid stones.","why":["Oxalate overproduction is primary hyperoxaluria.","Ammonia production is bacterial urease activity.","Correct: The reference states that mutations in SLC3A1 and SLC7A9 cause a defect in the transport and metabolism of cystine, so cystine rises in the urine and cystinuria with stones follows. Oxalate overproduction is primary hyperoxaluria, ammonia production is urease activity, and uric acid precipitation belongs to uric acid stones.","Uric acid precipitation belongs to uric acid stones."],"diff":"medium","shape":"The defect causes:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"cystinuria"},
 {"id":"biochem-8ersts","t":"biochemStones","c":"R31","src":"Biochemistry · renal stones","page":5,"q":"A high dietary sodium intake favours calcium oxalate stones because sodium:","o":["it increases urinary calcium excretion","it reduces urinary calcium excretion overall","it increases the urinary citrate level","it raises the daily urine volume"],"a":0,"e":"The reference states that a high dietary sodium intake is linked to increased urinary calcium excretion and increased deposition of calcium oxalate crystals in the kidney. It does not lower calcium excretion, raise citrate or raise urine volume.","why":["Correct: The reference states that a high dietary sodium intake is linked to increased urinary calcium excretion and increased deposition of calcium oxalate crystals in the kidney. It does not lower calcium excretion, raise citrate or raise urine volume.","Sodium raises, not lowers, calcium excretion.","Citrate is not raised by sodium.","Sodium does not raise urine volume."],"diff":"medium","shape":"Sodium acts by:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"sodium"},
 {"id":"biochem-1abztya","t":"biochemStones","c":"R34","src":"Biochemistry · renal stones","page":5,"q":"The site of pain from a ureteric stone changes because:","o":["pain is always felt in the mid-abdomen","the stone's position changes the site of referral","pain is referred to the opposite kidney","pain disappears once the stone enters the ureter"],"a":1,"e":"The reference explains that pain is felt in the flank near the ureteropelvic junction and may extend to the groin, scrotum or labia near the ureterovesical junction, and the lecture added that the site of pain changes with the stone's position. Constant mid-abdominal pain, referral to the opposite kidney and disappearance on entering the ureter are not described.","why":["The site depends on the stone's position.","Correct: The reference explains that pain is felt in the flank near the ureteropelvic junction and may extend to the groin, scrotum or labia near the ureterovesical junction, and the lecture added that the site of pain changes with the stone's position. Constant mid-abdominal pain, referral to the opposite kidney and disappearance on entering the ureter are not described.","Pain is not referred to the opposite kidney.","Pain is not described as disappearing at that point."],"diff":"medium","shape":"The pain changes because:","cog":"understanding","fam":"clinical reasoning","sweep":false,"quote":"flank pain"},
 {"id":"biochem-11r47mx","t":"biochemStones","c":"R43","src":"Biochemistry · renal stones","page":2,"q":"Excess vitamin C, especially in supplement form, may raise stone risk because part of it is converted to:","o":["urate","cystine","oxalate","phosphate"],"a":2,"e":"The reference states that excess vitamin C, particularly as supplements, can increase stone formation because part of it is converted into oxalate and its urinary excretion rises. Urate, cystine and phosphate belong to the other stone types.","why":["Urate relates to uric acid stones.","Cystine relates to hereditary cystinuria.","Correct: The reference states that excess vitamin C, particularly as supplements, can increase stone formation because part of it is converted into oxalate and its urinary excretion rises. Urate, cystine and phosphate belong to the other stone types.","Phosphate relates to calcium phosphate stones."],"diff":"medium","shape":"It is converted to:","cog":"understanding","fam":"mechanism","sweep":false,"quote":"Vitamin C"},
 {"id":"biochem-2ibz1d","t":"biochemStones","c":"R21","src":"Biochemistry · renal stones","page":4,"q":"A patient passes a stone whose crystals are dumbbell and spindle shaped. The stone type is:","o":["struvite","calcium oxalate","uric acid","cystine"],"a":1,"e":"Two steps: dumbbell and spindle shapes are among the described forms of calcium oxalate monohydrate crystals, and calcium oxalate is the most common stone type, linked to hyperoxaluria, low citrate and low urine volume. Struvite crystals are coffin lid, uric acid crystals are rhomboid and cystine crystals are hexagonal.","why":["Struvite crystals are coffin lid shaped.","Correct: Two steps: dumbbell and spindle shapes are among the described forms of calcium oxalate monohydrate crystals, and calcium oxalate is the most common stone type, linked to hyperoxaluria, low citrate and low urine volume. Struvite crystals are coffin lid, uric acid crystals are rhomboid and cystine crystals are hexagonal.","Uric acid crystals are rhomboid.","Cystine crystals are hexagonal."],"diff":"hard","shape":"The stone type is:","cog":"application","fam":"crystal shape to type","sweep":false,"quote":"most common"},
 {"id":"biochem-ppo4sk","t":"biochemStones","c":"R24","src":"Biochemistry · renal stones","page":5,"q":"A patient with recurrent stones asks how much urine output to aim for. The lecture's target is about:","o":["0.5 L per day","2.5 L per day","1 L per day","5 L per day"],"a":1,"e":"Two steps: the most important preventive measure is raising fluid intake to keep the urine dilute, and the lecture gave a good hydration target of about 2.5 litres of urine per day. The other figures are either too low to dilute the urine or far above the target given.","why":["Half a litre would concentrate the urine.","Correct: Two steps: the most important preventive measure is raising fluid intake to keep the urine dilute, and the lecture gave a good hydration target of about 2.5 litres of urine per day. The other figures are either too low to dilute the urine or far above the target given.","One litre is below the target given.","Five litres is far above the target given."],"diff":"hard","shape":"The target is about:","cog":"application","fam":"prevention target","sweep":false,"quote":"2.5 L"},
 {"id":"biochem-hmoke6","t":"biochemStones","c":"R36","src":"Biochemistry · renal stones","page":5,"q":"A patient with a stone and a severe urinary infection becomes confused and hypotensive. This indicates:","o":["sepsis complicating the obstructed stone","a simple colic that will settle with time","chronic kidney disease alone, without infection","an uncomplicated cystine stone","an uncomplicated urinary infection"],"a":0,"e":"Two steps: a stone may obstruct the urinary tract or become a source of severe infection, and the lecture linked this to altered consciousness, while the reference describes confusion to obtundation and haemodynamic instability. A simple colic, chronic kidney disease alone, a cystine stone and an uncomplicated infection do not explain confusion with instability.","why":["Correct: Two steps: a stone may obstruct the urinary tract or become a source of severe infection, and the lecture linked this to altered consciousness, while the reference describes confusion to obtundation and haemodynamic instability. A simple colic, chronic kidney disease alone, a cystine stone and an uncomplicated infection do not explain confusion with instability.","A simple colic does not cause confusion or instability.","Chronic kidney disease alone does not explain the acute picture.","The stone type is not the issue here.","An uncomplicated infection does not produce haemodynamic instability."],"diff":"hard","shape":"This indicates:","cog":"application","fam":"complication recognition","sweep":false,"quote":"sepsis"},
 {"id":"biochem-1skszdt","t":"biochemStones","c":"R39","src":"Biochemistry · renal stones","page":5,"q":"A patient with recurrent stones asks which dietary pattern to follow. The lecture's advice is:","o":["a diet high in animal protein and salt","a diet high in salt and processed food","a plant-based Mediterranean-style diet","a diet low in fluid and fruit"],"a":2,"e":"Two steps: animal protein raises the dietary acid load, urinary calcium and stone risk while plant protein is protective, and the lecture advised a pattern based on plant protein, with the reference adding that a Mediterranean-style diet is linked to lower risk. Animal protein, high salt and low fluid all increase risk.","why":["Animal protein raises the acid load and stone risk.","High salt raises urinary calcium.","Correct: Two steps: animal protein raises the dietary acid load, urinary calcium and stone risk while plant protein is protective, and the lecture advised a pattern based on plant protein, with the reference adding that a Mediterranean-style diet is linked to lower risk. Animal protein, high salt and low fluid all increase risk.","Low fluid concentrates the urine."],"diff":"hard","shape":"The advice is:","cog":"application","fam":"dietary management","sweep":false,"quote":"plant"},
 {"id":"biochem-1udd6nq","t":"biochemStones","c":"R44","src":"Biochemistry · renal stones","page":4,"q":"Stone analysis from a woman with recurrent urinary infection shows magnesium ammonium phosphate. The underlying cause is:","o":["hyperoxaluria from excess oxalate","a cystine transport defect in the tubule","a persistently acid urine pH","a urease-producing urinary infection"],"a":3,"e":"Two steps: magnesium ammonium phosphate is the composition of struvite, and struvite forms when a urease-producing organism breaks urea into ammonia, raising the pH. Hyperoxaluria gives calcium oxalate, a transport defect gives cystine, and an acid urine favours uric acid stones.","why":["Hyperoxaluria gives calcium oxalate stones.","A transport defect gives cystine stones.","An acid urine favours uric acid stones.","Correct: Two steps: magnesium ammonium phosphate is the composition of struvite, and struvite forms when a urease-producing organism breaks urea into ammonia, raising the pH. Hyperoxaluria gives calcium oxalate, a transport defect gives cystine, and an acid urine favours uric acid stones."],"diff":"hard","shape":"The cause is:","cog":"application","fam":"composition to cause","sweep":false,"quote":"magnesium ammonium phosphate"},
 {"id":"biochem-1dth837","t":"biochemStones","c":"R46","src":"Biochemistry · renal stones","page":4,"q":"A 12-year-old boy forms a staghorn stone and has cystinuria. The stone is composed of:","o":["calcium oxalate","struvite","cystine","uric acid"],"a":2,"e":"Two steps: cystine stones are hereditary and typically appear in childhood or adolescence, and the reference states that they may form staghorn calculi. Calcium oxalate is the commonest adult stone, struvite requires a urease infection, and uric acid requires an acid urine.","why":["Calcium oxalate is the commonest stone type overall.","Struvite requires a urease-producing infection.","Correct: Two steps: cystine stones are hereditary and typically appear in childhood or adolescence, and the reference states that they may form staghorn calculi. Calcium oxalate is the commonest adult stone, struvite requires a urease infection, and uric acid requires an acid urine.","Uric acid stones require an acid urine."],"diff":"hard","shape":"The stone is:","cog":"application","fam":"finding to composition","sweep":false,"quote":"cystine"}
];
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

const MCQ_MICRO_AR = [
Q('micro1',1,'الحد الأدنى للبكتيريوريا المعتبرة:',
 ['10^3 CFU/ml','10^4 CFU/ml','10^5 CFU/ml','10^6 CFU/ml'],2,'100,000 CFU/ml.'),
Q('micro1',1,'البيلة الصديدية تُعرَّف بـ:',
 ['5 خلايا/HPF','10 خلايا/HPF','20 خلية/HPF','50 خلية/HPF'],1,'10 خلايا أو أكثر.'),
Q('micro1',2,'متى يكون عدّ 10,000 ذا دلالة؟',
 ['إذا كان الميكروب سالب الجرام','إذا كان موجب الجرام ونوعاً واحداً','في القسطرة فقط','في الحمل فقط'],1,'Gram-positive single type.'),
Q('micro1',2,'الطريق المعتاد للعدوى:',
 ['الصعود','الهبوط الدموي','اللمفاوي','الانتقال المباشر'],0,'Ascending from faecal flora.'),
Q('micro1',3,'بول فيه بكتيريا بلا خلايا صديد يعني:',
 ['عدوى مؤكدة','صورة مختلفة عن صديد بلا نمو','سل مؤكد','حصوة'],1,'الاثنان صورتان مختلفتان.'),

Q('micro2',1,'أهم عامل مستشفوي لعدوى المسالك:',
 ['القسطرة','الجماع','الحمل','السفر'],0,'CAUTI.'),
Q('micro2',1,'أفضل عينة للثقافة:',
 ['أول بول الصباح','منتصف التبول النظيف','بول من الكيس','بول بعد القسطرة'],1,'Midstream clean catch.'),
Q('micro2',2,'إذا تأخر نقل العينة، تُحفظ على:',
 ['37°C','4°C','-20°C','درجة الغرفة'],1,'أو تُزرع خلال ساعة.'),
Q('micro2',2,'عدّ أقل من 10,000/ml يعني غالباً:',
 ['عدوى شديدة','تلوّث','سل','حصوة'],1,'Contamination.'),

Q('micro3',1,'أي مما يلي ليس من أسباب البيلة العقيمة؟',
 ['السل','مضادات حيوية سابقة','Chlamydia','E. coli'],3,'E. coli ينمو على الأطباق العادية.'),
Q('micro3',1,'السل البولي يُشخَّص بـ:',
 ['3 عينات بول صباحي','عينة واحدة عشوائية','دم فقط','مسحة حلق'],0,'صبغة ZN ثم Lowenstein-Jensen.'),
Q('micro3',2,'وسط الزرع الخاص بالسل:',
 ['MacConkey','Lowenstein-Jensen','EMB','Bile esculin'],1,'نمو بطيء.'),
Q('micro3',2,'مريض عنده صديد في البول وثقافة سلبية، أخطر ما يجب استبعاده:',
 ['السل البولي','حصوة صغيرة','التهاب مثانة','السكري'],0,'Sterile pyuria + TB.'),

Q('micro4',1,'أي حالة تُعدّ UTI معقّدة؟',
 ['شابة غير حامل','ذكر مصاب بعدوى بول','cystitis بسيطة','عدوى سفلية متكررة عند شابة سليمة'],1,'الذكور = complicated.'),
Q('micro4',1,'جزء أساسي من علاج عدوى القسطرة:',
 ['زيادة المضاد الحيوي','إزالة القسطرة','غسل المثانة','تغيير الكيس فقط'],1,'بدون الإزالة تعود العدوى.'),
Q('micro4',2,'الخطوط العلاجية الثلاثة في المحاضرة:',
 ['بسيطة، معقّدة، pyelonephritis','بسيطة، متوسطة، شديدة','فموي، وريدي، عضلي','قصير، طويل، وقائي'],0,'ثلاث صور سريرية.'),

Q('micro5',1,'نسبة E. coli في عدوى المسالك:',
 ['10–20%','30–40%','60–90%','95–99%'],2,'60–90%.'),
Q('micro5',1,'المستضد الذي تُبنى عليه المجموعات المخبرية:',
 ['O','K','H','P'],0,'Somatic antigen.'),
Q('micro5',2,'سلالة E. coli المرتبطة بالتهاب سحايا المولود:',
 ['K1','O157:H7','H7','P pili'],0,'K1 capsule.'),
Q('micro5',2,'أي مما يلي ليس من عوامل ضراوة E. coli؟',
 ['Pili','Hemolysin','الكبسولة K','الرينين'],3,'الرينين ليس من الميكروب.'),

Q('micro6',1,'E. coli على EMB تعطي:',
 ['لمعان أخضر معدني','لون أسود','لون أصفر ليموني','لون أزرق-أخضر'],0,'Green metallic sheen.'),
Q('micro6',1,'نتيجة IMViC في E. coli:',
 ['+ + − −','− − + +','+ − + −','− + − +'],0,'Indole وMR موجبان، VP وCitrate سالبان.'),
Q('micro6',2,'الاختباران السلبيان في E. coli:',
 ['VP وCitrate','Indole وMR','Oxidase وCatalase','Urease وNitrate'],0,'لا تخلط بينهما وبين Indole.'),
Q('micro6',2,'E. coli بالنسبة لليوريز:',
 ['موجبة','سالبة','موجبة في البول فقط','متغيّرة'],1,'ولهذا لا تسبب struvite.'),
Q('micro6',3,'أي اختبار يفرّق E. coli عن Pseudomonas؟',
 ['Oxidase','Indole','Lactose','TSI'],0,'Pseudomonas oxidase موجب، وE. coli سالب.'),

Q('micro7',1,'S. saprophyticus تُفرّق عن epidermidis بـ:',
 ['مقاومة النوفوبيوسين','اختبار الكواكيوليز','اختبار اليوريز','لون الجرام'],0,'الاثنان coagulase negative وurease positive.'),
Q('micro7',1,'S. saprophyticus ترتبط بـ:',
 ['شابة سليمة بعد الجماع','قسطرة بولية','صمام صناعي','منفسة'],0,'Community UTI في الشابات.'),
Q('micro7',2,'S. epidermidis ترتبط بـ:',
 ['القسطرة والصمام الصناعي','الجماع','الحمل','السفر'],0,'Biofilm على الأجهزة.'),
Q('micro7',2,'لون مستعمرات S. saprophyticus:',
 ['أصفر ليموني','أبيض','أزرق-أخضر','أسود'],0,'Lemon yellow.'),

Q('micro8',1,'Enterococcus ينمو في:',
 ['6.5% NaCl','42°C فقط','بلا أكسجين فقط','وسط خالٍ من الملح'],0,'ومع bile esculin يعطي لوناً أسود.'),
Q('micro8',1,'Enterococcus على bile esculin:',
 ['أسود','وردي','أخضر','شفاف'],0,'Bile esculin hydrolysis.'),
Q('micro8',2,'VRE يُعالج بـ:',
 ['Linezolid أو daptomycin','Ampicillin','Ceftriaxone','Nitrofurantoin فقط'],0,'الدواءان المسمّيان في المحاضرة.'),
Q('micro8',2,'أي عبارة صحيحة عن Enterococcus؟',
 ['مكروب مستشفوي مرتبط بالقسطرة','مكروب مجتمعي فقط','لا يسبب عدوى مسالك','موجب الجرام في سلاسل'],0,'Hospital organism.'),

Q('micro9',1,'Proteus تتميّز على الأجار بـ:',
 ['Swarming','لمعان أخضر','لون أسود على bile esculin','رائحة فاكهية'],0,'حركة زاحفة.'),
Q('micro9',1,'قاع TSI الأسود في Proteus سببه:',
 ['H2S','اللاكتوز','اليوريز','النترات'],0,'H2S.'),
Q('micro9',2,'Proteus تسبب حصوات لأنها:',
 ['urease موجبة ← بول قلوي','تخمّر اللاكتوز','تفرز سم','تتحرك'],0,'Struvite stones.'),
Q('micro9',3,'مستضدات Weil-Felix تُذكر مع:',
 ['Proteus','Pseudomonas','E. coli','Enterococcus'],0,'في المحاضرة.'),

Q('micro10',1,'Pseudomonas aeruginosa:',
 ['oxidase موجب','oxidase سالب','لا تنمو على 42°C','بلا صبغات'],0,'Oxidase positive.'),
Q('micro10',1,'الصبغة الزرقاء-الخضراء في Pseudomonas:',
 ['pyocyanin','pyoverdin','hemolysin','exotoxin A'],0,'pyocyanin؛ pyoverdin أصفر-أخضر فلوري.'),
Q('micro10',2,'TSI في Pseudomonas:',
 ['قاع وسطح أحمر','قاع أسود','أصفر/أصفر','أحمر/أصفر'],0,'لا تخمّر السكريات.'),
Q('micro10',2,'Acinetobacter:',
 ['غير متحرك، oxidase سالب، 44°C','متحرك، oxidase موجب','مكوّر موجب','لا ينمو على الأطباق'],0,'مرتبط بالمنفسة.'),
Q('micro10',3,'مريض منفسة صناعية مصاب بعدوى بولية مقاومة، أرجح ميكروب:',
 ['Acinetobacter','S. saprophyticus','Streptococcus','Proteus'],0,'Ventilator-associated + hospital.'),

Q('micro11',1,'أي ميكروب يعطي لمعاناً أخضر معدنياً على EMB؟',
 ['E. coli','Proteus','Pseudomonas','Enterococcus'],0,'EMB = E. coli.'),
Q('micro11',1,'أي ميكروب يعطي لوناً أسود على bile esculin؟',
 ['Enterococcus','E. coli','Proteus','Acinetobacter'],0,'Group D.'),
Q('micro11',2,'أي ميكروب يرتبط بالحصوات؟',
 ['Proteus','S. epidermidis','Acinetobacter','E. coli'],0,'Urease ← struvite.'),
Q('micro11',2,'أي ميكروب يفرز exotoxin A؟',
 ['Pseudomonas aeruginosa','Proteus','Enterococcus','S. saprophyticus'],0,'سم في المحاضرة.')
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

/* Microbiology - urinary tract infections, pp. 109-114, one question per fact,
   each with the exact book page it comes from and a reason for every option. */

const MCQ_MICRO_UTI = [
  {"id":"","t":"microUTI","c":"micro.p109","src":"Microbiology, p. 109","page":109,"q":"Significant bacteriuria begins at a count of:","o":["10 million organisms per ml","100,000 organisms per ml","1,000 organisms per ml","10,000 organisms per ml"],"a":1,"e":"A count of 100,000 organisms per ml or more is significant bacteriuria; below 10,000 it is taken as contamination.","why":["10 million per ml is a hundred times the threshold; significance does not begin there.","Correct: 100,000 organisms per ml.","1,000 per ml is far below the figure; that low a count is not even called contamination.","10,000 per ml is the contamination figure, and it counts as significant only in the special case of a single Gram positive organism."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"A count of 100,000 organisms per ml is regarded as significant bacteriuria."},
  {"id":"","t":"microUTI","c":"micro.p109","src":"Microbiology, p. 109","page":109,"q":"Pyuria means pus cells above:","o":["50 per high power field","100 per high power field","10 per high power field","3 per high power field"],"a":2,"e":"Pyuria is more than 10 cells per high power field, and it usually accompanies bacteriuria.","why":["50 cells per high power field is far above the definition.","100 cells per high power field is far above it too.","Correct: more than 10 cells per high power field.","3 cells per high power field is within normal."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Pyuria is the presence of pus in urine (more than 10 cells / HPF)."},
  {"id":"","t":"microUTI","c":"micro.p109","src":"Microbiology, p. 109","page":109,"q":"Pyelonephritis is infection of the:","o":["Urethra","Ureter","Kidney","Bladder"],"a":2,"e":"Bladder infection is cystitis, urethral infection is urethritis, and kidney infection is pyelonephritis.","why":["Infection of the urethra is urethritis.","The lecture says the ureters are very rarely the site of infection.","Correct: the kidney.","Infection of the bladder is cystitis."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Kidney infection - pyelonephritis"},
  {"id":"","t":"microUTI","c":"micro.p109","src":"Microbiology, p. 109","page":109,"q":"The main predisposing factor for hospital acquired urinary infection is:","o":["Catheterization","Diabetes mellitus","Intercourse","Prostatic hypertrophy"],"a":0,"e":"Urinary catheterization is the main predisposing factor for hospital acquired urinary infection.","why":["Correct: urinary catheterization.","Diabetes is listed among the predisposing factors, but not as the main one in hospital.","Intercourse predisposes in the community, especially in young women.","Senile prostatic hypertrophy is on the list, but catheterization heads it for hospital infection."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Urinary catheterization is the main predisposing factor for hospital acquired UTI."},
  {"id":"","t":"microUTI","c":"micro.p109","src":"Microbiology, p. 109","page":109,"q":"E. coli causes what share of urinary infections?","o":["10-20%","30-40%","95-99%","60-90%"],"a":3,"e":"E. coli causes 60-90% of urinary infections, which is why it heads the list of causative organisms.","why":["10-20% is far below the figure the lecture gives.","30-40% is too low for E. coli.","95-99% is too high; E. coli is not the only organism.","Correct: 60-90%."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Causative Organisms: - E. coli causes 60-90% of urinary infections."},
  {"id":"","t":"microUTI","c":"micro.p110","src":"Microbiology, p. 110","page":110,"q":"The specimen of choice for urinary culture is:","o":["A midstream clean catch","A catheter urine specimen","The first drop of urine","A 24-hour urine collection"],"a":0,"e":"A midstream sample is collected under aseptic precautions: clean and dry the genitalia, then collect the middle of the stream.","why":["Correct: a midstream clean catch under aseptic precautions.","Catheter samples are to be avoided: they risk causing ascending infection.","The first drop carries the peri-urethral flora, so it is not the sample taken.","A 24-hour collection is used for other measurements, not for this culture."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Diagnosis: Specimen: A \"mid stream\" urine sample must be obtained under aseptic precautions …"},
  {"id":"","t":"microUTI","c":"micro.p110","src":"Microbiology, p. 110","page":110,"q":"A count below 10,000 per ml is taken as:","o":["A carrier state","Contamination","Significant bacteriuria","Sterile pyuria"],"a":1,"e":"Less than 10,000 per ml is regarded as contamination; 100,000 or more indicates infection.","why":["A carrier state is not how the lecture reads a low count.","Correct: contamination.","Significant bacteriuria starts at 100,000 per ml.","Sterile pyuria means pus cells with no growth, not a low count."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"100,000 bacteria per ml or more indicates urinary tract infection - Less than 10,000 bacteria per ml are regarded as contamination."},
  {"id":"","t":"microUTI","c":"micro.p110","src":"Microbiology, p. 110","page":110,"q":"In suspected tuberculosis the urines examined are:","o":["A 24-hour collection","Five early morning samples","One random sample at any time","Three evening samples"],"a":1,"e":"Five successive morning urine samples are stained by Ziehl-Neelsen and cultured on Lowenstein-Jensen medium.","why":["A 24-hour collection is not what is used for tuberculosis.","Correct: five successive early morning samples.","One random sample is not enough; the bacilli are shed intermittently.","Evening samples are not what the lecture specifies."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"When TB is suspected, five successive morning urine samples are examined by Z.N. stain and cultured on L.J. medium."},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 111","page":111,"q":"Uncomplicated cystitis is treated with:","o":["Oral trimethoprim or nitrofurantoin","Intravenous gentamicin for two weeks","A cephalosporin for ten days","Vancomycin for three days"],"a":0,"e":"Uncomplicated cystitis takes a short oral course, typically three days, of trimethoprim or nitrofurantoin.","why":["Correct: a short oral course, typically three days, of trimethoprim or nitrofurantoin.","Intravenous gentamicin for two weeks belongs to complicated infection.","A ten day cephalosporin course is longer than the three day course and is kept for complicated cases.","Vancomycin has no place in uncomplicated cystitis."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Treatment -Uncomplicated cystitis should be treated with a short (typically 3 day) course of an oral antibacterial agent such as trimethoprim, or nitrofurantoin."},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 111","page":111,"q":"Complicated urinary infections are treated with:","o":["Trimethoprim for three days","Nitrofurantoin at night only","Linezolid for a full week","Cephalosporins or gentamicin"],"a":3,"e":"Complicated infections need agents such as cephalosporins or gentamicin, chosen by the susceptibility of the isolate.","why":["Three days of trimethoprim is the uncomplicated cystitis course.","A nightly prophylactic dose is for recurrent cystitis, not for a complicated infection.","Linezolid is kept for resistant Gram positive organisms such as VRE.","Correct: cephalosporins or gentamicin, chosen by the susceptibility of the isolate."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"patients with complicated infections, antibiotics such as cephalosporins or gentamicin are often indicated depending on antibiotic susceptibility ."},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 111","page":111,"q":"Pyelonephritis is treated systemically for:","o":["10-14 days","3-day course","5-day course","30-day course"],"a":0,"e":"Pyelonephritis needs systemic treatment for 10-14 days, unlike the three day course for uncomplicated cystitis.","why":["Correct: 10-14 days.","A 3-day course is the one for uncomplicated cystitis.","A 5-day course is below the course the lecture gives for pyelonephritis.","A 30-day course is longer than the figure given."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Pyelonephritis requires treatment, initially systemic, for a total of"},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 111","page":111,"q":"The most important virulence factor of uropathogenic E. coli is:","o":["Haemolysin production","The K antigen","Endotoxin release","Pili for attachment"],"a":3,"e":"Pili are named the most important virulence factor because they attach the organism to the urothelium.","why":["Haemolysin is cytotoxic and aids invasion, but it is not the factor named as most important.","The K antigen matters in the strains that cause pyelonephritis; it is not the most important factor.","Endotoxin is the LPS, and it is not the factor named first.","Correct: pili, for attachment."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Pili (the most important virulence factor-------for attachment ."},
  {"id":"","t":"microUTI","c":"micro.p112","src":"Microbiology, p. 112","page":112,"q":"On microscopy E. coli appears as:","o":["Gram positive cocci in clusters","Gram negative cocci in pairs","Gram positive non-motile bacilli","Gram negative motile bacilli"],"a":3,"e":"E. coli is a Gram negative bacillus, motile, and some strains are capsulated.","why":["Gram positive cocci in clusters describe the staphylococci.","Gram negative cocci in pairs are the gonococci, not E. coli.","E. coli is Gram negative, so it cannot be a Gram positive bacillus.","Correct: Gram negative motile bacilli, some strains capsulated."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Gram negative bacilli, motile, some strains are capsulated."},
  {"id":"","t":"microUTI","c":"micro.p112","src":"Microbiology, p. 112","page":112,"q":"On MacConkey agar E. coli gives:","o":["Swarming growth","Rose pink colonies","Pale yellow colonies","Black colonies"],"a":1,"e":"Lactose fermentation on MacConkey gives rose pink colonies; pale non-lactose colonies and swarming belong to other organisms.","why":["Swarming is the Proteus pattern, not E. coli.","Correct: rose pink colonies from lactose fermentation.","Pale yellow non-lactose colonies belong to Proteus.","Black colonies on bile esculin belong to the enterococci."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"MacConkey's agar plate they produce rose pink colored colonies due to lactose fermentation ."},
  {"id":"","t":"microUTI","c":"micro.p112","src":"Microbiology, p. 112","page":112,"q":"On EMB agar E. coli gives:","o":["Black colonies","Colourless colonies","A green metallic sheen","Large mucoid pink colonies"],"a":2,"e":"On EMB, E. coli produces small dry colonies with a green metallic sheen.","why":["Blackening belongs to the H2S producers on TSI, not to EMB.","Colourless colonies are the non-lactose fermenters.","Correct: small dry colonies with a green metallic sheen.","Large mucoid pink colonies are not the E. coli picture."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"EMB they produce small dry colonies with green metallic sheen."},
  {"id":"","t":"microUTI","c":"micro.p112","src":"Microbiology, p. 112","page":112,"q":"On TSI medium E. coli gives:","o":["A red butt and slant","A yellow butt and slant","A red slant, yellow butt","A black butt"],"a":1,"e":"Acid and gas turn both butt and slant yellow. A black butt would mean H2S, which E. coli does not produce.","why":["Red over red is the non-fermenter pattern, as in Pseudomonas.","Correct: a yellow butt and a yellow slant.","A red slant with a yellow butt means glucose only, which is not the E. coli reaction.","A black butt means H2S, which E. coli does not produce."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"of acid and gas so on Triple sugar iron (TSI) medium they produce yellow (acid) butt and yellow slant."},
  {"id":"","t":"microUTI","c":"micro.p112","src":"Microbiology, p. 112","page":112,"q":"Which coagulase negative staphylococcus is about 75% of clinical isolates?","o":["Staph. saprophyticus","Staph. aureus","Strep. faecalis","Staph. epidermidis"],"a":3,"e":"More than 40 species are recognised, and Staph. epidermidis accounts for about 75% of clinical isolates.","why":["Staph. saprophyticus is a coagulase negative staphylococcus, but not the one that makes up 75%.","Staph. aureus is coagulase positive, so it does not sit in this group.","Strep. faecalis is a streptococcus, not a staphylococcus.","Correct: Staph. epidermidis, about 75% of clinical isolates."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Staph. epidermidis accounts for about 75% of all clinical isolates of CNS. Other important CNS include Staph. saprophyticus (a cause of urinary infection in young women)."},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"The biochemical reactions of Staph. saprophyticus are:","o":["Oxidase positive, catalase negative","Catalase and urease positive","Catalase positive, urease negative","Catalase negative, coagulase positive"],"a":1,"e":"It is catalase positive, urease positive and coagulase negative.","why":["Staphylococci are catalase positive, so this line is wrong twice over.","Correct: catalase positive, urease positive, coagulase negative.","Urease is positive in Staph. saprophyticus, so this line is wrong.","Coagulase positive would make it Staph. aureus."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Biochemical reactions Catalase and urease positive, Coagulase negative Second to E-coli as a cause of urinary tract infections especially in sexually active young women."},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"Staph. saprophyticus ranks where as a cause of urinary infection?","o":["Third, after Proteus","It does not cause one","Second to E. coli","First, ahead of E. coli"],"a":2,"e":"It is second to E. coli as a cause of urinary infection, especially in sexually active young women.","why":["It is not third, and Proteus is not ahead of it.","It does cause urinary infection, especially in sexually active young women.","Correct: second to E. coli.","E. coli is first, not second."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"reactions Catalase and urease positive, Coagulase negative Second to E-coli as a cause of urinary tract infections especially in sexually active young women."},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"Staph. epidermidis causes endocarditis typically on:","o":["Normal native valves","Valves in drug users","Rheumatic valves","Artificial valves"],"a":3,"e":"Its endocarditis is usually artificial valve endocarditis, along with infections of prosthetic devices, catheters and artificial joints.","why":["Native valve endocarditis is not its typical picture.","Valves in intravenous drug users belong to Pseudomonas and Staph. aureus.","Rheumatic valves are not the setting described.","Correct: artificial valve endocarditis, with prosthetic devices, catheters and artificial joints."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"usually artificial valve endocarditis."},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"The commonest species of enterococcus is:","o":["Enterococcus faecalis","Enterococcus faecium","Enterococcus durans","Enterococcus avium"],"a":0,"e":"At least 17 species exist; E. faecalis is the commonest and E. faecium comes next.","why":["Correct: E. faecalis, which causes 90% of enterococcal infections.","E. faecium comes next, at 5-10%.","E. durans is not the commonest species.","E. avium is not the commonest species."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"There are at least 17 species of enterococci, the commonest is E. faecalis (causes 90% of enterococcal infections) and E. faecium causes"},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"The commonest enterococcal infection is:","o":["Pneumonia","Urinary tract infection","Meningitis in adults","Native valve endocarditis"],"a":1,"e":"Urinary tract infection heads the list, with indwelling catheters as the important predisposing factor.","why":["Pneumonia is not on the list of common enterococcal infections.","Correct: urinary tract infection, with indwelling catheters as the predisposing factor.","Meningitis occurs in neonates, not as the commonest infection.","Enterococci cause 10% of endocarditis after surgery or instrumentation; it is not the commonest infection."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"The commonest infections are: 1-Urinary tract infections. Indwelling urinary catheters are important predisposing factors."},
  {"id":"","t":"microUTI","c":"micro.p114","src":"Microbiology, p. 114","page":114,"q":"Enterococci cause meningitis and bacteraemia in:","o":["Neonates","Elderly men","Pregnant women","Teenagers"],"a":0,"e":"Alongside wound infections, they cause meningitis and bacteraemia in neonates.","why":["Correct: neonates.","Elderly men are not the group the lecture names.","Pregnancy is not the setting given.","Teenagers are not the group given."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"cause meningitis and bacteraemia in neonates."},
  {"id":"","t":"microUTI","c":"micro.p114","src":"Microbiology, p. 114","page":114,"q":"On microscopy enterococci are:","o":["Bacilli in long branching chains","Cocci in large grape clusters","Cocci in short chains or pairs","Gram negative motile bacilli"],"a":2,"e":"They are Gram positive cocci in short chains or pairs, which is the first step in identifying them.","why":["Long branching chains of bacilli are not enterococci.","Grape-like clusters are the staphylococci.","Correct: Gram positive cocci in short chains or pairs.","Gram negative motile bacilli are the enterobacteria."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"examination: Gram positive cocci, in short chains or pairs."},
  {"id":"","t":"microUTI","c":"micro.p114","src":"Microbiology, p. 114","page":114,"q":"On bile esculin medium enterococci give:","o":["Black colonies","Pink colonies","Green colonies","White colonies"],"a":0,"e":"They grow in bile salts and hydrolyse esculin, giving black colonies - bile esculin positive.","why":["Correct: black colonies, so the medium reads bile esculin positive.","Pink colonies come from lactose fermentation on MacConkey, a different medium.","Green is not the colour of the bile esculin reaction.","White colonies are not the reaction described."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"differential agar): they can grow in the presence of bile salts and hydrolyze the polysaccharide esculin giving black colonies (Bile esculin +ve)."},
  {"id":"","t":"microUTI","c":"micro.p114","src":"Microbiology, p. 114","page":114,"q":"Enterococci grow in the presence of:","o":["Bile salts but not salt","6.5% sodium chloride","No salt at any strength","Vancomycin every time"],"a":1,"e":"Growth in 6.5% NaCl is one of their identifying properties, along with bile esculin and growth at 10-45 degrees.","why":["Bile salts are one of their properties, but not the only thing they tolerate.","Correct: growth in 6.5% sodium chloride.","They do grow in salt, so no salt at all is wrong.","Vancomycin resistance is a minority property; growth in vancomycin is how VRE is detected, not a general one."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"can grow in presence of 6.5% NaCl."},
  {"id":"","t":"microUTI","c":"micro.p114","src":"Microbiology, p. 114","page":114,"q":"Vancomycin resistant enterococcal infection is treated with:","o":["Vancomycin at a much higher dose","Ceftriaxone plus gentamicin","Gentamicin on its own","Linezolid or a streptogramin"],"a":3,"e":"VRE infections take linezolid (Zyvox) or the streptogramin combination quinupristin-dalfopristin (Synercid).","why":["A higher dose of vancomycin does not treat an organism resistant to it.","Cephalosporins are intrinsically resisted by enterococci, so they cannot carry the treatment.","Gentamicin alone is not the treatment for VRE.","Correct: linezolid or the streptogramin combination quinupristin-dalfopristin."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"quote":"Two drugs linezolid (zyvox) and a combination of two streptogramins, quinupristin, dalfopristin (synercid) are used for treatment of infections due to VRE."},
  {"id":"","t":"microUTI","c":"micro.p109","src":"Microbiology, p. 109","page":109,"q":"Most urinary infections begin with:","o":["Direct spread from the vagina","Inhalation of airborne droplets","Ascending peri-urethral flora","Descending renal infection"],"a":2,"e":"Faecal flora reach the tract by ascending from the perineum and peri-urethral sites; descending infection from a bacteraemic kidney is rare.","why":["Direct vaginal spread is not the route the lecture describes.","These are not respiratory infections; droplets do not carry them.","Correct: ascending from the perineum and the peri-urethral sites.","Descending infection from a bacteraemic kidney is rare."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"quote":"Pathogenesis of UTI: Faecal flora my reach the UT by ascending from the perineum and peri-urethral sites."},
  {"id":"","t":"microUTI","c":"micro.p110","src":"Microbiology, p. 110","page":110,"q":"Which is NOT listed as a cause of urinary infection?","o":["Candida albicans fungi","Adenovirus strains","Streptococcus pyogenes","Klebsiella pneumoniae"],"a":2,"e":"The chapter lists E. coli, Klebsiella, Proteus, Pseudomonas, staphylococci, enterococcus, Bacteroides, gonococci, M. tuberculosis, Candida and adenoviruses. Strep. pyogenes is not among them.","why":["Candida albicans is on the list.","Adenoviruses are on the list.","Correct: Strep. pyogenes is not on the list.","Klebsiella is on the list."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"quote":"Enterococcus faecalis, Bacteroides fragilis, N. gonorrhoeae."},
  {"id":"","t":"microUTI","c":"micro.p110","src":"Microbiology, p. 110","page":110,"q":"A urine sample delayed beyond one hour is:","o":["Warmed to 37 degrees C","Frozen at minus 20 degrees","Left at room temperature","Refrigerated at 4 degrees"],"a":3,"e":"Samples should reach the laboratory within one hour of voiding, otherwise they are refrigerated at 4 degrees.","why":["Warming the sample would let the count multiply.","Freezing at -20 degrees is not the instruction.","Room temperature is what produces the false high count.","Correct: refrigerated at 4 degrees."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"quote":"Samples should reach the laboratory within one hour after voiding or kept refrigerated at 4°C to avoid multiplication of bacteria in urine resulting in false high bacterial counts."},
  {"id":"","t":"microUTI","c":"micro.p110","src":"Microbiology, p. 110","page":110,"q":"Sterile pyuria means pus cells with:","o":["No growth on ordinary media","No pus cells on microscopy","A heavy growth of E. coli","A count over 100,000 per ml"],"a":0,"e":"Sterile pyuria is pus in the urine without growth on ordinary media, which points to tuberculosis, prior antibiotics, or organisms ordinary media miss.","why":["Correct: pus with no growth on ordinary media.","Sterile pyuria has pus cells by definition.","A growth of E. coli is not sterile pyuria.","A count above 100,000 is the opposite of sterile."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"quote":"Sterile pyuria means the presence of pus in urine in absence of bacterial growth on ordinary media."},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 111","page":111,"q":"Uropathogenic E. coli colonize the:","o":["Vagina and peri-urethral area","Renal pelvis before bladder","Bowel mucosa then the blood","Ureteric wall then the kidney"],"a":0,"e":"Uropathogenic strains colonize the vagina and peri-urethral region and then ascend to the bladder or kidney.","why":["Correct: the vagina and the peri-urethral region, then they ascend.","The renal pelvis is reached after the ascent, not colonized first.","The bowel is the reservoir; the uropathogenic strains colonize the peri-urethral area first.","The ureteric wall is not the site of colonization."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"quote":"Caused by uropathogenic strains that colonize the vagina and peri-urethral regions from which they ascend to the bladder or the kidney causing cystitis and pyelonephritis."},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"Enterococci sit in a genus separate from streptococci because of:","o":["A different morphology","Absence of a cell wall","Lack of catalase","Genetic differences"],"a":3,"e":"Most strains react with Lancefield group D antisera, but genetic differences placed them in their own genus.","why":["Morphology would not separate them; they look like streptococci.","They have a cell wall.","Lack of catalase is shared with the streptococci, so it cannot be the reason.","Correct: genetic differences, despite reacting with group D antisera."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"quote":"strains react with Lancefield group D antisera, however, they were placed in a genus separate from streptococci based on genetic differences."},
  {"id":"","t":"microUTI","c":"micro.p114","src":"Microbiology, p. 114","page":114,"q":"Enterococci are intrinsically resistant to:","o":["Ampicillin with gentamicin","Cephalosporins, monobactams","Vancomycin and teicoplanin","Linezolid and quinupristin"],"a":1,"e":"The intrinsic resistance covers cephalosporins, penicillinase-resistant penicillins and monobactams, which is why those agents fail however sensitive the report looks.","why":["Ampicillin resistance is acquired, not intrinsic.","Correct: cephalosporins, penicillinase-resistant penicillins and monobactams.","Vancomycin resistance is acquired, not intrinsic.","Linezolid and quinupristin are the treatments for VRE."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"quote":"Enterococci are intrinsically resistant to cephalosporins, penicillinase-resistant penicillins and monobactams."},
  {"id":"","t":"microUTI","c":"micro.p110","src":"Microbiology, p. 110","page":110,"q":"A culture grows 10,000 colonies of a single Gram positive organism. This count is:","o":["Sterile pyuria","Normal flora","Significant","Contamination"],"a":2,"e":"The 10,000 figure becomes significant precisely in this case: a single Gram positive organism.","why":["Sterile pyuria means no growth at all.","This is a pure growth, not normal flora.","Correct: significant, because it is a single Gram positive organism.","The 10,000 figure means contamination only when the growth is mixed."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"quote":"A count of 10,000 is considered significant if the organism is gram positive and only one type."},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 111","page":111,"q":"A young woman has frequency and dysuria but no flank pain or fever. The infection is:","o":["Pyelonephritis","Urethritis","Sterile pyuria","Cystitis"],"a":3,"e":"Bladder symptoms without flank pain or fever are cystitis; flank pain with fever marks pyelonephritis.","why":["Flank pain with fever is the pyelonephritis picture.","Urethritis gives dysuria without the frequency of a bladder infection.","Sterile pyuria is a laboratory finding, not this clinical picture.","Correct: cystitis."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"quote":"Cystitis manifest as frequency, dysuria, pyuria and hematuria."},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 111","page":111,"q":"A catheterized patient develops urinary infection. Besides antibiotics, the key step is:","o":["Increasing fluid intake","A nightly prophylaxis","Removing the catheter","Changing the bag daily"],"a":2,"e":"The catheter should be removed whenever possible; leaving it in place keeps the infection going.","why":["Fluids help, but they do not remove the source.","A nightly prophylactic dose is for recurrent cystitis, not for an established catheter infection.","Correct: remove the catheter whenever possible.","Changing the bag does not deal with the catheter left in place."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"quote":"In catheterized patients, The catheter should be removed whenever possible."},
  {"id":"","t":"microUTI","c":"micro.p111","src":"Microbiology, p. 110","page":110,"q":"A patient has pus in the urine but nothing grows on ordinary media. The first thought is:","o":["Proteus infection","Enterococcal infection","Urinary tuberculosis","E. coli infection"],"a":2,"e":"That is sterile pyuria. Renal tuberculosis heads the causes, and it needs five morning urines with Ziehl-Neelsen staining and Lowenstein-Jensen culture.","why":["Proteus grows readily on ordinary media.","Enterococci also grow on ordinary media.","Correct: urinary tuberculosis, which needs five morning urines for ZN stain and LJ culture.","E. coli is exactly the organism that would grow."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"quote":"Sterile pyuria means the presence of pus in urine in absence of bacterial growth on ordinary media."},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"Two coagulase negative staphylococci are separated by novobiocin. The resistant one is:","o":["Streptococcus pyogenes","Staphylococcus saprophyticus","Staphylococcus epidermidis","Staphylococcus aureus"],"a":1,"e":"Staph. saprophyticus is novobiocin resistant and Staph. epidermidis is novobiocin sensitive, which is the test that separates them.","why":["Strep. pyogenes is a streptococcus, not a coagulase negative staphylococcus.","Correct: Staph. saprophyticus is novobiocin resistant.","Staph. epidermidis is novobiocin sensitive.","Staph. aureus is coagulase positive."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"quote":"It is a novobiocin resistant while Staph.epidermidis is a novobiocin sensitive."},
  {"id":"","t":"microUTI","c":"micro.p113","src":"Microbiology, p. 113","page":113,"q":"A 24-year-old woman has dysuria 24 hours after intercourse. The likely organism is:","o":["Staph. saprophyticus","E. coli","Proteus mirabilis","Enterococcus faecalis"],"a":0,"e":"Staph. saprophyticus infections occur 24 hours after intercourse and it is second only to E. coli in sexually active young women.","why":["Correct: Staph. saprophyticus, whose infections follow intercourse by about 24 hours.","E. coli is commonest overall, but the 24-hour link points to Staph. saprophyticus.","Proteus is linked to stones and hospital infection.","Enterococcus is linked to catheters and hospital infection."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"quote":"Infections occurs 24 hrs after intercourse."}
];

/* ============================================================
   MICROBIOLOGY · the organisms after the enterococci.
   Proteus, Pseudomonas and Acinetobacter, plus the identification
   points; English explanations, a reason for every option, and the
   book page assigned in app_core (MICRO_LATE_PAGES, pp. 112-119).
   ============================================================ */
const MCQ_MICRO = [
  {"t":"micro1","d":1,"q":"The minimum significant bacteriuria is:","o":["10^3 CFU/ml","10^4 CFU/ml","10^5 CFU/ml","10^6 CFU/ml"],"a":2,"e":"100,000 CFU/ml."},
  {"t":"micro1","d":1,"q":"Pyuria is defined as:","o":["5 cells/HPF","10 cells/HPF","20 cells/HPF","50 cells/HPF"],"a":1,"e":"10 خلايا أو أكثر."},
  {"t":"micro1","d":2,"q":"When is a count of 10,000 significant?","o":["If the organism is Gram-negative","If it is a single Gram-positive species","Only in catheterised patients","Only in pregnancy"],"a":1,"e":"Gram-positive single type."},
  {"t":"micro1","d":2,"q":"The usual route of urinary infection is:","o":["Ascending","Haematogenous","Lymphatic","Direct spread"],"a":0,"e":"Ascending from faecal flora."},
  {"t":"micro1","d":3,"q":"Urine with bacteria but no pus cells means:","o":["Confirmed infection","A picture distinct from pyuria without growth","Confirmed tuberculosis","A stone"],"a":1,"e":"الاثنان صورتان مختلفتان."},
  {"t":"micro2","d":1,"q":"The most important hospital factor in urinary infection is:","o":["Catheterisation","Intercourse","Pregnancy","Travel"],"a":0,"e":"CAUTI."},
  {"t":"micro2","d":1,"q":"The best specimen for culture is:","o":["First morning urine","Midstream clean catch","Urine from a bag","Urine after catheterisation"],"a":1,"e":"Midstream clean catch."},
  {"t":"micro2","d":2,"q":"If transport is delayed, the specimen is kept at:","o":["37°C","4°C","-20°C","Room temperature"],"a":1,"e":"أو تُزرع خلال ساعة."},
  {"t":"micro2","d":2,"q":"A count below 10,000/ml usually means:","o":["Severe infection","Contamination","Tuberculosis","A stone"],"a":1,"e":"Contamination."},
  {"t":"micro3","d":1,"q":"Which is NOT a cause of sterile pyuria?","o":["Tuberculosis","Previous antibiotics","Chlamydia","E. coli"],"a":3,"e":"E. coli ينمو على الأطباق العادية."},
  {"t":"micro3","d":1,"q":"Urinary tuberculosis is diagnosed with:","o":["Three early-morning urine samples","One random sample","Blood only","A throat swab"],"a":0,"e":"صبغة ZN ثم Lowenstein-Jensen."},
  {"t":"micro3","d":2,"q":"The culture medium for tuberculosis is:","o":["MacConkey","Lowenstein-Jensen","EMB","Bile esculin"],"a":1,"e":"نمو بطيء."},
  {"t":"micro3","d":2,"q":"Pus in the urine with a negative culture: the most important diagnosis to exclude is:","o":["Urinary tuberculosis","A small stone","Cystitis","Diabetes"],"a":0,"e":"Sterile pyuria + TB."},
  {"t":"micro4","d":1,"q":"Which case counts as a complicated urinary infection?","o":["A young non-pregnant woman","A man with a urinary infection","Simple cystitis","Recurrent lower infection in a healthy young woman"],"a":1,"e":"الذكور = complicated."},
  {"t":"micro4","d":1,"q":"An essential part of treating a catheter infection is:","o":["Increasing the antibiotic","Removing the catheter","Washing out the bladder","Changing the bag only"],"a":1,"e":"بدون الإزالة تعود العدوى."},
  {"t":"micro4","d":2,"q":"The three treatment categories in the lecture are:","o":["Simple, complicated, pyelonephritis","Mild, moderate, severe","Oral, intravenous, intramuscular","Short, long, prophylactic"],"a":0,"e":"ثلاث صور سريرية."},
  {"t":"micro5","d":1,"q":"The share of E. coli in urinary infection is:","o":["10–20%","30–40%","60–90%","95–99%"],"a":2,"e":"60–90%."},
  {"t":"micro5","d":1,"q":"The antigen on which laboratory groups are based is:","o":["O","K","H","P"],"a":0,"e":"Somatic antigen."},
  {"t":"micro5","d":2,"q":"The E. coli strain linked to neonatal meningitis is:","o":["K1","O157:H7","H7","P pili"],"a":0,"e":"K1 capsule."},
  {"t":"micro5","d":2,"q":"Which is NOT a virulence factor of E. coli?","o":["Pili","Hemolysin","K capsule","Renin"],"a":3,"e":"الرينين ليس من الميكروب."},
  {"t":"micro6","d":1,"q":"E. coli on EMB gives:","o":["A green metallic sheen","A black colour","A lemon-yellow colour","A blue-green colour"],"a":0,"e":"Green metallic sheen."},
  {"t":"micro6","d":1,"q":"The IMViC result in E. coli is:","o":["+ + − −","− − + +","+ − + −","− + − +"],"a":0,"e":"Indole وMR موجبان، VP وCitrate سالبان."},
  {"t":"micro6","d":2,"q":"The two negative tests in E. coli are:","o":["VP and citrate","Indole and MR","Oxidase and catalase","Urease and nitrate"],"a":0,"e":"لا تخلط بينهما وبين Indole."},
  {"t":"micro6","d":2,"q":"E. coli with respect to urease is:","o":["Positive","Negative","Positive in urine only","Variable"],"a":1,"e":"ولهذا لا تسبب struvite."},
  {"t":"micro6","d":3,"q":"Which test separates E. coli from Pseudomonas?","o":["Oxidase","Indole","Lactose","TSI"],"a":0,"e":"Pseudomonas oxidase موجب، وE. coli سالب."},
  {"t":"micro7","d":1,"q":"S. saprophyticus is separated from S. epidermidis by:","o":["Novobiocin resistance","Coagulase test","Urease test","Gram colour"],"a":0,"e":"الاثنان coagulase negative وurease positive."},
  {"t":"micro7","d":1,"q":"S. saprophyticus is associated with:","o":["A healthy young woman after intercourse","A urinary catheter","A prosthetic valve","A ventilator"],"a":0,"e":"Community UTI في الشابات."},
  {"t":"micro7","d":2,"q":"S. epidermidis is associated with:","o":["Catheters and prosthetic valves","Intercourse","Pregnancy","Travel"],"a":0,"e":"Biofilm على الأجهزة."},
  {"t":"micro7","d":2,"q":"The colony colour of S. saprophyticus is:","o":["Lemon yellow","White","Blue-green","Black"],"a":0,"e":"Lemon yellow."},
  {"t":"micro8","d":1,"q":"Enterococcus grows in:","o":["6.5% NaCl","42°C only","Anaerobic conditions only","A salt-free medium"],"a":0,"e":"يتحمّل 6.5% NaCl، وعلى bile esculin يعطي لوناً أسود."},
  {"t":"micro8","d":1,"q":"Enterococcus on bile esculin gives:","o":["Black","Pink","Green","Transparent"],"a":0,"e":"Bile esculin hydrolysis."},
  {"t":"micro8","d":2,"q":"VRE is treated with:","o":["Linezolid or daptomycin","Ampicillin","Ceftriaxone","Nitrofurantoin only"],"a":0,"e":"الدواءان المسمّيان في المحاضرة."},
  {"t":"micro8","d":2,"q":"Which statement about Enterococcus is true?","o":["A hospital organism linked to catheters","A community organism only","It does not cause urinary infection","A Gram-positive organism in chains"],"a":0,"e":"Hospital organism."},
  {"t":"micro9","d":1,"q":"Proteus is recognised on agar by:","o":["A green sheen","A black colour on bile esculin","Swarming","A fruity smell"],"a":2,"e":"Proteus is highly motile, so on nutrient and blood agar it spreads in successive waves: swarming.","why":["The green metallic sheen is the E. coli picture on EMB.","Black colonies on bile esculin are the enterococci.","Correct: swarming.","A fruity odour belongs to Pseudomonas."],"page":114,"src":"Microbiology, p. 114","quote":"On nutrient and blood agar: swarming of successive waves due to their high motility."},
  {"t":"micro9","d":1,"q":"The black TSI butt in Proteus is caused by:","o":["Lactose","H2S","Urease","Nitrate"],"a":1,"e":"Proteus produces H2S, and that is what blackens the butt of the triple sugar iron medium.","why":["Lactose fermentation turns the medium yellow; it does not blacken it.","Correct: H2S.","Urease raises the urine pH and leads to stones; it does not blacken TSI.","Nitrate reduction is a separate reaction and leaves the colour alone."],"page":115,"src":"Microbiology, p. 115","quote":"They produce H2S which blackens the butt of triple sugar iron (TSI) agar."},
  {"t":"micro9","d":2,"q":"Proteus causes stones because it is:","o":["Lactose fermenting","Toxin producing","Motile","Urease positive, giving alkaline urine"],"a":3,"e":"Urease splits urea into ammonia, the urine turns alkaline, and calcium comes out as stones.","why":["Lactose fermentation has nothing to do with stone formation.","Endotoxin causes fever and shock in septicaemia; it does not form stones.","Motility may help the organism enter the bladder, but it does not make stones.","Correct: urease positive, giving alkaline urine."],"page":115,"src":"Microbiology, p. 115","quote":"enzyme which can convert urea to ammonia Presence of ammonia lead to alkaline urine which reduce the solubility of calcium(deposition of calcium and stone formation)."},
  {"t":"micro9","d":3,"q":"Weil-Felix antigens are mentioned with:","o":["Proteus","Pseudomonas","E. coli","Enterococcus"],"a":0,"e":"Certain Proteus types (OX19, OXK, OX2) share antigens with the rickettsiae, and that is the basis of the Weil-Felix test.","why":["Correct: Proteus.","Pseudomonas shares no such antigen.","E. coli is not used in the Weil-Felix test.","Enterococcus is not used in it either."],"page":115,"src":"Microbiology, p. 115","quote":"used in serodiagnosis of rickettsial infections (e.g. typhus) in the Weil Felix agglutination test."},
  {"t":"micro10","d":1,"q":"Pseudomonas aeruginosa is:","o":["Oxidase negative","Unable to grow at 42°C","Oxidase positive","Without pigments"],"a":2,"e":"Pseudomonas is oxidase positive, and that is what separates it from the enterobacteriaceae.","why":["It is oxidase positive, not negative.","It grows at 42 degrees, and that is one of its identifying features.","Correct: oxidase positive.","It produces two pigments, pyoverdin and pyocyanin."],"page":116,"src":"Microbiology, p. 116","quote":"Biochemical reactions: Oxidase +ve that differentiates it from enterobacteriaceae."},
  {"t":"micro10","d":1,"q":"The blue-green pigment of Pseudomonas is:","o":["Pyoverdin","Hemolysin","Exotoxin A","Pyocyanin"],"a":3,"e":"Pyocyanin is the blue-green pigment; pyoverdin is the yellow-green fluorescent one.","why":["Pyoverdin is yellow-green and fluorescent.","Haemolysin is not a pigment.","Exotoxin A is a toxin, not a pigment.","Correct: pyocyanin."],"page":116,"src":"Microbiology, p. 116","quote":"The blue pigment pyocyanin(blue-green)."},
  {"t":"micro10","d":2,"q":"TSI in Pseudomonas shows:","o":["A black butt","A red butt and slant","Yellow over yellow","Red over yellow"],"a":1,"e":"Pseudomonas ferments no sugars, so both the butt and the slant stay red, which is alkaline.","why":["A black butt means H2S, which Pseudomonas does not produce.","Correct: a red butt and a red slant.","Yellow over yellow is the E. coli pattern.","Red over yellow would mean glucose fermentation only."],"page":117,"src":"Microbiology, p. 117","quote":"On TSI: red (alkaline) butt and red (alkaline) slant."},
  {"t":"micro10","d":2,"q":"Acinetobacter is:","o":["Non-motile, oxidase negative, grows at 44°C","Motile and oxidase positive","A Gram-positive coccus","Unable to grow on plates"],"a":0,"e":"Acinetobacter is a non-fermentative, non-motile, strictly aerobic Gram negative coccobacillus: oxidase negative, and it grows at 44 degrees.","why":["Correct: non-motile, oxidase negative, growing at 44 degrees.","It is non-motile and oxidase negative, so this line is wrong on both counts.","It is Gram negative, not a Gram positive coccus.","It grows on MacConkey and on nutrient agar, so it is not unable to grow on plates."],"page":118,"src":"Microbiology, p. 118","quote":"Characters: Non fermentative, non motile, strictly aerobic gram negative coccobacillus."},
  {"t":"micro10","d":3,"q":"A ventilated patient with a resistant urinary infection: the most likely organism is:","o":["S. saprophyticus","Streptococcus","Proteus","Acinetobacter"],"a":3,"e":"Acinetobacter baumannii is the hospital organism of ventilator-associated pneumonia, and it causes resistant urinary infection as well.","why":["Staph. saprophyticus is a community infection of sexually active young women.","Streptococcus is not the organism of the ventilated patient here.","Proteus is hospital linked, but it is not the ventilated-patient organism.","Correct: Acinetobacter."],"page":118,"src":"Microbiology, p. 118","quote":"Ventilator-associated pneumonia."},
  {"t":"micro11","d":1,"q":"Which organism gives a green metallic sheen on EMB?","o":["Proteus","Pseudomonas","E. coli","Enterococcus"],"a":2,"e":"On EMB, E. coli gives small dry colonies with a green metallic sheen.","why":["Proteus is a non-lactose fermenter: pale on MacConkey, swarming on blood agar.","Pseudomonas gives non-lactose colonies with its own pigments, not a metallic sheen.","Correct: E. coli.","Enterococcus is a Gram positive coccus and does not give this reaction on EMB."],"page":112,"src":"Microbiology, p. 112","quote":"EMB they produce small dry colonies with green metallic sheen."},
  {"t":"micro11","d":1,"q":"Which organism gives a black colour on bile esculin?","o":["E. coli","Enterococcus","Proteus","Acinetobacter"],"a":1,"e":"Enterococci grow in the presence of bile salts and hydrolyse esculin, which gives black colonies.","why":["E. coli does not give the bile esculin reaction.","Correct: Enterococcus.","Proteus does not give it either.","Acinetobacter is identified on MacConkey as a non-fermenter, not by bile esculin."],"page":114,"src":"Microbiology, p. 114","quote":"differential agar): they can grow in the presence of bile salts and hydrolyze the polysaccharide esculin giving black colonies (Bile esculin +ve)."},
  {"t":"micro11","d":2,"q":"Which organism is linked to stones?","o":["Proteus","S. epidermidis","Acinetobacter","E. coli"],"a":0,"e":"Proteus is urease positive; the ammonia alkalinises the urine and calcium stones form.","why":["Correct: Proteus.","Staph. epidermidis is a skin organism linked to devices, not to stones.","Acinetobacter is a hospital non-fermenter with no urease.","E. coli does not produce urease."],"page":115,"src":"Microbiology, p. 115","quote":"enzyme which can convert urea to ammonia Presence of ammonia lead to alkaline urine which reduce the solubility of calcium(deposition of calcium and stone formation)."},
  {"t":"micro11","d":2,"q":"Which organism secretes exotoxin A?","o":["Proteus","Enterococcus","Pseudomonas aeruginosa","S. saprophyticus"],"a":2,"e":"Pseudomonas exotoxin A works like diphtheria toxin: it blocks elongation factor 2 and so stops protein synthesis.","why":["Proteus has no exotoxin A.","Enterococcus has none.","Correct: Pseudomonas aeruginosa.","Staph. saprophyticus has none either."],"page":116,"src":"Microbiology, p. 116","quote":"Exotoxin Has exactly the same mechanism of action as the diphtheria toxin; it causes inhibition of elongation factor 2 resulting in inhibition of protein synthesis in the affected cell."}
];

const WRITTEN = [
  {"s":"anat","q":"Enumerate the coverings of the kidney from outside in.","a":"Pararenal fat -> Gerota fascia -> perirenal fat -> renal capsule.","quote":"Renal capsule: tough fibrous capsule directly covering the kidney.","page":6,"src":"Anatomy, slide 6","slide":6},
  {"s":"anat","q":"Mention the order of structures at the renal hilum from anterior to posterior.","a":"Renal vein -> renal artery -> renal pelvis (V-A-P).","quote":"The hilum transmits (from the front backward) the renal vein, two branches of the renal artery, the ureter, and the third branch of the renal artery (VAUA).","page":5,"src":"Anatomy, slide 5","slide":5},
  {"s":"anat","q":"Enumerate the path of urine from a papilla to the ureter.","a":"Papilla -> minor calyx -> major calyx -> renal pelvis -> ureter.","quote":"Several minor calices unite to form a major calyx; major calices drain into the renal pelvis.","page":7,"src":"Anatomy, slide 7","slide":7},
  {"s":"anat","q":"Mention the branches of the renal artery in order.","a":"Renal artery -> interlobar -> arcuate -> interlobular -> afferent arteriole.","quote":"renal artery → anterior and posterior divisions → segmental arteries → interlobar arteries → arcuate arteries → interlobular arteries → afferent arterioles.","page":12,"src":"Anatomy, slide 12","slide":12},
  {"s":"anat","q":"Enumerate the five arterial segments of the kidney.","a":"Apical, upper, middle, lower, posterior.","quote":"Each kidney is divided into five vascular segments, each with a separate blood supply: Apical Superior Inferior Middle Inferior","src":"Anatomy, the slide after slide 12"},
  {"s":"patho","q":"Enumerate the chain that produces oedema in nephrotic syndrome.","a":"Glomerular barrier damage -> albumin loss -> low plasma oncotic pressure -> oedema -> RAAS activation -> salt and water retention.","quote":"The barrier fails first and everything follows from the albumin that escapes.","page":8,"src":"Pathology, p. 8"},
  {"s":"patho","q":"Mention the layers involved in crescent formation and its consequence.","a":"Proliferation of parietal epithelial cells and monocytes in Bowman space -> compression of the glomerulus -> rapid loss of function (RPGN).","quote":"Parietal cells and macrophages fill Bowman's space, compress the tuft → rapidly progressive GN → end-stage renal failure","page":13,"src":"Pathology, p. 13"}
];

/* Pharmacology - diuretics, pp. 128-140. One lecture's worth: 70 questions
   kept from the source bank, stems/options/keys/explanations verbatim. */

const NOTES_PHARM = [
  {"id": "pharmDiuretics", "t": "Diuretics · pp. 128–140", "en": "Loop, thiazide and thiazide-like, potassium-sparing, osmotic", "blocks": [], "pearls": []},
];

const MCQ_PHARM = [
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 131","page":131,"q":"Which of the following is NOT a loop diuretic?","o":["Ethacrynic acid","Bumetanide","Torsemide","Chlorthalidone"],"a":3,"e":"Chlorthalidone is a thiazide-like diuretic, blocking the Na-Cl symporter in the distal tubule. Bumetanide, torsemide and ethacrynic acid all block the Na/K/2Cl carrier in the thick ascending limb.","why":["Ethacrynic acid is a loop diuretic, the only non-sulfonamide one.","Bumetanide is a loop diuretic.","Torsemide is a loop diuretic.","Correct: chlorthalidone is thiazide-like, not a loop agent."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"Thiazide-like diuretics: e.g., Chlorthalidone, Metolazone and Indapamide."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 128","page":128,"q":"The prototype member of the loop (high ceiling) diuretics is:","o":["Spironolactone","Acetazolamide","Furosemide","Mannitol"],"a":2,"e":"Furosemide (Lasix) is the prototype. Every other loop agent is described by how it differs from furosemide, so learn this one first and the rest become variations.","why":["Spironolactone is the prototype potassium-sparing agent.","Acetazolamide is the carbonic anhydrase inhibitor.","Correct: furosemide is the prototype loop diuretic.","Mannitol is the prototype osmotic diuretic."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"1- Loop Diuretics (High Ceiling Diuretics) Members Furosemide (Lasix) is a prototype of this group."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 128","page":128,"q":"Loop diuretics act on which part of the nephron?","o":["Thick ascending limb of the loop of Henle","Early segment of the distal convoluted tubule, where sodium chloride reabsorption occurs","Collecting duct","Proximal convoluted tubule"],"a":0,"e":"The thick ascending limb reclaims about 25-30% of filtered sodium. That is why blocking it gives the highest ceiling of natriuresis of any diuretic.","why":["Correct: the thick ascending limb of the loop of Henle.","The early distal tubule is the thiazide site.","The collecting duct is where the potassium-sparing agents act.","The proximal tubule is where carbonic anhydrase inhibitors work."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Regarding ... which is true","quote":"Thick part of the ascending limb of loop of Henle."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 128","page":128,"q":"The molecular target of loop diuretics is the:","o":["Na+/Cl- symporter","Epithelial Na+ channel","Carbonic anhydrase enzyme","Na+/K+/2Cl- co-transporter"],"a":3,"e":"One carrier moves three ions. Blocking it also abolishes the medullary concentrating gradient, which is why the diuresis is so large.","why":["The book puts the SGLT2 inhibitors in a separate group and names the Na+/Cl- symporter as the thiazide target.","The epithelial Na+ channel is blocked by amiloride and triamterene.","Carbonic anhydrase is inhibited by acetazolamide.","Correct: the Na+/K+/2Cl- co-transporter."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Mechanism of action: They act by inhibition of Na+ / K+ / 2Cl- co-transport mechanism, so they decrease the reabsorption of Na+, K+ and Cl- and increase their excretion as NaCl accompanied by water excretion."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 128","page":128,"q":"Regarding calcium, loop diuretics:","o":["Have no effect on Ca++","Increase distal Ca++ reabsorption","Increase Ca++ excretion","Decrease Ca++ excretion"],"a":2,"e":"Loop agents increase excretion of both Ca++ and Mg++. This is the exact opposite of thiazides, which retain calcium, and the pair is examined constantly.","why":["Loops do affect calcium: they lower serum calcium.","Increased distal reabsorption is the thiazide effect.","Correct: they increase calcium excretion.","They do the opposite: excretion rises and serum calcium falls."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Regarding ... which is true","quote":"They also increase the excretion of Ca++ and Mg++."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, Loop Diuretics","page":null,"q":"Loop diuretics may be given by all of the following routes EXCEPT:","o":["Subcutaneous","Oral","Intravenous","Intramuscular"],"a":0,"e":"Oral, IV and IM are all used. Subcutaneous injection is not a route for these agents.","why":["Correct: subcutaneous is not a route for loop diuretics.","Oral is used, though absorption varies between agents.","Intravenous is the route in acute pulmonary oedema.","Intramuscular administration is available."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, Loop Diuretics","page":null,"q":"The electrolyte pattern of loop diuretics is best summarised as:","o":["Low Na, low K, high Ca, high Mg with high glucose","Low Na, K, Ca, Mg with high glucose, lipids and uric acid","High Na, K, Ca, Mg with low glucose","Low Na, high K, high Ca with high lipids"],"a":1,"e":"Four ions down, three measurements up. Thiazides keep calcium up instead, which is the single most examined difference between the two classes.","why":["Loops lower calcium and magnesium as well, so this line is wrong.","Correct: low sodium, potassium, calcium and magnesium with high glucose, lipids and uric acid.","Sodium and potassium fall rather than rise.","Potassium falls with loop diuretics; it does not rise."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 128","page":128,"q":"The loop diuretic with the greatest tendency to cause ototoxicity is:","o":["Ethacrynic acid","Furosemide","Bumetanide","Torsemide"],"a":0,"e":"Ethacrynic acid stands out for ear toxicity. It also lacks the sulfonamide moiety, so it is the loop agent usable in a sulfonamide-allergic patient.","why":["Correct: ethacrynic acid carries the greatest risk.","Furosemide can be ototoxic, but less so than ethacrynic acid.","Bumetanide is less ototoxic.","Torsemide is less ototoxic."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Ethacrynic acid (Edecrine) which is old drug belongs to this group."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 130","page":130,"q":"Regarding onset and duration, loop diuretics are:","o":["Slow onset with long duration","Rapid onset with long duration","Slow onset with short duration","Rapid onset with short duration"],"a":3,"e":"Fast and brief. That is exactly what an emergency needs and exactly why chronic hypertension does not want them.","why":["Loop diuretics act within minutes, so slow onset is wrong.","Their duration is short, not long.","The onset is rapid, not slow.","Correct: rapid onset with short duration."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"However, they are indicated for the treatment of hypertensive crisis as a short term treatment (due to their rapid onset of action) and in presence of renal dysfunction."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 131","page":131,"q":"Thiazide diuretics act by inhibiting which transporter?","o":["The Na+/glucose co-transporter","The Na+/Cl- symporter","The Na+/K+/2Cl- co-transporter","The epithelial Na+ channel"],"a":1,"e":"One sodium, one chloride, no potassium. That single detail separates the thiazide mechanism from the loop mechanism in every comparison question.","why":["The Na+/glucose co-transporter is the target of the gliflozins.","Correct: the Na+/Cl- symporter.","The Na+/K+/2Cl- co-transporter is the loop target.","The epithelial Na+ channel is blocked by amiloride."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Thiazide & Thiazide-Like Diuretics The term thiazide diuretic is used here to refer to all members of the class that inhibits Na+-Cl- symport system in distal convoluted tubules."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 131","page":131,"q":"The site of action of thiazide diuretics is the:","o":["Early segment of the distal tubule","Thick ascending limb of the loop of Henle","Collecting duct","Proximal convoluted tubule"],"a":0,"e":"Early distal tubule, where only a modest fraction of filtered sodium is handled, which is why they are less potent than loop agents.","why":["Correct: the early segment of the distal tubule.","The thick ascending limb is the loop site.","The collecting duct is the potassium-sparing site.","The proximal tubule is where carbonic anhydrase inhibitors act."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Site of action: early segment of distal tubules."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 131","page":131,"q":"Which of the following is a thiazide-like diuretic?","o":["Amiloride","Mannitol","Metolazone","Furosemide"],"a":2,"e":"Metolazone, chlorthalidone and indapamide are thiazide-like. They share the same mechanism at the same site even though their chemistry differs from the true thiazides.","why":["Amiloride is a potassium-sparing agent.","Mannitol is an osmotic diuretic.","Correct: metolazone is thiazide-like.","Furosemide is a loop diuretic."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"Thiazide-like diuretics: e.g., Chlorthalidone, Metolazone and Indapamide."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 132","page":132,"q":"Regarding calcium, thiazide diuretics:","o":["Block calcium channels in the proximal tubule","Stimulate Ca++ reabsorption in the distal tubules","Increase Ca++ excretion","Have no effect on calcium"],"a":1,"e":"Reabsorption is under the control of parathyroid hormone. Calcium is retained, so thiazides cause hypercalcemia and reduce calcium stone formation.","why":["Thiazides do not act on proximal calcium channels.","Correct: they stimulate calcium reabsorption in the distal tubules.","They reduce calcium excretion, so this line is the wrong direction.","They do affect calcium, and that is why they are used in osteoporosis."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Regarding ... which is true","quote":"❖ They stimulate reabsorption of Ca++ in the distal tubules which is under control of parathyroid hormone (parathormone), they ↑ excretion of Mg++."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 132","page":132,"q":"Which two thiazides remain effective when the GFR is below 30 ml/min?","o":["Chlorothiazide and hydrochlorothiazide","Chlorthalidone and chlorothiazide","Hydrochlorothiazide and chlorthalidone","Metolazone and indapamide"],"a":3,"e":"These two exceptions are why metolazone is used in resistant edema and in patients with renal impairment.","why":["Chlorothiazide loses its effect at that GFR.","Chlorthalidone also fails at a low GFR.","Hydrochlorothiazide fails too.","Correct: metolazone and indapamide."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"Thiazides are ineffective if GFR is less than 30-40 ml / min (except metolazone and indapamide which are effective even the GFR is less than 30 ml / min."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 132","page":132,"q":"Thiazides are the first choice drug in:","o":["Acute pulmonary edema","Severe heart failure","Mild to moderate hypertension","Hypertensive crisis"],"a":2,"e":"First line for mild to moderate hypertension, with a good response in 50% of patients when used alone.","why":["Acute pulmonary oedema calls for a loop diuretic given intravenously.","Severe heart failure needs a loop diuretic.","Correct: mild to moderate hypertension.","A hypertensive crisis needs a fast-acting agent, not a thiazide."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"the first choice for treatment of mild to moderate hypertension, and they give good response in 50 % of patients when used alone."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 132","page":132,"q":"Which of the following is NOT an advantage of thiazides in hypertension?","o":["Rapid onset suitable for emergencies","Once daily dosage","No need for dose titration","Additive effect with other antihypertensives"],"a":0,"e":"Their onset is not rapid, which is precisely why they are unsuitable in an emergency. Every other item on the list is a genuine advantage.","why":["Correct: the onset is too slow for an emergency, so this is not an advantage.","Once daily dosage is an advantage.","No need for dose titration is an advantage.","An additive effect with other antihypertensives is an advantage."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"has slow absorption and longer duration of action ❖ Onset of action is not rapid as loop diuretics (but give significant effect within 1 h.), but they have longer duration of action (can be used once / day), so not suitable in emergency and suitable for chronic use."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"With prolonged thiazide treatment, blood pressure falls further because of:","o":["Increased heart rate","Reduced myocardial contractility","A reduction in peripheral vascular resistance","A continued fall in blood volume as the diuresis goes on indefinitely"],"a":2,"e":"The late effect is a fall in peripheral resistance, possibly through opening calcium-dependent potassium channels.","why":["Heart rate is not the mechanism.","Contractility is not reduced.","Correct: a reduction in peripheral vascular resistance.","Blood volume does not keep falling indefinitely; it stabilises."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 133","page":133,"q":"Thiazides are the diuretic of choice in edema caused by:","o":["Severe renal failure","Mild to moderate CHF","Severe CHF","Acute pulmonary edema"],"a":1,"e":"Mild to moderate, not severe. Severe heart failure and severe renal dysfunction both fall outside their working range.","why":["Severe renal failure is exactly where thiazides fail.","Correct: mild to moderate congestive heart failure.","Severe heart failure needs a loop diuretic.","Acute pulmonary oedema needs intravenous furosemide."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"They are ineffective in severe 2-Generalized edema caused by mild to moderate CHF (not severe CHF):"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"The electrolyte pattern of thiazides is best summarised as:","o":["Low Na, K, Mg; high Ca, glucose, lipids","Low Na, K, Ca, Mg with high glucose and uric acid","High Na, K, Ca with low uric acid and low lipids","Low Na, low K, low Ca with low lipids"],"a":0,"e":"Three ions down and calcium up. The calcium direction is what separates thiazides from loop diuretics.","why":["Correct: low sodium, potassium and magnesium, with high calcium, glucose and lipids.","Calcium rises with thiazides, so this line is wrong.","Sodium and potassium fall; they do not rise.","Calcium rises; it does not fall."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 134","page":134,"q":"Thiazides are contraindicated in patients hypersensitive to:","o":["Aminoglycosides","Statins","Sulfonamides","Penicillins"],"a":2,"e":"The sulfonamide-like structure makes cross-reactivity predictable, exactly as with loop diuretics other than ethacrynic acid.","why":["Aminoglycoside allergy is unrelated to the thiazide structure.","Statins are not the cross-reacting group.","Correct: sulfonamides.","Penicillin allergy is not the one that matters here."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Thiazide diuretics are contraindicated in individuals who are hypersensitive to sulfonamides."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 134","page":134,"q":"Thiazide action depends in part on:","o":["Renal prostaglandin production","Aldosterone receptors","Carbonic anhydrase","Antidiuretic hormone"],"a":0,"e":"Prostaglandins contribute to the response, which is one reason NSAIDs can interfere with thiazides as they do with loop agents.","why":["Correct: the book says the thiazide action depends in part on renal prostaglandin production.","Aldosterone receptors are the spironolactone target.","Carbonic anhydrase is the acetazolamide target.","Antidiuretic hormone is not part of the thiazide action."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"The 1- ↑ renal blood flow without increasing action of thiazides depends in parts on renal GFR and cause redistribution of blood flow prostaglandins production, as loop diuretics within the renal cortex (PGs role)."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 138","page":138,"q":"Potassium-sparing diuretics act on the:","o":["Thick ascending limb","Early distal tubule","Proximal convoluted tubule","Collecting tubules and ducts"],"a":3,"e":"They work where aldosterone does its job, in the collecting tubule and duct, so they increase sodium excretion while keeping potassium in.","why":["The thick ascending limb is the loop site.","The early distal tubule is the thiazide site.","The proximal tubule is not their site.","Correct: the collecting tubules and ducts."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"late distal tubules and collecting ducts."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 137","page":137,"q":"Potassium-sparing diuretics are classified into:","o":["Direct and indirect vasodilators","Aldosterone antagonists and Na channel blockers","Loop-acting agents and thiazide-acting agents, depending on their site","Osmotic agents and carbonic anhydrase inhibitors"],"a":1,"e":"Two mechanisms, one result. Spironolactone and eplerenone block the receptor; triamterene and amiloride block the channel itself.","why":["Direct and indirect vasodilators are a different classification.","Correct: aldosterone antagonists and sodium channel blockers.","They do not act at the loop or the early distal tubule.","Osmotic agents and carbonic anhydrase inhibitors are separate classes."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"A) Aldosterone antagonists e.g., Spironolactone, Eplerenone Mechanism of action:"},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 137","page":137,"q":"By blocking mineralocorticoid receptors, spironolactone:","o":["Increases both sodium and potassium excretion in the urine","Retains sodium and excretes potassium","Increases hydrogen excretion","Retains K+ and H+ while excreting Na+"],"a":3,"e":"Sodium and water leave, potassium and hydrogen stay. That is why the drug causes hyperkalemia and metabolic acidosis rather than alkalosis.","why":["Potassium is retained, not excreted.","That is the opposite of its action.","Hydrogen is retained, not excreted.","Correct: retains K+ and H+ while excreting Na+."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"This results in an increase in Na+-water excretion and retention of K+ and H+."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 137","page":137,"q":"Compared with spironolactone, eplerenone is:","o":["Less selective, with more endocrine effects such as gynecomastia","A potassium channel blocker","An osmotic diuretic","More selective for the mineralocorticoid receptor"],"a":3,"e":"It is several hundredfold less active on androgen and progesterone receptors, so gynecomastia and menstrual disturbance are far less likely.","why":["It is more selective, with fewer endocrine effects.","It is not a potassium channel blocker.","It is not an osmotic diuretic.","Correct: more selective for the mineralocorticoid receptor."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Eplerenone is a new spironolactone analog with much greater selectivity for the mineralocorticoid receptor."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 137","page":137,"q":"Spironolactone is the drug of choice in:","o":["Acute pulmonary edema with left ventricular failure","Nephrogenic diabetes insipidus","Acute angle closure glaucoma","Primary hyperaldosteronism (Conn's)"],"a":3,"e":"In Conn's syndrome the problem is excess aldosterone, so the receptor antagonist is the logical and the listed drug of choice.","why":["Acute pulmonary oedema with left ventricular failure needs a loop diuretic.","Nephrogenic diabetes insipidus is treated with a thiazide or amiloride.","Acute angle closure glaucoma is treated with acetazolamide or mannitol.","Correct: primary hyperaldosteronism, Conn's syndrome."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Spironolactone is the drug of choice in treatment of primary hyperaldosteronism caused by Conn's syndrome or secondary hyperaldosteronism caused by nephrotic syndrome, liver cirrhosis or CHF."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 138","page":138,"q":"Hyperkalemia from spironolactone is most likely in patients with:","o":["Impaired renal function","Normal renal function who take no other medication at all","Concurrent thiazide use","Low dietary potassium"],"a":0,"e":"Any second influence that raises potassium turns the drug dangerous. Renal impairment, potassium supplements, ACE inhibitors and ARBs all qualify.","why":["Correct: impaired renal function.","Normal function without other drugs carries little risk.","A thiazide lowers potassium, so it offsets the rise rather than adding to it.","The book lists impaired renal function, potassium supplements and ACE inhibitors or ARBs; a low potassium diet is not one of them."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Hyperkalemia and metabolic acidosis - Hyperkalemia occurs specially in patients with impaired renal function, in patients receiving K+-Supplements or in those given hyperkalemic agents as ACE inhibitors and ARBS."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 138","page":138,"q":"Which of the following is an inhibitor of renal epithelial Na+ channels?","o":["Eplerenone","Chlorthalidone","Amiloride","Spironolactone"],"a":2,"e":"Amiloride and triamterene block the channel itself rather than the receptor. They are not aldosterone antagonists.","why":["Eplerenone blocks the mineralocorticoid receptor.","Chlorthalidone blocks the Na+/Cl- symporter.","Correct: amiloride blocks the epithelial Na+ channel.","Spironolactone blocks the receptor, not the channel."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"B) Inhibitors of renal epithelial Na+ channels Members:"},
  {"id":"","t":"pharmDiuretics","c":"pharm.osmotic","src":"Pharmacology, p. 139","page":139,"q":"The prototype osmotic diuretic is:","o":["Isosorbide","Acetazolamide","Mannitol","Glycerin"],"a":2,"e":"Mannitol is the prototype and the only one given intravenously. Glycerin and isosorbide are the oral members.","why":["Isosorbide is used as an osmotic agent, but it is not the prototype.","Acetazolamide is a carbonic anhydrase inhibitor.","Correct: mannitol.","Glycerin is not the prototype."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"4- Osmotic Diuretics Members a) Mannitol is a prototypical osmotic diuretic; given intravenously."},
  {"id":"","t":"pharmDiuretics","c":"pharm.osmotic","src":"Pharmacology, p. 140","page":140,"q":"The first adverse effect of mannitol, occurring before diuresis begins, is:","o":["Hypernatremia","Metabolic acidosis","Volume expansion with hyponatremia","Intracellular dehydration with hypernatremia from the start"],"a":2,"e":"Mannitol pulls water out of cells into the extracellular space before the kidney removes it. In heart failure this can precipitate pulmonary edema.","why":["Hypernatremia comes later, with the free water loss.","Mannitol does not cause metabolic acidosis.","Correct: volume expansion with hyponatremia.","Intracellular dehydration follows the diuresis, not the start."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"causes expansion of the extracellular volume and hyponatremia."},
  {"id":"","t":"pharmDiuretics","c":"pharm.osmotic","src":"Pharmacology, p. 140","page":140,"q":"Mannitol is used in cerebral edema and cerebral tumors in order to:","o":["Reduce CSF production","Cause systemic dehydration","Reduce intracranial pressure","Increase cerebral blood flow"],"a":2,"e":"Water leaves the brain tissue down the osmotic gradient, so intracranial pressure falls. This is one of its most important clinical uses.","why":["It does not act by reducing CSF production.","The aim is not systemic dehydration.","Correct: to reduce intracranial pressure.","The book gives the use as reducing intracranial pressure; increasing cerebral blood flow is not the use."],"diff":"easy","cog":"remember","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Therapeutic uses: 1) Cerebral edema and cerebral tumors: reduce the intracranial pressure."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 130","page":130,"q":"Metabolic alkalosis with loop diuretics results from:","o":["Enhanced H+ secretion in the collecting duct","Loss of bicarbonate in the urine as the filtered load exceeds reabsorption","Retention of H+ in the distal tubule","Increased aldosterone clearance by the liver"],"a":0,"e":"More sodium reaches the collecting duct, where sodium reabsorption is coupled to hydrogen secretion. Chloride loss contributes as well.","why":["Correct: enhanced H+ secretion in the collecting duct.","Bicarbonate loss would produce acidosis, not alkalosis.","Hydrogen is secreted, not retained.","Aldosterone clearance is not increased."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Loop diuretics increase delivery of salt and water to the collecting duct and thus enhance the renal secretion of H+, causing metabolic alkalosis."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 130","page":130,"q":"Hyperglycemia caused by loop diuretics is due to:","o":["Reduced glucagon secretion","Reduced insulin release or reduced tissue utilization of glucose","Increased intestinal absorption of glucose from a high carbohydrate diet","Increased insulin secretion"],"a":1,"e":"The same diabetogenic tendency appears with thiazides, so never assume a diuretic is metabolically neutral.","why":["Glucagon is not the mechanism.","Correct: reduced insulin release or reduced tissue utilization of glucose.","Intestinal absorption is not increased.","Insulin secretion falls; it does not rise."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"due to ↓ insulin release or↓ tissue utilization of glucose."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 129","page":129,"q":"Why do loop diuretics stay effective in severe renal impairment while thiazides fail?","o":["Loop agents raise the GFR above the thiazide threshold","They act at a GFR below 10 ml/min","Loop agents are not filtered at all, so they never reach the urine to be lost","Thiazides are inactivated by retained urea in renal failure"],"a":1,"e":"The distinction is a threshold, not a mechanism of potency: loop agents hold their effect at very low GFR, thiazides lose theirs once GFR falls below 30-40 ml/min.","why":["Loop agents do not raise the GFR above a threshold.","Correct: they still act at a GFR below 10 ml/min.","The book's point is the low GFR at which loop agents still work, not how they are filtered.","Thiazides are not inactivated by urea; they fail because they need a higher GFR."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Which statement is wrong","quote":"2- They maintain their diuretic activity at low GFR even below 10 ml/min."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 129","page":129,"q":"Why does IV furosemide relieve pulmonary congestion before urine output rises?","o":["It raises the GFR immediately, so filtration improves before any urine is formed","It inhibits aldosterone at once and stops sodium retention","It increases plasma oncotic pressure by mobilising albumin","It raises venous capacitance"],"a":3,"e":"Vasodilation comes first and diuresis second. Understanding that order explains why the breathless patient improves within minutes.","why":["The GFR does not rise before urine is formed.","Aldosterone inhibition is neither immediate nor the mechanism.","Oncotic pressure does not rise.","Correct: it raises venous capacitance."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"After IV administration, they increase venous capacitance and reduce left ventricular filling pressure and thereby reducing pulmonary congestion and edema."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 138","page":138,"q":"Why is a potassium-sparing diuretic added to a loop diuretic in generalized edema?","o":["To spare potassium and add natriuresis","To prevent the hyperkalemia that a loop diuretic would otherwise cause","To speed the onset of the loop agent at the thick ascending limb","To reduce the ototoxicity of the loop agent"],"a":0,"e":"Two weak mechanisms in different segments add up, and the potassium lost at one site is retained at the other.","why":["Correct: to spare potassium and add natriuresis.","A loop diuretic causes hypokalemia, not hyperkalemia.","It does not speed the onset of the loop agent.","It does not reduce ototoxicity."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"with thiazides or loop diuretics (to enhance natriuresis & decrease the loss of potassium)."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 128","page":128,"q":"Furosemide has a lower oral bioavailability than ethacrynic acid because:","o":["Furosemide is not absorbed at all","Its absorption is 60% against 100% for ethacrynic acid","It is destroyed in the stomach","Ethacrynic acid is given only intravenously"],"a":1,"e":"A plain pharmacokinetic difference that matters when switching a patient from oral to intravenous therapy.","why":["Furosemide is absorbed, just incompletely.","Correct: 60% against 100% for ethacrynic acid.","It is not destroyed in the stomach.","Ethacrynic acid can be given by mouth."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Ethacrynic acid (Edecrine) which is old drug belongs to this group."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 129","page":129,"q":"Which interaction makes a patient on warfarin bleed more easily after furosemide is started?","o":["The diuretic binds warfarin in the gut","The diuretic increases vitamin K absorption","The diuretic destroys clotting factors","Anticoagulant activity is increased by the diuretic"],"a":3,"e":"The interaction runs the opposite way from thiazides, which diminish anticoagulant effect. Two diuretic classes, two directions, one exam question.","why":["It does not bind warfarin in the gut.","Vitamin K absorption is not increased.","It does not destroy clotting factors.","Correct: anticoagulant activity is increased by the diuretic."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"2- They maintain their diuretic activity at low GFR even below 10 ml/min."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"Thiazides become ineffective when the GFR falls below:","o":["30-40 ml/min","10 ml/min","70 ml/min","90 ml/min"],"a":0,"e":"Below 30-40 ml/min they stop working, except metolazone and indapamide, which remain effective even under 30 ml/min.","why":["Correct: 30-40 ml/min.","10 ml/min is far below the threshold.","70 ml/min is above the threshold.","A normal filtration rate sits well above that threshold."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"Thiazides are used in osteoporosis because they:","o":["Stimulate osteoclasts","Reduce urinary calcium loss","Increase bone resorption","Increase urinary calcium"],"a":1,"e":"Less calcium leaving in the urine leaves more available for bone. A side effect turned into a therapeutic use.","why":["Stimulating osteoclasts would worsen bone loss.","Correct: they reduce urinary calcium loss.","Bone resorption is reduced, not increased.","Urinary calcium falls with thiazides."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"Why do thiazides raise serum uric acid?","o":["They compete with uric acid for the organic acid secretory system","They increase purine synthesis in the liver as a metabolic side effect","They reduce renal blood flow","They cause metabolic acidosis"],"a":0,"e":"Two drugs fighting for one transporter: urate secretion falls, so serum urate rises and susceptible patients develop gout.","why":["Correct: they compete with uric acid for the organic acid secretory system.","Purine synthesis is not increased.","Renal blood flow is not the mechanism.","Thiazides cause alkalosis, not acidosis."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 132","page":132,"q":"Why are thiazides unsuitable for edema of severe heart failure?","o":["The GFR falls below their working threshold","They cause hyperkalemia in severe heart failure and stop the heart","They increase pulmonary artery pressure directly","They are inactivated in the failing circulation"],"a":0,"e":"Severe heart failure drags GFR below the thiazide threshold, so a loop diuretic takes over.","why":["Correct: the GFR falls below their working threshold.","Thiazides cause hypokalemia, not hyperkalemia.","They do not raise pulmonary artery pressure directly.","They are not inactivated in the failing circulation."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Thiazides are ineffective if GFR is less than 30-40 ml / min (except metolazone and indapamide which are effective even the GFR is less than 30 ml / min.), so they are ineffective in severe heart and renal failure."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 129","page":129,"q":"Why does a thiazide reduce the risk of calcium renal stones?","o":["It dissolves calcium salts already deposited in the pelvis","It lowers serum calcium","It lowers urinary calcium excretion","It increases urine volume so much that the urine cannot become supersaturated"],"a":2,"e":"Less calcium in the urine means less supersaturation and fewer stones. The serum calcium in fact rises.","why":["It does not dissolve deposits already formed.","Serum calcium does not fall; it may rise slightly.","Correct: it lowers urinary calcium excretion.","The effect is on calcium excretion, not on urine volume."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"loop diuretics can significantly enhance urinary excretion of K+ and Ca++."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 130","page":130,"q":"Why do thiazides cause metabolic alkalosis?","o":["They cause hyperkalemia, which alkalinises the blood","Distal sodium delivery drives H+ secretion","They retain bicarbonate directly by inhibiting carbonic anhydrase","They increase aldosterone clearance by the liver"],"a":1,"e":"Same mechanism as the loop diuretics: sodium reaching the collecting duct is exchanged for hydrogen, and chloride loss adds to the alkalosis.","why":["Thiazides cause hypokalemia, not hyperkalemia.","Correct: distal sodium delivery drives H+ secretion.","They do not inhibit carbonic anhydrase at therapeutic dose.","Aldosterone clearance is not increased."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Which statement is wrong","quote":"Loop diuretics increase delivery of salt and water to the collecting duct and thus enhance the renal secretion of H+, causing metabolic alkalosis."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"A diabetic on a thiazide is told his glucose has crept up. The reason is:","o":["The thiazide lowers glucagon","The thiazide is diabetogenic and opposes insulin","The thiazide increases insulin secretion","The thiazide increases insulin absorption"],"a":1,"e":"Thiazides raise glucose and therefore work against insulin and sulfonylureas. Expect to adjust the diabetes treatment, not to ignore the number.","why":["The thiazide does not lower glucagon.","Correct: it is diabetogenic and opposes insulin.","Insulin secretion falls rather than rising.","Insulin absorption is not increased."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 132","page":132,"q":"A thiazide is not the right drug for a hypertensive emergency because:","o":["It raises pressure before lowering it","The onset is too slow","It is too potent for an emergency","It cannot be given by mouth"],"a":1,"e":"Onset, not strength, disqualifies it. A drug that takes an hour to act belongs in chronic care, and the loop agents take the crisis.","why":["It does not raise the pressure before lowering it.","Correct: the onset is too slow.","It is not too potent; it is too slow.","It can be given by mouth."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"has slow absorption and longer duration of action ❖ Onset of action is not rapid as loop diuretics (but give significant effect within 1 h.), but they have longer duration of action (can be used once / day), so not suitable in emergency and suitable for chronic use."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 137","page":137,"q":"Spironolactone causes gynecomastia in males because it:","o":["Increases estrogen synthesis","Blocks mineralocorticoid receptors only","Causes hyperkalemia","Blocks androgen receptors"],"a":3,"e":"Anti-androgen activity is the price of its structure. Eplerenone was developed to avoid exactly this.","why":["It does not increase estrogen synthesis.","It blocks more than the mineralocorticoid receptor.","Hyperkalemia does not cause gynecomastia.","Correct: it blocks androgen receptors."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Spironolactone blocks androgen receptors causing endocrine abnormalities such as gynecomastia in male and menstrual irregularities in female."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 138","page":138,"q":"Hyperkalemia from amiloride is more likely in patients also taking:","o":["Vitamin D","ACE inhibitors or ARBs","Thiazides or loop diuretics at the same time","Calcium supplements"],"a":1,"e":"Every one of these either reduces potassium excretion or shifts potassium out of cells. The combination is the classic trap.","why":["Vitamin D does not raise potassium.","Correct: ACE inhibitors or ARBs.","A thiazide or a loop lowers potassium.","Calcium supplements do not raise it."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Hyperkalemia and metabolic acidosis - Hyperkalemia occurs specially in patients with impaired renal function, in patients receiving K+-Supplements or in those given hyperkalemic agents as ACE inhibitors and ARBS."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 137","page":137,"q":"Why does spironolactone cause metabolic acidosis while loop and thiazide diuretics cause alkalosis?","o":["It causes diarrhea and loses alkali","It increases aldosterone release","It retains H+ by blocking aldosterone","It increases bicarbonate loss in the urine by inhibiting carbonic anhydrase"],"a":2,"e":"Aldosterone drives both sodium reabsorption and hydrogen secretion. Block it and hydrogen is retained, so the pH falls while potassium rises.","why":["It does not cause diarrhea.","It blocks aldosterone; it does not increase it.","Correct: it retains H+ by blocking aldosterone.","Bicarbonate loss is not the mechanism."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"+ loop or thiazide diuretics to enhance the diuretic effect and prevent hypokalemia induced by loop or thiazides."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, Potassium-Sparing","page":null,"q":"Why is amiloride preferred over spironolactone in lithium-induced nephrogenic diabetes insipidus?","o":["It increases potassium loss","It is a stronger diuretic","It blocks the channel lithium uses to enter","It blocks aldosterone receptors more effectively than spironolactone does"],"a":2,"e":"The benefit is a channel effect, not an aldosterone effect, so the channel blocker is the right tool.","why":["Amiloride spares potassium; it does not increase the loss.","It is not a stronger diuretic than spironolactone.","Correct: the book names amiloride as the drug of choice in lithium-induced nephrogenic diabetes insipidus.","It does not block aldosterone receptors at all."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, Potassium-Sparing","page":null,"q":"Why is Liddle's syndrome treated with amiloride or triamterene rather than spironolactone?","o":["Amiloride blocks aldosterone receptors better","Spironolactone causes hypokalemia","The defect is in the channel itself","Spironolactone is not a diuretic and has no renal action at all"],"a":2,"e":"There is no excess aldosterone to antagonise, so receptor blockade achieves nothing. Blocking the overactive channel directly corrects the problem.","why":["Amiloride does not block the receptors.","Spironolactone spares potassium; it does not cause hypokalemia.","Correct: the book lists Liddle's syndrome among the uses of amiloride and triamterene, not spironolactone.","Spironolactone does act on the kidney."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete"},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 138","page":138,"q":"Adding spironolactone to a loop diuretic in edema does two things at once:","o":["More sodium excretion and less potassium loss","Less sodium excretion and more potassium loss","More sodium and more potassium loss","No change in either"],"a":0,"e":"A second segment blocked and a potassium-sparing effect in the same drug. That double action is why the pair is standard.","why":["Correct: more sodium excretion and less potassium loss.","Sodium excretion rises; it does not fall.","Potassium loss falls; it does not rise.","Both change, so this line is wrong."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"with thiazides or loop diuretics (to enhance natriuresis & decrease the loss of potassium)."},
  {"id":"","t":"pharmDiuretics","c":"pharm.osmotic","src":"Pharmacology, p. 139","page":139,"q":"Osmotic diuretics increase the renal excretion of water:","o":["By blocking sodium reabsorption in the thick ascending limb","By inhibiting aldosterone in the collecting duct","By increasing the GFR","By osmotic pressure in the lumen"],"a":3,"e":"Water follows the osmotic gradient, so the urine volume rises without a matching sodium loss. That is why they are described as water diuretics.","why":["The thick ascending limb is the loop site.","They do not inhibit aldosterone.","The GFR does not rise; the effect is in the lumen.","Correct: by osmotic pressure in the lumen."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"❖ It increases the renal excretion of water by exerting high osmotic pressure within tubular lumen without Na loss."},
  {"id":"","t":"pharmDiuretics","c":"pharm.osmotic","src":"Pharmacology, p. 140","page":140,"q":"Why does excessive mannitol cause hypernatremia rather than hyponatremia?","o":["Mannitol contains sodium","Aldosterone increases","Free water is lost faster than sodium","Sodium is retained by the kidney under the influence of the osmotic load"],"a":2,"e":"Early hyponatremia reflects dilution; later hypernatremia reflects free water loss. The two phases are often confused.","why":["Mannitol contains no sodium.","Aldosterone is not increased.","Correct: free water is lost faster than sodium.","Sodium is not retained; free water is lost in excess."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Osmotic diuretics are used to increase water excretion in preference to sodium excretion."},
  {"id":"","t":"pharmDiuretics","c":"pharm.mixed","src":"Pharmacology, Mixed Revision","page":null,"q":"A patient's blood shows low sodium, low potassium, high calcium, high glucose and high uric acid. Which diuretic is responsible?","o":["Mannitol","A thiazide","A loop diuretic","Spironolactone"],"a":1,"e":"Calcium is the discriminator. Loop agents push calcium down; thiazides hold it up, and the rest of the panel is shared by both.","why":["Mannitol does not give this pattern.","Correct: a thiazide.","A loop lowers calcium, so it does not fit this picture.","Spironolactone raises potassium."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.mixed","src":"Pharmacology, p. 137","page":137,"q":"A patient's blood shows low sodium, low potassium, low calcium, low magnesium and high uric acid. Which diuretic fits?","o":["Acetazolamide","A loop diuretic","A thiazide","Amiloride"],"a":1,"e":"Four ions down together. Add the high urate and the picture is a loop agent; a thiazide would have raised the calcium instead.","why":["Acetazolamide does not give this pattern.","Correct: a loop diuretic.","A thiazide raises calcium, so it does not fit.","Amiloride raises potassium."],"diff":"medium","cog":"understand","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"+ loop or thiazide diuretics to enhance the diuretic effect and prevent hypokalemia induced by loop or thiazides."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 131","page":131,"q":"A patient on chronic high dose furosemide develops a painful swollen first metatarsophalangeal joint. The most likely mechanism is:","o":["Increased urate production by the liver","Reduced renal blood flow alone","Metabolic alkalosis increasing urate solubility","Volume contraction increasing proximal urate reabsorption"],"a":3,"e":"This is diuretic-induced gout. Hypovolemia drives urate reabsorption, and the drug competes with urate at the secretory transporter.","why":["Urate production is not increased by the diuretic.","Reduced renal blood flow alone does not explain the attack.","Alkalosis does not raise urate solubility enough to matter here.","Correct: volume contraction increases proximal urate reabsorption."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"This is caused by hypovolemia-associated enhancement of uric acid reabsorption in the proximal tubule."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, Loop Diuretics","page":null,"q":"Which combination carries the greatest risk of permanent hearing loss?","o":["Furosemide given rapidly IV with gentamicin","Furosemide with a potassium-sparing diuretic","Furosemide with an oral anticoagulant","Furosemide with lithium"],"a":0,"e":"Rapid IV administration plus another ototoxic drug is the dangerous pair. Slow the infusion and avoid the aminoglycoside when you can.","why":["Correct: furosemide given rapidly intravenously with gentamicin.","That combination is used deliberately and safely.","There is no ototoxic link in that pair.","Lithium brings a different toxicity, not deafness."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, p. 128","page":128,"q":"A patient with sulfonamide allergy needs a potent diuretic for acute pulmonary edema. The safest loop agent is:","o":["Bumetanide","Torsemide","Ethacrynic acid","Furosemide"],"a":2,"e":"Only ethacrynic acid lacks the sulfonamide moiety. Accept the higher ototoxicity risk as the trade-off, and give it slowly.","why":["Bumetanide is a sulfonamide.","Torsemide is a sulfonamide.","Correct: ethacrynic acid is the loop agent that is not a sulfonamide.","Furosemide is a sulfonamide."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Complete","quote":"Ethacrynic acid (Edecrine) which is old drug belongs to this group."},
  {"id":"","t":"pharmDiuretics","c":"pharm.loop","src":"Pharmacology, Loop Diuretics","page":null,"q":"A patient on digoxin and furosemide develops palpitations. The ECG shows frequent ectopics. The most likely cause is:","o":["Hyperkalemia caused by the diuretic itself","Hypercalcemia from distal reabsorption","Reduced absorption of the glycoside","Hypokalemia plus digitalis"],"a":3,"e":"Two mechanisms stack: the diuretic lowers potassium, and low potassium sensitises the myocardium to the glycoside. Check potassium before blaming the digoxin dose.","why":["The diuretic causes hypokalemia, not hyperkalemia.","It lowers calcium rather than raising it.","Absorption of the glycoside is not reduced in a way that causes ectopics.","Correct: hypokalemia plus digitalis."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"Which patient is LEAST suitable for a thiazide as first line antihypertensive?","o":["A black patient with expanded plasma volume","A patient needing once daily dosing","A patient with a GFR of 25 ml/min","An obese elderly patient with low renin"],"a":2,"e":"A GFR of 25 ml/min is below the 30-40 ml/min threshold where thiazides stop working. The other three are exactly the patients who respond best.","why":["That patient is a good candidate for a thiazide.","Once daily dosing suits the thiazide.","Correct: at a GFR of 25 ml/min the thiazide fails.","A low renin state responds well to a thiazide."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 132","page":132,"q":"A patient with severe heart failure and a GFR of 22 ml/min remains edematous on furosemide. Adding which drug is most logical?","o":["Chlorothiazide, because it is the classic thiazide","Chlorthalidone, because it lasts longest","Acetazolamide, because it acts proximally","Metolazone, because it still works at this GFR"],"a":3,"e":"Metolazone is one of the two thiazides that hold their effect below 30 ml/min, and it blocks a second segment. Sequential blockade is the idea.","why":["Chlorothiazide fails at this GFR.","Chlorthalidone fails at this GFR too.","Acetazolamide is not used for oedema here.","Correct: metolazone still works at this GFR."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"Thiazides are ineffective if GFR is less than 30-40 ml / min (except metolazone and indapamide which are effective even the GFR is less than 30 ml / min.), so they are ineffective in severe heart and renal failure."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, Thiazide & Thiazide-Like","page":null,"q":"An elderly woman on a thiazide becomes confused and drowsy. Sodium is 124 mEq/L. The best explanation is:","o":["Thiazide-induced hyponatremia","Hypernatremia from water loss","Hypercalcemia from the thiazide","Hypokalemia alone"],"a":0,"e":"Thiazides cause hyponatremia, and the elderly are most vulnerable. Confusion with a low sodium on a thiazide is a stop-and-check signal.","why":["Correct: thiazide-induced hyponatremia.","The sodium is low, not high.","Hypercalcemia does not explain a low serum sodium.","The book lists hyponatremia as the thiazide effect that fits this picture; hypokalemia is a separate line."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 131","page":131,"q":"A patient with resistant edema is on furosemide and metolazone. Which monitoring matters most?","o":["Electrolytes and renal function","Blood glucose and body weight only","Liver enzymes and clotting screen","Serum calcium and phosphate only"],"a":0,"e":"Two diuretics acting at different segments produce a large sodium and potassium loss. Electrolytes and renal function are what you watch.","why":["Correct: electrolytes and renal function.","Glucose and weight are not the priority with two diuretics together.","Liver and clotting are not the risk here.","Calcium and phosphate alone miss the main danger."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"It is most common in patients who have diminished renal function or who are also receiving other ototoxic agents such as aminoglycoside antibiotics."},
  {"id":"","t":"pharmDiuretics","c":"pharm.thiazide","src":"Pharmacology, p. 137","page":137,"q":"Which combination is most logical in edema that has stopped responding to a loop diuretic alone?","o":["Two loop diuretics given together","A loop plus intravenous mannitol","A loop plus acetazolamide","Loop plus a thiazide"],"a":3,"e":"Sodium that escapes the loop is reclaimed downstream, so blocking the next segment catches it. Two agents at two sites beat two agents at one.","why":["Two loop diuretics add toxicity without adding effect.","Mannitol is not the sequential block.","Acetazolamide is not used for this.","Correct: a loop plus a thiazide."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"+ loop or thiazide diuretics to enhance the diuretic effect and prevent hypokalemia induced by loop or thiazides."},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, Potassium-Sparing","page":null,"q":"Which patient should NOT receive spironolactone?","o":["A patient with a GFR of 20 ml/min already on an ACE inhibitor","A patient with Conn's syndrome","A patient with cirrhotic ascites on a loop diuretic","A patient with resistant hypertension"],"a":0,"e":"Two independent causes of potassium retention plus a kidney that cannot excrete it. That is the combination that produces fatal hyperkalemia.","why":["Correct: a very low GFR together with an ACE inhibitor risks dangerous hyperkalemia.","Conn's syndrome is where spironolactone is the drug of choice.","That combination is standard in cirrhotic ascites.","Spironolactone is used in resistant hypertension."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, Potassium-Sparing","page":null,"q":"Which patient carries the highest risk of dangerous hyperkalemia on spironolactone?","o":["A patient on a low potassium diet","GFR 30 plus an ACE inhibitor","A GFR of 90 on no other medication","A patient also taking a thiazide"],"a":1,"e":"Three causes of potassium retention at once. Any one of them alone deserves caution; together they can be fatal.","why":["A low potassium diet lowers the risk.","Correct: a GFR of 30 plus an ACE inhibitor.","Normal function on no medication carries low risk.","A thiazide offsets the potassium rise."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following"},
  {"id":"","t":"pharmDiuretics","c":"pharm.ks","src":"Pharmacology, p. 139","page":139,"q":"A patient on triamterene develops a macrocytic anemia. The most likely link is:","o":["There is no link, look elsewhere","Megaloblastic anemia","Iron deficiency from chronic blood loss","Hemolysis caused by the drug"],"a":1,"e":"Megaloblastic anemia sits in the triamterene-specific list alongside leg cramps, stones, glucose intolerance and photosensitization.","why":["There is a link; it is the drug's effect on folate.","Correct: megaloblastic anemia.","Iron deficiency gives a microcytic anemia, not a macrocytic one.","Triamterene does not cause hemolysis."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"causes leg cramps, renal stones (as poorly soluble), glucose intolerance, megaloblastic anemia and photosensitization."},
  {"id":"","t":"pharmDiuretics","c":"pharm.osmotic","src":"Pharmacology, p. 140","page":140,"q":"A patient with head injury and a history of heart failure needs mannitol. The main risk is:","o":["Hyperkalemia from the cellular shift","Renal stones","Metabolic alkalosis","Pulmonary edema"],"a":3,"e":"The osmotic load expands the circulation before diuresis. In a failing heart, that means pulmonary congestion.","why":["The potassium shift is not the main risk.","Renal stones are not the acute risk.","Metabolic alkalosis is not the risk.","Correct: pulmonary oedema from the volume expansion."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"-This effect can complicate heart failure and may produce pulmonary edema."},
  {"id":"","t":"pharmDiuretics","c":"pharm.mixed","src":"Pharmacology, p. 130","page":130,"q":"A patient on furosemide and spironolactone has a normal serum potassium. The best explanation is:","o":["Furosemide does not affect potassium","The potassium lost at the loop is retained at the collecting duct","The two drugs cancel each other completely","Spironolactone increases potassium excretion"],"a":1,"e":"Two opposite effects in two segments producing a normal number. That is the therapeutic point of the combination, and also why the potassium must still be checked.","why":["Furosemide does waste potassium.","Correct: the potassium lost at the loop is retained at the collecting duct.","They do not cancel completely; the sodium excretion adds up.","Spironolactone retains potassium."],"diff":"hard","cog":"apply","shape":"","fam":"","sweep":false,"form":"Which of the following","quote":"Loop diuretics increase delivery of salt and water to the collecting duct and thus enhance the renal secretion of H+, causing metabolic alkalosis."}
];

/* the pharmacology written round: essay prompts, each answered from the same book */
const WRITTEN_PHARM = [
  {"s":"pharm","q":"Enumerate the therapeutic uses of loop diuretics.","a":"Acute pulmonary edema — improves pulmonary edema and left ventricular filling pressure, and these effects appear before the diuresis · Generalized edema — of renal, hepatic and cardiac failure, used with potassium-sparing diuretics, and useful when renal function is impaired · Hyperkalemia and hypercalcemia — they enhance urinary excretion of K+ and Ca++, an effect strengthened by giving NaCl and water · Acute renal failure — raise urine flow and K+ excretion, relieve intratubular obstruction and convert oliguric to nonoliguric failure · Hypertension — not for chronic use; reserved for hypertensive crisis as short term treatment, especially with renal dysfunction · Anion overdose — bromide, fluoride and iodide are reabsorbed in the thick ascending limb, so forced diuresis is used with saline to replace Na and Cl","page":129,"quote":"Therapeutic uses: Acute pulmonary edema: These drugs improve pulmonary edema and left ventricular pressure, these effects appear before the diuresis.","src":"Pharmacology, p. 129"},
  {"s":"pharm","q":"Enumerate the adverse effects of loop diuretics and give the direction of the electrolyte change.","a":"Hyponatremia — with extracellular fluid depletion, hypotension, reduced GFR, circulatory collapse, thromboembolic episodes and hepatic encephalopathy · Hypokalemia — from renal K+ secretion, causing arrhythmias especially in patients on cardiac glycosides · Hypocalcemia — with calciuric renal stones · Hypomagnesemia — a predictable consequence of chronic use, commonest with dietary magnesium deficiency, reversed by oral magnesium · Hyperglycemia — due to reduced insulin release or reduced tissue utilization of glucose · Hyperlipidemia — LDL and triglycerides rise while HDL falls · Hyperuricemia — hypovolemia increases proximal urate reabsorption, and the drug competes with urate for the same transporter; may precipitate gout","page":130,"quote":"2- Hyponatremia and extracellular fluid volume depletion associated with hypotension, reduced GFR, circulatory collapse, thromboembolic episodes, and in patients with liver disease, hepatic encephalopathy.","src":"Pharmacology, p. 130"},
  {"s":"pharm","q":"Mention the members of the loop diuretics, and state which one differs in structure and why that matters.","a":"Furosemide (Lasix) — the prototype of the group · Bumetanide — a member of the same group · Torsemide — a member of the same group · Ethacrynic acid (Edecrine) — the old member of the group · Structural difference — ethacrynic acid has no sulfonamide moiety, so it is the one that does not cause sulfonamide-type allergy (interstitial nephritis, hepatitis, fever, rash) · Trade-off — ethacrynic acid is more ototoxic than the other loop diuretics","page":128,"quote":"Diuretics Members & chemistry: 1- Loop Diuretics (High Ceiling Diuretics) Members Furosemide (Lasix) is a prototype of this group.","src":"Pharmacology, p. 128"},
  {"s":"pharm","q":"Enumerate the drug interactions of loop diuretics.","a":"Aminoglycosides — synergism of ototoxicity and neurotoxicity · Anticoagulants — increased anticoagulant activity · Digitalis glycosides — increased digitalis-induced arrhythmias, worse when potassium is low · Lithium — increased plasma lithium level and therefore toxicity · NSAIDs — blunted diuretic response because vasodilator prostaglandin synthesis is prevented","page":131,"quote":"Aminoglycosides (synergism of ototoxicity & neurotoxicity caused by both).","src":"Pharmacology, p. 131"},
  {"s":"pharm","q":"Enumerate the hemodynamic effects of loop diuretics.","a":"Renal blood flow — increased without any increase in GFR, with redistribution of flow within the renal cortex, more marked after IV and short lasting; probably prostaglandin mediated · Low GFR — diuretic activity is maintained at a GFR even below 10 ml/min, so they remain effective in impaired renal function · Pulmonary edema of CHF — a direct vasodilator effect after IV raises venous capacitance and lowers left ventricular filling pressure, relieving congestion before any diuresis · Clinical consequence — NSAIDs attenuate the response because they prevent synthesis of the vasodilator prostaglandins PGE2 and PGI2","page":129,"quote":"Hemodynamic effect: 1- They increase the renal blood flow without increasing glomerular filtration rate and cause redistribution of blood flow within the renal cortex (more after I.V.) and lasted for short time.","src":"Pharmacology, p. 129"},
  {"s":"pharm","q":"Give the mechanism of each of the following adverse effects of loop diuretics: hypokalemia, metabolic alkalosis, hyperuricemia and ototoxicity.","a":"Hypokalemia — the blocked carrier raises sodium delivery downstream, where sodium is exchanged for potassium secretion, so potassium is lost at a segment distal to the site of action · Metabolic alkalosis — increased delivery of salt and water to the collecting duct enhances renal secretion of H+; chloride loss adds to it · Hyperuricemia — hypovolemia enhances uric acid reabsorption in the proximal tubule, and the diuretic competes with uric acid for excretion on the same transporter · Ototoxicity — changes in the electrolyte composition of the endolymph; dose related, usually reversible, commonest with rapid IV use, worse with renal impairment or other ototoxic drugs, and most marked with ethacrynic acid","page":130,"quote":"3- Metabolic Alkalosis: Loop diuretics increase delivery of salt and water to the collecting duct and thus enhance the renal secretion of H+, causing metabolic alkalosis.","src":"Pharmacology, p. 130"},
  {"s":"pharm","q":"Enumerate the therapeutic uses of thiazide diuretics.","a":"Hypertension — first choice in mild to moderate hypertension, good response in 50% when used alone, combined with other agents in moderate to severe cases · Generalized edema of mild to moderate CHF — thiazides are the diuretic of choice here; they are ineffective in severe heart failure and severe renal dysfunction · Edema of chronic hepatic or renal dysfunction — may respond favourably · Idiopathic hypercalciuria — they decrease calcium excretion and reduce the incidence of calcium renal stones · Osteoporosis — by reducing urinary calcium loss · Nephrogenic diabetes insipidus — a paradoxical effect of unknown mechanism","page":132,"quote":"Therapeutic uses of thiazides: 1- Hypertension: the first choice for treatment of mild to moderate hypertension, and they give good response in 50 % of patients when used alone.","src":"Pharmacology, p. 132"},
  {"s":"pharm","q":"Enumerate the advantages of thiazide diuretics in hypertension.","a":"Safe and well tolerated — few serious adverse effects at the doses used · Inexpensive — low cost for lifelong treatment · Effective — good response in about half of patients as monotherapy · Once daily dosage — long duration allows a single daily dose · No dose titration — the dose does not need to be built up gradually · Additive or synergistic — the effect adds to other antihypertensive agents, allowing lower doses of each","page":133,"quote":"Advantages of thiazide in hypertension: Safe, inexpensive, effective, well tolerated, once daily dosage, do not require dose titration and have additive or synergistic effects when combined with other antihypertensive agents.","src":"Pharmacology, p. 133"},
  {"s":"pharm","q":"Explain the mechanism by which thiazides lower blood pressure.","a":"Early effect — reduction of blood volume by diuresis, so cardiac output falls; BP = cardiac output x peripheral resistance · Prolonged effect — a fall in peripheral vascular resistance, possibly by opening calcium-dependent potassium channels · Indapamide — has an additional direct vasodilator effect due to blockade of calcium channels · Clinical consequence — pressure stays down after the diuretic effect fades, so the drug suits chronic once daily use","page":133,"quote":"Mechanism of lowering of blood pressure: Early, they act by ↓ blood volume (by diuresis), so ↓ COP (BP = COP XPR).","src":"Pharmacology, p. 133"},
  {"s":"pharm","q":"Enumerate the adverse effects of thiazide diuretics, giving the direction of each electrolyte change.","a":"Hypokalemia — may precipitate arrhythmias in patients using digoxin; needs potassium supplements or a potassium-sparing diuretic · Hyponatremia — and hypomagnesemia · Hypercalcemia — due to increased calcium reabsorption in the distal tubules · Hyperglycemia — diabetogenic agents · Hyperuricemia — reduced uric acid excretion, may cause gout in susceptible persons · Hyperlipidemia — raised cholesterol and triglycerides, increasing the risk of atherosclerosis with chronic use · Impotence — marked with thiazides and dose related · Metabolic alkalosis — increased distal sodium delivery driving hydrogen secretion · Allergic reactions — rash, fever, hepatitis and pancreatitis; contraindicated in sulfonamide hypersensitivity","page":135,"quote":"Hypokalemia, need K+ supplements or K- may cause cardiac arrhythmias, esp in pts sparing diuretics.","src":"Pharmacology, p. 135"},
  {"s":"pharm","q":"Enumerate the drug interactions of thiazide diuretics.","a":"Effects diminished by thiazides — anticoagulants, uricosuric agents used for gout, sulfonylureas and insulin · Effects increased by thiazides — diazoxide, digitalis and loop diuretics · Amphotericin B and corticosteroids — increase the risk of hypokalemia induced by the thiazide · Practical rule — check the INR when starting or stopping a thiazide in a patient on an anticoagulant, and check potassium with any potassium-losing drug","page":134,"quote":"11) Drug interactions: Thiazides diminish the effects of anticoagulants, uricosuric agents used for gout, sulfonylureas, and insulin.","src":"Pharmacology, p. 134"},
  {"s":"pharm","q":"Mention the members of the thiazide and thiazide-like diuretics, and name the two that remain effective at a low GFR.","a":"Thiazides — chlorothiazide and hydrochlorothiazide · Thiazide-like — chlorthalidone, metolazone and indapamide · Chemistry — synthetic, acidic, sulfonamide-like structure · Low GFR exceptions — metolazone and indapamide remain effective even when the GFR is below 30 ml/min · General rule — all other thiazides are ineffective when the GFR falls below 30-40 ml/min","page":132,"quote":"Thiazides are ineffective if GFR is less than 30-40 ml / min (except metolazone and indapamide which are effective even the GFR is less than 30 ml / min.","src":"Pharmacology, p. 132"},
  {"s":"pharm","q":"Enumerate the therapeutic uses of spironolactone.","a":"Refractory edema — added to a loop or thiazide diuretic to enhance the diuretic effect and prevent the hypokalemia they cause; never used alone because it is weak · Hyperaldosteronism — drug of choice in primary hyperaldosteronism of Conn's syndrome and in secondary hyperaldosteronism of nephrotic syndrome, liver cirrhosis or CHF · Anti-remodeling in heart failure — reduces morbidity and mortality when added to standard therapy by decreasing aldosterone · Resistant hypertension — used in combination with other antihypertensive drugs","page":137,"quote":"Therapeutic uses: Treatment of refractory edema: + loop or thiazide diuretics to enhance the diuretic effect and prevent hypokalemia induced by loop or thiazides.","src":"Pharmacology, p. 137"},
  {"s":"pharm","q":"Enumerate the adverse effects of spironolactone.","a":"Hyperkalemia — worst in impaired renal function, with potassium supplements, or with ACE inhibitors and ARBs · Metabolic acidosis — hydrogen is retained along with potassium because aldosterone-driven secretion is blocked · Gynecomastia and impotence in males — due to blockade of androgen receptors · Menstrual irregularities in females — same anti-androgen mechanism · Gastrointestinal — diarrhea and gastritis · Additional effect — increases calcium excretion by a direct effect on tubular transport","page":138,"quote":"Side effects: Hyperkalemia and metabolic acidosis - Hyperkalemia occurs specially in patients with impaired renal function, in patients receiving K+-Supplements or in those given hyperkalemic agents as ACE inhibitors and ARBS.","src":"Pharmacology, p. 138"},
  {"s":"pharm","q":"Enumerate the therapeutic uses of amiloride and triamterene.","a":"Edema — with thiazides or loop diuretics to enhance natriuresis and decrease potassium loss · Lithium-induced nephrogenic diabetes insipidus — amiloride is the drug of choice · Cystic fibrosis — improves mucociliary clearance in cystic fibrosis of the lung · Liddle's syndrome — pseudo hyperaldosteronism, that is hypokalemia, alkalosis and hypertension with very low aldosterone levels","page":139,"quote":"2- Lithium-induced nephrogenic diabetes insipidus: amiloride is the drug of choice.","src":"Pharmacology, p. 139"},
  {"s":"pharm","q":"Enumerate the adverse effects of triamterene.","a":"Hyperkalemia and metabolic acidosis — worse with renal dysfunction, potassium supplements, or other potassium-retaining drugs such as beta-blockers, ACE inhibitors, ARBs and NSAIDs · Gastrointestinal — nausea, vomiting and diarrhea · Central nervous system — headache and dizziness · Leg cramps — a recognised effect of triamterene · Renal stones — because the drug is poorly soluble · Metabolic — glucose intolerance · Haematological and skin — megaloblastic anemia and photosensitization","page":139,"quote":"4- Triamterene: causes leg cramps, renal stones (as poorly soluble), glucose intolerance, megaloblastic anemia and photosensitization.","src":"Pharmacology, p. 139"},
  {"s":"pharm","q":"Compare spironolactone with eplerenone.","a":"Mechanism — both are competitive antagonists at the mineralocorticoid receptor in the collecting tubules · Selectivity — eplerenone is much more selective for the mineralocorticoid receptor · Androgen and progesterone receptors — eplerenone is several hundredfold less active on them than spironolactone · Endocrine effects — eplerenone therefore has considerably fewer endocrine abnormalities such as gynecomastia and menstrual irregularity · Shared risk — hyperkalemia and metabolic acidosis remain a class effect of both","page":137,"quote":"Eplerenone is a new spironolactone analog with much greater selectivity for the mineralocorticoid receptor.","src":"Pharmacology, p. 137"},
  {"s":"pharm","q":"Enumerate the factors that increase the risk of hyperkalemia with potassium-sparing diuretics.","a":"Impaired renal function — the kidney cannot excrete the retained potassium · Potassium supplements — an added potassium load on top of reduced excretion · ACE inhibitors and ARBs — they reduce aldosterone and potassium excretion · Beta-blockers — reduce potassium entry into cells · NSAIDs — reduce renal potassium excretion · Practical point — check potassium and creatinine before and during treatment, and never combine these drugs casually in a patient with a low GFR","page":139,"quote":"Side effects: 1- Hyperkalemia and metabolic acidosis: Hyperkalemia is more in cases of renal dysfunction, or if the patients using K-supplement or other K-sparing drugs (B-blockers, ACEIS, ARBS or NSAIDS).","src":"Pharmacology, p. 139"},
  {"s":"pharm","q":"Enumerate the members of the osmotic diuretics and their routes of administration.","a":"Mannitol — the prototypical osmotic diuretic, given intravenously · Glycerin — an osmotic diuretic used orally · Isosorbide — an osmotic diuretic used orally","page":139,"quote":"4- Osmotic Diuretics Members a) Mannitol is a prototypical osmotic diuretic; given intravenously.","src":"Pharmacology, p. 139"},
  {"s":"pharm","q":"Mention the characters and mechanism of action of osmotic diuretics.","a":"Filtration — mannitol is freely filtered at the glomerulus · Reabsorption — it undergoes only limited reabsorption by the renal tubule and is relatively inert pharmacologically · Dose requirement — it must be given intravenously in sufficiently large quantities to affect the osmolality of plasma, glomerular filtrate and tubular fluid · Mechanism — it increases renal excretion of water by exerting a high osmotic pressure within the tubular lumen without sodium loss","page":139,"quote":"Mechanism and characters of osmotic diuretics: ❖ Mannitol is freely filtered at the glomerulus, undergoes limited reabsorption by the renal tubule, (relatively inert pharmacologically).","src":"Pharmacology, p. 139"},
  {"s":"pharm","q":"Enumerate the adverse effects of mannitol.","a":"Extracellular volume expansion — it is rapidly distributed in the extracellular compartment and extracts water from cells, so before the diuresis there is volume expansion and hyponatremia · Pulmonary edema — the volume expansion can complicate heart failure and produce pulmonary edema · Headache, nausea and vomiting — recognised adverse effects · Dehydration and hypernatremia — excessive use without adequate water replacement causes severe dehydration, free water loss and hypernatremia · Hyperkalemia — as water is extracted from cells the intracellular potassium concentration rises, leading to cellular loss of potassium and hyperkalemia","page":139,"quote":"Adverse effects: 1- Extracellular volume expansion: rapidly distributed in the extracellular compartment and extracts water from cells.","src":"Pharmacology, p. 139"},
  {"s":"pharm","q":"Enumerate the therapeutic uses of osmotic diuretics.","a":"Cerebral edema and cerebral tumors — to reduce intracranial pressure · Glaucoma — in acute glaucoma and before eye surgery, to lower intraocular pressure · Increasing urine volume — to excrete water in preference to sodium when avid sodium retention limits the response to conventional agents, and to maintain urine flow and prevent anuria from large pigment loads as in hemolysis or rhabdomyolysis · Dialysis disequilibrium syndrome — mannitol shifts water back into the extracellular compartment and relieves the hypotension and CNS symptoms","page":140,"quote":"Therapeutic uses: 1) Cerebral edema and cerebral tumors: reduce the intracranial pressure.","src":"Pharmacology, p. 140"}
];

/* the written round joins the platform list */
WRITTEN.push.apply(WRITTEN, WRITTEN_PHARM);

/* The library: his college books, all by Sattar & Omar. */
const BOOKS = [
  {id:"physio", t:"Physiology · Sattar", s:"physio", f:"books/sttar-physiology.pdf", kb:1023, kind:"pdf", mark:"SATTAR", d:"The college physiology book."},
  {id:"histo", t:"Histology · Sattar & Omar", s:"histo", f:"books/histology-sattar-omar.pdf", kb:1293, kind:"pdf", mark:"SATTAR", d:"The college histology book."},
  {id:"anat", t:"Anatomy · Sattar", s:"anat", f:"books/anatomy-sattar.pdf", kb:973, kind:"pdf", mark:"SATTAR", d:"The college anatomy book."},
  {id:"micro", t:"Microbiology · Sattar & Omar", s:"micro", f:"books/microbiology-sattar-omar.pdf", kb:107, kind:"pdf", mark:"SATTAR", d:"The college microbiology book."},
  {id:"parasito", t:"Parasitology · Sattar & Omar", s:"parasito", f:"books/parasitology-sattar-omar.pdf", kb:458, kind:"pdf", mark:"SATTAR", d:"The college parasitology book."},
  {id:"biochem", t:"Biochemistry · Sattar & Omar", s:"biochem", f:"books/biochemistry-sattar-omar.pdf", kb:103, kind:"pdf", mark:"SATTAR", d:"The college biochemistry book."},
  {id:"pharm", t:"Pharmacology · Ellisy & Abulwafa · pp. 127-151", s:"pharm", f:"books/pharmacology-ellisy-abulwafa.pdf", kb:1173, kind:"pdf", mark:"pp. 127–151", d:"The diuretics chapter onwards - only pp. 127-151, not the whole book."}
];

/* Sections group the files of a subject the way the module is taught.
   Each section lists topic ids in source order; status is computed from the
   student's own answers, never stored separately.

   The subject screen shows one card per section: the lecture, its real page
   range, and how many questions it holds. Anatomy and pathology are one
   lecture each in his material, so they are one card each. */
const SEC = {
  anat: [
    {n:"Anatomy · slides 1–22", en:"Position, coverings, inside, relations, vessels, segments, ureter, bladder, development", ids:["anat1","anat2","anat3","anat4","anat5","anat6","anat7","anat8","anat9","anat10","anat11","anat12"]}
  ],
  histo: [
    {n:"Urinary system · Lecture 1 (pp. 22–29)", en:"Kidney, corpuscle, barrier, tubules, JGA", ids:["histo1","histo2","histo3","histo4","histo5","histo6","histo7","histo8","histo9"]},
    {n:"Urinary system · Lecture 2 (pp. 30–34)", en:"Loop, collecting tubules, ureter, bladder, urothelium", ids:["histo10","histo11","histo12"]}
  ],
  physio: [
    {n:"Renal Function and Filtration · pp. 35⁠–⁠48", en:"70 items · 61/61 concepts", ids:["physioPre"]},
    {n:"Tubular Transport · pp. 49⁠–⁠57", en:"65 items · 45/45 concepts", ids:["physioTT"]}
  ],
  patho: [
    {n:"Renal pathology · Foundations (pp. 2⁠–⁠4)", en:"Filtration barrier and deposit sites, the three microscopes, the five responses, focal versus diffuse, nephrotic versus nephritic", ids:["patho1","patho2","patho3","patho4","patho5"], q:["pathoF1"]},
    {n:"Renal pathology · Nephritic diseases (pp. 5⁠–⁠7)", en:"ADPGN (PSGN), IgA nephropathy, rapidly progressive GN and its three types", ids:["patho8","patho9","patho11","patho12","pathoL2"], q:["pathoN"]},
    {n:"Renal pathology · Mixed and nephrotic (pp. 8⁠–⁠9)", en:"MPGN types I and II, minimal change disease, FSGS, membranous glomerulopathy", ids:["patho6","patho7"], q:["pathoM"]},
    {n:"Renal pathology · Compare and systemic (pp. 10⁠–⁠11)", en:"MCD versus FSGS, diabetic nephropathy, lupus nephritis WHO classes", ids:["patho10"], q:["pathoS"]},
    {n:"Renal pathology · Lecture 3 (pp. 1⁠–⁠5)", en:"Lupus nephritis, chronic GN, acute tubular injury, pyelonephritis, pyonephrosis, hydronephrosis", ids:["pathoL3"], q:["pathoL3"]}
  ],
  micro: [
    {n:"Urinary tract infections · pp. 109–114", en:"The tract, the numbers, E. coli, the staphylococci, enterococci", ids:["microUTI"]},
    {n:"Proteus & Pseudomonas · pp. 114–119", en:"The organisms that come after the enterococci", ids:["microLate"]}
  ]
  ,
  biochem: [
    {n:"Renal stones · pp. 1⁠–⁠5", en:"Stone constituents, promoters and inhibitors, the stone-forming conditions", ids:["biochemStones"]}
  ],
  parasito: [
    {n:"الطفيليات البولية · pp. 1⁠–⁠5", en:"S. haematobium, W. bancrofti, T. vaginalis", ids:["parasitoUrinary"]}
  ],
  pharm: [
    {n:"Diuretics · pp. 128–140", en:"Loop, thiazide and thiazide-like, potassium-sparing, osmotic", ids:["pharmDiuretics"]}
  ]
};

/* past-year renal questions, 142 items from the nine Qena papers.
   The answer of every scored item is the one the past-year file gives, taken from his own books.
   Items the books do not settle, items flawed as printed, and written items sit in PAST_PARKED,
   out of scoring. */
const PAST_SCORED = [
  {id:"past-0",subj:"physio",tag:"FINAL 2026 · MCQ 11",paper:"FINAL 2026",year:"2026",q:"Which of the following structures are responsible mainly for reabsorption of water?",o:["Collecting tubules", "Proximal convoluted tubules", "Distal convoluted tubules", "Renal corpuscle."],a:1,e:"The proximal tubule takes back about 63 per cent of the filtered water, before any hormone is asked, which is why it is the main site of water reabsorption.",src:"Histology p.13 (PCT, 63 per cent); High-Yields p.16 (bulk reabsorption)"},
  {id:"past-1",subj:"physio",tag:"FINAL 2026 · MCQ 5",paper:"FINAL 2026",year:"2026",q:"About HCO3- buffer which is true:",o:["Mainly in DCT", "It's the most potent buffer.", "It occurs through direct absorption of filtered HCO3", "Each time H ions secreted HCO3 is absorbed"],a:3,e:"Every proton the tubule secretes into the lumen buys back one bicarbonate, because the cell rebuilds HCO3 from CO2 and water with carbonic anhydrase and never takes the ion back directly. C is false for that reason, and A is false because this happens in the proximal tubule, not the distal one.",src:"High-Yields p.20 (carbonic anhydrase)"},
  {id:"past-2",subj:"physio",tag:"FINAL 2026 · MCQ 7",paper:"FINAL 2026",year:"2026",q:"Micturition reflex:",o:["Its afferent fibers are in the vagus.", "A center in the 4th and 5th thoracic segment of the spinal cord.", "Its response includes relaxation of the internal sphincter", "Its response includes relaxation of the wall of the bladder"],a:2,e:"A is wrong because the afferents are in the pelvic nerve S2 to S4, not the vagus. B is wrong because the centre is sacral, not thoracic. D is wrong because the parasympathetic pelvic nerve contracts the bladder wall. What is left is the internal sphincter relaxing, which is what micturition needs.",src:"Anatomy p.21 (sphincters), p.23 (nerve supply)"},
  {id:"past-3",subj:"physio",tag:"FINAL 2026 · MCQ 8",paper:"FINAL 2026",year:"2026",q:"In the distal tubules, sodium reabsorption is increased directly by increasing which of the following?",o:["Sympathetic nerve stimulation of the kidney", "Atrial natriuretic hormone secretion.", "ADH secretion.", "Aldosterone secretion"],a:3,e:"Aldosterone acts on the principal cells and reabsorbs sodium there, and ADH only adds water permeability. ANP does the opposite, and sympathetic tone raises renin rather than tubular sodium transport.",src:"Tubular Transport p.11 §1.9 (hormone table), p.9 §1.6"},
  {id:"past-4",subj:"physio",tag:"FINAL 2026 · MCQ 9",paper:"FINAL 2026",year:"2026",q:"Regarding the medullary collecting duct, which of the following is wrong?",o:["It is highly permeable to water in presence of ADH", "H+ is secreted by secondary active transport", "Sodium is actively reabsorbed", "Urea is transported by facilitated diffusion"],a:1,e:"The books give hydrogen secretion in the collecting duct as primary active transport, through the H-ATPase of the intercalated cell. A, C and D are all listed for the medullary collecting duct.",src:"Tubular Transport p.9 §1.6 (intercalated cell)"},
  {id:"past-5",subj:"physio",tag:"FINAL 2023 · MCQ 1",paper:"FINAL 2023",year:"2023",q:"About justamedullary nephron, which is true:",o:["It represent 75%", "It presents in outer cortex", "It has a role in formation of urine", "It has a role in formation of concentrated urine"],a:3,e:"The juxtamedullary nephron is the one with the long loop, and its loop is what builds the medullary gradient that concentrated urine needs. It is not 75 per cent of the nephrons, and it sits near the medulla, not in the outer cortex.",src:"Histology p.8 (two kinds of nephron); Tubular Transport p.6 §1.4"},
  {id:"past-6",subj:"physio",tag:"FINAL 2023 · MCQ 10",paper:"FINAL 2023",year:"2023",q:"Which of the following decreases filtration from the glomeruli:",o:["An increase in filtration coefficient (K f).", "A mild constriction of the efferent arteriole.", "An increase in bowman's capsule pressure.", "An increase in renal blood flow."],a:2,e:"Raising Bowman's capsule hydrostatic pressure pushes back against filtration. A higher filtration coefficient or a mild efferent constriction would raise filtration instead.",src:"High-Yields p.14 (18 mmHg opposing)"},
  {id:"past-7",subj:"physio",tag:"FINAL 2023 · MCQ 11",paper:"FINAL 2023",year:"2023",q:"It's correct to say:",o:["Normal tubular load of glucose = 225 mg /min.", "Normal Tm for glucose 125 mg%.", "Tubular load of glucose at renal threshold = 325 mg /min", "Glucose actively reabsorption and coupled by Na+ reabsorption."],a:3,e:"Glucose is reabsorbed by secondary active transport coupled to sodium on SGLT2. The book's numbers are TmG 375 mg/min and a load of 125 mg/min at 1 mg/ml, so A, B and C are all wrong numbers.",src:"Tubular Transport p.3 §1.1 (load, Tm, threshold)"},
  {id:"past-8",subj:"physio",tag:"FINAL 2023 · MCQ 12",paper:"FINAL 2023",year:"2023",q:"Sodium reabsorption in PCT is:",o:["Primary active at basal border.", "By secondary active transport at basal border.", "By simple passive at luminal border.", "About 85% of the filtered amount"],a:0,e:"The one primary active transporter is the sodium-potassium ATPase on the basolateral border, and the sodium that comes back in at the luminal border is secondary active, not passive. The proximal tubule handles about 65 per cent of filtered sodium, not 85.",src:"High-Yields p.17 (Grandma's rule); Tubular Transport p.3 §1.1; Pharmacology p.1 (65 per cent)"},
  {id:"past-9",subj:"physio",tag:"FINAL 2023 · MCQ 13",paper:"FINAL 2023",year:"2023",q:"Normally, most of the filtered HCO3- is reabsorbed from:",o:["PCT.", "DCT.", "Cortical collecting ducts.", "Loop of Henle"],a:0,e:"Bicarbonate is reclaimed in the proximal tubule by the carbonic anhydrase route, CO2 plus water to carbonic acid to a proton and bicarbonate, and that is where the bulk of the filtered load comes back.",src:"High-Yields p.20 (acid-base part one)"},
  {id:"past-10",subj:"physio",tag:"FINAL 2023 · MCQ 15",paper:"FINAL 2023",year:"2023",q:"Micturition reflex:",o:["Its afferent fibers are in the vagus.", "A center in the 4th and 5th lumber segment of the spinal cord.", "Its response includes relaxation of the internal sphincter", "Its response includes relaxation of the wall of the bladder."],a:2,e:"The afferents are pelvic nerve S2 to S4, not vagus. The centre is sacral, not the fourth and fifth lumbar. The response contracts the bladder wall, so D is out, and what is left is relaxation of the internal sphincter.",src:"Anatomy p.21, p.23"},
  {id:"past-11",subj:"physio",tag:"FINAL 2023 · MCQ 16",paper:"FINAL 2023",year:"2023",q:"The greatest amount of hydrogen ion secreted by PCT is associated with:",o:["Excretion of potassium ion.", "Excretion of sodium ion.", "Reabsorption of calcium ion.", "Reabsorption of bicarbonate ion."],a:3,e:"The proton leaves on the sodium-hydrogen antiporter and each proton secreted reclaims one bicarbonate, so the greatest hydrogen secretion in the proximal tubule is tied to bicarbonate reabsorption, not to potassium or calcium.",src:"High-Yields p.20"},
  {id:"past-12",subj:"physio",tag:"FINAL 2023 · MCQ 18",paper:"FINAL 2023",year:"2023",q:"Tubular secretion of hydrogen ions is:",o:["Increased in renal failure.", "Increased by lowering plasma PCO2.", "Increased by hyperventilation.", "Increased by marked increase in Na+ reabsorption."],a:3,e:"More sodium reabsorbed means more sodium entering the cell on the antiporter, and each sodium in carries one proton out. Renal failure, a lower PCO2 and hyperventilation all go the other way.",src:"High-Yields p.20"},
  {id:"past-13",subj:"physio",tag:"FINAL 2023 · MCQ 19",paper:"FINAL 2023",year:"2023",q:"Primary active secretion of H+ occurs at:",o:["The PCT.", "Late DCT.", "Early DCT.", "Thick part of the ascending limb of loop of Henle."],a:1,e:"Primary active hydrogen secretion is the job of the intercalated cell, with its H-ATPase, in the late distal tubule and collecting duct. In the proximal tubule the proton leaves on the antiporter, which is secondary active.",src:"Tubular Transport p.9 §1.6 (intercalated cell, H-ATPase)"},
  {id:"past-14",subj:"physio",tag:"FINAL 2023 · MCQ 2",paper:"FINAL 2023",year:"2023",q:"Hydrostatic pressure in renal glomerular capillaries",o:["Is lower than pressure in efferent arterioles.", "Rises when afferent arterioles constrict.", "Is higher than in most capillaries.", "Falls by 10 per cent when arterial pressure falls by 20 per cent."],a:2,e:"The glomerular capillary sits between two arterioles, so its hydrostatic pressure stays high, 60 mmHg, higher than in most capillaries. Constricting the afferent arteriole lowers it, and a 20 per cent fall in arterial pressure does not drop it by only 10 per cent.",src:"High-Yields p.4 (capillary between two arterioles), p.14 (60 mmHg)"},
  {id:"past-15",subj:"physio",tag:"FINAL 2023 · MCQ 20",paper:"FINAL 2023",year:"2023",q:"Abnormal high levels of ADH may result in:",o:["Decrease in Na+ concentration in plasma.", "Secretion of concentrated urine.", "Increase in urine flow rate.", "Both a & b are correct."],a:3,e:"Both halves come from the same page: ADH adds water without electrolytes, which dilutes plasma sodium, and high ADH plus a hyperosmolar medulla gives concentrated urine. It cannot raise the flow rate, so C is out.",src:"High-Yields p.26 (ADH, free water); Tubular Transport p.10 to 11 §1.7 and 1.8"},
  {id:"past-16",subj:"physio",tag:"FINAL 2023 · MCQ 21",paper:"FINAL 2023",year:"2023",q:"About the principle cells which is wrong",o:["It's present in early DCT", "It's present in late DCT", "It reabsorbs sodium and secrete potassium under aldosterone.", "Potassium diffuse across the luminal membrane"],a:0,e:"The principal cell belongs to the late distal tubule and the collecting duct. It reabsorbs sodium and secretes potassium under aldosterone, and the potassium leaves down its gradient through the luminal membrane. The early distal tubule is the diluting segment, which is the wrong address.",src:"Tubular Transport p.9 §1.6; High-Yields p.24 to 25"},
  {id:"past-17",subj:"physio",tag:"FINAL 2023 · MCQ 22",paper:"FINAL 2023",year:"2023",q:"About the causes of medullary hyperosmotic which is false:",o:["Co-transport of sodium, potassium and chloride out of the thick ascending limb of HL", "Co-transport of sodium, potassium and chloride out of the collecting duct", "Active transport of NaCl from the collecting ducts", "Facilitated diffusion of urea from collecting ducts"],a:1,e:"The book ranks the causes of medullary hyperosmolarity: active sodium, potassium and chloride co-transport out of the thick ascending limb first, passive sodium chloride out of the thin ascending limb, active transport out of the collecting ducts, and facilitated urea diffusion from the inner medullary ducts. A co-transporter moving sodium, potassium and chloride out of the collecting duct is not one of them.",src:"Tubular Transport p.6 §1.4"},
  {id:"past-18",subj:"physio",tag:"FINAL 2023 · MCQ 23",paper:"FINAL 2023",year:"2023",q:"About Vasa recta which of the following is wrong:",o:["It's specialized U shape capillary", "It traps Solutes, and removes water from medulla", "maintenance medullary hyperosmolarity", "enhance medullary hyperosmolarity"],a:3,e:"The vasa recta maintains the gradient, it does not build it and it does not enhance it. It is a U-shaped capillary, it traps solute and carries water away, and that is maintenance, not creation.",src:"Tubular Transport p.7 §1.5, p.6 §1.4"},
  {id:"past-19",subj:"physio",tag:"FINAL 2023 · MCQ 3",paper:"FINAL 2023",year:"2023",q:"About the macula densa, which is wrong:",o:["It's effector arm of THE JUXTAGLOMERULAR APPARATUS (JGA)", "It's sensory arm of the juxtaglomerular apparatus", "It's part of DCT", "They sense decreased Na Cl."],a:0,e:"The macula densa is the sensory arm, part of the distal tubule, and it senses sodium chloride. The effector arm is the juxtaglomerular cell that releases renin, so calling the macula densa the effector is the wrong statement.",src:"Histology p.17 (three pieces of the JG apparatus)"},
  {id:"past-20",subj:"physio",tag:"FINAL 2023 · MCQ 4",paper:"FINAL 2023",year:"2023",q:"Tubuloglomerular feedback, which of the following is wrong:",o:["Decrease ABP leads to signals that cause VD of afferent arterioles", "Decrease ABP leads to increases renin", "Decrease ABP leads to VC of the efferent arterioles which increase glomerular pressure.", "Decrease ABP leads to increase sodium chloride concentration in distal tubules"],a:3,e:"When arterial pressure falls the glomerulus filters less, so less sodium chloride reaches the distal tubule, not more. The other three are the loop the books describe: afferent dilation, renin released, efferent constriction holding glomerular pressure up.",src:"Histology p.17 (reflex in order); Tubular Transport p.11 to 12 §1.9"},
  {id:"past-21",subj:"physio",tag:"FINAL 2023 · MCQ 5",paper:"FINAL 2023",year:"2023",q:"The cortical nephrons when compared to the juxtamedullary nephrons cortical nephrons have:",o:["Longer loops of Henle.", "Greater numbers.", "Vasa recta.", "Major role in urine concentration."],a:1,e:"Most nephrons are cortical, with a short loop that barely enters the medulla. Long loops, vasa recta and the concentrating job belong to the juxtamedullary ones.",src:"Histology p.8"},
  {id:"past-22",subj:"physio",tag:"FINAL 2023 · MCQ 6",paper:"FINAL 2023",year:"2023",q:"Renal blood flow:",o:["Is about 80% of the cardiac output.", "Is more in the medulla than in the cortex.", "There is about 1200 plasma /min", "Is more in the cortex than in the medulla."],a:3,e:"The kidney takes 20 to 25 per cent of cardiac output and most of that blood goes to the cortex; the medulla gets very little, which is why a large rise in medullary flow washes the gradient out.",src:"High-Yields p.9 (renal share of cardiac output); Tubular Transport p.7 §1.5"},
  {id:"past-23",subj:"physio",tag:"FINAL 2023 · MCQ 7",paper:"FINAL 2023",year:"2023",q:"Stimulation of sympathetic nerves causes:",o:["Increased renin secretion through of B1-", "Increased renal tubular sodium reabsorption via stimulation of B1-adrenoceptors.", "Increase RBF.", "Increased glucose urine level."],a:0,e:"The book's table gives the sympathetic effect as renin up when the tone is mild, and arteriolar constriction with a fall in GFR when it is severe. It does not name the receptor, and it does not put tubular sodium transport under sympathetic control.",src:"Tubular Transport p.12 §1.9 (sympathetic row)"},
  {id:"past-24",subj:"physio",tag:"FINAL 2023 · MCQ 8",paper:"FINAL 2023",year:"2023",q:"Concerning juxtaglomerular (JGA) apparatus which of the following is correct:",o:["It is located in the area of contact between afferent & efferent arteriole, and DCT.", "JG cells act as receptors for NaCl concentration.", "Macula densa cells secrete rennin.", "Its main function is to regulate glucose concentration in the plasma."],a:0,e:"The three pieces of the apparatus sit together at the vascular pole, where the afferent and efferent arterioles touch the distal tubule. The macula densa senses, the JG cells of the afferent arteriole release renin, so B and C are reversed or wrong, and glucose is not its business.",src:"Histology p.17"},
  {id:"past-25",subj:"physio",tag:"FINAL 2023 · MCQ 9",paper:"FINAL 2023",year:"2023",q:"Which of the following is correct about glomerular capillary hydrostatic pressure:",o:["Is increased with vasoconstriction of the afferent arteriole.", "Is on the average 80 mmHg.", "Is the force that help filtration.", "Is increased with sympathetic stimulation"],a:2,e:"The glomerular capillary hydrostatic pressure is the force that drives filtration, 60 mmHg of the net 10. It is not 80 mmHg, it falls when the afferent arteriole constricts, and sympathetic stimulation lowers it.",src:"High-Yields p.14"},
  {id:"past-26",subj:"physio",tag:"MIDTERM 2021 · MCQ 10",paper:"MIDTERM 2021",year:"2021",q:"H+ secretion increased in the following case:",o:["increasing PCO2 in extracellular fluid", "decreasing in concentration of H+ the extracellular fluid.", "low aldosterone", "Hyperkalamia"],a:0,e:"More carbon dioxide means more carbonic acid, and the tubule secretes the proton that comes off it. Low aldosterone and hyperkalaemia go the other way.",src:"High-Yields p.20"},
  {id:"past-27",subj:"physio",tag:"MIDTERM 2021 · MCQ 12",paper:"MIDTERM 2021",year:"2021",q:"In the distal tubules, sodium reabsorption is increased directly by increasing:",o:["Sympathetic nerve stimulation of the kidney.", "Atrial natriuretic hormone secretion.", "ADH secretion.", "Aldosterone secretion."],a:3,e:"Aldosterone reabsorbs sodium at the principal cells of the distal nephron. ADH only adds water permeability, ANP inhibits sodium reabsorption, and sympathetic tone works through renin.",src:"Tubular Transport p.11 §1.9"},
  {id:"past-28",subj:"physio",tag:"MIDTERM 2021 · MCQ 13",paper:"MIDTERM 2021",year:"2021",q:"Regarding the medullary collecting duct, all of the following are true EXCEPT:",o:["It is highly permeable to water in presence of ADH", "H+ is secreted by secondary active transport", "Sodium is actively reabsorbed", "Urea is transported by facilitated diffusion"],a:1,e:"Hydrogen in the collecting duct is secreted by primary active transport, the H-ATPase of the intercalated cell. The other three statements are all in the book for the medullary collecting duct.",src:"Tubular Transport p.9 §1.6"},
  {id:"past-29",subj:"physio",tag:"MIDTERM 2021 · MCQ 14",paper:"MIDTERM 2021",year:"2021",q:"The juxtaglomerular apparatus:",o:["Filter fluid from the glomerular cappillries.", "Reabsorbs sodium and chloride from the tubules.", "Contains macula densa.", "Collecting ducts."],a:2,e:"The juxtaglomerular apparatus contains the macula densa, together with the JG cells and the lacis cells. It does not filter, it does not reabsorb sodium and chloride, and it is not the collecting duct.",src:"Histology p.17"},
  {id:"past-30",subj:"physio",tag:"MIDTERM 2021 · MCQ 15",paper:"MIDTERM 2021",year:"2021",q:"About the Proximal convoluted tubules , all are true except :",o:["reabsorb most of Na+ ions in glomerular filtrate", "reabsorb most of Cl- ions in glomerular filtrate", "reabsorb most of K+ ions in glomerular filtrate", "contains JGCs which secrete renin"],a:3,e:"The proximal tubule has no juxtaglomerular cells in it. They are modified smooth muscle in the wall of the afferent arteriole, and the proximal tubule does reabsorb most of the filtered sodium, chloride and potassium.",src:"Histology p.17 (JG cells), p.13 (PCT reabsorption)"},
  {id:"past-31",subj:"physio",tag:"MIDTERM 2021 · MCQ 16",paper:"MIDTERM 2021",year:"2021",q:"About urea , all are true except :",o:["concentration rises in tubular fluid as the glomerular filtrate passes down the nephron.", "is actively secreted by the renal tubular cells", "concentration in the blood rises slightly after a high protein diet", "causes osmotic diuresis when its blood concentration is increased ."],a:1,e:"Urea is never actively secreted. It is filtered, it diffuses, and it is recycled between the medulla and the loop by facilitated diffusion, which is why its concentration climbs along the nephron and why a high protein diet raises it.",src:"Tubular Transport p.10 §1.7 (urea recycling); High-Yields p.6 (urea in the filtrate)"},
  {id:"past-32",subj:"physio",tag:"MIDTERM 2021 · MCQ 17",paper:"MIDTERM 2021",year:"2021",q:"Vasa recta:",o:["Is branch from afferent arterioles", "Is responsible for countercurrent multiplier", "Is responsible for increasing medullary osmolality", "Is responsible for maintaining medullary osmolality"],a:3,e:"The vasa recta maintains the medullary gradient by countercurrent exchange. It does not create it, and it is not a branch of the afferent arteriole: it comes off the efferent arteriole of the juxtamedullary nephrons.",src:"Tubular Transport p.7 §1.5; Histology p.18"},
  {id:"past-33",subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"H+ secretion increased in the following case:",o:["increasing PCO2 in extracellular fluid", "decreasing in concentration of H+ the extracellular fluid.", "low aldosterone", "Hyperkalemia"],a:0,e:"More carbon dioxide means more carbonic acid, and the tubule secretes the proton that comes off it. Low aldosterone and hyperkalaemia go the other way.",src:"High-Yields p.20"},
  {id:"past-34",subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"In the distal tubules, sodium reabsorption is increased directly by increasing:",o:["Sympathetic nerve stimulation of the kidney.", "Atrial natriuretic hormone secretion.", "ADH secretion.", "Aldosterone secretion."],a:3,e:"Aldosterone reabsorbs sodium at the principal cells of the distal nephron. ADH only adds water permeability, ANP inhibits sodium reabsorption, and sympathetic tone works through renin.",src:"Tubular Transport p.11 §1.9"},
  {id:"past-35",subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"Regarding the medullary collecting duct, all of the following are true EXCEPT:",o:["It is highly permeable to water in presence of ADH", "H+ is secreted by secondary active transport", "Sodium is actively reabsorbed", "Urea is transported by facilitated diffusion."],a:1,e:"Hydrogen in the collecting duct is secreted by primary active transport, the H-ATPase of the intercalated cell. The other three statements are all in the book for the medullary collecting duct.",src:"Tubular Transport p.9 §1.6"},
  {id:"past-36",subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"The juxtaglomerular apparatus:",o:["Filter fluid from the glomerular cappillries.", "Reabsorbs sodium and chloride from the tubules.", "Contains macula densa.", "Collecting ducts."],a:2,e:"The juxtaglomerular apparatus contains the macula densa, together with the JG cells and the lacis cells. It does not filter, it does not reabsorb sodium and chloride, and it is not the collecting duct.",src:"Histology p.17"},
  {id:"past-37",subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"About the proximal convoluted tubules , all are true EXCEPT :",o:["reabsorb most of Na+ ions in glomerular filtrate", "reabsorb most of Cl- ions in glomerular filtrate", "reabsorb most of K+ ions in glomerular filtrate", "contains JGCs which secrete renin"],a:3,e:"The proximal tubule has no juxtaglomerular cells in it. They are modified smooth muscle in the wall of the afferent arteriole, and the proximal tubule does reabsorb most of the filtered sodium, chloride and potassium.",src:"Histology p.17 (JG cells), p.13 (PCT reabsorption)"},
  {id:"past-38",subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"About urea, all are true EXCEPT:",o:["concentration rises in tubular fluid as the glomerular filtrate passes down the nephron.", "is actively secreted by the renal tubular cells", "concentration in the blood rises slightly after a high protein diet", "causes osmotic diuresis when its blood concentration is increased."],a:1,e:"Urea is never actively secreted. It is filtered, it diffuses, and it is recycled between the medulla and the loop by facilitated diffusion, which is why its concentration climbs along the nephron and why a high protein diet raises it.",src:"Tubular Transport p.10 §1.7 (urea recycling); High-Yields p.6 (urea in the filtrate)"},
  {id:"past-39",subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"Vasa recta:",o:["Is branch from afferent arterioles", "Is responsible for countercurrent multiplier", "Is responsible for increasing medullary osmolality", "Is responsible for maintaining medullary osmolality"],a:3,e:"The vasa recta maintains the medullary gradient by countercurrent exchange. It does not create it, and it is not a branch of the afferent arteriole: it comes off the efferent arteriole of the juxtamedullary nephrons.",src:"Tubular Transport p.7 §1.5; Histology p.18"},
  {id:"past-40",subj:"patho",tag:"FINAL 2025 · MCQ 2",paper:"FINAL 2025",year:"2025",q:"Not a manifestation of nephritic syndrome:",o:["Mild hypertension", "Haematuria", "Uremia.", "Hypercholesterolaemia"],a:3,e:"The books give the nephritic set as haematuria, hypertension, oliguria and uraemia, with lipids normal. Hyperlipidaemia and lipiduria belong to the nephrotic side, which is the whole point of the comparison page.",src:"Pathology reference p.9 (nephritic findings), p.11 to 12 (the comparison)"},
  {id:"past-41",subj:"patho",tag:"FINAL 2025 · MCQ 3",paper:"FINAL 2025",year:"2025",q:"Rapidly progressive glomerulonephritis (crescentic GN), the cresent is due to proliferation of:",o:["Glomerular parietal cells.", "Glomerular capillary.", "Glomerular mesangeal cells.", "Glomerular mesangeal matrix."],a:0,e:"The crescent is built by marked proliferation of the parietal epithelial cells of Bowman's capsule, with macrophages coming in to fill the space and compress the tuft.",src:"Pathology reference p.13 (crescent); Pathology lecture p.5"},
  {id:"past-42",subj:"patho",tag:"FINAL 2023 · MCQ 58",paper:"FINAL 2023",year:"2023",q:"Acute diffuse proliferative glomerulonephritis is NOT characterized by:",o:["Hypercellular glomeruli", "Infiltration of the glomeruli by polymorphs", "Mostly occur in children", "Epithelial crescents in the glomeruli"],a:3,e:"Epithelial crescents are not part of the acute diffuse proliferative picture, they are what it can progress to. Hypercellular glomeruli with neutrophils, and children as the usual age, are both in the book for this disease.",src:"Pathology reference p.12 to 13"},
  {id:"past-43",subj:"patho",tag:"FINAL 2023 · MCQ 59",paper:"FINAL 2023",year:"2023",q:"The most common cause of nephrotic syndrome in children is:",o:["Acute diffuse proliferative glomerulonephritis", "Membranous glomerulonephritis", "IgA nephropathy", "Minimal change glomerulonephritis"],a:3,e:"The books name minimal change disease as the nephrotic prototype, with a normal glomerulus on light microscopy and effacement of the foot processes. That it is the commonest cause in children is not stated in the books, but it is the only nephrotic disease they describe.",src:"Pathology reference p.22 Q23; Pathology lecture p.3"},
  {id:"past-44",subj:"patho",tag:"FINAL 2023 · MCQ 60",paper:"FINAL 2023",year:"2023",q:"The following is NOT a cause of nephrotic syndrome:",o:["Acute diffuse proliferative glomerulonephritis", "Membranous glomerulonephritis", "Membrano- proliferative glomerulonephritis", "Minimal change glomerulonephritis"],a:0,e:"Acute diffuse proliferative glomerulonephritis is the book's commonest cause of nephritic syndrome, not a nephrotic one. Membranous and membranoproliferative disease are on the nephrotic side of the comparison, and minimal change is the nephrotic prototype.",src:"Pathology reference p.11 to 12 (comparison), p.12 (ADPGN)"},
  {id:"past-45",subj:"patho",tag:"FINAL 2023 · MCQ 61",paper:"FINAL 2023",year:"2023",q:"The pathogenesis of glomerular diseases is:",o:["Immune mediated.", "Neoplastic condition.", "Hypertension related.", "Metabolic disease."],a:0,e:"The books open glomerular disease with the statement that most of it is immunologically mediated, through immune complex formation in the primary group.",src:"Pathology reference p.5; Pathology lecture p.1"},
  {id:"past-46",subj:"patho",tag:"FINAL 2023 · MCQ 64",paper:"FINAL 2023",year:"2023",q:"The following is a bacterial inflammation of the interstitial tissues of the renal pelvis, medulla and cortex:",o:["Pyelonephritis", "Glomerulonephritis", "Acute tubular necrosis", "Hydronephrosis"],a:0,e:"The micro book defines pyelonephritis as the kidney infection of the upper urinary tract, with flank pain and fever. The histological wording of the stem, a bacterial inflammation of the interstitium, is not in the books; the pathology books place tubulointerstitial disease in the tubules and medulla without naming pyelonephritis as its example. Caveat from the file: A, with the books behind it only clinically.",src:"Renal Microbiology p.1; Pathology reference p.6 (tubulointerstitial group)"},
  {id:"past-47",subj:"patho",tag:"MIDTERM 2021 · MCQ 34",paper:"MIDTERM 2021",year:"2021",q:"Acute Diffuse Proliferative Glomerulonephritis is characterized by except:",o:["Usually develops 1-4 wks. following infection of upper respiratory tract by group A β-haemolytic Streptococci.", "Present with nephrotic syndrome", "↑antistreptolysin o titer( ASOT)and↓ in serum complement level.", "Glomeruli are Swollen & hypercellular (proliferation of endothelial & mesangial cells and infiltration by"],a:1,e:"Acute diffuse proliferative glomerulonephritis is the book's commonest cause of the nephritic syndrome, so presenting with a nephrotic picture is the statement that does not fit. The hypercellular glomeruli with polymorphs, and the group A streptococcus after an upper respiratory infection, are both in the book.",src:"Pathology reference p.12 to 13"},
  {id:"past-48",subj:"patho",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"failure of the kidneys to develop to a normal size is called:",o:["Agenesis", "Hypoplasia", "Horse-shoe kidney", "Secondry contracted kidney"],a:1,e:"Renal hypoplasia is the small kidney in the book's list of congenital anomalies, as opposed to agenesis, where the kidney is not formed at all.",src:"Anatomy p.30"},
  {id:"past-49",subj:"patho",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",q:"The main lesion in minimal change glomerulonephritis is:",o:["Loss of foot processes of visceral epithelial cell", "Mesangeal proliferation", "Glomerular partial epithelial cell proliferation", "Sub epithelial electron dense deposit"],a:0,e:"The lesion of minimal change disease is effacement of the foot processes of the visceral epithelial cell, with a normal glomerulus on light microscopy. Mesangial proliferation and subepithelial deposits belong to other patterns.",src:"Pathology lecture p.3 (effacement, normal LM); Pathology reference p.22 Q23"},
  {id:"past-50",subj:"anat",tag:"MIDTERM 2021 · MCQ 7",paper:"MIDTERM 2021",year:"2021",q:"The following statements concerning the female urethra are correct except which?",o:["It opens immediately anterior to the vagina.", "It is about 4 cm long.", "At its midportion, it is surrounded by the smooth muscle of the external urethral sphincter.", "It pierces the urogenital diaphragm."],a:2,e:"The external urethral sphincter is skeletal muscle under voluntary control, so calling it smooth muscle at the midportion is the wrong statement. The book's female urethra is about 4 cm and opens anterior to the vaginal opening, which is why A and B are true.",src:"Anatomy p.21 (sphincters), p.26 (female urethra)"},
  {id:"past-51",subj:"anat",tag:"MIDTERM 2021 · MCQ 9",paper:"MIDTERM 2021",year:"2021",q:"Membranous part of male urethra develops from:",o:["Definitive urogenital sinus.", "Mesonepheric duct.", "Urachus.", "Vesicourethral canal."],a:3,e:"the prostatic and membranous urethra in the male, and that pelvic part is the vesicourethral canal. Option A, the definitive urogenital sinus, is the phallic part, and the book sends that one to the spongy urethra. The book never uses the words vesicourethral canal, but it is the same segment the table calls the pelvic part. Caveat from the file: D, and the book's table agrees once the names are matched. The pelvic part of the urogenital sinus gives",src:"Anatomy p.34 (urogenital sinus derivatives)"},
  {id:"past-52",subj:"histo",tag:"FINAL 2026 · MCQ 10",paper:"FINAL 2026",year:"2026",q:"Which cell type compromise the viscera layer of Bowmans capsule?",o:["Endothelial cells", "Juxtaglomerular cells", "Mesengial cell", "Podocytes"],a:3,e:"The visceral layer of Bowman's capsule is the podocytes, sitting on the glomerular capillaries, while the parietal layer is simple squamous. Endothelial cells and mesangial cells are inside the tuft.",src:"Histology p.9 (corpuscle and Bowman's capsule)"},
  {id:"past-53",subj:"histo",tag:"FINAL 2026 · MCQ 13",paper:"FINAL 2026",year:"2026",q:"The epithelial lining of the renal pelvis is...................",o:["simple cuboidal epithelium", "stratified squamous epithelium", "transitional epithelium", "pseudostratified columnar epithelium"],a:2,e:"Transitional epithelium, the urothelium, lines the renal pelvis and continues down the ureter and bladder without a break.",src:"Histology p.20 to 21; Anatomy p.7"},
  {id:"past-54",subj:"histo",tag:"FINAL 2025 · MCQ 13",paper:"FINAL 2025",year:"2025",q:"On examination of the section of the kidney by light microscope, which cell that has a brush border?",o:["Cells of PCT", "Cells of DCT", "Podocyte", "Principal cell of the collecting tubule."],a:0,e:"The brush border is the apical microvilli of the proximal tubule, and it is why its cytoplasm looks strongly acidophilic and its lumen edge fuzzy. The distal tubule has a clean lumen.",src:"Histology p.13"},
  {id:"past-55",subj:"histo",tag:"FINAL 2025 · MCQ 14",paper:"FINAL 2025",year:"2025",q:"....................is/ are ion transporting cell(s)",o:["Cells of DCT", "Cells of the parietal layer of Bowman capsule", "Extra mesengial cells", "intramesengial cells"],a:0,e:"The distal tubule reabsorbs sodium and potassium under aldosterone using a sodium-potassium pump, so it is the ion transporting cell on the list. The parietal layer is simple squamous, and the mesangial cells support and phagocytose.",src:"Histology p.15 (DCT function); p.12 (mesangial cells)"},
  {id:"past-56",subj:"histo",tag:"FINAL 2025 · MCQ 16",paper:"FINAL 2025",year:"2025",q:"................. epithelium lines the ureter.",o:["simple squamous", "transitional", "stratified squamous", "simple cuboidal"],a:1,e:"Transitional epithelium lines the ureter, folded so the lumen looks star-shaped on section.",src:"Histology p.20"},
  {id:"past-57",subj:"histo",tag:"FINAL 2023 · MCQ 43",paper:"FINAL 2023",year:"2023",q:"Characteristics of the distal convoluted tubule are:",o:["Cell borders are less distinct than in proximal tubules.", "Lined by tall cuboidal cells.", "Their walls appear to have more cells than those of proximal tubules of equal size.", "Have numerous mitochondria."],a:2,e:"The distal tubule cells are smaller and its lumen wider, so a cross-section of the same size shows more cells than a proximal one. Its borders are more distinct, not less, it is cubical rather than tall, and it has fewer mitochondria, not numerous ones.",src:"Histology p.15"},
  {id:"past-58",subj:"histo",tag:"FINAL 2023 · MCQ 44",paper:"FINAL 2023",year:"2023",q:"Macula densa is a part of:",o:["Semineferous tubule.", "Distal convoluted tubule.", "Proximal convoluted tubule.", "Loop of Henle."],a:1,e:"The macula densa is the patch of the distal convoluted tubule that touches the vascular pole, tall crowded cells with apical nuclei that read as a dark spot.",src:"Histology p.15"},
  {id:"past-59",subj:"histo",tag:"FINAL 2023 · MCQ 47",paper:"FINAL 2023",year:"2023",q:"Podocytes are:",o:["Visceral layer of Bowman's capsule", "Parietal layer of Bowman's capsule", "Juxtaglomerular cells", "Macula densa"],a:0,e:"Podocytes are the visceral layer of Bowman's capsule. The parietal layer is simple squamous, the juxtaglomerular cells sit in the afferent arteriole, and the macula densa is distal tubule.",src:"Histology p.9 to 10"},
  {id:"past-60",subj:"histo",tag:"FINAL 2023 · MCQ 50",paper:"FINAL 2023",year:"2023",q:"Filtration slit membranes close the spaces between",o:["The pedicles of podocytes", "The parietal and visceral layers of renal capsule", "The afferent arterioles and distal convoluted tubules", "The real pyramids"],a:0,e:"The filtration slits are the gaps between neighbouring pedicels, closed by the slit diaphragm, which is what nephrin builds.",src:"Histology p.10"},
  {id:"past-61",subj:"histo",tag:"FINAL 2023 · MCQ 51",paper:"FINAL 2023",year:"2023",q:"Which of the following structures is lined by simple squamous epithelium?",o:["The thin descending segment of loop of Henle", "PCT", "DCT", "The main collecting duct"],a:0,e:"The thin limbs of the loop are simple squamous; the thick parts are cubical. The proximal and distal tubules are cubical and the collecting duct columnar, so the thin descending segment is the only squamous option.",src:"Histology p.14"},
  {id:"past-62",subj:"histo",tag:"FINAL 2023 · MCQ 54",paper:"FINAL 2023",year:"2023",q:"Transitional epithelium lines all of the following EXCEPT the:",o:["renal pelvis.", "ureter.", "bladder.", "Bowman's capsule."],a:3,e:"Transitional epithelium lines the renal pelvis, the ureter and the bladder, and stops at the corpuscle. Bowman's capsule is simple squamous outside and podocytes inside.",src:"Histology p.9, p.20 to 21"},
];
const PAST_PARKED = [
  {subj:"physio",tag:"FINAL 2026 · ESSAY 2A",paper:"FINAL 2026",year:"2026",kind:"ESSAY",q:"Describe the following: a- Effect of epinephrine, Epinephrine and endothelin on GFR.",o:[],ans:"Both hormones constrict the renal arterioles, so renal blood flow and GFR fall.",why:"Constriction of the afferent arteriole cuts the blood entering the filter, so less pressure reaches the glomerular capillaries. Severe sympathetic tone does the same thing: the arterioles constrict and GFR falls.",src:"High-Yields p.14 (net filtration pressure); Tubular Transport p.12 §1.9",gap:"",note:"Endothelin is not named in any of the nine books. What the books give is the route: arteriolar constriction → less renal blood flow → lower GFR.",reason:"written"},
  {subj:"physio",tag:"FINAL 2026 · ESSAY 2B",paper:"FINAL 2026",year:"2026",kind:"ESSAY",q:"b- Steps of Na absorption in PCT.",o:[],ans:"The pump, then the gradient, then the passenger: 1 the basolateral Na/K ATPase pumps sodium out of the",why:"cell; 2 the fall in cell sodium makes luminal sodium run in downhill; 3 it comes in carrying passengers: glucose on SGLT2 and a proton out on NHE; 4 glucose leaves on GLUT2, and the peritubular capillary carries sodium and water away. Energy is spent once, at the blood border. Every gradient at the lumen side is paid for by that one pump, which is why the pump comes first in the answer.",src:"High-Yields p.17 to 19 (ch. 6)",gap:"",note:"",reason:"written"},
  {subj:"physio",tag:"FINAL 2026 · MCQ 6",paper:"FINAL 2026",year:"2026",kind:"MCQ",q:"Concerning Henle's loop which of the following is incorrect:",o:["The descending limb is permeable to water", "The medullary type acts as a counter current multiplier.", "The descending limb is impermeable to sodium.", "The thick part of the ascending limb is absorbed sodium chloride actively."],ans:"No option is incorrect, so the item has no answer as printed. The nearest to wrong is C.",why:"A, B and D match the books exactly. C says the descending limb is impermeable to sodium, and the tubular book calls it poorly permeable rather than impermeable, while the high-yields file says impermeable to salt. The same stem is printed again in the 2023 paper and is left unmarked there too.",src:"High-Yields p.21 to 22 (ch. 7); Tubular Transport p.4 §1.2, p.6 §1.4",gap:"",note:"The item is flawed as printed, so the file keeps it but does not pretend to an answer.",reason:"flawed"},
  {subj:"physio",tag:"FINAL 2025 · ESSAY 3",paper:"FINAL 2025",year:"2025",kind:"ESSAY",q:"Describe functions of late distal convoluted tubules. (4 marks)",o:[],ans:"Principal cells reabsorb sodium and secrete potassium under aldosterone; ADH makes the segment water-",why:"permeable through AQP-2; intercalated cells secrete hydrogen by H-ATPase and reabsorb bicarbonate and potassium. It is the start of the facultative water segment, so the final urine volume is decided here. The late distal tubule behaves like the collecting duct, which is why the lecture treats the two as one unit with two cell types.",src:"Tubular Transport p.9 §1.6, p.10 §1.7; High-Yields p.24 to 26",gap:"",note:"",reason:"written"},
  {subj:"physio",tag:"FINAL 2025 · ESSAY 4",paper:"FINAL 2025",year:"2025",kind:"ESSAY",q:"State four hormones affecting the function of renal tubules and their role. (4 marks)",o:[],ans:"Aldosterone (sodium in, potassium out at the principal cells), ADH (water permeability of the distal and",why:"collecting tubules), ANP (inhibits sodium and water reabsorption and renin), PTH (calcium up, phosphate down, magnesium up). Angiotensin II is the fifth if four are not enough: it is the strongest sodium retainer. Each hormone in the book's table maps to one segment and one ion, so answer them in that pairing.",src:"Tubular Transport p.11 to 12 §1.9",gap:"",note:"",reason:"written"},
  {subj:"physio",tag:"FINAL 2025 · ESSAY 5",paper:"FINAL 2025",year:"2025",kind:"ESSAY",q:"Define GFR and mention the forces affecting it. (4 marks)",o:[],ans:"GFR is the volume of plasma water filtered by both kidneys per minute, about 125 ml/min, and it is 20 per",why:"cent of the renal plasma flow. The forces are glomerular capillary hydrostatic pressure 60 mmHg pushing out, Bowman's oncotic 0, and Bowman's hydrostatic 18 with capillary oncotic 32 holding back, so the net is 10 mmHg. Bowman's oncotic is zero because no albumin is filtered, and that zero is the reason filtration works at all.",src:"High-Yields p.11 (GFR and FF), p.14 (the four forces)",gap:"",note:"",reason:"written"},
  {subj:"physio",tag:"MIDTERM 2024 · ITEM 10",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"Micturation and albunmin in urine",o:[],ans:"Key sheet answer: loss of the negativity of the basement membrane.",why:"Albumin is held back twice, by size and by charge. The basal lamina is negatively charged and albumin is negative too, so losing that charge lets albumin into the urine.",src:"High-Yields p.7 (three layers, charge); Histology p.11 (barrier)",gap:"",note:"Agrees with the books. FINAL 2023 · 30 MARCH 2023 · RRS-202",reason:"written"},
  {subj:"physio",tag:"MIDTERM 2024 · ITEM 4",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"which statement is incorrect",o:[],ans:"Key sheet answer: macula densa is the effector arm, so that is the statement to pick as incorrect.",why:"The books make the macula densa the sensor, the juxtaglomerular cells the ones that release renin, so the effector arm is the JG cells and the statement is wrong as the sheet says.",src:"Histology p.17 (JG apparatus)",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"physio",tag:"MIDTERM 2024 · ITEM 7",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"tubuloglomular feedback",o:[],ans:"Key sheet answer: vasodilation of the afferent arteriole.",why:"Widening the afferent arteriole lets more blood into the glomerulus and raises glomerular pressure, which is the correction the feedback loop makes when it wants filtration back up. The books reach the same end from the other side: low sodium sensed, renin out, angiotensin II constricting the efferent arteriole.",src:"Histology p.17 (the reflex, in order); High-Yields p.4",gap:"",note:"The books do not use the term tubuloglomerular feedback, and the sheet prints an answer with no stem, so this is the sheet's wording checked against the book's reflex.",reason:"written"},
  {subj:"physio",tag:"MIDTERM 2024 · ITEM 8",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"Concentrated urine",o:[],ans:"Key sheet answer: juxtamedullary nephrons.",why:"The loop of the juxtamedullary nephrons is the multiplier that builds the medullary gradient, and a long loop is what makes concentrated urine possible.",src:"Tubular Transport p.6 §1.4; Histology p.8 (long loop, concentrated urine)",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"physio",tag:"MIDTERM 2024 · ITEM 9",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"Incorrect about Hydrostatic capillary pressure",o:[],ans:"Key sheet answer: lower than in the efferent arteriole, so that is the statement to pick as incorrect.",why:"The glomerular capillary hydrostatic pressure is high, 60 mmHg, precisely because a capillary bed sits between two arterioles. It is higher than in most capillaries and it is not lower than the efferent arteriole.",src:"High-Yields p.4 (capillary between two arterioles), p.14 (60 mmHg)",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"physio",tag:"FINAL 2023 · MCQ 14",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Concerning Henle's loop which of the following is incorrect:",o:["The descending limb is permeable to water.", "The medullary type acts as a counter current multiplier.", "The descending limb is impermeable to sodium.", "The thick part of the ascending limb is absorbed sodium chloride actively."],ans:"No option is incorrect, so the item has no answer as printed. The nearest to wrong is C.",why:"This is the same stem as the 2026 paper and it fails the same way: water leaves the descending limb, salt leaves the ascending limb, the juxtamedullary loop is the multiplier, and the thick ascending limb transports sodium chloride actively.",src:"High-Yields p.21 to 22; Tubular Transport p.4 §1.2, p.6 §1.4",gap:"",note:"The item is flawed as printed. The only soft spot is that the tubular book calls the descending limb poorly permeable to sodium rather than impermeable.",reason:"flawed"},
  {subj:"physio",tag:"FINAL 2023 · MCQ 17",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"about hydrogen ions which is wrong:",o:["Secretion increases if plasma K level decreases.", "Secretion decreases if plasma K level increases.", "Secretion decreases if Na+ reabsorption decreases.", "Secretion increases with increases PCO2"],ans:"",why:"Two of the four are answered: hydrogen secretion falls when sodium reabsorption falls, because the two share the antiporter, and it rises when PCO2 rises. The potassium-hydrogen exchange in the first two options appears in none of the nine books, so which statement is wrong cannot be decided from them.",src:"High-Yields p.20 (NHE)",gap:"Missing: a section on potassium-hydrogen exchange in the distal nephron. Without it, A and B cannot be judged.",note:"",reason:"unsettled"},
  {subj:"physio",tag:"FINAL 2023 · MCQ 24",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Automatic bladder",o:["occurs with destruction of sensory nerve fibers", "Bladder wall contracts and sphincter relaxes without voluntary control", "can caused by injury to the sacral region", "can caused by interrupt inhibitory signals of brain stem"],ans:"",why:"The books give the bladder's nerve supply only: parasympathetic pelvic S2 to S4 contracts the muscle, sympathetic relaxes it, pudendal gives voluntary control of the external sphincter. Automatic bladder, and the lesion level that produces it, is not in any of the nine books. Of the options, B is the only one the nerve supply supports, since a bladder contracting and a sphincter relaxing with no voluntary control is exactly what the parasympathetic route does.",src:"Anatomy p.23",gap:"Missing: a section on disorders of micturition and the levels of the lesion. PRACTICAL 2023 · ANSWER SHEET · D15",note:"",reason:"unsettled"},
  {subj:"physio",tag:"PRAC TICAL 2023 · ITEM 18",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper. The books use creatinine as the waste that piles up when the glomerulus stops filtering, which is the uraemia of the nephritic picture. They do not run a clearance calculation anywhere, so the sheet's answer is supported as a marker of filtration, not as a measured clearance.",o:[],ans:"",why:"",src:"Pathology reference p.9 and p.11 (uraemia, urea and creatinine)",gap:"",note:"The sheet prints an answer with no stem. Missing: a section on clearance and how GFR is measured.",reason:"written"},
  {subj:"physio",tag:"MIDTERM 2021 · MCQ 11",paper:"MIDTERM 2021",year:"2021",kind:"MCQ",q:"About Higher control of micturition:",o:["Several centers located in the hypothalamus", "They keep the micturition reflex always excited", "They prevent micturition by continuous contraction of the internal urethral sphincter", "Strong facilitative and inhibitory centers in the brain stem, mainly in the pons"],ans:"",why:"The books stop at the spinal reflex and voluntary control through the pudendal nerve. Centres in the brain stem, and what they facilitate or inhibit, appear in none of the nine books.",src:"Anatomy p.23 (nerve supply)",gap:"",note:"The marked answer is D, which is the standard teaching, but the books cannot confirm it. Missing: a section on the higher control of micturition.",reason:"unsettled"},
  {subj:"physio",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",kind:"SECOND",q:"About Higher control of micturition:",o:["Several centers located in the hypothalamus", "They keep the micturition reflex always excited", "They prevent micturition by continuous contraction of the internal urethral sphincter", "Strong facilitative and inhibitory centers in the brain stem, mainly in the pons"],ans:"",why:"The books stop at the spinal reflex and voluntary control through the pudendal nerve. Centres in the brain stem, and what they facilitate or inhibit, appear in none of the nine books.",src:"Anatomy p.23 (nerve supply)",gap:"",note:"The marked answer is D, which is the standard teaching, but the books cannot confirm it. Missing: a section on the higher control of micturition.",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2026 · ESSAY 2",paper:"FINAL 2026",year:"2026",kind:"ESSAY",q:"Enumerate 4 types of renal diseases manifested by nephrotic syndrome.",o:[],ans:"One is settled: minimal change disease, the nephrotic prototype in the books, with a normal glomerulus",why:"on light microscopy and effacement of the foot processes on EM. The other three types the paper expects are not named anywhere in the nine books. The books teach nephrotic syndrome as a set of findings and a mechanism, then one disease that produces it, and stop. Membranous, membranoproliferative and focal segmental disease are not in them.",src:"Pathology reference p.7 to 8 (nephrotic findings), p.22 Q23; Pathology lecture p.3 (minimal change)",gap:"Missing: a section on the individual nephrotic diseases. Only one of the four can come from the books.",note:"",reason:"written"},
  {subj:"patho",tag:"FINAL 2026 · ESSAY 3",paper:"FINAL 2026",year:"2026",kind:"ESSAY",q:"Enumerate 2 types of renal cell carcinoma.",o:[],ans:"Not settled by the books",why:"Renal cell carcinoma is not mentioned in any of the nine books, so no subtype can be named from them.",src:"",gap:"Missing: the whole renal tumours section, including the subtypes of renal cell carcinoma.",note:"",reason:"written"},
  {subj:"patho",tag:"FINAL 2026 · MCQ 15",paper:"FINAL 2026",year:"2026",kind:"MCQ",q:"Risk factors for CaP stone formation include all the following except..........",o:["Acidic PH", "Alkaine OH", "Hypercalcemia", "hypocitraturia"],ans:"",why:"No book in the nine covers renal stones, so neither the risk factors nor the pH each stone needs is there.",src:"",gap:"Missing: a section on urinary calculi, their composition and the pH that favours each. FINAL 2025 · 13 MARCH 2025 · MODEL B",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 10",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"The most common type of renal cell carcinoma is:",o:["Clear cell type", "Papillary type", "Chromophobe cell type", "Sarcomatoid type"],ans:"",why:"Renal cell carcinoma and its histological subtypes are absent from the nine books.",src:"",gap:"Missing: renal tumours.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 20",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"Risk factors for CaP stone formation include all the following except..........",o:["Acidic PH", "Alkaine OH", "Hypercalcemia", "hypocitraturia"],ans:"",why:"No book in the nine covers renal stones, so neither the risk factors nor the pH each stone needs is there.",src:"",gap:"Missing: a section on urinary calculi, their composition and the pH that favours each. FINAL 2023 · 30 MARCH 2023 · RRS-202",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 4",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"The most common cause of nephrotic syndrome in children is:",o:["Membranous glomerulonephritis", "Minimal change glomerulonephritis", "Membranoproliferative glomerulonephritis", "Focal proliferative glomerulonephritis"],ans:"B, as the books' nephrotic prototype, though the books never rank it as the commonest in children.",why:"Minimal change disease is the nephrotic disease the books actually describe, with a normal glomerulus on light microscopy and foot process effacement on EM. That it is the commonest in children is not stated in any of the nine books.",src:"Pathology reference p.22 Q23; Pathology lecture p.3, p.6",gap:"",note:"The ranking by age is outside the books; the choice itself is the only nephrotic disease they name.",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 5",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"Diabetic nephropathey is not characterized by:",o:["Diffuse glomerulosclerosis", "Nodular glomerulosclerosis (Kimmel Steil-Wilson lesion)", "Thickening of the glomerular basement membrane and loss of foot processes", "Crescent formation"],ans:"",why:"Diabetic nephropathy appears once, as a named example of secondary glomerular disease. None of its lesions, and none of the options, is described anywhere in the nine books.",src:"Pathology reference p.5 (diabetes as a secondary cause)",gap:"Missing: the diabetic nephropathy section, including the nodular and diffuse patterns.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 6",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"Class V lupus nephritis shows:",o:["Mesangial proliferation.", "Focal proliferative GN", "Diffuse proliferative GN", "Membranous GN."],ans:"",why:"SLE is named as a cause of secondary glomerular disease, and nothing else. The class V pattern and the other classes are not in the books.",src:"Pathology reference p.5; Pathology lecture p.1",gap:"Missing: lupus nephritis and its classes.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 7",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"Anuria due to decrease in the glomerular filtrate, Blockage of the tubules by the necrotic cells, and complete reabsorption of the glomerular filtrate by the peritubular plexus is caused by:",o:["Toxic tubular necrosis.", "Ischemic tubular necrosis", "Obstruction by tumor", "Obstruction by stone"],ans:"",why:"Acute tubular necrosis is not in any of the nine books. Neither the toxic and ischaemic forms nor the mechanism of anuria the stem describes appears in them.",src:"",gap:"Missing: acute tubular injury, its causes and its effect on urine output.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 8",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"Renal calculi that occur in alkaline media:",o:["Calcium oxalate & phosphate stone", "Triple stones or struvite stones", "Urate & uric acid stone", "Xanthine stones"],ans:"",why:"No stone is described in the nine books, so which type forms in alkaline urine cannot be answered from them.",src:"",gap:"Missing: urinary calculi, including the infection stones that need an alkaline pH.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2025 · MCQ 9",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"Cystitis cystica is:",o:["Hyperplasic epithelium dips in the submucosa", "Hydropic degeneration in the central cells of Brunn's nest.", "Metaplasic changes in the central cells of Brunn's nest.", "Inflamatory cells in the center of Brunn's nest."],ans:"",why:"Cystitis cystica and Brunn's nests appear nowhere in the nine books. The micro book covers cystitis as a clinical infection and stops at the symptoms.",src:"Renal Microbiology p.1 (cystitis symptoms)",gap:"Missing: the pathology of chronic cystitis, including the Brunn's nest lesions.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 57",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Adult polycystic kidney is characterized by all EXCEPT:",o:["Inherited as an autosomal recessive trait", "Commonly leads to renal failure", "Bilateral", "Shows multiple cysts filled with serous or hemorrhagic fluid"],ans:"The copy's mark on D disagrees with the book, and the real answer cannot be settled from the books.",why:"The one line the books give on polycystic kidney is that it contains fluid-filled cysts, which makes D a true statement about the disease and therefore a bad choice for the exception. What the exception actually needs is the inheritance pattern, and no book in the nine states one.",src:"Anatomy p.30 (polycystic kidney, fluid-filled cysts)",gap:"",note:"The marked D is contradicted by the book. Missing: the inheritance of adult polycystic kidney disease.",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 62",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Which type of glomerulonephritis occur in Henoch-Schonlein purpura?",o:["Acute diffuse proliferative glomerulonephritis", "IgA nephropathy", "Membranous glomerulonephritis", "Minimal change glomerulonephritis"],ans:"",why:"Henoch-Schonlein purpura and IgA nephropathy are not mentioned in any of the nine books.",src:"",gap:"Missing: the nephropathies of systemic vasculitis and IgA disease.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 63",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Multiple small foci of necrosis of renal tissue could be seen in",o:["Acute pyelonephritis", "Chronic pyelonephritis", "Acute tubular injury", "Hydronephrosis"],ans:"",why:"Acute tubular injury and the foci of necrosis the stem describes are not in the nine books.",src:"",gap:"Missing: acute tubular injury and its histology.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 65",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Analgesic nephropathy is characterized by:",o:["RBCs cast in renal tubular lumen", "Dense stromal infiltration by neutrophils", "Coagulative necrosis of renal papillae", "Generalized edema"],ans:"",why:"Analgesic nephropathy and papillary necrosis are not in any of the nine books.",src:"",gap:"Missing: analgesic nephropathy and the pathology of the papilla.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 66",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Dilation of the renal pelvis and calyces associated with progressive atrophy of the kidney due to obstruction to the outflow of urine is called:",o:["Hydronephrosis", "Pyonephrosis", "Cystitis", "phimosis"],ans:"",why:"Hydronephrosis is not described in any of the nine books, although the anatomy book gives the pelvis and calyces the stem is talking about.",src:"Anatomy p.7 (calyces and pelvis)",gap:"Missing: hydronephrosis and the effect of obstruction on the kidney.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 67",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"All of the following are features of oxalate stones except:",o:["The commonest kidney stones.", "Form in alkaline medium.", "Often seen renal pelvis and calyces.", "Often multiple."],ans:"",why:"No stone and no crystal is described in the nine books, so the features of an oxalate stone cannot be checked.",src:"",gap:"Missing: urinary calculi.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 68",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"The following type of renal stones usually has a staghorn appearance:",o:["Oxalate stones", "Urate stones", "Phosphate stones", "Cystine stones"],ans:"",why:"The staghorn stone is not in the nine books, and none of the four stone types is described.",src:"",gap:"Missing: urinary calculi and their shapes.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 69",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"The most common histological subtype of renal cell carcinoma is:",o:["Clear cell renal cell carcinoma.", "Papillary renal cell carcinoma.", "Chromophobe renal cell carcinoma.", "Wilm's tumor."],ans:"",why:"Renal cell carcinoma and its subtypes are absent from all nine books.",src:"",gap:"Missing: renal tumours.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 70",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Histologic features of renal cell carcinoma include all EXCEPT:",o:["It may show papillary formations", "The cells have clear or granular cytoplasm", "The cells contain mucin", "The cell may show sareomatoid appearance"],ans:"",why:"No histological feature of renal cell carcinoma is described anywhere in the nine books, so the exception cannot be identified from them.",src:"",gap:"Missing: renal tumours.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 71",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Wilms tumor is:",o:["Renal cell carcinoma.", "Nephroblastoma.", "Sarcomatoid RCC.", "Chromophobe RCC."],ans:"",why:"Wilms tumour and nephroblastoma are not mentioned in any of the nine books.",src:"",gap:"Missing: paediatric renal tumours.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 72",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"The blastomatous tissue in Wilm's tumor consists of:",o:["Spindle-shaped cells", "Small primitive cells", "Small muscle cells", "Neuroendocrine cells"],ans:"",why:"The blastemal component of Wilms tumour is not described in any of the nine books.",src:"",gap:"Missing: paediatric renal tumours.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 73",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"The most prognostic factor in bladder carcinoma is:",o:["The patient's age", "The tumor size", "The depth of tumor invasion", "The histologic type"],ans:"",why:"Carcinoma of the bladder and its prognostic factors are not in the nine books; the bladder is covered as anatomy and histology only.",src:"Anatomy p.17 to 23; Histology p.21",gap:"Missing: bladder tumours.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"FINAL 2023 · MCQ 74",paper:"FINAL 2023",year:"2023",kind:"MCQ",q:"Cystitis glandularis which occur in urinary bladder in bilharziasis may predispose to:",o:["Squamous cell carcinoma", "Transitional cell carcinoma", "Adenocarcinoma of the urinary bladder", "Wilm's tumor"],ans:"",why:"Bilharziasis of the bladder and cystitis glandularis appear nowhere in the nine books.",src:"",gap:"Missing: schistosomal cystitis and its sequelae.",note:"",reason:"unsettled"},
  {subj:"patho",tag:"MIDTERM 2021 · MCQ 35",paper:"MIDTERM 2021",year:"2021",kind:"MCQ",q:"The most common type of renal cell carcinoma is:",o:["Clear cell type.", "Papillary type.", "Chromophobe cell type.", "Sarcomatoid type."],ans:"",why:"Renal cell carcinoma is not in the nine books.",src:"",gap:"Missing: renal tumours.",note:"",reason:"unsettled"},
  {subj:"anat",tag:"FINAL 2026 · MENTION 1",paper:"FINAL 2026",year:"2026",kind:"MENTION",q:"Three derivatives of ureteric bud",o:[],ans:"The collecting system: renal pelvis, major and minor calyces, and the collecting ducts, with the ureter as",why:"the fourth. The ureteric bud is the outgrowth that becomes everything urine drains through, while the excretory part comes from the metanephric blastema.",src:"Anatomy p.28 (three kidney systems table)",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2026 · MENTION 2",paper:"FINAL 2026",year:"2026",kind:"MENTION",q:"Two structures which are related to anterior surface of night kidney",o:[],ans:"Liver and duodenum, with the right colic flexure and the suprarenal gland as the other two on the book's",why:"list. The right kidney is the lower one, and the liver sits on it, which is the whole reason for the difference from the left side.",src:"Anatomy p.8 (anterior relations)",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2025 · ESSAY 1A",paper:"FINAL 2025",year:"2025",kind:"ESSAY",q:"Enumerate a) Sites of ureteric constrictions (3 marks)",o:[],ans:"Three: the ureteropelvic junction about 5 cm from the renal hilum, the pelvic brim where it crosses the",why:"common iliac artery, and the ureterovesical junction where it enters the bladder. These are the narrowest points, which is why stones lodge there and why the pain is colic.",src:"Anatomy p.16 (ureteric constrictions, renal colic)",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2025 · ESSAY 1B",paper:"FINAL 2025",year:"2025",kind:"ESSAY",q:"b) Derivatives of ureteric bud (2 marks)",o:[],ans:"The collecting system: renal pelvis, major calyces, minor calyces and collecting ducts, plus the ureter itself.",why:"The excretory part comes from the metanephric blastema, not the bud. Same source as the other side of this question: the bud makes everything urine drains through, so name the parts from the papilla outward.",src:"Anatomy p.28",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2025 · ESSAY 2",paper:"FINAL 2025",year:"2025",kind:"ESSAY",q:"illustrate the anterior relation of the right kidney (4 marks)",o:[],ans:"Suprarenal gland, right colic flexure, liver and duodenum.",why:"Four structures on the right, and the left side swaps the liver and duodenum for spleen, stomach, pancreas and jejunum. A BSource Q A R E· Anatomy ENO p.8 52 FINAL 2023 · 30 MARCH 2023 · RRS-202",src:"",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2023 · COMPLETE 4",paper:"FINAL 2023",year:"2023",kind:"COMPLETE",q:"Derivatives of the mesonephric duct in male includes...... and ......",o:[],ans:"Epididymis, vas deferens, seminal vesicles and the ejaculatory duct. The same duct gives the ureteric bud,",why:"and it regresses in the female. One duct, four male derivatives, and the same duct is where the ureteric bud comes from in both sexes.",src:"Anatomy p.28",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2023 · COMPLETE 5",paper:"FINAL 2023",year:"2023",kind:"COMPLETE",q:"The definitive kidney develop from two sources .....&......",o:[],ans:"The ureteric bud and the metanephric blastema. The bud becomes the collecting system and the blastema",why:"becomes the excretory part. Two sources and two products: the bud for the collecting system, the blastema for the nephrons. Neither one alone makes a kidney.",src:"Anatomy p.28",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2023 · COMPLETE 6",paper:"FINAL 2023",year:"2023",kind:"COMPLETE",q:"The apex of the urinary bladder is attached to the umbilicus by ...........",o:[],ans:"The median umbilical ligament, the remnant of the urachus.",why:"It runs from the apex of the bladder up to the umbilicus, and it is single and midline, unlike the paired medial umbilical ligaments from the umbilical arteries.",src:"Anatomy p.19, p.34",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2023 · ESSAY 3A",paper:"FINAL 2023",year:"2023",kind:"ESSAY",q:"Illustrate with a diagram the anterior relations of each of the right and left kidney. (2 marks)",o:[],ans:"Right kidney, from above down: suprarenal gland, right colic flexure, liver, duodenum. Left kidney:",why:"suprarenal gland, left colic flexure, spleen, stomach, pancreas, jejunum. Draw the two columns side by side and the shared first two carry the marks. Two lists, one shared head: the suprarenal gland and the colic flexure come first on both sides, then the right and left differ.",src:"Anatomy p.8",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"FINAL 2023 · ESSAY 3B",paper:"FINAL 2023",year:"2023",kind:"ESSAY",q:"Briefly illustrate the congenital anomalies of the ureter. (1.5 marks)",o:[],ans:"Duplicated ureter, ureteropelvic junction obstruction, ureterovesical junction obstruction or ureterocele,",why:"vesicoureteral reflux and megaureter. Every one of them is a plumbing fault at a junction, which is why reflux and obstruction sit at the two ends.",src:"Anatomy p.31",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"PRAC TICAL 2023 · ITEM 11",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: detrusor muscle.",why:"The muscularis of the bladder is the detrusor, bundles running in several directions so the bladder squeezes from every side at once.",src:"Anatomy p.21; Histology p.21",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"anat",tag:"PRAC TICAL 2023 · ITEM 5",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: renal fascia.",why:"The renal fascia, Gerota's fascia, is the fibrous layer that encloses the kidney and the suprarenal gland, and it is one of the three layers that hold the kidney in position.",src:"Anatomy p.6 (coverings)",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"anat",tag:"PRAC TICAL 2023 · ITEM 6",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: renal column.",why:"The renal column is cortical tissue that dips between two pyramids, so on a section it reads as cortex inside the medulla.",src:"Anatomy p.7 (internal structure)",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"anat",tag:"MIDTERM 2021 · MCQ 6",paper:"MIDTERM 2021",year:"2021",kind:"MCQ",q:"Lymphatic drainage from the kidneys is to which one of the following group of lymph nodes",o:["celiac.", "superior mesenteric.", "inferior mesenteric.", "Lateral aortic."],ans:"",why:"The books give the arterial supply and the venous drainage of the kidney and stop there; no lymph node group is named anywhere in the nine. The lateral aortic nodes are the standard answer, but they are not in these books.",src:"Anatomy p.10 (blood supply and lymphatics)",gap:"Missing: the lymphatic drainage of the kidney, and the node groups it reaches.",note:"",reason:"unsettled"},
  {subj:"anat",tag:"MIDTERM 2021 · MCQ 8",paper:"MIDTERM 2021",year:"2021",kind:"MCQ",q:"During kidney development, failure of connection between the collecting & excretory parts of the kidneys leads to:",o:["Horse-shoe kidney.", "Renal hypoplasia.", "Polycystic kidney.", "Persistent foetal lobulation."],ans:"",why:"The books list the congenital anomalies of the kidney by name only, and the only mechanism they give is that the horseshoe kidney is a fusion, usually at the lower poles. Failure of connection between the collecting and excretory parts is not described, so the marked answer A cannot be checked against them.",src:"Anatomy p.30 (anomalies listed); Pathology lecture p.6 (horseshoe kidney, fusion at the lower poles)",gap:"",note:"The marked answer is A, which is a fusion anomaly in the books, not a failure of connection. Missing: the embryology of renal anomalies with their mechanisms.",reason:"unsettled"},
  {subj:"anat",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",kind:"SECOND",q:"Ureter extends from kidney to open into urinary bladder, its length is......cm and has.... Constrictions.",o:[],ans:"25 to 30 cm long, with three constrictions.",why:"The three are the ureteropelvic junction, the pelvic brim and the ureterovesical junction.",src:"Anatomy p.12 (length), p.16 (constrictions) bladder')",gap:"",note:"",reason:"written"},
  {subj:"anat",tag:"MIDTERM 2021 · SECOND SIT",paper:"MIDTERM 2021",year:"2021",kind:"SECOND",q:"The gland on the apex of the kidney is ....... (half mark each space)",o:[],ans:"The suprarenal gland, sitting on the broad upper pole.",why:"Anatomy p.5 (upper pole contacts the suprarenal gland)",src:"The student's handwriting on the copy reads supra renal gland, and the book agrees. Histology 18 ITEMS",gap:"",note:"",reason:"written"},
  {subj:"histo",tag:"FINAL 2026 · MCQ 12",paper:"FINAL 2026",year:"2026",kind:"MCQ",q:"Simple cuboidal epithelium lines ......................",o:["glomerulus", "proximal convoluted tubules", "Distal convoluted tubules", "visceral layer of bowman's capsules"],ans:"B, with C also true in the book, so the item is ambiguous as printed.",why:"The book gives simple cubical cells to the proximal tubule and to the distal tubule both. The glomerulus is not lined by cuboidal cells and the visceral layer is podocytes, so the choice is between two true options; B is the one the book describes first and in most detail.",src:"Histology p.13 (PCT), p.15 (DCT)",gap:"",note:"Two options are true, so the item cannot be answered cleanly. B is the usual answer.",reason:"flawed"},
  {subj:"histo",tag:"FINAL 2026 · MCQ 14",paper:"FINAL 2026",year:"2026",kind:"MCQ",q:"Uric acid crystals are..................in shape",o:["Rectangular prism", "diamond", "envelope", "hexagonal"],ans:"",why:"None of the nine books describes urine crystals or their shapes. Uric acid crystals are not named anywhere in them.",src:"",gap:"Missing: a section on urinary sediment and crystal morphology. The whole item rests on material the books do not contain. FINAL 2025 · 13 MARCH 2025 · MODEL B",note:"",reason:"unsettled"},
  {subj:"histo",tag:"FINAL 2025 · MCQ 19",paper:"FINAL 2025",year:"2025",kind:"MCQ",q:"Uric acid crystals are................in shape",o:["Rectangular prism", "diamond", "envelope", "hexagonal"],ans:"",why:"None of the nine books describes urine crystals or their shapes. Uric acid crystals are not named anywhere in them.",src:"",gap:"Missing: a section on urinary sediment and crystal morphology. The whole item rests on material the books do not contain. FINAL 2023 · 30 MARCH 2023 · RRS-202",note:"",reason:"unsettled"},
  {subj:"histo",tag:"PRAC TICAL 2023 · ITEM 12",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: Bowman's capsule.",why:"The corpuscle is the round structure with a clear space ringed by flat cells on one side and a tuft of capillaries on the other, and the space is Bowman's space.",src:"Histology p.9",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"histo",tag:"PRAC TICAL 2023 · ITEM 13",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: transitional epithelium.",why:"It is the urothelium, and its surface cells are the umbrella cells with plaques and tight junctions that stop urine leaking back.",src:"Histology p.21",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"histo",tag:"PRAC TICAL 2023 · ITEM 16",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: urinary bladder.",why:"The bladder is transitional epithelium over a thick detrusor running in several directions, folded when empty and smooth when full.",src:"Histology p.21",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"histo",tag:"MIDTERM 2021 · MCQ 30",paper:"MIDTERM 2021",year:"2021",kind:"MCQ",q:"The microscopic appearance of calcium oxalate crystals resemble:",o:["Coffin-Lid.", "Envelope.", "Hexagon.", "Barrel."],ans:"",why:"No book in the nine describes calcium oxalate crystals or their shape. Coffin lid, envelope, hexagon and barrel are all sediment terms the books never use.",src:"",gap:"Missing: a section on urinary crystals. Nothing in the books decides between the four options. Microbiology 6 ITEMS FINAL 2026 · 1 FEBRUARY 2026 · MODEL A",note:"",reason:"unsettled"},
  {subj:"micro",tag:"FINAL 2026 · ESSA Y",paper:"FINAL 2026",year:"2026",kind:"ESSA",q:"Define Sterile pyuria and enumerate three causes (2 marks)",o:[],ans:"Sterile pyuria is pus in the urine with no bacterial growth on ordinary media. Three causes: renal",why:"tuberculosis, antibiotics the patient is already taking that suppress growth, and organisms that do not grow on ordinary media, such as anaerobes, mycoplasma, ureaplasma, chlamydia or viruses. The definition carries its own explanation: the pus is there, the growth is not, because the organism needs a medium the routine culture does not provide.",src:"Renal Microbiology p.3 (sterile pyuria)",gap:"",note:"",reason:"written"},
  {subj:"micro",tag:"FINAL 2025 · ESSAY 2B",paper:"FINAL 2025",year:"2025",kind:"ESSAY",q:"Laboratory Diagnosis of a suspected case of urinary tract infection caused by Enterococci (3 marks)",o:[],ans:"Gram-positive cocci in pairs or short chains; growth between 10 and 45 degrees; pink lactose-fermenting",why:"colonies on MacConkey; no haemolysis on blood agar; bile esculin positive with black colonies; growth in 6.5 per cent sodium chloride; then an antibiotic sensitivity test, with a bile esculin medium containing vancomycin to screen for VRE. The two tests that name the organism rather than describe it are bile esculin and the salt tolerance, so lead with those.",src:"Renal Microbiology p.5 (enterococci, diagnosis)",gap:"",note:"",reason:"written"},
  {subj:"micro",tag:"FINAL 2023 · DISCUSS 3",paper:"FINAL 2023",year:"2023",kind:"DISCUSS",q:"Three causes of Sterile pyuria",o:[],ans:"Renal tuberculosis, antibiotics already in use, and organisms that will not grow on ordinary media:",why:"anaerobes, mycoplasma, ureaplasma, chlamydia and viruses. Same page as the definition of sterile pyuria, so answer the two questions together.",src:"Renal Microbiology p.3",gap:"",note:"",reason:"written"},
  {subj:"micro",tag:"FINAL 2023 · REASON 4",paper:"FINAL 2023",year:"2023",kind:"REASON",q:"Proteus and some strains of klebsiella are implicated in stone formation in urinary tract",o:[],ans:"The mechanism the book gives is urease: the enzyme turns urea into ammonia, the ammonia raises the",why:"urine pH and makes it alkaline, alkaline urine lowers the solubility of calcium, calcium deposits and stones form. That is the whole reason Proteus is the stone-forming organism, and it also explains the fever and shock from endotoxin when the infection climbs.",src:"Renal Microbiology p.6 (stone formation and pathogenesis)",gap:"",note:"Klebsiella is only listed among the causative organisms in the book, so its half of the statement is not explained there.",reason:"written"},
  {subj:"micro",tag:"PRAC TICAL 2023 · ITEM 20",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: 10 to the fifth and 10 to the sixth organisms per ml.",why:"The book's threshold is 100,000 organisms per ml, which is 10 to the fifth, and anything at or above it is significant bacteriuria. The 10 to the sixth half is not in the book, which stops at the threshold and at 10,000 being contamination unless a single Gram-positive organism is grown.",src:"Renal Microbiology p.1 to 2 (bacterial count, the numbers)",gap:"",note:"The upper figure in the sheet's answer is not in the books.",reason:"written"},
  {subj:"micro",tag:"PRAC TICAL 2023 · ITEM 22",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper.",o:[],ans:"Key sheet answer: more than 10 pus cells.",why:"Pyuria is more than 10 pus cells per high power field, and it usually travels with bacteriuria.",src:"Renal Microbiology p.1",gap:"",note:"Agrees with the books. Pharmacology 7 ITEMS MIDTERM 2024 · ANSWER SHEET · DOF3A 16",reason:"written"},
  {subj:"pharm",tag:"MIDTERM 2024 · ITEM 6",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"Thiazide and Furosemid antagonist at The two classes pull calcium in opposite directions, which is the cleanest line between them: loop diuretics lower serum calcium and cause calciuric stones, thiazides raise calcium reabsorption and are used in idiopathic hypercalciuria.",o:[],ans:"",why:"",src:"Pharmacology p.7 (thiazides and calcium), p.4 (loop and calcium), p.11 (head to head)",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"pharm",tag:"MIDTERM 2024 · ITEM 7",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"Gynecomastia and impotence are side effects of Spironolactone blocks androgen receptors, so the male gets gynecomastia and impotence and the female gets menstrual irregularity. Eplerenone is the analog with far less of this.",o:[],ans:"",why:"",src:"Pharmacology p.12 to 14",gap:"",note:"Agrees with the books.",reason:"written"},
  {subj:"pharm",tag:"MIDTERM 2024 · ITEM 8",paper:"MIDTERM 2024",year:"2024",kind:"ITEM",q:"All are true according to function except",o:[],ans:"Key sheet answer: thiazide for hypertension with renal dysfunction, as the untrue statement.",why:"The book says thiazides are not useful in hypertensive patients with renal dysfunction, and they fail below a GFR of 30 to 40 ml/min except metolazone and indapamide.",src:"Pharmacology p.7 to 8",gap:"",note:"Agrees with the books. FINAL 2023 · 30 MARCH 2023 · RRS-202",reason:"written"},
  {subj:"pharm",tag:"FINAL 2023 · ESSAY 1D",paper:"FINAL 2023",year:"2023",kind:"ESSAY",q:"Adverse effects of loop diuretics. (2.5 marks)",o:[],ans:"The book's list: low sodium, potassium, calcium and magnesium, with high glucose, lipids and uric acid;",why:"hypokalemia with arrhythmias, hyponatremia and volume depletion, metabolic alkalosis, hypocalcemia and calciuric stones, hypomagnesemia, hyperglycemia, hyperlipidemia, hyperuricemia and gout, ototoxicity worst with ethacrynic acid and rapid intravenous use, nephrotoxicity with cephalosporins and aminoglycosides, teratogenicity, and allergic reactions in all but ethacrynic acid. Answer it as the one-line pattern first, down sodium, potassium, calcium and magnesium, up glucose, lipids and uric acid, then the named toxicities.",src:"Pharmacology p.4 to 5 (side effects)",gap:"",note:"",reason:"written"},
  {subj:"pharm",tag:"PRAC TICAL 2023 · ITEM 1",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper. Spironolactone is the aldosterone antagonist of the chapter, the drug of choice in Conn's syndrome and in secondary hyperaldosteronism.",o:[],ans:"",why:"",src:"Pharmacology p.12 to 13",gap:"",note:"The sheet prints an answer with no stem, and it matches the book.",reason:"written"},
  {subj:"pharm",tag:"PRAC TICAL 2023 · ITEM 2",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper. Same drug, same reason: the competitive antagonist at the mineralocorticoid receptor, retaining potassium and hydrogen.",o:[],ans:"",why:"",src:"Pharmacology p.12",gap:"",note:"",reason:"written"},
  {subj:"pharm",tag:"PRAC TICAL 2023 · ITEM 3",paper:"PRAC TICAL 2023",year:"2023",kind:"ITEM",q:"No question text printed in the paper. Hydrochlorothiazide is one of the two thiazides in the chapter, acting on the sodium-chloride symport in the early distal tubule, and it lasts 6 to 12 hours.",o:[],ans:"",why:"",src:"Pharmacology p.6 to 7",gap:"",note:"",reason:"written"},
];
