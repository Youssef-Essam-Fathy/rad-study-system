/* Finals — CT Anatomy. Built from 2.BRAIN.pdf and 4.orbit.pdf in CT Anatomy/Originals.
   Every slide carries an Arabic (Egyptian) and an English voice explanation; questions stay English. */
const FINALS ={
 "subject": "ct-anatomy",
 "version": 1,
 "lectures": [
  {
   "n": 1,
   "status": "ready",
   "titleAr": "مقدمة تشريح الـ CT",
   "titleEn": "Introduction to CT anatomy",
   "source": "1.introduction of CT Anatomy.pptx",
   "rangeAr": "٤١ سلايد",
   "rangeEn": "41 slides",
   "summaryAr": "أساسيات التصوير: مبدأ الأشعة السينية وروينتجين وأول صورة، وأوضاع الأشعة (AP وlateral وoblique وdynamic) ومميزاتها وعيوبها، وبعدها الـCT (هونسفيلد والجهاز والمستويات والمقاطع)، والـMRI، والسونار، ومستويات الجسم التلاتة، والـHounsfield unit والـwindowing.",
   "summaryEn": "Imaging fundamentals: the X-ray principle with Roentgen and the first radiograph, the radiographic projections (AP, lateral, oblique and dynamic) with their advantages and disadvantages, then CT (Hounsfield, the machine, the planes and the cuts), MRI, ultrasound, the three body planes, and the Hounsfield unit with CT windowing.",
   "objectivesAr": [
    "يفرّق بين الأشعة والـCT والـMRI والسونار.",
    "يسمّي أوضاع الأشعة ويشرح فايدة كل وضع.",
    "يعدّد مميزات وعيوب كل موداليتي.",
    "يعرّف المستويات التلاتة للجسم.",
    "يشرح الـHounsfield unit والـwindowing."
   ],
   "objectivesEn": [
    "Differentiate radiography, CT, MRI and ultrasound.",
    "Name the radiographic projections and the value of each.",
    "List the advantages and disadvantages of each modality.",
    "Define the three body planes.",
    "Explain the Hounsfield unit and CT windowing."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-intro/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Introduction to CT anatomy — lecture 1",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-intro/page-02.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-02-en.mp3",
     "titleEn": "Course map — fourteen weeks",
     "captionAr": "السلايد دي خريطة الكورس كله على ١٤ أسبوع: الأسبوع ١ مقدمة، ٢ و٣ صدر، ٤ و٥ مخ، ٦ بارانازال وorbits، ٧ ميد تيرم، ٨ بطن، ٩ حوض، ١٠ عمود فقري، ١١ petrous، ١٢ رقبة، و١٣ و١٤ مراجعة. يعني الكورس ماشي من الرأس للأسفل، والميد تيرم في نص الطريق بالظبط.",
     "captionEn": "This slide is the map of the whole course over fourteen weeks: week 1 introduction, weeks 2 and 3 chest, weeks 4 and 5 brain, week 6 paranasal and orbits, week 7 the mid term, week 8 abdomen, week 9 pelvis, week 10 spine, week 11 petrous, week 12 neck, and weeks 13 and 14 revision. The course runs from the head downwards, with the mid term halfway.",
     "durAr": 25.6,
     "durEn": 28.2,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-intro/page-03.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "X-ray",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 4,
     "img": "Assets/cta-intro/page-04.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-04-en.mp3",
     "titleEn": "Roentgen",
     "captionAr": "السلايد دي فيها صورة Röentgen، العالم اللي اكتشف الأشعة السينية، وجنبها صورة يد بالأشعة. الصورة دي هي بداية كل التصوير الطبي اللي بنعمله النهارده.",
     "captionEn": "This slide shows Roentgen, the scientist who discovered X-rays, beside an X-ray image of a hand. That image is the starting point of all the medical imaging we use today.",
     "durAr": 10.0,
     "durEn": 10.0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-intro/page-05.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-05-en.mp3",
     "titleEn": "First X-ray photograph",
     "captionAr": "أول صورة أشعة سينية في التاريخ، وصورتها ليد Bertha، مرات Röentgen. الحلقة اللي على الصباع باينة لأن المعدن بيمتص الأشعة أكتر من العضم واللحم.",
     "captionEn": "The first X-ray photograph ever taken, of Bertha’s hand, Roentgen’s wife. The ring shows because metal absorbs more X-rays than bone and soft tissue.",
     "durAr": 10.0,
     "durEn": 9.4,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-intro/page-06.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-06-en.mp3",
     "titleEn": "X-ray machine",
     "captionAr": "صورة لجهاز أشعة عادي: الترابيزة والمريض والـtube اللي فوق. الجهاز بسيط ورخيص ومتوفر في أي مكان، وده اللي خلا الأشعة السينية أداة التصوير الأولى.",
     "captionEn": "A photograph of a conventional X-ray machine: the table, the patient and the tube above. The machine is simple, cheap and available everywhere, which is what made radiography the primary imaging tool.",
     "durAr": 10.0,
     "durEn": 12.8,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-intro/page-07.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-07-en.mp3",
     "titleEn": "Advantages and disadvantages of X-ray",
     "captionAr": "مميزات الأشعة السينية: إنها أداة التصوير الأساسية، ورخيصة، ومتوفرة. وعيوبها: تعريض المريض للإشعاع، وفي موانع استعمال زي الحمل.",
     "captionEn": "The advantages of X-ray are that it is the primary imaging tool, cheap and available. Its disadvantages are radiation exposure and contraindications such as pregnancy.",
     "durAr": 12.6,
     "durEn": 10.2,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-intro/page-08.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-08-en.mp3",
     "titleEn": "X-ray antero-posterior view",
     "captionAr": "صور أشعة بموضع antero-posterior: الرسغ والكوع والركبة. في الوضع ده الشعاع بيدخل من قدام ويطلع من ورا، فبيبان العرض الأمامي للعضم.",
     "captionEn": "Antero-posterior radiographs of the wrist, elbow and knee. In this projection the beam enters anteriorly and exits posteriorly, showing the frontal view of the bones.",
     "durAr": 10.4,
     "durEn": 10.0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-intro/page-09.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-09-en.mp3",
     "titleEn": "X-ray lateral view",
     "captionAr": "صور lateral للركبة: الشعاع بيدخل من جنب، فبنشوف العضم من الجنب. الوضع الجانبي بيكمل الـAP لأنه بيورّي حاجات مش باينة في الوضع الأمامي.",
     "captionEn": "Lateral radiographs of the knee: the beam enters from the side, so the bone is seen in profile. The lateral view complements the AP view because it shows things the frontal view hides.",
     "durAr": 10.1,
     "durEn": 11.4,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-intro/page-10.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-10-en.mp3",
     "titleEn": "X-ray oblique view",
     "captionAr": "صور oblique لليد وللعمود الفقري: الجسم ملفوف بزاوية، فالشعاع بيعدّي الحاجات اللي فوق بعضها في الوضع الأمامي وبيوريها منفصلة.",
     "captionEn": "Oblique radiographs of the hand and the spine: the part is rotated to an angle, so structures that overlap on the frontal view are thrown apart and seen separately.",
     "durAr": 9.9,
     "durEn": 9.8,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-intro/page-11.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-11-en.mp3",
     "titleEn": "X-ray dynamic study",
     "captionAr": "الـdynamic study: صور متكررة لنفس الجزء في أوضاع مختلفة، زي عمود الرقبة في الـflexion والـextension. الحركة بتكشف عدم الاستقرار اللي مش بيبان في صورة واحدة ثابتة.",
     "captionEn": "A dynamic study takes repeated images of the same part in different positions, here the cervical spine in flexion and extension. Movement reveals instability that a single static film cannot show.",
     "durAr": 11.8,
     "durEn": 11.8,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-intro/page-12.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Computed tomography (CT)",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 13,
     "img": "Assets/cta-intro/page-13.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-13-en.mp3",
     "titleEn": "Hounsfield",
     "captionAr": "السلايد دي فيها صورة Sir Godfrey Hounsfield، اللي اخترع الـCT وسميت وحدة القياس بتاعتها باسمه.",
     "captionEn": "This slide shows Sir Godfrey Hounsfield, who invented CT and after whom the CT attenuation unit is named.",
     "durAr": 6.5,
     "durEn": 7.6,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-intro/page-14.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-14-en.mp3",
     "titleEn": "CT machine",
     "captionAr": "صورة جهاز CT: الـgantry بحلقته الدائرية والترابيزة اللي المريض بينام عليها وبتدخل جوه الحلقة. الـgantry هو اللي فيه الـtube والـdetectors وبيلف حوالين المريض.",
     "captionEn": "A photograph of a CT scanner: the gantry with its circular opening, and the table the patient lies on that moves into the ring. The gantry houses the tube and detectors and rotates around the patient.",
     "durAr": 11.8,
     "durEn": 11.5,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-intro/page-15.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-15-en.mp3",
     "titleEn": "Advantages and disadvantages of CT",
     "captionAr": "مميزات الـCT: سريع، ودقيق بالأخص في المناطق اللي فيها أناتومي معقد زي العمود الفقري والحوض، وحساس. وعيوبه: تعريض للإشعاع، وموانع استعمال زي الحمل.",
     "captionEn": "The advantages of CT are that it is fast, accurate especially in areas of complex anatomy such as the spine and pelvis, and sensitive. Its disadvantages are radiation exposure and contraindications such as pregnancy.",
     "durAr": 13.6,
     "durEn": 14.7,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-intro/page-16.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-16-en.mp3",
     "titleEn": "Planes of the body",
     "captionAr": "السلايد دي بترسم المستويات التلاتة على جسم الإنسان: الـcoronal plane بيقسم الجسم لقدام وورا، والـsagittal بيقسمه يمين وشمال، والـaxial بيقسمه فوق وتحت.",
     "captionEn": "This slide draws the three body planes on a human figure: the coronal plane divides the body into anterior and posterior parts, the sagittal plane into right and left, and the axial plane into superior and inferior.",
     "durAr": 10.3,
     "durEn": 13.2,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-intro/page-17.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-17-en.mp3",
     "titleEn": "CT axial cuts",
     "captionAr": "صور CT في المستوى الـaxial: مقطع للعمود الفقري ومقطع للصدر. الـaxial هو المستوى اللي بيقسم الجسم فوق وتحت، وهو المستوى الأساسي في الـCT لأن الـgantry بيلف في المستوى ده.",
     "captionEn": "CT images in the axial plane: a section through the spine and one through the chest. The axial plane divides the body into superior and inferior portions, and it is the basic plane of CT because the gantry rotates in it.",
     "durAr": 13.7,
     "durEn": 12.8,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/cta-intro/page-18.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-18-en.mp3",
     "titleEn": "CT coronal cuts",
     "captionAr": "صور coronal: مقطع للعمود الفقري ومقطع للصدر من قدام. المستوى الـcoronal بيقسم الجسم لقدام وورا، وبنعمله بالـreconstruction من البيانات الـaxial.",
     "captionEn": "Coronal CT images: a section of the spine and a frontal section of the chest. The coronal plane divides the body into anterior and posterior parts and is reconstructed from the axial data.",
     "durAr": 11.0,
     "durEn": 11.4,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-intro/page-19.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-19-en.mp3",
     "titleEn": "CT sagittal cuts",
     "captionAr": "صور sagittal: مقطع للعمود الفقري ومقطع للصدر من الجنب. المستوى الـsagittal بيقسم الجسم يمين وشمال، وبيعرض العلاقات من قدام لورا في خط واحد.",
     "captionEn": "Sagittal CT images: a section through the spine and one through the chest seen from the side. The sagittal plane divides the body into right and left, and displays structures from anterior to posterior in one line.",
     "durAr": 13.1,
     "durEn": 13.2,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-intro/page-20.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-20-en.mp3",
     "titleEn": "CT 3D",
     "captionAr": "صور 3D: عمود فقري كامل بمنظور ثلاثي الأبعاد، وجمجمة بمنظر من قدام. الـ3D بيتعمل من نفس بيانات الـaxial بس بيعرض السطح الخارجي بشكل مجسم بيساعد في الجراحات والتشخيص.",
     "captionEn": "3D images: a whole spine rendered in three dimensions and a skull seen from the front. The 3D view is built from the same axial data and displays the surface as a volume, which helps surgical planning and diagnosis.",
     "durAr": 13.6,
     "durEn": 13.4,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-intro/page-21.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Magnetic resonance imaging (MRI)",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 22,
     "img": "Assets/cta-intro/page-22.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-22-en.mp3",
     "titleEn": "Bloch and Purcell",
     "captionAr": "السلايد دي فيها Bloch وPurcell اللي خدوا نوبل ١٩٥٢ في الـNMR، وهو الأساس الفيزيائي اللي اتبنى عليه الـMRI بعد كده.",
     "captionEn": "This slide shows Bloch and Purcell, who won the 1952 Nobel Prize for NMR, the physical basis on which MRI was later built.",
     "durAr": 8.6,
     "durEn": 9.2,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-intro/page-23.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-23-en.mp3",
     "titleEn": "MRI machine",
     "captionAr": "صورة جهاز MRI: البور المغلق اللي المريض بيدخل جواه، وجنبه الـconsole. الجهاز بيستخدم مجال مغناطيسي قوي جدًا، وده اللي بيمنع دخول أي معدن مغناطيسي مع المريض.",
     "captionEn": "A photograph of an MRI scanner: the closed bore the patient enters, with the console beside it. The scanner uses a very strong magnetic field, which is why no ferromagnetic metal can go in with the patient.",
     "durAr": 11.6,
     "durEn": 12.1,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-intro/page-24.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-24-en.mp3",
     "titleEn": "Advantages and disadvantages of MRI",
     "captionAr": "مميزات الـMRI: دقة عالية جدًا، وأحسن طريقة لتصوير الـsoft tissue. وعيوبه: غالي، وبياخد وقت طويل، والـclaustrophobia في الأجهزة المغلقة، وموانع استعمال زي صمامات القلب المعدنية والـfixators المغناطيسية والـclips بتاعة الأوعية المخية.",
     "captionEn": "The advantages of MRI are excellent resolution and soft tissue imaging. Its disadvantages are cost, long examination time, claustrophobia in closed scanners, and contraindications such as cardiac valve prostheses, non-ferromagnetic metallic internal fixators and intracranial aneurysm clips.",
     "durAr": 18.4,
     "durEn": 18.4,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-intro/page-25.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-25.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-25-en.mp3",
     "titleEn": "MRI of the pelvis — muscle anatomy",
     "captionAr": "صورة MRI coronal للحوض، وعليها أسامي العضلات: الـiliacus والـpsoas major والـadductor longus والـgracilis، والمسطرة بتاعة القياس على الجنب. السلايد بتورّي إن الـMRI بيوضح الـsoft tissue والعضلات بتفصيل مش موجود في الأشعة العادية.",
     "captionEn": "A coronal MRI of the pelvis labelled with the muscles: iliacus, psoas major, adductor longus and gracilis, with a scale bar at the side. The slide shows how MRI displays soft tissue and muscle in detail that plain radiography cannot.",
     "durAr": 15.7,
     "durEn": 14.8,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/cta-intro/page-26.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Ultrasound (US)",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 27,
     "img": "Assets/cta-intro/page-27.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-27.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-27-en.mp3",
     "titleEn": "Ultrasound machine",
     "captionAr": "صورة جهاز سونار: الشاشة والـkeyboard والـprobe. الجهاز بيبعت موجات صوتية عالية التردد وبيستقبلها، ومحتاج مهارة من اللي بيمسك الـprobe.",
     "captionEn": "A photograph of an ultrasound machine: the monitor, the keyboard and the probe. The machine sends and receives high-frequency sound waves and depends on the skill of the operator holding the probe.",
     "durAr": 10.4,
     "durEn": 10.8,
     "titleOnly": false
    },
    {
     "n": 28,
     "img": "Assets/cta-intro/page-28.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-28.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-28-en.mp3",
     "titleEn": "Advantages and disadvantages of ultrasound",
     "captionAr": "مميزات السونار: مفيش إشعاع، وبسيط، وسريع، ورخيص، ومريح للمريض خصوصًا اللي عنده claustrophobia أو مش مناسب للـMRI. وعيوبه: محتاج خبرة كبيرة من اللي بيعمل الفحص.",
     "captionEn": "The advantages of ultrasound are no radiation exposure, simplicity, speed, cost-effectiveness and patient friendliness, especially for claustrophobic patients not fit for MRI. Its disadvantage is that it needs high operator experience.",
     "durAr": 14.0,
     "durEn": 16.5,
     "titleOnly": false
    },
    {
     "n": 29,
     "img": "Assets/cta-intro/page-29.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-29.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-29-en.mp3",
     "titleEn": "Fluid — joint effusion on ultrasound",
     "captionAr": "صورة سونار لمفصل فيه effusion: السائل بيبان area سودا (anechoic) تحت الجلد، وعليها أرقام بتأشر على الطبقات والـtendon والـbone. السونار من أحسن الحاجات لتشخيص السائل في المفصل لأنه بيفرّق السائل عن الأنسجة الصلبة.",
     "captionEn": "An ultrasound image of a joint effusion: the fluid appears as a dark anechoic area under the skin, with numbers marking the layers, tendon and bone. Ultrasound is one of the best ways to detect joint fluid because it separates fluid from solid tissue.",
     "durAr": 15.4,
     "durEn": 14.3,
     "titleOnly": false
    },
    {
     "n": 30,
     "img": "Assets/cta-intro/page-30.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-30.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-30-en.mp3",
     "titleEn": "Planes of the body — definitions",
     "captionAr": "تعريفات المستويات: الـsagittal plane بيمتد على المحور الطويل للجسم ويقسمه يمين وشمال، والـcoronal plane بيعدّي في الجسم ويقسمه لقدام وورا، والـaxial plane بيعدّي من جنب لجنب ويقسم الجسم لفوق وتحت.",
     "captionEn": "The definitions of the planes: the sagittal plane extends along the long axis of the body and divides it into right and left sides; the coronal plane extends through the body dividing it into anterior and posterior parts; the axial plane extends from side to side dividing the body into superior and inferior portions.",
     "durAr": 14.8,
     "durEn": 19.1,
     "titleOnly": false
    },
    {
     "n": 31,
     "img": "Assets/cta-intro/page-31.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-31.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-31-en.mp3",
     "titleEn": "CT axial cuts",
     "captionAr": "نفس مقاطع الـaxial تاني: العمود الفقري والصدر. التكرار هنا مقصود إن الطالب يثبت المستوى في دماغه: الـaxial هو اللي بنشوف فيه الجسم كأنه متقطع بالعرض.",
     "captionEn": "The same axial sections again: the spine and the chest. The repetition is deliberate, to fix the plane in mind: the axial view cuts the body across, as if sliced transversely.",
     "durAr": 11.1,
     "durEn": 11.4,
     "titleOnly": false
    },
    {
     "n": 32,
     "img": "Assets/cta-intro/page-32.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-32.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-32-en.mp3",
     "titleEn": "CT coronal cuts",
     "captionAr": "مقاطع coronal تاني: العمود الفقري والصدر من قدام. الفكرة إن الـcoronal هو المستوى اللي بيشبه صورة الأشعة العادية، بس من غير تراكب الأعضاء.",
     "captionEn": "Coronal sections again: the spine and the chest seen frontally. The point is that the coronal plane resembles a conventional radiograph but without the overlap of structures.",
     "durAr": 10.5,
     "durEn": 10.3,
     "titleOnly": false
    },
    {
     "n": 33,
     "img": "Assets/cta-intro/page-33.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-33.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-33-en.mp3",
     "titleEn": "CT sagittal cuts",
     "captionAr": "مقاطع sagittal تاني: العمود الفقري والصدر من الجنب. المستوى ده بيورّي العلاقات من قدام لورا، ومهم جدًا في العمود الفقري لأنه بيعرض الأجسام الفقرية والقناة في خط واحد.",
     "captionEn": "Sagittal sections again: the spine and chest in profile. This plane shows relationships from anterior to posterior and is especially useful in the spine because it displays the vertebral bodies and canal in one line.",
     "durAr": 14.0,
     "durEn": 13.0,
     "titleOnly": false
    },
    {
     "n": 34,
     "img": "Assets/cta-intro/page-34.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-34.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-34-en.mp3",
     "titleEn": "Hounsfield unit",
     "captionAr": "الـHounsfield unit: الكمبيوتر بيعيد بناء الصورة من أرقام، والأرقام دي بتتسجل على مقياس Hounsfield اللي فيه العضم ‎+1000، والمية صفر، والهوا ‎-1000. الأرقام دي هي اللي بتخلي كل نسيج له قيمة ثابتة نقدر نقيس بيها كثافته.",
     "captionEn": "The Hounsfield unit: the computer reconstructs the image from a series of digital numbers, and these numbers are registered on the Hounsfield scale, on which bone is 1,000, water is 0 and air is -1,000. The numbers give every tissue a fixed value by which its density can be measured.",
     "durAr": 17.7,
     "durEn": 19.6,
     "titleOnly": false
    },
    {
     "n": 35,
     "img": "Assets/cta-intro/page-35.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-35.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-35-en.mp3",
     "titleEn": "Identify air, fat, fluid and bone",
     "captionAr": "السلايد دي تمرين: حدد الهوا والدهن والسائل والعضم في مقطع الـCT للصدر. الهوا أغمق حاجة (‎-1000)، والدهن غامق بس أقل من الهوا، والسائل في النص، والعضم أفتح حاجة (‎+1000).",
     "captionEn": "This slide is an exercise: identify air, fat, fluid and bone on the axial chest CT. Air is the darkest (-1,000), fat is dark but less than air, fluid lies in between, and bone is the brightest (1,000).",
     "durAr": 16.7,
     "durEn": 17.6,
     "titleOnly": false
    },
    {
     "n": 36,
     "img": "Assets/cta-intro/page-36.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-36.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-36-en.mp3",
     "titleEn": "CT windowing",
     "captionAr": "الـCT windowing: تقنية معالجة صورة بتظبط الـbrightness والـcontrast عن طريق تغيير قيم الـgreyscale، عشان تبرز أنسجة معينة زي العضم أو الـsoft tissue. نفس البيانات بتتعرض بأكتر من window، وكل window بيوري حاجة مختلفة.",
     "captionEn": "CT windowing is an image processing technique that adjusts the brightness and contrast of a CT scan by manipulating its greyscale values to highlight specific tissues or structures, such as bone or soft tissue. The same data is displayed with different windows, and each window shows something different.",
     "durAr": 14.3,
     "durEn": 18.0,
     "titleOnly": false
    },
    {
     "n": 37,
     "img": "Assets/cta-intro/page-37.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-37.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-37-en.mp3",
     "titleEn": "Lung window",
     "captionAr": "الـlung window: إعداد مخصص للرئة، بيخلي الهوا جوه الرئة يبان غامق والأنسجة الرقيقة تبان، وده اللي بنشوف بيه الـparenchyma والـfissures. من غيره الرئة كلها بتبان سودا ومفيش تفاصيل.",
     "captionEn": "The lung window is a setting for the lungs that makes the air inside the lung dark and the fine structures visible, which is how the parenchyma and fissures are seen. Without it the lungs appear uniformly black with no detail.",
     "durAr": 13.9,
     "durEn": 12.7,
     "titleOnly": false
    },
    {
     "n": 38,
     "img": "Assets/cta-intro/page-38.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-38.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-38-en.mp3",
     "titleEn": "Mediastinum window",
     "captionAr": "الـmediastinum window (soft tissue window): بيخلي الـsoft tissue والدهن والسائل يبانوا بدرجات مختلفة، والرئة بتبان سودا. ده الـwindow الأساسي لتقييم القلب والأوعية والـmediastinum.",
     "captionEn": "The mediastinum, or soft tissue, window shows soft tissue, fat and fluid in different shades while the lungs appear black. It is the standard window for assessing the heart, vessels and mediastinum.",
     "durAr": 13.5,
     "durEn": 11.8,
     "titleOnly": false
    },
    {
     "n": 39,
     "img": "Assets/cta-intro/page-39.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-39.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-39-en.mp3",
     "titleEn": "Bone window",
     "captionAr": "الـbone window: بيوسّع المدى للعضم فبيبان العضم بكثافته والـcortex والـmedulla، والأنسجة الرخوة بتبان سودا. بنستخدمه في تقييم الكسور وتفاصيل العضم.",
     "captionEn": "The bone window widens the range for bone so the cortex and medulla are seen at their densities while soft tissues appear black. It is used to assess fractures and bone detail.",
     "durAr": 10.8,
     "durEn": 10.5,
     "titleOnly": false
    },
    {
     "n": 40,
     "img": "Assets/cta-intro/page-40.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-40.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-40-en.mp3",
     "titleEn": "Brain window",
     "captionAr": "الـbrain window: إعداد مخصص للمخ، بيفرّق بين الـgrey matter والـwhite matter والـCSF، وده اللي بيخلي الـinfarct أو النزيف يبانوا. المدى ضيق حوالين كثافة المخ.",
     "captionEn": "The brain window is a setting for the brain that separates grey matter, white matter and CSF, which is what makes an infarct or a haemorrhage visible. Its range is narrow around brain density.",
     "durAr": 11.6,
     "durEn": 11.8,
     "titleOnly": false
    },
    {
     "n": 41,
     "img": "Assets/cta-intro/page-41.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "q": "Which modality is described as the primary imaging tool, cheap and available?",
     "opts": [
      "X-ray",
      "CT",
      "MRI",
      "Ultrasound"
     ],
     "a": 0,
     "ex": "The slide lists primary imaging tool, cheap and available as X-ray advantages.",
     "tag": "Imaging modalities"
    },
    {
     "q": "The CT attenuation unit is named after:",
     "opts": [
      "Hounsfield",
      "Roentgen",
      "Bloch",
      "Purcell"
     ],
     "a": 0,
     "ex": "The Hounsfield unit carries the name of the CT inventor.",
     "tag": "CT"
    },
    {
     "q": "On the Hounsfield scale, air is:",
     "opts": [
      "-1,000",
      "0",
      "1,000",
      "-100"
     ],
     "a": 0,
     "ex": "The slide states air is -1,000 on the Hounsfield scale.",
     "tag": "CT numbers"
    },
    {
     "q": "Which window is used to assess lung parenchyma?",
     "opts": [
      "Lung window",
      "Bone window",
      "Brain window",
      "Mediastinum window"
     ],
     "a": 0,
     "ex": "The lung window displays the parenchyma and fissures.",
     "tag": "Windowing"
    },
    {
     "q": "A contraindication to MRI listed on the slides is:",
     "opts": [
      "Intracranial aneurysm clips",
      "Healed fracture",
      "Obesity",
      "Hypertension"
     ],
     "a": 0,
     "ex": "Aneurysm clips are listed among MRI contraindications.",
     "tag": "MRI"
    },
    {
     "q": "The plane dividing the body into right and left sides is:",
     "opts": [
      "Sagittal",
      "Coronal",
      "Axial",
      "Oblique"
     ],
     "a": 0,
     "ex": "The sagittal plane divides the body into right and left sides.",
     "tag": "Planes"
    },
    {
     "q": "A lateral radiograph is taken with the beam entering:",
     "opts": [
      "From the side",
      "Anterior to posterior",
      "Posterior to anterior",
      "From above"
     ],
     "a": 0,
     "ex": "The lateral view is obtained with the beam passing from side to side.",
     "tag": "Radiography"
    },
    {
     "q": "The main disadvantage of ultrasound listed is:",
     "opts": [
      "It needs high operator experience",
      "Radiation exposure",
      "Long time",
      "High cost"
     ],
     "a": 0,
     "ex": "High operator experience is the disadvantage given for ultrasound.",
     "tag": "Ultrasound"
    }
   ],
   "partLecture": 1,
   "part": null,
   "label": "1",
   "kickerEn": "Lecture 1",
   "kickerAr": "المحاضرة 1"
  },
  {
   "n": 2,
   "status": "ready",
   "titleAr": "المحاضرة ٢ — تشريح الـ brain المقطعي",
   "titleEn": "Lecture 2 — Cross sectional anatomy of the brain",
   "source": "2.BRAIN.pdf · pages 1–28",
   "rangeAr": "٢٨ سلايد",
   "rangeEn": "28 slides",
   "summaryAr": "المحاضرة دي بتبدأ من الـ protective layers بتاعة الـ brain: الـ skull، والـ meninges، والـ CSF. وبعدها الـ skull نفسه: 8 عظام (frontal، parietal ×2، temporal ×2، sphenoid، occipital، ethmoid) بتتعظم منفصلة وبتتحد عند الـ sutures، والـ skull فيه inner وouter tables من cortical bone وبينهم diploic space، والـ sutures الرئيسية coronal وsagittal وlambdoid وsquamosal. وبعدين الـ cranial fossae التلاتة: anterior وmiddle وposterior، وكل واحدة فيها إيه. والـ meninges: dura mater (طبقتين وبتعمل الـ dural folds)، وarachnoid mater، وpia mater، والـ falx والـ tentorium على الـ CT. والـ CSF spaces: الـ sulci والـ fissures والـ basal cisterns والـ ventricles، والـ ventricles الأربعة بالتفصيل (lateral، third، fourth) وكل واحد مكانه وبيتوصل بإيه، والـ fissures (interhemispheric وSylvian)، والـ cisterns (suprasellar، quadrigeminal، prepontine، cerebellopontine، ambient) على تلات مستويات مختلفة، ودورة الـ CSF كاملة من الـ choroid plexus لحد الـ superior sagittal sinus والـ arachnoid granulations. وآخر جزء: الـ brain بيتكوّن من cerebrum وcerebellum وbrain stem، والـ cerebrum أكبر جزء وفيه hemispheres وlobes (frontal، parietal، temporal، occipital) على الـ CT، والـ cerebellum والـ brainstem، والفرق بين الـ grey والـ white matter، وأهم الـ grey matter structures اللي بتتشاف على الـ CT: الـ cortex والـ insula، والـ basal ganglia (caudate، putamen، globus pallidus)، والـ thalamus.",
   "summaryEn": "This lecture starts with the protective layers of the brain: the skull, the meninges and the CSF. It then covers the skull itself, formed from 8 bones (frontal, two parietal, two temporal, sphenoid, occipital and ethmoid) that ossify separately and unite at the sutures, with inner and outer tables of cortical bone and a diploic space between them, and the main sutures, coronal, sagittal, lambdoid and squamosal. Next come the three cranial fossae, anterior, middle and posterior, and what each contains; the meninges, with the dura mater in two layers forming the dural folds, the arachnoid mater and the pia mater, and the falx and tentorium as seen on CT; and the CSF spaces, the sulci, fissures, basal cisterns and ventricles. The four ventricles are taken one by one, the two lateral ventricles, the third and the fourth, with where each lies and what it communicates with, then the fissures, the interhemispheric and the Sylvian, the cisterns at three different levels, and the full circulation of CSF from the choroid plexus to the superior sagittal sinus and the arachnoid granulations. The final part covers the brain as cerebrum, cerebellum and brain stem, the cerebrum as the largest part with its hemispheres and its lobes on CT, the cerebellum and brainstem, the difference between grey and white matter, and the important grey matter structures visible on CT: the cortex and insula, the basal ganglia with caudate, putamen and globus pallidus, and the thalamus.",
   "objectivesAr": [
    "يعدّد الـ protective layers بتاعة الـ brain.",
    "يسمّي عظام الـ skull والـ sutures والـ cranial fossae.",
    "يفرّق بين طبقات الـ meninges والـ dural folds.",
    "يوصف الـ ventricles والـ cisterns ودورة الـ CSF.",
    "يحدد الـ lobes والـ grey والـ white matter على الـ CT."
   ],
   "objectivesEn": [
    "List the protective layers of the brain.",
    "Name the skull bones, the sutures and the cranial fossae.",
    "Distinguish the layers of the meninges and the dural folds.",
    "Describe the ventricles, the cisterns and the circulation of CSF.",
    "Identify the lobes, grey matter and white matter on CT."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-brain/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Cross sectional anatomy of the brain",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-brain/page-02.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-02-en.mp3",
     "titleEn": "Brain protective layers",
     "captionAr": "السلايد دي بتعدّ الـ Brain protective layers، يعني الطبقات اللي بتحمي المخ، وهم تلاتة: • Skull؛ • Meninges؛ • Cerebrospinsal fluid (CSF).\n\nالترتيب من بره لجوه: العظم الأول، بعده الـmeninges، وجواها الـCSF. الدكتور وصف المخ بأنه الـCPU بتاع الجسم، ومحمي بالتلات طبقات دول بالترتيب: العظم بيحميه ميكانيكيًا، والـmeninges بتغلفه وتثبته، والـCSF بيشتغل وسادة سايلة حواليه.",
     "captionEn": "This slide lists the brain protective layers: the skull, the meninges, and the cerebrospinal fluid, CSF.\n\nThe order runs from the outside inward: the skull first, then the meninges, then the CSF. The doctor described the brain as the CPU of the body, protected by these three layers in that order: the skull gives mechanical protection, the meninges wrap and anchor the brain, and the CSF works as a fluid cushion around it.",
     "durAr": 10.4,
     "durEn": 7.0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-brain/page-03.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-03-en.mp3",
     "titleEn": "Skull",
     "captionAr": "السلايد دي عن الـ SKULL: بيتكوّن من 8 bones؛ frontal، parietal (2)، temporal (2)، sphenoid، occipital و ethmoid. والعظام دي بتتعظم منفصلة (ossify separately) وبتتحد تدريجياً عند الـ skull sutures. والـ skull فيه inner و outer tables من cortical bone، وبينهم central cancellous bone اسمها dipolic space.\n\nالـ٨ عظام بالتفصيل: frontal واحدة قدام، occipital واحدة ورا، اتنين parietal فوق، اتنين temporal تحت، وsphenoid وethmoid. وكل عظمة متوصلة باللي جنبها بـsuture؛ وعند الأطفال الـsutures لسه مفتوحة (fontanelles) عشان المخ يلاقي مكان يكبر فيه، ولو suture قفل بدري (craniosynostosis) بنكسر العظم عشان ندي المخ فرصة يكبر.",
     "captionEn": "This slide covers the skull: it is formed from 8 bones, the frontal, two parietal, two temporal, sphenoid, occipital and ethmoid. They ossify separately and gradually become united at the skull sutures. The skull has inner and outer tables of cortical bone with central cancellous bone called the diploic space.\n\nThe eight bones in detail: one frontal in front, one occipital behind, two parietal above, two temporal below, plus the sphenoid and the ethmoid. Each bone joins its neighbour at a suture, and in children the sutures are still open as fontanelles so the growing brain has room; if a suture closes early, craniosynostosis, the bone is opened surgically to give the brain a chance to grow.",
     "durAr": 28.4,
     "durEn": 20.7,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-brain/page-04.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-04-en.mp3",
     "titleEn": "Sutures",
     "captionAr": "السلايد دي بتعدّ الـ sutures: الـ main sutures هي coronal، sagittal، lambdoid و squamosal. والـ Coronal suture بتربط الـ frontal bone بالـ parietal bones؛ والـ Sagittal suture بتربط الـ 2 parietal bones في الـ midline؛ والـ Lambdoid suture بتربط الـ parietal bones بالـ occipital bone؛ والـ Squamosal suture بتربط الـ squamous portion من الـ temporal bone بالـ parietal bones؛ والـ Metopic suture (لو موجود) بتربط الـ 2 fontal bones.",
     "captionEn": "This slide lists the sutures: the main sutures are the coronal, sagittal, lambdoid and squamosal. The coronal suture unites the frontal bone with the parietal bones; the sagittal suture unites the two parietal bones in the midline; the lambdoid suture unites the parietal bones with the occipital bone; the squamosal suture unites the squamous portion of the temporal bone with the parietal bones; and the metopic suture, if present, unites the two frontal bones.",
     "durAr": 30.8,
     "durEn": 26.0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-brain/page-05.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-05-en.mp3",
     "titleEn": "Skull bones and sutures (diagram)",
     "captionAr": "السلايد دي رسمة للـ skull من الجانب ومن فوق. في رسمة الجانب: 1 - Frontal bone؛ 2 - Parietal bone؛ 3 - Occipital bone؛ 4 - Temporal bone؛ 5 - Sphenoid bone، والـ sutures مكتوبة عليها: Coronal، Squamosal، Lambdoid، وفيه دايرة صغيرة على Pterion. وفي رسمة من فوق: 1 - Frontal bone؛ 2 - Parietal bones؛ 3 - Occipital bone؛ 4 - Temporal bones، والـ sutures: Metopic، Coronal، Sagittal، Squamosal، Lambdoid.",
     "captionEn": "This slide is a diagram of the skull from the side and from above. In the lateral view: 1 frontal bone, 2 parietal bone, 3 occipital bone, 4 temporal bone, 5 sphenoid bone, with the coronal, squamosal and lambdoid sutures labelled and a small circle on the pterion. In the view from above: 1 frontal bone, 2 parietal bones, 3 occipital bone, 4 temporal bones, with the metopic, coronal, sagittal, squamosal and lambdoid sutures labelled.",
     "durAr": 36.5,
     "durEn": 32.1,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-brain/page-06.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-06-en.mp3",
     "titleEn": "Cranial fossae",
     "captionAr": "السلايد دي بتقول إن جوه الـ skull فيه three distinct areas: anterior، middle، و posterior fossae. الـ Anterior cranial fossa بتستوعب anterior part من الـ frontal lobes؛ الـ Middle cranial fossa بتستوعب الـ temporal lobes؛ الـ Posterior cranial fossa بتستوعب الـ cerebellum والـ brain stem؛ والـ Pituitary fossa (PF) بتستوعب الـ pituitary gland.",
     "captionEn": "This slide says that inside the skull are three distinct areas: the anterior, middle and posterior fossae. The anterior cranial fossa accommodates the anterior part of the frontal lobes; the middle cranial fossa accommodates the temporal lobes; the posterior cranial fossa accommodates the cerebellum and brain stem; and the pituitary fossa accommodates the pituitary gland.",
     "durAr": 21.6,
     "durEn": 22.6,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-brain/page-07.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-07-en.mp3",
     "titleEn": "Meninges",
     "captionAr": "السلايد دي عن الـ Meninges: المخ والحبل الشوكي مغطيين ومحميين بـ three layers of tissue اسمها meninges، ومن الخارج للداخل: • Outer layer: the dura mater؛ • Middle layer: arachnoid mater؛ • Inner layer: pia mater.\n\nالـdura هي الطبقة السميكة المهمة: ليها طبقتين، periosteal لازقة في العظم وmeningeal ناحية المخ. والمسافات بالترتيب: فوق الـdura فيه epidural space، وبين الـdura والـarachnoid فيه subdural space، وبين الـarachnoid والـpia فيه subarachnoid space اللي بيمشي فيه الـCSF. يعني الـCSF في الـsubarachnoid مش في الـsubdural، والـepidural hematoma حالة جراحية عاجلة لازم تدخل على طول.",
     "captionEn": "This slide covers the meninges: the brain and spinal cord are covered and protected by three layers of tissue called meninges, and from the outermost layer inward they are the dura mater as the outer layer, the arachnoid mater as the middle layer, and the pia mater as the inner layer.\n\nThe dura is the thick layer that matters: it has two layers, the periosteal layer stuck to the bone and the meningeal layer facing the brain. The spaces follow in order: the epidural space above the dura, the subdural space between the dura and the arachnoid, and the subarachnoid space between the arachnoid and the pia, which is where the CSF runs. So the CSF sits in the subarachnoid space, not the subdural, and an epidural hematoma is a surgical emergency that has to go in immediately.",
     "durAr": 16.0,
     "durEn": 16.8,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-brain/page-08.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-08-en.mp3",
     "titleEn": "Dura mater and dural folds",
     "captionAr": "السلايد دي بتفصّل الـ dura mater: هو strong, thick membrane بيبطّن داخل الـ skull، وطبقتيه periosteal و meningeal dura متلاحمتين وبيفترقوا بس عشان يكوّنوا venous sinuses. وفيه two special dural folds: falx cerebri و tentorium cerebelli؛ الـ falx بيفصل الـ right و left hemispheres، والـ tentorium بيفصل الـ cerebrum عن الـ cerebellum، والاتنين visible on CT imaging. وفي أي مكان تاني الطبقات السحائية مش بتظهر.\n\nالمخ مفيهوش veins زي باقي الجسم: الدم بيتجمع في blood lakes / venous sinuses بين طبقتي الـdura. وأشهرهم الـsuperior sagittal sinus، وبيبان على الـCT في الـmidline بشكل hyperdense لأن جواه دم؛ ولو بقى فاتح أوي بشكل غير طبيعي يبقى فيه نزيف. والـsinuses بتصرّف الدم للـinternal jugular.",
     "captionEn": "This slide details the dura mater: a strong, thick membrane that closely lines the inside of the skull, whose two layers, the periosteal and meningeal dura, are fused and separate only to form venous sinuses. There are two special dural folds, the falx cerebri and the tentorium cerebelli: the falx separates the right and left hemispheres and the tentorium separates the cerebrum from the cerebellum, and both are visible on CT imaging. Elsewhere the meningeal layers are not visible.\n\nThe brain has no ordinary veins like the rest of the body: blood collects in blood lakes, the venous sinuses, between the two layers of the dura. The best known is the superior sagittal sinus, which appears hyperdense in the midline on CT because it holds blood, and if it looks abnormally bright think of haemorrhage. The sinuses drain into the internal jugular vein.",
     "durAr": 26.6,
     "durEn": 28.5,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-brain/page-09.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-09-en.mp3",
     "titleEn": "Falx and tentorium on CT",
     "captionAr": "السلايد دي تلات صور CT للـ brain مكتوب عليها الأسماء: في الصورة الأولى Right cerebral hemisphere و Left cerebral hemisphere، والـ Falx في النص بسهم، والـ Tentorium على الجانبين، وتحتها Cerebellum. والصورة التانية زيها بس مع Brain stem. والتالتة slice عالية، والـ Falx باين في النص على طول.\n\nفايدة الـfalx والـtentorium إنهم جدران حاجزة: بيمنعوا إن الدم أو الورم في ناحية يزق المخ كله للناحية التانية، وده الـmidline shift. والقاعدة اللي شدد عليها الدكتور قبل ما تقول على أي حاجة lesion: بص الأول على الـmidline فين، والـventricles متساوية ولا لأ، والـgrey/white pattern طبيعي ولا لأ، لأن الـnormal variants بتبان مخيفة.",
     "captionEn": "This slide has three CT images of the brain with labels: in the first, the right cerebral hemisphere and left cerebral hemisphere, the falx in the midline with arrowheads, the tentorium on both sides, and the cerebellum below. The second is similar and includes the brain stem. The third is a high slice with the falx running down the midline.\n\nThe falx and tentorium work as dividing walls: they stop a collection of blood or a tumour on one side from pushing the whole brain across, which is the midline shift. The rule the doctor stressed before calling anything a lesion: first check where the midline is, whether the ventricles are symmetrical, and whether the grey/white pattern looks normal, because normal variants can look frightening.",
     "durAr": 16.7,
     "durEn": 18.2,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-brain/page-10.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-10-en.mp3",
     "titleEn": "Arachnoid mater and pia mater",
     "captionAr": "السلايد دي بتكمل الـ Meninges: الـ arachnoid mater هو thin, web-like membrane بيغطي المخ كله، والمسافة بين الـ dura والـ arachnoid اسمها subdural space. والـ pia mater بيلتصق بسطح المخ وبيتبع ثنياته وأخاديده، والمسافة بين الـ arachnoid والـ pia اسمها subarachnoid space، وهي المكان اللي الـ CSF بيغسل ويحمي فيه المخ.",
     "captionEn": "This slide continues the meninges: the arachnoid mater is a thin, web-like membrane covering the entire brain, and the space between the dura and arachnoid is the subdural space. The pia mater hugs the surface of the brain, following its folds and grooves, and the space between the arachnoid and pia is the subarachnoid space, where cerebrospinal fluid bathes and cushions the brain.",
     "durAr": 21.6,
     "durEn": 23.6,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-brain/page-11.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-11-en.mp3",
     "titleEn": "CSF spaces",
     "captionAr": "السلايد دي عن الـ CSF spaces: المخ محاط بـ CSF جوه الـ sulci والـ fissures والـ basal cisterns والـ ventricles، وكلهم مع بعض بيكوّنوا الـ CSF spaces، المعروفة كمان بـ extra-axial spaces. وسطح المخ بيتكوّن من ثنيات الـ cerebral cortex المسماة gyri، وبين الـ gyri فيه furrows اسمها sulci وبتحتوي على CSF.\n\nالـCSF بيتعمل جوه الـventricles عن طريق الـchoroid plexus، وبعدين بيلف في المسافات دي حوالين المخ والحبل الشوكي، فبيشتغل وسادة بتحمي المخ من الصدمات. والـcisterns هي برك الـCSF الكبيرة في الـsubarachnoid space.",
     "captionEn": "This slide covers the CSF spaces: the brain is surrounded by cerebrospinal fluid within the sulci, fissures, basal cisterns and ventricles, which together form the CSF spaces, also known as the extra-axial spaces. The brain surface is formed by folds of the cerebral cortex called gyri, and between them are furrows called sulci that contain CSF.\n\nThe CSF is made inside the ventricles by the choroid plexus and then circulates through these spaces around the brain and spinal cord, so it cushions the brain against knocks. The cisterns are the larger pools of CSF within the subarachnoid space.",
     "durAr": 24.8,
     "durEn": 23.0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-brain/page-12.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-12-en.mp3",
     "titleEn": "Ventricles",
     "captionAr": "السلايد دي بتعدّ الـ ventricles: • Two lateral ventricles؛ • Third ventricle؛ • Fourth ventricle.",
     "captionEn": "This slide lists the ventricles: two lateral ventricles, the third ventricle and the fourth ventricle.",
     "durAr": 7.0,
     "durEn": 6.9,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/cta-brain/page-13.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-13-en.mp3",
     "titleEn": "Lateral ventricles",
     "captionAr": "السلايد دي عن الـ lateral ventricles: هما paired وموجودين على جنبي المخ، وكل ventricle فيه trigone و body و frontal و temporal و occipital horns، وبتحتوي على الـ choroid plexus اللي بيصنع الـ CSF. وملاحظة: الـ choroid plexus بيتكلس تقريباً دايماً في الكبار (almost always calcified in adults).\n\nقاعدة الدكتور المهمة: calcification في الـchoroid plexus أقل من ١٠ مللي يعتبر physiological وطبيعي، وأكبر من كده (١٢–١٣ مللي وأكتر) يخلينا نقلق ونفكر في pathology. والـCSF اللي بتعمله بيتفلتر من الدم عن طريق multi-tubular capillaries وبيطلع رائق زي مية الحنفية.",
     "captionEn": "This slide covers the lateral ventricles: they are paired and located on either side of the brain, and each ventricle has a trigone, a body, and frontal, temporal and occipital horns. They contain the choroid plexus, which produces CSF, and the note is that the choroid plexus is almost always calcified in adults.\n\nThe doctor's key rule: calcification in the choroid plexus under 10 mm is physiological and normal, while anything larger, 12 to 13 mm and above, makes us worry about pathology. The CSF it makes is filtered from blood through multi-tubular capillaries and comes out clear like tap water.",
     "durAr": 21.8,
     "durEn": 19.1,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-brain/page-14.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-14-en.mp3",
     "titleEn": "Third ventricle",
     "captionAr": "السلايد دي عن الـ third ventricle: موجود centrally، والـ lateral ventricles بتتواصل معاه عن طريق small holes اسمها foramina of Monro.\n\nالـforamina of Monro من أضيق الأماكن في الـventricular system، فمعظم مشاكل الـhydrocephalus بتحصل عندها أو عند الـaqueduct. والقاعدة: المكان اللي قبل الانسداد بينتفخ واللي بعده بيفضل عادي؛ فلو الـforamen of Monro اتسد في ناحية واحدة، الـlateral ventricle بتاعة الناحية دي بس هي اللي بتتوسع.",
     "captionEn": "This slide covers the third ventricle: it is located centrally, and the lateral ventricles communicate with it through small holes called the foramina of Monro.\n\nThe foramina of Monro are among the narrowest points of the ventricular system, so most hydrocephalus happens there or at the aqueduct. The rule: what lies before the block dilates and what lies after it stays normal, so a blocked foramen of Monro on one side dilates only that lateral ventricle.",
     "durAr": 9.0,
     "durEn": 9.6,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-brain/page-15.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-15-en.mp3",
     "titleEn": "Fourth ventricle",
     "captionAr": "السلايد دي عن الـ fourth ventricle: موجود في الـ posterior fossa بين الـ brain stem والـ cerebellum، وبيتواصل مع الـ third ventricle فوق عن طريق قناة ضيقة جداً اسمها aqueduct of Sylvius. وبعدين الـ Basal cisterns: الـ CSF في الـ basal cisterns بيحيط بتراكيب الـ brain stem.\n\nمن الـ4th ventricle الـCSF بيطلع من تلات مخارج: foramina of Luschka الاتنين على الجناب وforamen of Magendie في الـmidline، وكمان بينزل في الـcentral canal بتاع الحبل الشوكي. ولو الـaqueduct of Sylvius اتسد، الـlateral ventricles والـ3rd بيتوسعوا والـ4th بيفضل عادي، وده اللي بيحدد level of obstruction على الـCT.",
     "captionEn": "This slide covers the fourth ventricle: it lies in the posterior fossa between the brain stem and cerebellum, and it communicates with the third ventricle above through a very narrow canal called the aqueduct of Sylvius. Then the basal cisterns: CSF in the basal cisterns surrounds the brain stem structures.\n\nThe CSF leaves the fourth ventricle through three exits: the two foramina of Luschka at the sides and the foramen of Magendie in the midline, and some passes down the central canal of the spinal cord. If the aqueduct of Sylvius blocks, the lateral and third ventricles dilate while the fourth stays normal, and that is how the level of obstruction is read on CT.",
     "durAr": 17.7,
     "durEn": 19.1,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-brain/page-16.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-16-en.mp3",
     "titleEn": "Fissures",
     "captionAr": "السلايد دي عن الـ Fissures: الـ interhemispheric fissure بيفصل الـ cerebral hemispheres عن بعض؛ والـ Sylvian fissures بتفصل الـ frontal عن الـ temporal lobes.\n\nالـSylvian fissure أكبر fissure على الجناب، وبيفصل الـtemporal عن الـfrontal والـparietal، وجواه CSF؛ والـinterhemispheric fissure بين النصين وجواه الـfalx والـCSF. والفرق إن الـsulci الصغيرة بين الـgyri جوه الفص الواحد، أما بين الفصوص فالفاصل شارع كبير اسمه fissure.",
     "captionEn": "This slide covers the fissures: the interhemispheric fissure separates the cerebral hemispheres, and the Sylvian fissures separate the frontal and temporal lobes.\n\nThe Sylvian fissure is the largest fissure on the lateral aspect: it separates the temporal lobe from the frontal and parietal lobes and carries CSF, while the interhemispheric fissure lies between the hemispheres and contains the falx and CSF. The small sulci separate gyri within one lobe, whereas between lobes the divider is a large street called a fissure.",
     "durAr": 9.3,
     "durEn": 8.4,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-brain/page-17.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Main CSF cisterns",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 18,
     "img": "Assets/cta-brain/page-18.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-18-en.mp3",
     "titleEn": "Cisterns viewed at high pontine level",
     "captionAr": "السلايد دي صورة عنوانها 1. Cisterns Viewed at High Pontine Level. الـ legend: الأزرق = Suprasellar Cistern، الأحمر = 4th Ventricle، الأصفر/البرتقالي = Circummesencephalic Cistern. والرسمة التوضيحية على اليمين مكتوب عليها: Pons، Top of fourth ventricle، Suprasellar cistern، Circummesence[phalic] cistern.\n\nالـcisterna magna (cerebellomedullary) تحت الـcerebellum عند الـcranio-cervical junction، والـprepontine cistern قدام الـpons، والـpremedullary cistern تحت الـpons قدام الـmedulla. الدكتور شدد إن الـcisterns بتتسأل بالاسم على الصور، مش بشكل عام.",
     "captionEn": "This slide is an image titled cisterns viewed at high pontine level. The legend reads blue for the suprasellar cistern, red for the fourth ventricle and orange for the circummesencephalic cistern. The diagram on the right labels the pons, the top of the fourth ventricle, the suprasellar cistern and the circummesencephalic cistern.\n\nThe cisterna magna, or cerebellomedullary cistern, lies under the cerebellum at the cranio-cervical junction, the prepontine cistern lies in front of the pons, and the premedullary cistern sits below the pons in front of the medulla. The doctor stressed that cisterns are asked by name on the images, not in general terms.",
     "durAr": 23.2,
     "durEn": 21.5,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-brain/page-19.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-19-en.mp3",
     "titleEn": "Cisterns viewed at level of cerebral peduncles",
     "captionAr": "السلايد دي عنوانها 2. Cisterns Viewed at Level of Cerebral Peduncles. الـ legend: الأزرق = Suprasellar Cistern، الأحمر = Quadrigeminal Cistern، الأصفر = Sylvian Cistern. والرسمة على اليمين مكتوب عليها: Cerebral peduncles، Suprasellar cistern، Circummesencephalic cistern، Quadrigeminal cistern.\n\nالـinterpeduncular cistern بين الـtwo cerebral peduncles بتوع الـmidbrain، والـquadrigeminal cistern شكلها رومبوس مش زي الطبق وموقعها تحت الـsplenium، والـsuprasellar cistern فوق الـsella turcica تحت الـhypothalamus.",
     "captionEn": "This slide is titled cisterns viewed at level of cerebral peduncles. The legend reads blue for the suprasellar cistern, red for the quadrigeminal cistern and orange for the Sylvian cistern. The diagram labels the cerebral peduncles, suprasellar cistern, circummesencephalic cistern and quadrigeminal cistern.\n\nThe interpeduncular cistern sits between the two cerebral peduncles of the midbrain, the quadrigeminal cistern has a rhomboid shape rather than a dish shape and lies just under the splenium, and the suprasellar cistern lies above the sella turcica below the hypothalamus.",
     "durAr": 25.2,
     "durEn": 19.6,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-brain/page-20.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-20-en.mp3",
     "titleEn": "Cisterns viewed at high mid-brain level",
     "captionAr": "السلايد دي عنوانها 3. Cisterns Viewed at High Mid-Brain Level. الرسمة على اليمين مكتوب عليها: Sylvian cistern، Interhemispheric cistern، Quadrigeminal cistern، Temporal horn of lateral ventricle، Occipital horn of lateral ventricle. وفي صورة الـ CT على الشمال فيه دايرة صفراء حوالين الـ Sylvian cistern وقوس أصفر تحت.\n\nالـquadrigeminal cistern سُميت كده لأن ليها أربع أضلاع فشكلها رومبوس، وجواها الـpineal gland وليها سويقة من تحت — ودي حاجة الدكتور قال إنها بتتسأل على الـCT.",
     "captionEn": "This slide is titled cisterns viewed at high mid-brain level. The diagram on the right labels the Sylvian cistern, the interhemispheric cistern, the quadrigeminal cistern, the temporal horn of the lateral ventricle and the occipital horn of the lateral ventricle. The CT image on the left has a yellow circle around the Sylvian cistern and a yellow arc below.\n\nThe quadrigeminal cistern is named for its four sides, which give it a rhomboid shape, and the pineal gland sits inside it with its stalk below, something the doctor said is asked on CT.",
     "durAr": 21.8,
     "durEn": 21.6,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-brain/page-21.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-21-en.mp3",
     "titleEn": "Circulation of cerebrospinal fluid (CSF)",
     "captionAr": "السلايد دي رسمة Circulation of Cerebrospinal Fluid (CSF). الأسماء المكتوبة: Superior sagittal sinus، Choroid plexus، Interventricular foramen، Third ventricle، Cerebral aqueduct، Lateral aperture، Fourth ventricle، Median aperture، Central canal of spinal cord، Arachnoid villus، Subarachnoid space، Arachnoid mater، Meningeal dura mater، Periosteal dura mater، Right lateral ventricle (deep to cut)، Choroid plexus of fourth ventricle. والخطوات: 1 CSF is produced by the choroid plexus of each ventricle؛ 2 CSF flows through the ventricles and into the subarachnoid space via the median and lateral apertures، وبعضه بيمشي في central canal of the spinal cord؛ 3 CSF flows through the subarachnoid space؛ 4 CSF is absorbed into the dural venous sinuses via the arachnoid villi.\n\nترتيب الدورة اللي بيتسأل عليه: lateral ventricles ← foramen of Monro ← 3rd ventricle ← aqueduct of Sylvius ← 4th ventricle ← foramina of Luschka وMagendie ← subarachnoid space ← absorption في الـarachnoid villi جوه الـdural sinuses. والجملة اللي لخصها الدكتور: كورويد بليكسس بيعمل، أراكنويد فيلاي بتصرّف.",
     "captionEn": "This slide is a diagram of the circulation of cerebrospinal fluid. The labels are: superior sagittal sinus, choroid plexus, interventricular foramen, third ventricle, cerebral aqueduct, lateral aperture, fourth ventricle, median aperture, central canal of spinal cord, arachnoid villus, subarachnoid space, arachnoid mater, meningeal dura mater, periosteal dura mater, right lateral ventricle deep to cut, and choroid plexus of fourth ventricle. The steps are: 1, CSF is produced by the choroid plexus of each ventricle; 2, CSF flows through the ventricles and into the subarachnoid space via the median and lateral apertures, and some flows through the central canal of the spinal cord; 3, CSF flows through the subarachnoid space; 4, CSF is absorbed into the dural venous sinuses via the arachnoid villi.\n\nThe order of the circulation that gets asked: lateral ventricles, foramen of Monro, third ventricle, aqueduct of Sylvius, fourth ventricle, the foramina of Luschka and Magendie, the subarachnoid space, then absorption through the arachnoid villi into the dural sinuses. The doctor's summary sentence: the choroid produces and the arachnoid drains.",
     "durAr": 55.8,
     "durEn": 59.0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-brain/page-22.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-22-en.mp3",
     "titleEn": "The brain",
     "captionAr": "السلايد دي بتقول إن الـ brain بيتكوّن من: • Cerebrum؛ • Cerebellum؛ • Brain stem.",
     "captionEn": "This slide says the brain is composed of the cerebrum, the cerebellum and the brain stem.",
     "durAr": 6.2,
     "durEn": 5.9,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-brain/page-23.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-23-en.mp3",
     "titleEn": "Cerebrum",
     "captionAr": "السلايد دي عن الـ cerebrum: هو largest part of the brain وبيتكوّن من right و left hemispheres، وبيؤدي higher functions زي interpreting و touch و vision و hearing، وكمان speech و reasoning و emotions و learning و fine control of movement. والـ cerebral hemispheres فيها distinct fissures بتقسم المخ لـ lobes، وكل hemisphere فيه 4 lobes: frontal، temporal، parietal، و occipital.\n\nوظايف الفصوص اللي قالها: الـfrontal للتفكير والإبداع والمشاعر والحركة والشخصية وهو أكبر فص، والـparietal للإحساس والحركة مع الـfrontal، والـtemporal للسمع والكلام، والـoccipital للرؤية. وكل فص اسمه على اسم العظم اللي فوقه.",
     "captionEn": "This slide covers the cerebrum: it is the largest part of the brain, made of right and left hemispheres, and it performs higher functions such as interpreting, touch, vision and hearing, as well as speech, reasoning, emotions, learning and fine control of movement. The hemispheres have distinct fissures that divide the brain into lobes, and each hemisphere has four lobes: frontal, temporal, parietal and occipital.\n\nThe lobe functions he gave: the frontal lobe handles thinking, creativity, emotion, movement and personality and is the largest lobe, the parietal lobe handles sensation and movement together with the frontal, the temporal lobe handles hearing and speech, and the occipital lobe handles vision. Each lobe is named after the skull bone overlying it.",
     "durAr": 27.1,
     "durEn": 24.8,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-brain/page-24.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-24-en.mp3",
     "titleEn": "Brain lobes on CT",
     "captionAr": "السلايد دي فيها صورتين CT: Brain lobes - CT brain (inferior slice) و Brain lobes - CT brain (superior slice). في الـ inferior slice: الـ frontal lobes في الـ anterior cranial fossae، والـ temporal lobes في الـ middle cranial fossae، والـ cerebellum والـ brain stem في الـ posterior fossa. وفي الـ superior slice: على الجانبين الـ frontal lobes منفصلين عن الـ parietal lobes بـ central sulcus. وملاحظة: الـ large frontal lobes compared to parietal and occipital lobes.",
     "captionEn": "This slide has two CT images, brain lobes on an inferior slice and on a superior slice. On the inferior slice the frontal lobes are in the anterior cranial fossae, the temporal lobes in the middle cranial fossae, and the cerebellum and brain stem in the posterior fossa. On the superior slice the frontal lobes are separated from the parietal lobes on both sides by the central sulcus, with the note that the frontal lobes are large compared with the parietal and occipital lobes.",
     "durAr": 26.9,
     "durEn": 25.6,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-brain/page-25.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-25.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-25-en.mp3",
     "titleEn": "Cerebellum",
     "captionAr": "السلايد دي عن الـ cerebellum: موجود تحت الـ cerebrum، وعبارة عن two hemishperes مع midline structure اسمها vermis، ووظيفته إنه coordinate muscle movements، maintain posture، و balance. وملاحظة: الـ gyri في الـ cerebellum اسمها foli[a].",
     "captionEn": "This slide covers the cerebellum: it is located under the cerebrum, consists of two hemispheres with a midline structure called the vermis, and its function is to coordinate muscle movements, maintain posture and balance. The note is that the gyri in the cerebellum are called folia.",
     "durAr": 16.4,
     "durEn": 16.6,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/cta-brain/page-26.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-26.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-26-en.mp3",
     "titleEn": "Brainstem",
     "captionAr": "السلايد دي عن الـ brainstem: هو lower extension of the brain، موجود in front of the cerebellum ومتصل بالـ spinal cord، وبيتكوّن من three structures: the midbrain، pons، و medulla oblongata. وبيؤدي many automatic functions زي breathing، heart rate، body temperature، wake and sleep cycles، digestion، sneezing، coughing، vomiting، و swallowing. وعشرة من الاتناشر cranial nerve بتبدأ من الـ brainstem. وتدمير المناطق دي بيسبب brain death، ومن غير الوظائف دي الإنسان مش يقدر يعيش.",
     "captionEn": "This slide covers the brainstem: it is the lower extension of the brain, located in front of the cerebellum and connected to the spinal cord, and consists of three structures, the midbrain, pons and medulla oblongata. It performs automatic functions such as breathing, heart rate, body temperature, wake and sleep cycles, digestion, sneezing, coughing, vomiting and swallowing, and ten of the twelve cranial nerves originate in the brainstem. Destruction of these regions causes brain death, and without these key functions humans cannot survive.",
     "durAr": 33.2,
     "durEn": 34.3,
     "titleOnly": false
    },
    {
     "n": 27,
     "img": "Assets/cta-brain/page-27.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-27.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-27-en.mp3",
     "titleEn": "Grey and white matter",
     "captionAr": "السلايد دي عن الـ Grey / white matter: المخ بيتكوّن من grey و white matter structures، وبيتفوقوا على الـ CT باختلاف الـ density. الـ White matter فيه high content of myelinated axons، والـ Grey matter فيه relatively few axons و higher number of cell bodies. وبما إن الـ myelin مادة دهنية، فكثافته relatively low مقارنة بالـ cellular grey matter، وعشان كده الـ white matter بيبان blacker من الـ grey matter.\n\nسبب التسمية بيتلخبط الطلبة: الـwhite matter سموه كده لأنه في العينة الطبيعية لونه فاتح لأن الـmyelin دهني، لكن على الـCT بيبان أغمق (hypodense) من الـgrey — يعني الدنيا معكوسة على الصورة. والأرقام تقريبًا: air ‎-1000، fat ‎-100، water والـCSF حوالي ٠، الدم ‎+75، العظم والكالسيوم ‎+400 لـ+1000، والميتال فوق ‎+1000. ونفس الصورة بتتشاف مرة على brain window ومرة على bone window.",
     "captionEn": "This slide covers grey and white matter: the brain consists of grey and white matter structures that are differentiated on CT by differences in density. White matter has a high content of myelinated axons, while grey matter contains relatively few axons and a higher number of cell bodies. Because myelin is a fatty substance of relatively low density compared with cellular grey matter, white matter appears blacker than grey matter.\n\nThe naming confuses students: white matter is named for its pale look in the specimen, because myelin is fatty, yet on CT it appears darker, hypodense, than grey matter, so the picture is the reverse of the specimen. The rough numbers are air -1000, fat -100, water and CSF around 0, blood +75, bone and calcium +400 to +1000, and metal above +1000. The same image is read once on a brain window and once on a bone window.",
     "durAr": 28.4,
     "durEn": 23.0,
     "titleOnly": false
    },
    {
     "n": 28,
     "img": "Assets/cta-brain/page-28.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-28.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-28-en.mp3",
     "titleEn": "Grey matter structures",
     "captionAr": "السلايد دي بتعدّ Important grey matter structures visible on CT: • Cortex، insula؛ • Basal ganglia (lentiform nucleus + caudate nucleus)؛ • Thalamus.\n\nالـbasal ganglia والـthalamus محطات (relay stations) للـgrey matter جوه الـwhite matter: بتستقبل وتبعت الإشارة. والـlentiform nucleus نفسها عبارة عن globus pallidus وputamen.",
     "captionEn": "This slide lists the important grey matter structures visible on CT: the cortex and insula; the basal ganglia, made of the lentiform nucleus and the caudate nucleus; and the thalamus.\n\nThe basal ganglia and thalamus are relay stations of grey matter sitting inside the white matter: they receive signals and pass them on. The lentiform nucleus itself is made of the globus pallidus and the putamen.",
     "durAr": 11.4,
     "durEn": 11.6,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "tag": "Protective layers",
     "q": "Which of these is listed among the brain protective layers?",
     "opts": [
      "Meninges",
      "Pleura",
      "Pericardium",
      "Peritoneum"
     ],
     "a": 0,
     "ex": "Slide 2 lists the skull, the meninges and the CSF."
    },
    {
     "tag": "Skull",
     "q": "How many bones form the skull?",
     "opts": [
      "8",
      "6",
      "10",
      "12"
     ],
     "a": 0,
     "ex": "Slide 3: the skull is formed from 8 bones."
    },
    {
     "tag": "Sutures",
     "q": "Which of these is one of the main sutures?",
     "opts": [
      "Lambdoid",
      "Coracoid",
      "Deltoid",
      "Sagittal sinus"
     ],
     "a": 0,
     "ex": "Slide 4 lists coronal, sagittal, lambdoid and squamosal."
    },
    {
     "tag": "Cranial fossae",
     "q": "How many distinct areas are there inside the skull?",
     "opts": [
      "3",
      "2",
      "4",
      "5"
     ],
     "a": 0,
     "ex": "Slide 6: three distinct areas, the anterior, middle and posterior fossae."
    },
    {
     "tag": "Meninges",
     "q": "The brain and spinal cord are covered by how many layers of tissue called meninges?",
     "opts": [
      "3",
      "2",
      "4",
      "1"
     ],
     "a": 0,
     "ex": "Slide 7: three layers of tissue called meninges."
    },
    {
     "tag": "Ventricles",
     "q": "Which ventricles are paired?",
     "opts": [
      "Lateral ventricles",
      "Third ventricle",
      "Fourth ventricle",
      "None of them"
     ],
     "a": 0,
     "ex": "Slide 13: the lateral ventricles are paired."
    },
    {
     "tag": "Fissures",
     "q": "The interhemispheric fissure separates the:",
     "opts": [
      "cerebral hemispheres",
      "cerebellar hemispheres",
      "thalamus from the midbrain",
      "lateral ventricles"
     ],
     "a": 0,
     "ex": "Slide 16: the interhemispheric fissure separates the cerebral hemispheres."
    },
    {
     "tag": "Grey matter",
     "q": "Which of these is listed among the grey matter structures visible on CT?",
     "opts": [
      "Basal ganglia",
      "Corpus callosum",
      "Internal capsule",
      "Corona radiata"
     ],
     "a": 0,
     "ex": "Slide 28 lists the basal ganglia among the grey matter structures."
    }
   ],
   "partLecture": 2,
   "part": null,
   "label": "2",
   "kickerEn": "Lecture 2",
   "kickerAr": "المحاضرة ٢"
  },
  {
   "n": 3,
   "status": "ready",
   "titleAr": "المحاضرة ٣ — الـ axial sections والـ arterial supply والـ venous drainage",
   "titleEn": "Lecture 3 — Axial sections, arterial supply and venous drainage",
   "source": "2.BRAIN.pdf · pages 29–45",
   "rangeAr": "١٧ سلايد",
   "rangeEn": "17 slides",
   "summaryAr": "المحاضرة دي بتكمّل من الـ white matter: الـ internal capsules اللي بتوصل بالـ corona radiata من فوق وبالـ brain stem من تحت، والـ corpus callosum اللي بيعمل arch فوق الـ lateral ventricles وبيوصل نصفي الـ brain. وبعدها الـ axial sections بتاعة الـ CT head مقسّمة لمجموعتين: posterior fossa cuts (above the foramen magnum، level of the fourth ventricle، above the fourth ventricular level، tentorial) وsupratentorial cuts (third ventricular level، lateral ventricular level، above the ventricular level)، وكل مستوى من دول بسلايد CT متسمّي بالحروف فيه كل الـ structures: الـ orbit والـ sphenoid sinus والـ temporal lobe والـ external auditory canal والـ mastoid air cells والـ cerebellar hemispheres، وبعدها الـ dorsum sellae والـ basilar artery والـ Sylvian fissure والـ suprasellar cistern والـ midbrain والـ fourth ventricle، والـ falx cerebri والـ third ventricle والـ quadrigeminal plate cistern، والـ caudate nucleus والـ ant وpost limb الـ internal capsule والـ globus pallidus and putamen والـ thalamus والـ pineal gland والـ choroid plexus والـ straight sinus، والـ genu والـ splenium والـ body of lateral ventricle والـ superior sagittal sinus، وأخيراً الـ sulcus والـ gyrus. وآخر جزء عن الـ arterial blood supply: الـ anterior circulation (ICAs) والـ posterior circulation (vertebro-basilar) والـ Circle of Willis، وتفاصيل الـ ICAs (من الـ CCA عند C4، الـ carotid canal، سبعة segments، والـ supraclinoid اللي بيدي ACA وMCA)، وخمس segments للـ ACA (A1–A5)، وتلات segments للـ MCA (M1–M3)، والـ vertebral arteries من الـ subclavian لحد ما تكوّن الـ basilar اللي بيتفرّع لـ PCAs.",
   "summaryEn": "This lecture continues from the white matter: the internal capsules, which connect with the corona radiata above and the brain stem below, and the corpus callosum, which arches over the lateral ventricles and connects the two hemispheres. It then takes the axial sections of the CT head in two groups, the posterior fossa cuts (above the foramen magnum, level of the fourth ventricle, above the fourth ventricular level, tentorial) and the supratentorial cuts (third ventricular level, lateral ventricular level, above the ventricular level), with a labelled CT slide for each level: the orbit, sphenoid sinus, temporal lobe, external auditory canal, mastoid air cells and cerebellar hemispheres; then the dorsum sellae, basilar artery, Sylvian fissure, suprasellar cistern, midbrain and fourth ventricle; the falx cerebri, third ventricle and quadrigeminal plate cistern; the caudate nucleus, anterior and posterior limbs of the internal capsule, globus pallidus and putamen, thalamus, pineal gland, choroid plexus and straight sinus; the genu and splenium of the corpus callosum, body of the lateral ventricle and superior sagittal sinus; and finally the sulcus and gyrus. The last part covers the arterial blood supply: the anterior circulation of the ICAs, the posterior vertebro-basilar circulation and the Circle of Willis, with the ICAs from the bifurcation of the CCAs at C4 through the carotid canal, their seven segments and the supraclinoid segment giving the ACA and MCA, the five ACA segments A1 to A5, the three MCA segments M1 to M3, and the vertebral arteries from the subclavian until they form the basilar artery, which bifurcates into the PCAs.",
   "objectivesAr": [
    "يوصف الـ internal capsules والـ corpus callosum.",
    "يعدّد الـ posterior fossa cuts والـ supratentorial cuts.",
    "يحدد الـ structures على كل مستوى من مستويات الـ axial CT.",
    "يشرح الـ arterial supply والـ Circle of Willis.",
    "يسمّي segments الـ ICA والـ ACA والـ MCA."
   ],
   "objectivesEn": [
    "Describe the internal capsules and the corpus callosum.",
    "List the posterior fossa cuts and the supratentorial cuts.",
    "Identify the structures at each axial CT level.",
    "Explain the arterial supply and the Circle of Willis.",
    "Name the segments of the ICA, the ACA and the MCA."
   ],
   "slides": [
    {
     "n": 29,
     "img": "Assets/cta-brain/page-29.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-29.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-29-en.mp3",
     "titleEn": "White matter structures",
     "captionAr": "السلايد دي عن الـ white matter structures. الـ internal capsules هي white matter tracts بتوصل مع الـ corona radiata من فوق، ومع الـ brain stem من تحت. والـ corpus callosum هو white matter tract موجود في الـ midline، بيعمل arch فوق الـ lateral ventricles، وبيوصل الـ white matter بتاعة الـ left والـ right cerebral hemispheres.\n\nالسلايد دي الدكتور قال عليها إنها من أهم السلايدات في البرين، لأنها بتجمع المسار كله: cortex ← corona radiata ← internal capsule ← brainstem والـspinal cord. الـinternal capsule ممر ضيق بين الـthalamus من جوه والـlentiform من بره، وأي إصابة صغيرة فيها بتعمل paralysis كبير في الناحية التانية (زي الـlacunar infarcts). والتشبيه اللي قاله: لوحة الكهرباء، كل الأسلاك بتتجمع في ماسورة واحدة تنزل في الحيط — والماسورة دي هي الـinternal capsule. وفوق الـcorona radiata الألياف بتتفرش في الـcentrum semiovale.",
     "captionEn": "White matter structures. The internal capsules are white matter tracts which connect with the corona radiata superiorly and with the brain stem inferiorly. The corpus callosum is a white matter tract located in the midline; it arches over the lateral ventricles and connects the white matter of the left and right cerebral hemispheres.\n\nThe doctor called this one of the most important slides in the brain because it collects the whole pathway: cortex to corona radiata to internal capsule to brainstem and spinal cord. The internal capsule is a narrow passage between the thalamus medially and the lentiform nucleus laterally, and a small lesion there causes a large paralysis on the opposite side, as in lacunar infarcts. His image was an electrical panel where all the wires gather into one pipe down the wall, and that pipe is the internal capsule. Above the corona radiata the fibres spread out as the centrum semiovale.",
     "durAr": 18.9,
     "durEn": 21.0,
     "titleOnly": false
    },
    {
     "n": 30,
     "img": "Assets/cta-brain/page-30.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-30.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-30-en.mp3",
     "titleEn": "Axial CT slices of the head",
     "captionAr": "السلايد دي عبارة عن mosaic فيه عدد كبير من صور الـ axial CT للـ head جنب بعض، من غير أي labels خالص، فمفيش أسماء ولا أرقام مكتوبة عليها. اللي بيتشاف هو شكل الـ brain في الـ axial plane بتاع الـ CT، من الـ cuts اللي تحت خالص لحد الـ cuts اللي فوق، وكل صورة جنبها اللي بعدها.\n\nإزاي تعرف أنت فين على القطع: أول حاجة تبص على الـlateral ventricles — لو باينة يبقى أنت في مستوى الـbasal ganglia والـventricles، ولو مش باينة يبقى أنت فوق في الـcentrum semiovale أو تحت عند الـskull base. والترتيب من تحت لفوق: medulla وcerebellum ← pons والـ4th ventricle ← midbrain والـcisterns ← suprasellar والـbasal ganglia والـ3rd ventricle ← lateral ventricles والـinternal capsule ← corona radiata وbody of corpus callosum ← centrum semiovale ← vertex.",
     "captionEn": "This slide is a mosaic of axial CT images of the head placed side by side, with no labels written on them at all. What is shown is the appearance of the brain in the axial plane on CT, running through the cuts one after another.\n\nTo know where you are on a cut, look first at the lateral ventricles: if they are visible you are at the level of the basal ganglia and ventricles, and if they are not you are either above in the centrum semiovale or below at the skull base. The order from below up runs medulla and cerebellum, pons and fourth ventricle, midbrain and cisterns, suprasellar level with basal ganglia and third ventricle, lateral ventricles with internal capsule, corona radiata and body of the corpus callosum, centrum semiovale, then the vertex.",
     "durAr": 17.3,
     "durEn": 14.2,
     "titleOnly": false
    },
    {
     "n": 31,
     "img": "Assets/cta-brain/page-31.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-31.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-31-en.mp3",
     "titleEn": "Axial sections of CT head",
     "captionAr": "السلايد دي بتقسّم الـ axial sections بتاعة الـ CT head لمجموعتين. الـ POSTERIOR FOSSA CUTS فيها أربع مستويات: above the foramen magnum level، وlevel of the fourth ventricle، وabove the fourth ventricular level، وtentorial. والـ SUPRATENTORIAL CUTS فيها تلات مستويات: third ventricular level، وlateral ventricular level، وabove the ventricular level.\n\nالعلامة اللي بتميز كل مستوى: عند الـtentorial cut الـcerebellum بيختفي، وعند مستوى الـ3rd ventricle بيبان الـquadrigeminal cistern، وعند مستوى الـlateral ventricles بيبان الـinternal capsule والـthalamus، وفوق كده corona radiata وبعدها centrum semiovale.",
     "captionEn": "Axial sections of CT head. The posterior fossa cuts are four: above the foramen magnum level, level of the fourth ventricle, above the fourth ventricular level and tentorial. The supratentorial cuts are three: third ventricular level, lateral ventricular level and above the ventricular level.\n\nThe landmark for each level: at the tentorial cut the cerebellum disappears, at the third ventricular level the quadrigeminal cistern appears, at the lateral ventricular level the internal capsule and thalamus appear, and above that come the corona radiata and then the centrum semiovale.",
     "durAr": 21.5,
     "durEn": 19.4,
     "titleOnly": false
    },
    {
     "n": 32,
     "img": "Assets/cta-brain/page-32.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-32.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-32-en.mp3",
     "titleEn": "Normal anatomy — posterior fossa",
     "captionAr": "السلايد دي صورة CT axial مكتوب عليها الحروف من A لـ F. A هو الـ ORBIT، وB هو الـ SPHENOID SINUS، وC هو الـ TEMPORAL LOBE، وD هو الـ EXTERNAL AUDITORY CANAL، وE هي الـ MASTOID AIR CELLS، وF هي الـ CEREBELLAR HEMISPHERES.",
     "captionEn": "A labelled axial CT image with the letters A to F. A is the orbit, B the sphenoid sinus, C the temporal lobe, D the external auditory canal, E the mastoid air cells and F the cerebellar hemispheres.",
     "durAr": 17.6,
     "durEn": 14.8,
     "titleOnly": false
    },
    {
     "n": 33,
     "img": "Assets/cta-brain/page-33.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-33.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-33-en.mp3",
     "titleEn": "Normal anatomy — level of the fourth ventricle",
     "captionAr": "السلايد دي صورة CT axial مكتوب عليها A لـ G. A هو الـ Frontal Lobe، وB هو الـ Frontal Bone (Superior Surface of Orbital Part)، وC هو الـ Dorsum Sellae، وD هو الـ Basilar Artery، وE هو الـ Temporal Lobe، وF هي الـ Mastoid Air Cells، وG هو الـ Cerebellar Hemisphere.",
     "captionEn": "A labelled axial CT image with the letters A to G: A frontal lobe, B frontal bone (superior surface of orbital part), C dorsum sellae, D basilar artery, E temporal lobe, F mastoid air cells, G cerebellar hemisphere.",
     "durAr": 19.6,
     "durEn": 19.2,
     "titleOnly": false
    },
    {
     "n": 34,
     "img": "Assets/cta-brain/page-34.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-34.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-34-en.mp3",
     "titleEn": "Normal anatomy — suprasellar level",
     "captionAr": "السلايد دي صورة CT axial بحروف من A لـ G. A هو الـ FRONTAL LOBE، وB هو الـ SYLVIAN FISSURE، وC هو الـ TEMPORAL LOBE، وD هو الـ SUPRASELLAR CISTERN، وE هو الـ MIDBRAIN، وF هو الـ FOURTH VENTRICLE، وG هو الـ CEREBELLAR HEMISPHERE.",
     "captionEn": "A labelled axial CT image with the letters A to G: A frontal lobe, B Sylvian fissure, C temporal lobe, D suprasellar cistern, E midbrain, F fourth ventricle, G cerebellar hemisphere.",
     "durAr": 19.1,
     "durEn": 16.9,
     "titleOnly": false
    },
    {
     "n": 35,
     "img": "Assets/cta-brain/page-35.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-35.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-35-en.mp3",
     "titleEn": "Normal anatomy — third ventricular level",
     "captionAr": "السلايد دي صورة CT axial بحروف من A لـ F. A هو الـ FALX CEREBRI، وB هو الـ FRONTAL LOBE، وC هو الـ ANTERIOR HORN LAT VENTRICLE، وD هو الـ THIRD VENTRICLE، وE هو الـ QUADRIGEMINAL PLATE CISTERN، وF هو الـ CEREBELLUM.",
     "captionEn": "A labelled axial CT image with the letters A to F: A falx cerebri, B frontal lobe, C anterior horn of the lateral ventricle, D third ventricle, E quadrigeminal plate cistern, F cerebellum.",
     "durAr": 20.1,
     "durEn": 14.9,
     "titleOnly": false
    },
    {
     "n": 36,
     "img": "Assets/cta-brain/page-36.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-36.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-36-en.mp3",
     "titleEn": "Normal anatomy — lateral ventricular level",
     "captionAr": "السلايد دي صورة CT axial بحروف من A لـ I. A هو الـ ANTERIOR HORN LAT VENTRICLE، وB هو الـ CAUDATE NUCLEUS، وC هو الـ ANT LIMB INT CAPSULE، وD هو الـ GLOBUS PALLIDUS AND PUTAMEN، وE هو الـ POST LIMB INT CAPSULE، وF هو الـ THIRD VENTRICLE، وG هو الـ QUADRIGEMINAL PLATE CISTERN، وH هو الـ CEREBELLAR VERMIS، وI هو الـ OCCIPITAL LOBE.\n\nالـinternal capsule هنا باينة بأجزائها: anterior limb وgenu وposterior limb، وهي ماشية بين الـcaudate والـthalamus من جوه والـlentiform (globus pallidus وputamen) من بره. وأي ليزيون صغيرة في الـposterior limb بتعمل deficit حركي كبير في الناحية التانية.",
     "captionEn": "A labelled axial CT image with the letters A to I: A anterior horn of the lateral ventricle, B caudate nucleus, C anterior limb of the internal capsule, D globus pallidus and putamen, E posterior limb of the internal capsule, F third ventricle, G quadrigeminal plate cistern, H cerebellar vermis, I occipital lobe.\n\nThe internal capsule is visible here in its parts, the anterior limb, the genu and the posterior limb, running between the caudate and thalamus medially and the lentiform nucleus, globus pallidus and putamen, laterally. A small lesion in the posterior limb causes a large motor deficit on the opposite side.",
     "durAr": 24.9,
     "durEn": 24.1,
     "titleOnly": false
    },
    {
     "n": 37,
     "img": "Assets/cta-brain/page-37.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-37.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-37-en.mp3",
     "titleEn": "Normal anatomy — genu of the corpus callosum",
     "captionAr": "السلايد دي صورة CT axial بحروف من A لـ G. A هو الـ GENU OF CORPUS CALLOSUM، وB هو الـ ANT HORN OF LATERAL VENTRICLE، وC هو الـ INT CAPSULE، وD هو الـ THALAMUS، وE هي الـ PINEAL GLAND، وF هو الـ CHOROID PLEXUS، وG هو الـ STRAIGHT SINUS.\n\nالـcorpus callosum أكبر commissure، وله أربع أجزاء بالاسم: rostrum وgenu وbody وsplenium. على الـaxial بيبان شريط بيعبر الـmidline، وهو المكان الوحيد اللي مفيهوش خط فاصل بين الفصين؛ وعلى الـsagittal بيبان قوس C-shape فوق الـventricles. والـpineal gland جوه الـquadrigeminal cistern تحت الـsplenium على طول، وأي ليزيون في الـsplenium بتعمل disconnection syndrome ومشاكل رؤية لأنه بيربط الـoccipital.",
     "captionEn": "A labelled axial CT image with the letters A to G: A genu of the corpus callosum, B anterior horn of the lateral ventricle, C internal capsule, D thalamus, E pineal gland, F choroid plexus, G straight sinus.\n\nThe corpus callosum is the largest commissure and has four named parts: rostrum, genu, body and splenium. On axial cuts it appears as a band crossing the midline, the one place where no separating line is seen between the hemispheres, and on sagittal images it arches as a C-shape above the ventricles. The pineal gland lies inside the quadrigeminal cistern directly under the splenium, and a lesion in the splenium produces a disconnection syndrome with visual problems because it connects the occipital lobes.",
     "durAr": 18.3,
     "durEn": 19.8,
     "titleOnly": false
    },
    {
     "n": 38,
     "img": "Assets/cta-brain/page-38.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-38.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-38-en.mp3",
     "titleEn": "Normal anatomy — above the ventricular level",
     "captionAr": "السلايد دي صورة CT axial بحروف من A لـ G. A هو الـ FALX CEREBRI، وB هو الـ FRONTAL LOBE، وC هو الـ BODY OF LATERAL VENTRICLE، وD هو الـ SPLENIUM OF CORPUS CALLOSUM، وE هو الـ PARIETAL LOBE، وF هو الـ OCCIPITAL LOBE، وG هو الـ SUPERIOR SAGITTAL SINUS.\n\nفوق مستوى الـventricles الألياف بتتفرش في الـcorona radiata وبعدها الـcentrum semiovale، وده اللي بيبان في القطع العلوي كمساحة white matter واسعة. ولسه بيبان هنا body of the corpus callosum والـfalx والـsuperior sagittal sinus.",
     "captionEn": "A labelled axial CT image with the letters A to G: A falx cerebri, B frontal lobe, C body of the lateral ventricle, D splenium of the corpus callosum, E parietal lobe, F occipital lobe, G superior sagittal sinus.\n\nAbove the ventricular level the fibres spread out as the corona radiata and then the centrum semiovale, which is what shows on the high cuts as a wide area of white matter. The body of the corpus callosum, the falx and the superior sagittal sinus are still visible here.",
     "durAr": 18.3,
     "durEn": 16.3,
     "titleOnly": false
    },
    {
     "n": 39,
     "img": "Assets/cta-brain/page-39.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-39.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-39-en.mp3",
     "titleEn": "Normal anatomy — sulci and gyri",
     "captionAr": "السلايد دي صورة CT axial بحروف من A لـ D. A هو الـ FALX CEREBRI، وB هو SULCUS، وC هو GYRUS، وD هو الـ SUPERIOR SAGGITAL SINUS. يعني السلايد دي بتوريك شكل الـ sulcus والـ gyrus على الـ CT.",
     "captionEn": "A labelled axial CT image with the letters A to D: A falx cerebri, B sulcus, C gyrus, D superior sagittal sinus.",
     "durAr": 16.6,
     "durEn": 11.2,
     "titleOnly": false
    },
    {
     "n": 40,
     "img": "Assets/cta-brain/page-40.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-40.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-40-en.mp3",
     "titleEn": "Arterial blood supply of the brain",
     "captionAr": "السلايد دي بتقول إن فيه two paired arteries مسؤولة عن الـ blood supply للـ brain: الـ Anterior circulation وهي الـ Internal carotid arteries (ICAs)، والـ Posterior circulation وهي الـ vertebro-basilar system. والـ terminal branches بتاعة الـ arteries دي بتعمل anastomotic circle اسمها الـ Circle of Willis، والفروع اللي بتطلع منها بتغذي majority الـ cerebrum.\n\nقاعدة الدكتور: الـcerebrum بياخد دمه من الـcarotid، والـcerebellum والـbrainstem من الـvertebrobasilar. وعشان كده لو شريان اتسد لازم تعرف هو بيغذي أنهي حتة عشان تحدد الـocclusion فين.",
     "captionEn": "Arterial blood supply of the brain. There are two paired arteries responsible for the blood supply to the brain: anterior circulation, the internal carotid arteries (ICAs), and posterior circulation, the vertebro-basilar system. The terminal branches of these arteries form an anastomotic circle called the Circle of Willis, and the branches arising from it supply the majority of the cerebrum.\n\nThe doctor's rule: the cerebrum is supplied by the carotid circulation and the cerebellum and brainstem by the vertebrobasilar system, so when a vessel occludes you have to know which territory it feeds to localise the occlusion.",
     "durAr": 22.4,
     "durEn": 24.0,
     "titleOnly": false
    },
    {
     "n": 41,
     "img": "Assets/cta-brain/page-41.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-41.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-41-en.mp3",
     "titleEn": "Internal carotid arteries",
     "captionAr": "السلايد دي عن الـ ICAs. بتنشأ من bifurcation الـ CCAs على مستوى C4، وبتطلع جوه الـ carotid sheath، وبتدخل الـ brain عن طريق الـ carotid canal بتاع الـ temporal bone. ومالهاش branches للـ face ولا للـ neck. وليها seven segments: cervical، petrous، lacerum، cavernous، clinoid، ophthalmic و supraclinoid. والـ supraclinoid segment هو اللي بيدي الـ ACA والـ MCA.\n\nالنقطة اللي شدد عليها: الـICA ما بتديش أي فرع في النيك ولا في الـface، هي للمخ بس — والـECA هي اللي بتغذي الـface والـneck. وده سؤال بيتسأل.",
     "captionEn": "Internal carotid arteries. The ICAs originate at the bifurcation of the CCAs at the level of C4. They ascend within the carotid sheath and enter the brain via the carotid canal of the temporal bone. There are no branches to the face or neck. They have seven segments: cervical, petrous, lacerum, cavernous, clinoid, ophthalmic and supraclinoid. The supraclinoid segment gives rise to the anterior cerebral artery (ACA) and the middle cerebral artery (MCA).\n\nThe point he stressed: the ICA gives no branches in the neck or the face, it supplies the brain only, while the ECA supplies the face and neck. That is an exam point.",
     "durAr": 26.4,
     "durEn": 29.6,
     "titleOnly": false
    },
    {
     "n": 42,
     "img": "Assets/cta-brain/page-42.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-42.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-42-en.mp3",
     "titleEn": "Internal carotid artery segments",
     "captionAr": "السلايد دي صورة بتوريك الـ internal carotid artery segments متلوّنة ومتسمّية من C1 لـ C7 على الـ CT angiography، وجنبها catheter angiogram فيه الـ petroclinal ligament. يعني الـ segments السبعة اللي اتكلمنا عنها في السلايد اللي قبلها ظاهرة هنا بالترتيب من C1 لحد C7.",
     "captionEn": "This slide shows the internal carotid artery segments, colour coded and labelled from C1 to C7 on CT angiography, next to a catheter angiogram showing the petroclinal ligament. The seven segments are laid out in order from C1 to C7.",
     "durAr": 19.0,
     "durEn": 15.2,
     "titleOnly": false
    },
    {
     "n": 43,
     "img": "Assets/cta-brain/page-43.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-43.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-43-en.mp3",
     "titleEn": "ACA segments",
     "captionAr": "السلايد دي بتقسّم الـ ACA لخمس segments. A1 (pre-communicating) أفقي وبيخلص عند الـ anterior communicating A. وA2 (post-communicating، infracallosal) رأسي من الـ ACOM لحد الـ callosomarginal A عند الـ genu بتاع الـ corpus callosum. وA3 (precallosal) بعد الـ callosomarginal artery وبيلف لورا فوق الـ corpus callosum. وA4 (supracallosal) فوق الـ body بتاع الـ corpus callosum. وA5 (postcallosal) فوق الـ body بتاع الـ corpus callosum بس posterior للـ plane بتاع الـ coronal suture.\n\nالـACA بتمشي في الـinterhemispheric fissure وبتغذي السطح الـmedial، وأجزاءها من A1 لـA5 بتتبع مسارها من الـanterior communicating لحد ما تلف فوق الـcorpus callosum.",
     "captionEn": "The ACA is divided into five segments. A1 (pre-communicating) is horizontal, terminating at the anterior communicating A. A2 (post-communicating, infracallosal) is vertical from ACOM to callosomarginal A at the genu of the corpus callosum. A3 (precallosal) is distal to the callosomarginal artery and turns directly posterior above the corpus callosum. A4 (supracallosal) lies above the body of the corpus callosum. A5 (postcallosal) lies above the body of the corpus callosum posterior to the plane of the coronal suture.\n\nThe ACA runs in the interhemispheric fissure and supplies the medial surface, and its segments from A1 to A5 follow that course from the anterior communicating artery around above the corpus callosum.",
     "durAr": 32.4,
     "durEn": 34.3,
     "titleOnly": false
    },
    {
     "n": 44,
     "img": "Assets/cta-brain/page-44.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-44.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-44-en.mp3",
     "titleEn": "Middle cerebral artery segments",
     "captionAr": "السلايد دي بتقسّم الـ MCA لتلات segments. الـ Horizontal M1-segment بيغذي parts من الـ basal ganglia والـ internal capsule. والـ Sylvian M2-segment بيغذي الـ temporal lobe والـ insular cortex وأجزاء من الـ parietal والـ frontal lobes. والـ Cortical M3-segment بيغذي الـ lateral cerebral cortex.\n\nالـMCA أكبر فرع للـICA، وبتمشي في الـlateral (Sylvian) fissure، وبتغذي معظم السطح الجانبي بما فيه المناطق الحركية والحسية والكلام — وعشان كده سدّها بيعمل أكبر deficit.",
     "captionEn": "Middle cerebral artery segments. The horizontal M1-segment supplies parts of the basal ganglia and the internal capsule. The Sylvian M2-segment supplies the temporal lobe and insular cortex, parts of the parietal and frontal lobes. The cortical M3-segment supplies the lateral cerebral cortex.\n\nThe MCA is the largest branch of the ICA and runs in the lateral, Sylvian, fissure, supplying most of the lateral surface including the motor, sensory and speech areas, which is why its occlusion causes the largest deficit.",
     "durAr": 21.4,
     "durEn": 18.8,
     "titleOnly": false
    },
    {
     "n": 45,
     "img": "Assets/cta-brain/page-45.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-45.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-45-en.mp3",
     "titleEn": "Vertebral arteries",
     "captionAr": "السلايد دي عن الـ Vertebral Arteries. بتنشأ من الـ subclavian arteries، وبعدين بتطلع لفوق عن طريق الـ foramena transversarium، وبتدخل الـ cranial cavity عن طريق الـ foramen magnum. وبعد كده الـ two vertebral arteries بيتقابلوا ويكوّنوا الـ basilar artery، والـ basilar artery بتخلص بأنها بتتفرّع لـ posterior cerebral arteries (PCA).\n\nالـbasilar artery بتمشي قدام الـpons وبتدي فروع للـcerebellum والـbrainstem، وبعدين بتتفرع لـPCA.",
     "captionEn": "Vertebral arteries. They arise from the subclavian arteries and ascend through the foramena transversarium. They enter the cranial cavity via the foramen magnum. The two vertebral arteries then converge to form the basilar artery, and the basilar artery terminates by bifurcating into the posterior cerebral arteries (PCA).\n\nThe basilar artery runs in front of the pons, gives branches to the cerebellum and brainstem, and then divides into the posterior cerebral arteries.",
     "durAr": 21.8,
     "durEn": 19.7,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "tag": "White matter",
     "q": "The internal capsules connect with the corona radiata:",
     "opts": [
      "superiorly",
      "inferiorly",
      "medially",
      "posteriorly"
     ],
     "a": 0,
     "ex": "Slide 29: connect with the corona radiata superiorly."
    },
    {
     "tag": "Axial sections",
     "q": "The tentorial cut belongs to the:",
     "opts": [
      "posterior fossa cuts",
      "supratentorial cuts",
      "lateral ventricular level",
      "third ventricular level"
     ],
     "a": 0,
     "ex": "Slide 31 lists the tentorial cut under the posterior fossa cuts."
    },
    {
     "tag": "Arterial supply",
     "q": "The posterior circulation of the brain is the:",
     "opts": [
      "vertebro-basilar system",
      "internal carotid arteries",
      "anterior cerebral arteries",
      "middle cerebral arteries"
     ],
     "a": 0,
     "ex": "Slide 40: posterior circulation is the vertebro-basilar system."
    },
    {
     "tag": "ICA",
     "q": "The ICAs originate at the bifurcation of the CCAs at the level of:",
     "opts": [
      "C4",
      "C1",
      "C2",
      "C7"
     ],
     "a": 0,
     "ex": "Slide 41: at the level of C4."
    },
    {
     "tag": "ACA",
     "q": "How many segments does the ACA have?",
     "opts": [
      "5",
      "3",
      "4",
      "7"
     ],
     "a": 0,
     "ex": "Slide 43: the ACA is divided into five segments."
    },
    {
     "tag": "MCA",
     "q": "The cortical M3-segment supplies the:",
     "opts": [
      "lateral cerebral cortex",
      "basal ganglia",
      "temporal lobe",
      "insular cortex"
     ],
     "a": 0,
     "ex": "Slide 44: Cortical M3-segment supply the lateral cerebral cortex."
    },
    {
     "tag": "Vertebral",
     "q": "The vertebral arteries enter the cranial cavity via the:",
     "opts": [
      "foramen magnum",
      "carotid canal",
      "optic canal",
      "jugular foramen"
     ],
     "a": 0,
     "ex": "Slide 45: enter the cranial cavity via the foramen magnum."
    },
    {
     "tag": "Circle of Willis",
     "q": "The Pcom connects the ICA to the:",
     "opts": [
      "PCA",
      "ACA",
      "MCA",
      "basilar artery"
     ],
     "a": 0,
     "ex": "Slide 47: Pcom connects the ICA to the PCA."
    }
   ],
   "partLecture": 3,
   "part": null,
   "label": "3",
   "kickerEn": "Lecture 3",
   "kickerAr": "المحاضرة ٣"
  },
  {
   "n": 4,
   "status": "ready",
   "titleAr": "المحاضرة ٤ — الـ CTA والـ CTV وتشريح الـ orbit",
   "titleEn": "Lecture 4 — CT angiography, CT venography and cross sectional anatomy of the orbit",
   "source": "2.BRAIN.pdf · pages 46–57 + 4.orbit.pdf · 53 pages",
   "rangeAr": "٦٣ سلايد",
   "rangeEn": "63 slides",
   "summaryAr": "المحاضرة دي تكمّل الـ vascular part وتدخل في الـ orbit. تبدأ بتقسيم الـ PCA لأربع segments (P1 من نهاية الـ basilar للـ PCOM جوّه الـ interpeduncular cistern، P2 حول الـ midbrain، P3 جوّه الـ quadrigeminal cistern، P4 cortical)، والـ Circle of Willis بمكوّناته التلاتة (ACAs بالـ A1، ICAs بالـ C7، PCAs بالـ P1) والـ connecting vessels (Acom وPcom)، والـ regional blood supply (ACA للـ antero-medial، MCA للـ lateral، PCA للـ posterior cerebrum والـ midbrain، والـ cerebellum والـ brainstem من الـ vertebro-basilar). وبعدها الـ CT angiography بصور axial وsagittal وcoronal، والـ venous drainage: الـ dural venous sinuses بين طبقتين الـ dura ومالهاش valves وبتصرّف في الـ internal jugular vein، والـ straight والـ sagittal sinuses في الـ falx والـ confluence، والـ transverse وsigmoid، والـ cavernous sinus والـ ophthalmic veins والـ petrosal sinuses، والـ CT venography، والـ post contrast CT brain على تلات مستويات. الجزء التاني كله عن الـ orbit: شكلها quadrangular truncated pyramidal وحدودها الأربعة، وسبعة عظام (frontal، ethmoidal، maxillary، lacrimal، zygomatic، sphenoid، palatine)، والـ orbital pyramid والـ apex عند الـ optic foramen والـ base عند الـ orbital rim، وكل wall: الـ roof (frontal + lesser wing)، والـ floor (maxilla + palatine + zygomatic)، والـ medial wall (ethmoid + maxilla + lacrimal + sphenoid)، والـ lateral wall (zygomatic + greater wing)، والـ optic canal والـ superior والـ inferior orbital fissures، والـ intraorbital contents (eye globe بأجزائه، والـ extraocular muscles، والـ lacrimal apparatus، والـ nerves والـ vessels والـ fat)، وتشريح الـ eye نفسه (cornea، anterior chamber، lens، vitreous، retina، choroid، sclera، ciliary body، fovea، optic disc)، وبعدين سلايدات CT للـ orbit متسمّية: frontal bone وfrontal sinus وsuperior rectus وethmoid air cells، والـ cornea والـ anterior chamber والـ lens والـ vitreous والـ lateral وmedial rectus والـ lamina papyracea والـ retro-bulbar fat، والـ optic nerve head والـ optic nerve، والـ macula والـ ophthalmic artery والـ optic foramen، والـ oblique muscles والـ palpebral ligaments والـ ophthalmic veins، وسبعتاشر صورة CT (coronal وaxial) بأرقام على كل structure من الـ nasolacrimal duct والـ globe والـ sinuses لحد الـ foramen rotundum والـ carotid canal والـ sutures.",
   "summaryEn": "This lecture completes the vascular part and moves into the orbit. It starts with the four segments of the PCA (P1 from the end of the basilar to the PCOM within the interpeduncular cistern, P2 around the midbrain, P3 within the quadrigeminal cistern, P4 cortical), the Circle of Willis with its three constituents (the ACAs by A1, the ICAs by C7 and the PCAs by P1) and its connecting vessels (Acom and Pcom), and the regional blood supply, with the ACA for the antero-medial portion, the MCA for the lateral portion, the PCA for the posterior cerebrum and midbrain, and the cerebellum and brainstem from the vertebro-basilar arteries. It then shows CT angiography in axial, sagittal and coronal planes, and the venous drainage: the dural venous sinuses lying between two layers of dura, without valves, draining into the internal jugular vein; the straight and sagittal sinuses in the falx and the confluence; the transverse and sigmoid sinuses; the cavernous sinus with the ophthalmic veins and the petrosal sinuses; then CT venography and post contrast CT brain at three levels. The second half is all orbit: the quadrangular truncated pyramidal shape and its four boundaries, the seven bones (frontal, ethmoidal, maxillary, lacrimal, zygomatic, sphenoid, palatine), the orbital pyramid with its apex at the optic foramen and its base at the orbital rim, and each wall, the roof from the frontal bone and lesser wing, the floor from maxilla, palatine and zygomatic, the medial wall from ethmoid, maxilla, lacrimal and sphenoid, and the lateral wall from zygomatic and the greater wing, with the optic canal and the superior and inferior orbital fissures. It then covers the intraorbital contents, the eye globe and its parts, the extraocular muscles, the lacrimal apparatus and the nerves, vessels and fat, the anatomy of the eye itself with cornea, anterior chamber, lens, vitreous, retina, choroid, sclera, ciliary body, fovea and optic disc, and a series of labelled orbit CT slides: frontal bone, frontal sinus, superior rectus and ethmoid air cells; cornea, anterior chamber, lens, vitreous, lateral and medial rectus, lamina papyracea and retro-bulbar fat; optic nerve head and optic nerve; macula, ophthalmic artery and optic foramen; the oblique muscles, the palpebral ligaments and the ophthalmic veins; and seventeen numbered CT images, coronal and axial, from the nasolacrimal duct, globe and sinuses to the foramen rotundum, carotid canal and sutures.",
   "objectivesAr": [
    "يعدّد segments الـ PCA ومكوّنات الـ Circle of Willis.",
    "يشرح الـ venous drainage والـ dural venous sinuses.",
    "يوصف شكل الـ orbit وحدودها وعظامها السبعة.",
    "يحدد عظام كل wall من الـ orbital walls.",
    "يسمّي محتويات الـ orbit والـ structures على CT."
   ],
   "objectivesEn": [
    "List the PCA segments and the constituents of the Circle of Willis.",
    "Explain the venous drainage and the dural venous sinuses.",
    "Describe the shape, boundaries and seven bones of the orbit.",
    "Name the bones forming each orbital wall.",
    "Name the orbital contents and the structures seen on CT."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-brain/page-46.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-01.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-01-en.mp3",
     "titleEn": "PCA segments",
     "captionAr": "السلايد دي بتقسّم الـ PCA لأربع segments. P1 من أصلها عند نهاية الـ basilar artery لحد الـ posterior communicating artery (PCOM) وجوّه الـ interpeduncular cistern. P2 من الـ PCOM وحوالي الـ midbrain. P3 جوّه الـ quadrigeminal cistern. P4 هي الـ cortical segment.",
     "captionEn": "The PCA is divided into four segments. P1 runs from its origin at the termination of the basilar artery to the posterior communicating artery (PCOM), within the interpeduncular cistern. P2 runs from the PCOM around the midbrain. P3 lies within the quadrigeminal cistern. P4 is the cortical segment.",
     "durAr": 21.2,
     "durEn": 21.2,
     "titleOnly": false
    },
    {
     "n": 2,
     "img": "Assets/cta-brain/page-47.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-02-en.mp3",
     "titleEn": "Arterial Circle of Willis",
     "captionAr": "السلايد دي عن الـ Circle of Willis. الـ terminal branches بتاعة الـ vertebral والـ internal carotid arteries كلها بتعمل anastomosis وتكوّن circular blood vessel اسمها الـ Circle of Willis. وفيه تلات مكوّنات main (paired): الـ ACAs بالـ A1 segment، والـ ICAs بالـ C7 segment، والـ PCAs بالـ P1 segment. وعشان الدايرة تكمّل فيه two connecting vessels: الـ Anterior communicating artery (Acom) اللي بتوصل الـ two ACAs، والـ Posterior communicating artery (Pcom) اللي هي branch من الـ internal carotid artery وبتوصل الـ ICA بالـ PCA.\n\nفايدة الـCircle of Willis إنها شبكة وصل: لو أي وعاء منهم اتسد، الدم بيلاقي مخرج تاني. الدكتور قال: بنتكلم في مخ، فما ينفعش أي حاجة تسد وتقوم الدنيا بايظة خالص.",
     "captionEn": "The arterial Circle of Willis. The terminal branches of the vertebral and internal carotid arteries all anastomose to form a circular blood vessel called the Circle of Willis. There are three main paired constituents: the ACAs (A1 segment), the ICAs (C7 segment) and the PCAs (P1 segment). To complete the circle two connecting vessels are present: the anterior communicating artery (Acom), which connects the two ACAs, and the posterior communicating artery (Pcom), a branch of the internal carotid artery that connects the ICA to the PCA.\n\nThe Circle of Willis works as an anastomotic safety net: if any of its vessels occludes, blood finds another route. As the doctor put it, this is the brain, so nothing can be allowed to block and bring everything down.",
     "durAr": 35.4,
     "durEn": 33.2,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-brain/page-48.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-03-en.mp3",
     "titleEn": "Regional blood supply to the brain",
     "captionAr": "السلايد دي عن الـ Regional Blood Supply. في الـ Cerebrum: الـ ACA بتغذي الـ antero-medial portion، والـ MCA بتغذي الـ lateral portion، والـ PCA بتغذي الـ posterior cerebrum والـ mid brain. والـ Cerebellum والـ brain stem بيتغذوا من branches طالعة من الـ vertebro-basilar arteries.",
     "captionEn": "Regional blood supply to the brain. In the cerebrum the ACA supplies the antero-medial portion, the MCA supplies the lateral portion, and the PCA supplies the posterior cerebrum and mid brain. The cerebellum and brain stem are supplied by branches arising from the vertebro-basilar arteries.",
     "durAr": 18.5,
     "durEn": 18.5,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-brain/page-49.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-04-en.mp3",
     "titleEn": "CT angiography — axial",
     "captionAr": "السلايد دي عنوانها Ct angiography وفيها صورتين axial CT angiography للـ brain. الصورة اللي على الشمال مكتوب عليها ACA وMCA بأسهم على الأوعية، ومكتوب Basilar artery بسهم على الـ basilar artery في النص. والصورة اللي على اليمين نفس الـ axial cut بس من غير أسهم ولا أسماء.",
     "captionEn": "This slide is titled Ct angiography and holds two axial CT angiography images of the brain. The image on the left labels ACA and MCA with arrows on the vessels, and labels the basilar artery with an arrow in the midline. The image on the right shows the same axial cut without arrows or names.",
     "durAr": 19.0,
     "durEn": 18.1,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-brain/page-50.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-05-en.mp3",
     "titleEn": "CT angiography — sagittal and coronal",
     "captionAr": "السلايد دي كمان عنوانها Ct angiography، وفيها صورة sagittal للـ intracranial arteries وشكلها من الجنب، وجنبها صورة coronal للأوعية من قدام. الصورتين بيبينوا تفرّعات الأوعية جوه الـ skull من غير أي labels مكتوبة.",
     "captionEn": "This slide is also titled Ct angiography. It shows a sagittal view of the intracranial arteries from the side and, beside it, a coronal view of the vessels from the front. Both show the branching of the vessels inside the skull with no labels written on them.",
     "durAr": 14.9,
     "durEn": 15.2,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-brain/page-51.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-06-en.mp3",
     "titleEn": "Venous drainage of the central nervous system",
     "captionAr": "السلايد دي عن الـ Venous Drainage. الـ dural venous sinuses موجودة بين الـ periosteal والـ meningeal layers بتاعة الـ dura mater، وأحسن طريقة نفهمها بيها إنها collecting pools of blood بتصرّف الـ brain. وبعكس معظم veins الجسم، الـ dural venous sinuses مالهاش valves. وكل الـ dural venous sinuses في الآخر بتصرّف في الـ internal jugular vein.",
     "captionEn": "The venous drainage of the central nervous system. The dural venous sinuses lie between the periosteal and meningeal layers of the dura mater and are best thought of as collecting pools of blood which drain the brain. Unlike most veins of the body, the dural venous sinuses do not have valves. All the dural venous sinuses ultimately drain into the internal jugular vein.",
     "durAr": 20.9,
     "durEn": 21.9,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-brain/page-52.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-07-en.mp3",
     "titleEn": "The venous sinuses",
     "captionAr": "السلايد دي عن الـ Venous SINUSES. الـ straight والـ superior والـ inferior sagittal sinuses موجودين في الـ falx cerebri، وبيتقابلوا عند الـ confluence of sinuses اللي فوق الـ internal occipital protuberance. والـ straight sinus هو continuation للـ great cerebral vein وللـ inferior sagittal sinus. ومن الـ confluence، الـ transverse sinus بيكمل bilaterally ويلف ويبقى الـ sigmoid sinus لحد فتحة الـ internal jugular vein. والـ cavernous sinus بيصرّف الـ ophthalmic veins وموجود على جنبي الـ sella turcica، ومنه الدم يرجع للـ internal jugular vein عن طريق الـ superior أو الـ inferior petrosal sinuses.",
     "captionEn": "The venous sinuses. The straight, superior and inferior sagittal sinuses are found in the falx cerebri and converge at the confluence of sinuses, overlying the internal occipital protuberance. The straight sinus is a continuation of the great cerebral vein and the inferior sagittal sinus. From the confluence the transverse sinus continues bilaterally and curves into the sigmoid sinus to meet the opening of the internal jugular vein. The cavernous sinus drains the ophthalmic veins and is found on either side of the sella turcica; from there blood returns to the internal jugular vein via the superior or inferior petrosal sinuses.",
     "durAr": 36.4,
     "durEn": 38.4,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-brain/page-53.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-08-en.mp3",
     "titleEn": "CT venography",
     "captionAr": "السلايد دي عنوانها Ct venography وفيها أربع صور. الصورة الأولى axial مكتوب عليها Straight sinus وSuperior sagittal sinus بأسهم. والتانية sagittal بتوريك الـ veins. والتالتة axial بتوريك الـ ventricles. والرابعة axial كمان وفيها علامات على الـ sinuses.",
     "captionEn": "This slide is titled Ct venography and holds four images. The first is axial and labels the straight sinus and the superior sagittal sinus with arrows. The second is sagittal and shows the veins. The third is axial and shows the ventricles. The fourth is axial as well, with markers on the sinuses.",
     "durAr": 20.1,
     "durEn": 19.3,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-brain/page-54.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-09-en.mp3",
     "titleEn": "Post contrast CT brain — posterior fossa",
     "captionAr": "السلايد دي عنوانها Post contrast Ct brain وفيها تلات صور axial CT بعد الـ contrast على مستوى الـ posterior fossa. أول صورة تحت خالص وبتوريك الـ cerebellum والـ brain stem، والتانية أعلى شوية، والتالتة أعلى وبيبان فيها الـ fourth ventricle والـ cerebellar hemispheres.",
     "captionEn": "This slide is titled Post contrast Ct brain and holds three axial CT images after contrast at the level of the posterior fossa. The first is the lowest and shows the cerebellum and brain stem, the second is slightly higher, and the third is higher still with the fourth ventricle and the cerebellar hemispheres visible.",
     "durAr": 19.0,
     "durEn": 18.6,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-brain/page-55.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-10-en.mp3",
     "titleEn": "Post contrast CT brain — suprasellar level",
     "captionAr": "السلايد دي كمان Post contrast Ct brain، وتلات صور axial أعلى من اللي قبلها: المستوى ده فيه الـ suprasellar region والـ midbrain والـ temporal lobes، والصورة اللي في النص الـ suprasellar cistern باينة فيها، والصورة اللي على اليمين أعلى شوية وبيبان فيها الـ third ventricle.",
     "captionEn": "This slide is also Post contrast Ct brain, with three axial images higher than the previous slide: the suprasellar region, the midbrain and the temporal lobes, with the suprasellar cistern visible on the middle image and the third ventricle on the right image.",
     "durAr": 17.5,
     "durEn": 16.3,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-brain/page-56.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-11-en.mp3",
     "titleEn": "Post contrast CT brain — lateral ventricles to the vertex",
     "captionAr": "السلايد دي آخر Post contrast Ct brain، وتلات صور axial من مستوى الـ lateral ventricles لحد فوق خالص عند الـ vertex. الصورة اللي على الشمال الـ lateral ventricles باينة، والوسطى أعلى، والصورة اللي على اليمين للـ high convexity والـ sulci والـ gyri باينين فيها.",
     "captionEn": "The last Post contrast Ct brain slide, with three axial images from the level of the lateral ventricles up to the vertex. The left image shows the lateral ventricles, the middle image is higher, and the right image shows the high convexity with its sulci and gyri.",
     "durAr": 16.2,
     "durEn": 15.1,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-orbit/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Cross sectional anatomy of the orbit",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 13,
     "img": "Assets/cta-orbit/page-03.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-13-en.mp3",
     "titleEn": "Anatomy of the orbit",
     "captionAr": "السلايد دي بتقول إن الـ Orbits شكلها quadrangular truncated pyramidal، وبتحدد حدودها: من فوق الـ Anterior cranial fossa، ومن الناحية الإنسية (medially) الـ Nasal cavity والـ Ethmoidal air sinuses، ومن تحت الـ Maxillary sinus، ومن الناحية الوحشية (laterally) الـ Middle cranial fossa والـ Temporal fossa.",
     "captionEn": "ANATOMY: the orbits are quadrangular truncated pyramidal in shape. They are bounded superiorly by the anterior cranial fossa, medially by the nasal cavity and ethmoidal air sinuses, inferiorly by the maxillary sinus, and laterally by the middle cranial fossa and temporal fossa.",
     "durAr": 20.1,
     "durEn": 19.4,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-orbit/page-04.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-14-en.mp3",
     "titleEn": "The seven bones of the orbit",
     "captionAr": "السلايد دي بتقول إن كل orbit بتتكوّن من 7 bones: الـ Frontal، والـ Ethmoidal، والـ Maxillary، والـ Lacrimal، والـ Zygomatic، والـ Sphenoid، والـ Palatine.",
     "captionEn": "Each orbit is made up of 7 bones: frontal, ethmoidal, maxillary, lacrimal, zygomatic, sphenoid and palatine.",
     "durAr": 12.7,
     "durEn": 8.9,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-orbit/page-05.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-15-en.mp3",
     "titleEn": "The seven bones colour coded on the skull",
     "captionAr": "السلايد دي صورة 3D للـ skull والألوان فيها بتفرّق بين عظام الـ orbit السبعة: الـ frontal، والـ maxilla، والـ zygomatic، والـ sphenoid، والـ ethmoid، والـ lacrimal، والـ palatine. كل عظمة بلون مختلف عشان تشوف مكانها على الـ skull.",
     "captionEn": "A 3D skull image with the seven orbital bones shown in different colours: frontal, maxilla, zygomatic, sphenoid, ethmoid, lacrimal and palatine. Each bone carries its own colour so its position on the skull is clear.",
     "durAr": 17.7,
     "durEn": 13.1,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-orbit/page-06.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-16-en.mp3",
     "titleEn": "The orbital pyramid",
     "captionAr": "السلايد دي بتوريك شكل الـ orbit كـ pyramid على الـ skull من الجنب، والجزء المتلوّن أخضر هو الـ orbital pyramid نفسه، يعني التجويف اللي شكله هرم مقطوع.",
     "captionEn": "This slide shows the orbit as a pyramid on the side view of the skull. The part highlighted in green is the orbital pyramid itself, the truncated pyramidal cavity.",
     "durAr": 9.6,
     "durEn": 9.3,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-orbit/page-07.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-17-en.mp3",
     "titleEn": "The orbital apex",
     "captionAr": "السلايد دي بتوريك الـ apex بتاع الـ orbit، وهو الطرف الضيق اللي ورا، ومكانه الـ optic foramen.",
     "captionEn": "This slide shows the apex of the orbit, the narrow posterior end, at the site of the optic foramen.",
     "durAr": 6.1,
     "durEn": 5.8,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/cta-orbit/page-08.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-18-en.mp3",
     "titleEn": "The orbital base",
     "captionAr": "السلايد دي بتوريك الـ base بتاع الـ orbit، وهو الـ orbital rim اللي قدام، ومتحدد بدايرة صفراء على الـ skull.",
     "captionEn": "This slide shows the base of the orbit, the orbital rim in front, circled in yellow on the skull.",
     "durAr": 7.8,
     "durEn": 5.8,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-orbit/page-09.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-19-en.mp3",
     "titleEn": "The orbital rim — first border",
     "captionAr": "السلايد دي بترجع للـ orbital rim وتحدد جزء منه بقوس أصفر. يعني بتقسّم الـ rim لأجزاء، وكل سلايد بتحدد جزء بلون.",
     "captionEn": "This slide returns to the orbital rim and marks one part of it with a yellow arc, taking the rim border by border, each border in its own colour.",
     "durAr": 9.0,
     "durEn": 9.3,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-orbit/page-10.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-20-en.mp3",
     "titleEn": "The orbital rim — second border",
     "captionAr": "السلايد دي بتضيف قوس cyan على الـ orbital rim جنب القوس اللي قبلها، فبقينا بنشوف أكتر من جزء من الـ rim متحدد.",
     "captionEn": "This slide adds a cyan arc on the orbital rim beside the previous one, so more of the rim is now marked out.",
     "durAr": 6.7,
     "durEn": 6.3,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-orbit/page-11.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-21-en.mp3",
     "titleEn": "The orbital rim — third border",
     "captionAr": "السلايد دي بتضيف قوس أخضر تالت على الـ orbital rim، وده معناه إن الـ rim بيتحدد جزء ورا جزء لحد ما يكمّل.",
     "captionEn": "This slide adds a third arc, in green, on the orbital rim, marking it out border by border.",
     "durAr": 8.0,
     "durEn": 7.2,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-orbit/page-12.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-22-en.mp3",
     "titleEn": "The orbital rim — fourth border",
     "captionAr": "السلايد دي بتضيف قوس magenta رابع على الـ orbital rim، وبكده الأجزاء الأربعة بتاعة الـ rim بقت متحددة بالألوان.",
     "captionEn": "This slide adds a fourth arc, in magenta, so all four borders of the orbital rim are now marked in colour.",
     "durAr": 7.0,
     "durEn": 7.2,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-orbit/page-13.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-23-en.mp3",
     "titleEn": "The roof of the orbit",
     "captionAr": "السلايد دي عن الـ roof أو الـ superior wall بتاع الـ orbit، وبتقول إنه بيتكوّن من الـ frontal bone ومن الـ sphenoid بالـ lesser wing بتاعها.",
     "captionEn": "This slide covers the roof, the superior wall of the orbit, formed by the frontal bone and by the sphenoid through its lesser wing.",
     "durAr": 8.4,
     "durEn": 8.4,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-orbit/page-14.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-24-en.mp3",
     "titleEn": "The roof of the orbit on the skull",
     "captionAr": "السلايد دي بتوريك الـ roof بتاع الـ orbit على الـ skull بعد ما اتشال منه جزء، عشان تشوف الـ superior wall من فوق واضحة.",
     "captionEn": "This slide shows the roof of the orbit on the skull with part of the bone cut away, so the superior wall is seen clearly from above.",
     "durAr": 6.8,
     "durEn": 7.9,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-orbit/page-15.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-25.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-25-en.mp3",
     "titleEn": "The lesser and greater wings and the superior orbital fissure",
     "captionAr": "السلايد دي بتوريك الـ lesser wing والـ greater wing بتاعة الـ sphenoid، وبينهم الـ superior orbital fissure. يعني الـ fissure دي بتفصل الجناحين عن بعض.",
     "captionEn": "This slide shows the lesser wing and the greater wing of the sphenoid with the superior orbital fissure between them.",
     "durAr": 8.8,
     "durEn": 6.1,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/cta-orbit/page-16.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-26.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-26-en.mp3",
     "titleEn": "The floor of the orbit",
     "captionAr": "السلايد دي عن الـ floor أو الـ inferior wall بتاع الـ orbit، وبيتكوّن من الـ maxilla والـ palatine والـ zygomatic.",
     "captionEn": "This slide covers the floor, the inferior wall of the orbit, formed by the maxilla, the palatine and the zygomatic.",
     "durAr": 8.8,
     "durEn": 6.9,
     "titleOnly": false
    },
    {
     "n": 27,
     "img": "Assets/cta-orbit/page-17.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-27.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-27-en.mp3",
     "titleEn": "The medial wall of the orbit",
     "captionAr": "السلايد دي عن الـ medial wall بتاع الـ orbit، وبيتكوّن من الـ ethmoid والـ maxilla والـ lacrimal والـ sphenoid.",
     "captionEn": "This slide covers the medial wall of the orbit, formed by the ethmoid, the maxilla, the lacrimal and the sphenoid.",
     "durAr": 7.3,
     "durEn": 7.8,
     "titleOnly": false
    },
    {
     "n": 28,
     "img": "Assets/cta-orbit/page-18.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-28.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-28-en.mp3",
     "titleEn": "The lateral wall of the orbit",
     "captionAr": "السلايد دي عن الـ lateral wall بتاع الـ orbit، وبيتكوّن من الـ zygomatic والـ sphenoid بالـ greater wing بتاعها.",
     "captionEn": "This slide covers the lateral wall of the orbit, formed by the zygomatic and by the sphenoid through its greater wing.",
     "durAr": 6.4,
     "durEn": 7.8,
     "titleOnly": false
    },
    {
     "n": 29,
     "img": "Assets/cta-orbit/page-19.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-29.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-29-en.mp3",
     "titleEn": "The optic canal",
     "captionAr": "السلايد دي بتقول إن الـ Optic canal موجود في الـ lesser wing بتاع الـ sphenoid، وبيعدّي منه الـ optic nerve مع الـ ophthalmic artery.",
     "captionEn": "The optic canal is present within the lesser wing of the sphenoid and transmits the optic nerve with the ophthalmic artery.",
     "durAr": 7.8,
     "durEn": 7.2,
     "titleOnly": false
    },
    {
     "n": 30,
     "img": "Assets/cta-orbit/page-20.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-30.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-30-en.mp3",
     "titleEn": "The superior orbital fissure",
     "captionAr": "السلايد دي بتقول إن الـ Superior orbital fissure موجود بين الـ greater والـ lesser wings بتاعة الـ sphenoid.",
     "captionEn": "The superior orbital fissure is present between the greater and lesser wings of the sphenoid.",
     "durAr": 7.5,
     "durEn": 5.2,
     "titleOnly": false
    },
    {
     "n": 31,
     "img": "Assets/cta-orbit/page-21.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-31.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-31-en.mp3",
     "titleEn": "The inferior orbital fissure",
     "captionAr": "السلايد دي بتقول إن الـ Inferior orbital fissure موجود بين الـ lateral والـ inferior orbital walls.",
     "captionEn": "The inferior orbital fissure lies between the lateral and inferior orbital walls.",
     "durAr": 5.8,
     "durEn": 5.8,
     "titleOnly": false
    },
    {
     "n": 32,
     "img": "Assets/cta-orbit/page-22.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Intraorbital contents",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 33,
     "img": "Assets/cta-orbit/page-23.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-33.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-33-en.mp3",
     "titleEn": "Orbital contents",
     "captionAr": "السلايد دي بتعدّد الـ Orbital contents. الـ Eye globe فيه: الـ Cornea، والـ Anterior chamber، والـ Lens، والـ Vitreous body، والـ Retina and choroid، والـ Sclera. والـ Extraoccular muscles فيها: الـ Recti (superior- inferior- medial- lateral)، والـ Obliques (superior- inferior)، والـ Superior palpebral. وبعد كده الـ Lacrimal apparatus، وأخيراً الـ Nerves والـ vessels والـ fat.",
     "captionEn": "The orbital contents. The eye globe contains the cornea, the anterior chamber, the lens, the vitreous body, the retina and choroid, and the sclera. The extraocular muscles are the recti (superior, inferior, medial, lateral), the obliques (superior, inferior) and the superior palpebral. Then come the lacrimal apparatus, and finally the nerves, vessels and fat.",
     "durAr": 25.2,
     "durEn": 28.4,
     "titleOnly": false
    },
    {
     "n": 34,
     "img": "Assets/cta-orbit/page-24.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-34.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-34-en.mp3",
     "titleEn": "Lateral view of the human eye",
     "captionAr": "السلايد دي صورة Lateral View of Human Eye ومكتوب عليها: Superior Rectus Muscles، Lacrimal Gland، Superior Oblique Muscle، Lateral Rectus Muscles، Iris، Pupil، Optic Nerve، Medial Rectus Muscles (Hidden from View)، Inferior Rectus Muscles، Inferior Oblique Muscle.",
     "captionEn": "A lateral view of the human eye labelled: superior rectus muscles, lacrimal gland, superior oblique muscle, lateral rectus muscles, iris, pupil, optic nerve, medial rectus muscles (hidden from view), inferior rectus muscles and inferior oblique muscle.",
     "durAr": 20.0,
     "durEn": 16.7,
     "titleOnly": false
    },
    {
     "n": 35,
     "img": "Assets/cta-orbit/page-25.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-35.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-35-en.mp3",
     "titleEn": "Human eye anatomy",
     "captionAr": "السلايد دي صورة Human Eye Anatomy ومكتوب عليها: Ciliary body، Sclera، Choroid، Retina، Iris، Pupil، Cornea، Lens، Suspensory ligament، Fovea centralis، Optic disc (blind spot)، Blood vessels، Optic nerve.",
     "captionEn": "Human eye anatomy, labelled: ciliary body, sclera, choroid, retina, iris, pupil, cornea, lens, suspensory ligament, fovea centralis, optic disc (blind spot), blood vessels and optic nerve.",
     "durAr": 19.8,
     "durEn": 17.9,
     "titleOnly": false
    },
    {
     "n": 36,
     "img": "Assets/cta-orbit/page-26.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-36.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-36-en.mp3",
     "titleEn": "Three reformatted planes of the orbit",
     "captionAr": "السلايد دي فيها تلات صور لنفس الـ orbit بثلاث planes مختلفة: axial وcoronal وsagittal، وكل واحدة بلون مختلف، من غير أي labels. اللي بتشوفه هو إن الـ orbit بتتقري في التلات اتجاهات.",
     "captionEn": "This slide holds three images of the same orbit in three different planes, axial, coronal and sagittal, each in a different colour, with no labels. It shows the orbit read in all three directions.",
     "durAr": 12.9,
     "durEn": 10.6,
     "titleOnly": false
    },
    {
     "n": 37,
     "img": "Assets/cta-orbit/page-27.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "CT orbit anatomy",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 38,
     "img": "Assets/cta-orbit/page-28.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-38.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-38-en.mp3",
     "titleEn": "CT orbit — upper orbit",
     "captionAr": "السلايد دي صورة CT للـ orbit ومكتوب عليها: Frontal bone، Frontal sinus، Superior rectus، Ethmoid air cells. يعني المستوى ده عالي وبيبان فيه الـ frontal bone والـ frontal sinus فوق، والـ superior rectus، والـ ethmoid air cells في النص.",
     "captionEn": "This CT image of the orbit is labelled: frontal bone, frontal sinus, superior rectus and ethmoid air cells. This is a high cut showing the frontal bone and frontal sinus above, the superior rectus, and the ethmoid air cells medially.",
     "durAr": 17.1,
     "durEn": 16.0,
     "titleOnly": false
    },
    {
     "n": 39,
     "img": "Assets/cta-orbit/page-29.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-39.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-39-en.mp3",
     "titleEn": "CT orbit — globe level",
     "captionAr": "السلايد دي صورة CT للـ orbit ومكتوب عليها: Cornea، Anterior chamber، Vitreous، Zygoma، Lateral rectus، Lens، Medial rectus، Lamina papyracea، Retro-bulbar fat. يعني المستوى ده على مستوى الـ eye globe نفسه.",
     "captionEn": "This CT image of the orbit is labelled: cornea, anterior chamber, vitreous, zygoma, lateral rectus, lens, medial rectus, lamina papyracea and retro-bulbar fat. This cut passes through the eye globe itself.",
     "durAr": 18.5,
     "durEn": 16.0,
     "titleOnly": false
    },
    {
     "n": 40,
     "img": "Assets/cta-orbit/page-30.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-40.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-40-en.mp3",
     "titleEn": "CT orbit — optic nerve head",
     "captionAr": "السلايد دي صورة CT للـ orbit ومكتوب عليها: Cornea، Vitreous، Zygoma، Lateral rectus، Lens، Medial rectus، Optic nerve head، Optic nerve. يعني هنا بقى الـ optic nerve باين خارج من الـ globe عند الـ optic nerve head.",
     "captionEn": "This CT image of the orbit is labelled: cornea, vitreous, zygoma, lateral rectus, lens, medial rectus, optic nerve head and optic nerve, with the optic nerve seen leaving the globe at the optic nerve head.",
     "durAr": 15.8,
     "durEn": 15.0,
     "titleOnly": false
    },
    {
     "n": 41,
     "img": "Assets/cta-orbit/page-31.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-41.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-41-en.mp3",
     "titleEn": "CT orbit — optic foramen and ophthalmic artery",
     "captionAr": "السلايد دي صورة CT للـ orbit ومكتوب عليها: Cornea، Vitreous، Zygoma، Lateral rectus، Optic nerve، Lens، Macula، Medial rectus، Ophthalmic artery، Optic foramen. يعني هنا بيبان الـ optic nerve وهو داخل الـ optic foramen، وجنبه الـ ophthalmic artery، والـ macula على الـ globe.",
     "captionEn": "This CT image of the orbit is labelled: cornea, vitreous, zygoma, lateral rectus, optic nerve, lens, macula, medial rectus, ophthalmic artery and optic foramen. The optic nerve is seen entering the optic foramen with the ophthalmic artery beside it, and the macula is marked on the globe.",
     "durAr": 21.8,
     "durEn": 21.1,
     "titleOnly": false
    },
    {
     "n": 42,
     "img": "Assets/cta-orbit/page-32.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-42.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-42-en.mp3",
     "titleEn": "Orbit CT — cornea, lens and palpebral tendon",
     "captionAr": "السلايد دي فيها صورتين A وB للـ orbit. مكتوب عليها: Cornea and anterior chamber، Anterior chamber، Lens، Medial palpebral tendon. يعني الـ cornea والـ anterior chamber قدام، والـ lens في النص، والـ medial palpebral tendon على الناحية الإنسية.",
     "captionEn": "Two orbit images, A and B, labelled: cornea and anterior chamber, anterior chamber, lens and medial palpebral tendon. The cornea and anterior chamber are anterior, the lens is central, and the medial palpebral tendon lies medially.",
     "durAr": 18.8,
     "durEn": 17.2,
     "titleOnly": false
    },
    {
     "n": 43,
     "img": "Assets/cta-orbit/page-33.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-43.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-43-en.mp3",
     "titleEn": "Orbit CT — oblique muscles and palpebral ligament",
     "captionAr": "السلايد دي فيها صورتين C وD ومكتوب عليها: Superior oblique tendon، Lateral palpebral ligament، Inferior rectus، Superior oblique muscle، Inferior oblique muscle. يعني هنا بيبان الـ superior oblique من الـ tendon بتاعه، والـ lateral palpebral ligament، والـ inferior rectus، والـ oblique muscles.",
     "captionEn": "Two orbit images, C and D, labelled: superior oblique tendon, lateral palpebral ligament, inferior rectus, superior oblique muscle and inferior oblique muscle.",
     "durAr": 19.6,
     "durEn": 12.7,
     "titleOnly": false
    },
    {
     "n": 44,
     "img": "Assets/cta-orbit/page-34.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-44.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-44-en.mp3",
     "titleEn": "Orbit CT — levator, superior rectus and ophthalmic vein",
     "captionAr": "السلايد دي فيها صورتين E وF ومكتوب عليها: Lateral rectus muscle، Apsidal vein، Superior ophthalmic vein، Levator and superior rectus muscles، Optic nerve، Medial rectus muscle، Inferior rectus. يعني هنا الـ levator والـ superior rectus مكتوبين مع بعض، والـ superior ophthalmic vein باين، والـ optic nerve في النص.",
     "captionEn": "Two orbit images, E and F, labelled: lateral rectus muscle, apsidal vein, superior ophthalmic vein, levator and superior rectus muscles, optic nerve, medial rectus muscle and inferior rectus.",
     "durAr": 21.2,
     "durEn": 13.8,
     "titleOnly": false
    },
    {
     "n": 45,
     "img": "Assets/cta-orbit/page-35.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-45.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-45-en.mp3",
     "titleEn": "Orbit CT — inferior ophthalmic vein",
     "captionAr": "السلايد دي فيها صورتين G وH ومكتوب عليها: Lateral rectus muscle، Inferior ophthalmic vein، Inferior rectus muscle. يعني المستوى ده تحت، والـ inferior ophthalmic vein باين تحت الـ globe.",
     "captionEn": "Two orbit images, G and H, labelled: lateral rectus muscle, inferior ophthalmic vein and inferior rectus muscle, with the inferior ophthalmic vein below the globe.",
     "durAr": 12.8,
     "durEn": 11.9,
     "titleOnly": false
    },
    {
     "n": 46,
     "img": "Assets/cta-orbit/page-36.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-46.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-46-en.mp3",
     "titleEn": "CT orbit — Image 1, coronal reconstruction",
     "captionAr": "السلايد دي Image 1، CT Anatomy of the orbit، Coronal reconstruction، ومكتوب عليها: 1 Nasolacrimal duct، 2 Globe، 3 Frontal sinus، 4 Frontal bone، 5 Zygomatic bone.",
     "captionEn": "Image 1, CT anatomy of the orbit, coronal reconstruction, labelled: 1 nasolacrimal duct, 2 globe, 3 frontal sinus, 4 frontal bone, 5 zygomatic bone.",
     "durAr": 16.5,
     "durEn": 17.0,
     "titleOnly": false
    },
    {
     "n": 47,
     "img": "Assets/cta-orbit/page-37.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-47.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-47-en.mp3",
     "titleEn": "CT orbit — Image 2, coronal reconstruction",
     "captionAr": "السلايد دي Image 2، Coronal reconstruction، ومكتوب عليها: 1 Nasolacrimal duct، 2 Globe، 3 Frontal sinus، 4 Lamina papyracea of the ethmoid bone، 5 Infraorbital canal.",
     "captionEn": "Image 2, coronal reconstruction, labelled: 1 nasolacrimal duct, 2 globe, 3 frontal sinus, 4 lamina papyracea of the ethmoid bone, 5 infraorbital canal.",
     "durAr": 16.4,
     "durEn": 15.3,
     "titleOnly": false
    },
    {
     "n": 48,
     "img": "Assets/cta-orbit/page-38.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-48.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-48-en.mp3",
     "titleEn": "CT orbit — Image 3, coronal reconstruction",
     "captionAr": "السلايد دي Image 3، Coronal reconstruction، ومكتوب عليها: 1 Maxillary sinus، 2 Lamina papyracea of the ethmoid bone، 3 Crista galli، 4 Frontal bone and sinus، 5 Zygomatic bone.",
     "captionEn": "Image 3, coronal reconstruction, labelled: 1 maxillary sinus, 2 lamina papyracea of the ethmoid bone, 3 crista galli, 4 frontal bone and sinus, 5 zygomatic bone.",
     "durAr": 18.4,
     "durEn": 14.2,
     "titleOnly": false
    },
    {
     "n": 49,
     "img": "Assets/cta-orbit/page-39.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-49.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-49-en.mp3",
     "titleEn": "CT orbit — Image 4, coronal reconstruction",
     "captionAr": "السلايد دي Image 4، Coronal reconstruction، ومكتوب عليها: 1 Maxillary bone and sinus، 2 Lamina papyracea of the ethmoid bone، 3 Cribriform plate (ethmoid)، 4 Frontal bone and sinus، 5 Zygomatic bone، 6 Inferior nasal concha.",
     "captionEn": "Image 4, coronal reconstruction, labelled: 1 maxillary bone and sinus, 2 lamina papyracea of the ethmoid bone, 3 cribriform plate (ethmoid), 4 frontal bone and sinus, 5 zygomatic bone, 6 inferior nasal concha.",
     "durAr": 20.2,
     "durEn": 20.8,
     "titleOnly": false
    },
    {
     "n": 50,
     "img": "Assets/cta-orbit/page-40.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-50.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-50-en.mp3",
     "titleEn": "CT orbit — Image 5, coronal reconstruction",
     "captionAr": "السلايد دي Image 5، Coronal reconstruction، ومكتوب عليها: 1 Maxillary sinus، 2 Maxillary bone، 3 Zygomatic bone، 4 Frontal bone، 5 Lamina papyracea of the ethmoid bone، 6 Zygomatic arch.",
     "captionEn": "Image 5, coronal reconstruction, labelled: 1 maxillary sinus, 2 maxillary bone, 3 zygomatic bone, 4 frontal bone, 5 lamina papyracea of the ethmoid bone, 6 zygomatic arch.",
     "durAr": 16.3,
     "durEn": 16.6,
     "titleOnly": false
    },
    {
     "n": 51,
     "img": "Assets/cta-orbit/page-41.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-51.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-51-en.mp3",
     "titleEn": "CT orbit — Image 6, coronal reconstruction",
     "captionAr": "السلايد دي Image 6، Coronal reconstruction، ومكتوب عليها: 1 Zygomatic arch، 2 Zygomatic bone، 3 Frontal bone، 4 Inferior orbital fissure.",
     "captionEn": "Image 6, coronal reconstruction, labelled: 1 zygomatic arch, 2 zygomatic bone, 3 frontal bone, 4 inferior orbital fissure.",
     "durAr": 12.6,
     "durEn": 12.8,
     "titleOnly": false
    },
    {
     "n": 52,
     "img": "Assets/cta-orbit/page-42.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-52.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-52-en.mp3",
     "titleEn": "CT orbit — Image 7, coronal reconstruction",
     "captionAr": "السلايد دي Image 7، Coronal reconstruction، ومكتوب عليها: 1 Maxillary sinus، 2 Zygomatic arch، 3 Inferior orbital fissure، 4 Zygomatic bone، 5 Frontal bone، 6 Lamina papyracea of the ethmoid bone، 7 Maxillary bone.",
     "captionEn": "Image 7, coronal reconstruction, labelled: 1 maxillary sinus, 2 zygomatic arch, 3 inferior orbital fissure, 4 zygomatic bone, 5 frontal bone, 6 lamina papyracea of the ethmoid bone, 7 maxillary bone.",
     "durAr": 21.8,
     "durEn": 22.6,
     "titleOnly": false
    },
    {
     "n": 53,
     "img": "Assets/cta-orbit/page-43.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-53.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-53-en.mp3",
     "titleEn": "CT orbit — Image 8, coronal reconstruction",
     "captionAr": "السلايد دي Image 8، Coronal reconstruction، ومكتوب عليها: 1 Maxillary sinus، 2 Zygomatic arch، 3 Zygomatic bone، 4 Frontal bone، 5 Mandible.",
     "captionEn": "Image 8, coronal reconstruction, labelled: 1 maxillary sinus, 2 zygomatic arch, 3 zygomatic bone, 4 frontal bone, 5 mandible.",
     "durAr": 14.7,
     "durEn": 13.6,
     "titleOnly": false
    },
    {
     "n": 54,
     "img": "Assets/cta-orbit/page-44.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-54.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-54-en.mp3",
     "titleEn": "CT orbit — Image 9, axial reconstruction",
     "captionAr": "السلايد دي Image 9، Axial reconstruction، ومكتوب عليها: 1 Greater wing of sphenoid، 2 Zygomatic bone، 3 Frontal bone.",
     "captionEn": "Image 9, axial reconstruction, labelled: 1 greater wing of sphenoid, 2 zygomatic bone, 3 frontal bone.",
     "durAr": 9.6,
     "durEn": 9.8,
     "titleOnly": false
    },
    {
     "n": 55,
     "img": "Assets/cta-orbit/page-45.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-55.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-55-en.mp3",
     "titleEn": "CT orbit — Image 10, axial reconstruction",
     "captionAr": "السلايد دي Image 10، Axial reconstruction، ومكتوب عليها: 1 Optic canal، 2 Greater wing of sphenoid، 3 Zygomatic bone، 4 Frontal bone.",
     "captionEn": "Image 10, axial reconstruction, labelled: 1 optic canal, 2 greater wing of sphenoid, 3 zygomatic bone, 4 frontal bone.",
     "durAr": 13.9,
     "durEn": 12.4,
     "titleOnly": false
    },
    {
     "n": 56,
     "img": "Assets/cta-orbit/page-46.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-56.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-56-en.mp3",
     "titleEn": "CT orbit — Image 11, axial reconstruction",
     "captionAr": "السلايد دي Image 11، Axial reconstruction، ومكتوب عليها: 1 Sella turcica، 2 Superior orbital fissure، 3 Greater wing of sphenoid، 4 Zygomatic bone، 5 Lamina papyracea of the ethmoid bone، 6 Ethmoidal cells.",
     "captionEn": "Image 11, axial reconstruction, labelled: 1 sella turcica, 2 superior orbital fissure, 3 greater wing of sphenoid, 4 zygomatic bone, 5 lamina papyracea of the ethmoid bone, 6 ethmoidal cells.",
     "durAr": 17.2,
     "durEn": 18.6,
     "titleOnly": false
    },
    {
     "n": 57,
     "img": "Assets/cta-orbit/page-47.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-57.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-57-en.mp3",
     "titleEn": "CT orbit — Image 12, axial reconstruction",
     "captionAr": "السلايد دي Image 12، Axial reconstruction، ومكتوب عليها: 1 Superior orbital fissure، 2 Optic nerve، 3 Medial rectus muscle، 4 Lamina papyracea of the ethmoid bone.",
     "captionEn": "Image 12, axial reconstruction, labelled: 1 superior orbital fissure, 2 optic nerve, 3 medial rectus muscle, 4 lamina papyracea of the ethmoid bone.",
     "durAr": 14.7,
     "durEn": 13.2,
     "titleOnly": false
    },
    {
     "n": 58,
     "img": "Assets/cta-orbit/page-48.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-58.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-58-en.mp3",
     "titleEn": "CT orbit — Image 13, axial reconstruction",
     "captionAr": "السلايد دي Image 13، Axial reconstruction، ومكتوب عليها: 1 Superior orbital fissure، 2 Zygomatic bone، 3 Globe، 4 Greater wing of sphenoid، 5 Dorsum sellae.",
     "captionEn": "Image 13, axial reconstruction, labelled: 1 superior orbital fissure, 2 zygomatic bone, 3 globe, 4 greater wing of sphenoid, 5 dorsum sellae.",
     "durAr": 15.6,
     "durEn": 13.9,
     "titleOnly": false
    },
    {
     "n": 59,
     "img": "Assets/cta-orbit/page-49.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-59.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-59-en.mp3",
     "titleEn": "CT orbit — Image 14, axial reconstruction",
     "captionAr": "السلايد دي Image 14، Axial reconstruction، ومكتوب عليها: 1 sphenoid bone، 2 Superior orbital fissure، 3 Sphenotemporal suture، 4 Sphenozygomatic suture، 5 Lamina papyracea of the ethmoid bone، 6 Sphenoidal sinus.",
     "captionEn": "Image 14, axial reconstruction, labelled: 1 sphenoid bone, 2 superior orbital fissure, 3 sphenotemporal suture, 4 sphenozygomatic suture, 5 lamina papyracea of the ethmoid bone, 6 sphenoidal sinus.",
     "durAr": 23.0,
     "durEn": 18.4,
     "titleOnly": false
    },
    {
     "n": 60,
     "img": "Assets/cta-orbit/page-50.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-60.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-60-en.mp3",
     "titleEn": "CT orbit — Image 15, axial reconstruction",
     "captionAr": "السلايد دي Image 15، Axial reconstruction، ومكتوب عليها: 1 sphenoid bone، 2 Lacrimal bone، 3 Nasal bone، 4 Superior orbital fissure.",
     "captionEn": "Image 15, axial reconstruction, labelled: 1 sphenoid bone, 2 lacrimal bone, 3 nasal bone, 4 superior orbital fissure.",
     "durAr": 15.4,
     "durEn": 10.2,
     "titleOnly": false
    },
    {
     "n": 61,
     "img": "Assets/cta-orbit/page-51.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-61.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-61-en.mp3",
     "titleEn": "CT orbit — Image 16, axial reconstruction",
     "captionAr": "السلايد دي Image 16، Axial reconstruction، ومكتوب عليها: 1 Sphenoidal sinus، 2 Ethmoidal cells، 3 Carotid canal.",
     "captionEn": "Image 16, axial reconstruction, labelled: 1 sphenoidal sinus, 2 ethmoidal cells, 3 carotid canal.",
     "durAr": 10.2,
     "durEn": 10.4,
     "titleOnly": false
    },
    {
     "n": 62,
     "img": "Assets/cta-orbit/page-52.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-62.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-62-en.mp3",
     "titleEn": "CT orbit — Image 17 of 17, axial reconstruction",
     "captionAr": "السلايد دي Image 17 of 17، Axial reconstruction، ومكتوب عليها: 1 Foramen rotundum، 2 Zygomatic bone، 3 Maxillary bone، 4 Nasal bone، 5 Inferior orbital fissure، 6 Sphenoidal sinus.",
     "captionEn": "Image 17 of 17, axial reconstruction, labelled: 1 foramen rotundum, 2 zygomatic bone, 3 maxillary bone, 4 nasal bone, 5 inferior orbital fissure, 6 sphenoidal sinus.",
     "durAr": 21.8,
     "durEn": 16.9,
     "titleOnly": false
    },
    {
     "n": 63,
     "img": "Assets/cta-orbit/page-53.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "tag": "PCA",
     "q": "How many segments does the PCA have?",
     "opts": [
      "4",
      "3",
      "5",
      "7"
     ],
     "a": 0,
     "ex": "Slide 1: the PCA is divided into 4 segments."
    },
    {
     "tag": "Circle of Willis",
     "q": "The ACAs contribute to the Circle of Willis through the:",
     "opts": [
      "A1 segment",
      "C7 segment",
      "P1 segment",
      "A2 segment"
     ],
     "a": 0,
     "ex": "Slide 2: ACAs (A1 segment)."
    },
    {
     "tag": "Venous",
     "q": "The dural venous sinuses ultimately drain into the:",
     "opts": [
      "internal jugular vein",
      "external jugular vein",
      "superior sagittal sinus",
      "cavernous sinus"
     ],
     "a": 0,
     "ex": "Slide 6: all drain into the internal jugular vein."
    },
    {
     "tag": "Venous",
     "q": "The straight sinus is a continuation of the great cerebral vein and the:",
     "opts": [
      "inferior sagittal sinus",
      "superior sagittal sinus",
      "transverse sinus",
      "sigmoid sinus"
     ],
     "a": 0,
     "ex": "Slide 7: continuation of the great cerebral vein and the inferior sagittal sinus."
    },
    {
     "tag": "Orbit shape",
     "q": "The orbits are quadrangular truncated pyramidal in shape and bounded inferiorly by the:",
     "opts": [
      "maxillary sinus",
      "anterior cranial fossa",
      "nasal cavity",
      "middle cranial fossa"
     ],
     "a": 0,
     "ex": "Slide 13: inferiorly the maxillary sinus."
    },
    {
     "tag": "Orbit bones",
     "q": "How many bones make up each orbit?",
     "opts": [
      "7",
      "5",
      "8",
      "6"
     ],
     "a": 0,
     "ex": "Slide 14: each orbit is made up of 7 bones."
    },
    {
     "tag": "Orbital roof",
     "q": "The roof of the orbit is formed by the frontal bone and the:",
     "opts": [
      "lesser wing of the sphenoid",
      "greater wing of the sphenoid",
      "maxilla",
      "palatine"
     ],
     "a": 0,
     "ex": "Slide 23: frontal bone and sphenoid (lesser wing)."
    },
    {
     "tag": "Optic canal",
     "q": "The optic canal transmits the optic nerve with the:",
     "opts": [
      "ophthalmic artery",
      "middle meningeal artery",
      "central retinal vein",
      "basilar artery"
     ],
     "a": 0,
     "ex": "Slide 29: transmits optic nerve with ophthalmic artery."
    },
    {
     "tag": "Fissures",
     "q": "The inferior orbital fissure lies between the:",
     "opts": [
      "lateral and inferior orbital walls",
      "greater and lesser wings of the sphenoid",
      "medial and superior walls",
      "roof and lateral wall"
     ],
     "a": 0,
     "ex": "Slide 31: between the lateral and inferior orbital walls."
    },
    {
     "tag": "Orbital contents",
     "q": "Which of these is listed under the eye globe?",
     "opts": [
      "Anterior chamber",
      "Superior palpebral",
      "Lacrimal apparatus",
      "Nerves, vessels and fat"
     ],
     "a": 0,
     "ex": "Slide 33 lists the anterior chamber under the eye globe."
    }
   ],
   "partLecture": 4,
   "part": null,
   "label": "4",
   "kickerEn": "Lecture 4",
   "kickerAr": "المحاضرة ٤"
  },
  {
   "n": 5,
   "status": "ready",
   "titleAr": "تشريح الرئة بالـ CT — الجزء الأول",
   "titleEn": "CT lung anatomy — part 1",
   "source": "5.CT Lung Anatomy P 1.pptx",
   "rangeAr": "٢٣ سلايد",
   "rangeEn": "23 slides",
   "summaryAr": "أساسيات قراءة CT الصدر: ليه الأناتومي أول أداة، والـsearch pattern المنظم، والـairways من الـtrachea للـsegmental bronchi، والفرق بين الـpulmonary arteries والـveins، والـlobes والـfissures وقواعد عدد الـairways مقابل عدد الـlobes.",
   "summaryEn": "The basis of reading a CT chest: why anatomy is the first tool, the systematic search pattern, the airways from trachea to segmental bronchi, the difference between pulmonary arteries and veins, and the lobes and fissures with the rules linking the number of airways to the number of lobes.",
   "objectivesAr": [
    "يشرح ليه الأناتومي أساس قراءة الـCT.",
    "يعدّد خطوات الـsearch pattern بالترتيب.",
    "يفرّق بين الـpulmonary arteries والـveins على الـCT.",
    "يسمّي الـlobes والـfissures.",
    "يطبّق قاعدة عدد الـairways مقابل عدد الـlobes."
   ],
   "objectivesEn": [
    "Explain why anatomy is the basis of CT reading.",
    "List the steps of the search pattern in order.",
    "Differentiate pulmonary arteries and veins on CT.",
    "Name the lobes and fissures.",
    "Apply the rule linking the number of airways to the number of lobes."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-lung1/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "CT lung anatomy — part 1",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-lung1/page-02.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-02-en.mp3",
     "titleEn": "Why anatomy comes first",
     "captionAr": "الفكرة الأولى في المحاضرة: ما تقدرش تعرف الشاذ (abnormal) غير لما تعرف الطبيعي كويس. الأناتومي هي الـroadmap اللي بتوصف بيها مكان المرض، زي \"nodule في الـright lower lobe\" بدل \"حاجة في الرئة\"، وبتوجه الـdifferential diagnosis، لأن mass في الـanterior mediastinum ليها احتمالات مختلفة عن mass في قمة الرئة. والنهارده بنبني طريقة منظمة نمشي بيها في أي CT chest من الأوعية الكبيرة لحد الـsecondary pulmonary lobule.",
     "captionEn": "The first idea of the lecture: you cannot recognise the abnormal until you intimately know the normal. Anatomy is the roadmap for describing where disease is, for example a right lower lobe nodule rather than a spot in the lung, and it informs the differential diagnosis, since a mass in the anterior mediastinum has a different differential from one at the lung apex. Today the aim is to build a systematic approach to any CT chest, from the great vessels down to the secondary pulmonary lobule.",
     "durAr": 28.3,
     "durEn": 29.2,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-lung1/page-03.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-03-en.mp3",
     "titleEn": "The systematic search pattern",
     "captionAr": "الـchecklist اللي بنمشي بيها بالترتيب: الـtrachea والـcentral airways، بعدها الـmediastinum والـgreat vessels، بعدها الـhila (الأوعية والـlymph nodes)، بعدها الرئتين (الـlobes والـfissures والـparenchyma)، بعدها الـpleura والـchest wall، وفي الآخر الـupper abdomen (الكبد والطحال والـadrenals) عشان ما ننساهاش. والقاعدة: استخدم نفس الترتيب كل مرة، لأن ده اللي يمنع إن nodule صغير يفوتك وأنت مشغول بـhiatal hernia كبيرة.",
     "captionEn": "The checklist, in order: trachea and central airways, then mediastinum and great vessels, then the hila with pulmonary vessels and lymph nodes, then the lungs with lobes, fissures and parenchyma, then pleura and chest wall, and finally the upper abdomen with liver, spleen and adrenals so that it is not missed. The rule is to use the same pattern every time, which is how a small nodule is not missed while attention is taken by a large hiatal hernia.",
     "durAr": 27.0,
     "durEn": 27.4,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-lung1/page-04.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-04-en.mp3",
     "titleEn": "The airways: from trachea to segmental bronchi",
     "captionAr": "السلايد دي مدخل لقسم الـairways: بنمشي من الـtrachea لحد الـsegmental bronchi. الفكرة إن كل مستوى من مستويات الشجرة الهوائية له شكل مميز على الـCT، ولازم تعرف تقرأه بالترتيب من فوق لتحت.",
     "captionEn": "This slide opens the airways section: the path runs from the trachea down to the segmental bronchi. Each level of the airway tree has a characteristic appearance on CT and has to be read in order from above downwards.",
     "durAr": 13.8,
     "durEn": 12.7,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-lung1/page-05.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-05-en.mp3",
     "titleEn": "Trachea on axial CT",
     "captionAr": "صورة axial بتورّي الـtrachea: حلقة هوائية سودا في النص، والـC-shaped cartilaginous rings بتاعتة بتبان في الجدار. الـtrachea هو أول حاجة بنشوفها في الـsearch pattern، وعشان كده بنبدأ بيه.",
     "captionEn": "An axial image showing the trachea: a black air-filled ring in the midline, with its C-shaped cartilaginous rings in the wall. The trachea is the first structure of the search pattern, which is why the read starts there.",
     "durAr": 13.8,
     "durEn": 12.2,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-lung1/page-06.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-06-en.mp3",
     "titleEn": "Carina and main bronchi",
     "captionAr": "صورة coronal بتورّي الـcarina: الحرف اللي بيفصل الـright والـleft mainstem bronchi. من هنا الشجرة الهوائية بتتقسم لاتنين، والـCT بيعرض الانقسام ده أوضح في الـcoronal plane.",
     "captionEn": "A coronal image showing the carina, the ridge separating the right and left mainstem bronchi. Here the airway divides into two, and CT displays this division best in the coronal plane.",
     "durAr": 11.8,
     "durEn": 11.8,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-lung1/page-07.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-07-en.mp3",
     "titleEn": "Key airway structures",
     "captionAr": "أهم الحاجات في الـairways: الـtrachea بحلقاتها الـC-shaped، والـcarina اللي بتفصل الـmainstem bronchi، والـmainstem bronchi — واليمين أوسع وأقصر وأكتر عمودية من الشمال، وعشان كده الأجسام الغريبة بتروح للناحية اليمين. وبعدها الـlobar والـsegmental bronchi، ولازم تتعلم أسماء الـsegments الكبيرة زي RUL apical وLLL superior.",
     "captionEn": "The key structures: the trachea with its C-shaped cartilaginous rings, the carina separating the right and left mainstem bronchi, and the mainstem bronchi, where the right is wider, shorter and more vertical than the left, which is why foreign bodies go to the right. Then the lobar and segmental bronchi, whose major segments such as RUL apical and LLL superior have to be learned.",
     "durAr": 22.3,
     "durEn": 24.1,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-lung1/page-08.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-08-en.mp3",
     "titleEn": "Clinical pearl: airway and artery size",
     "captionAr": "الـclinical pearl: في المستوى الـaxial، الـairway والـpulmonary artery اللي جنبه المفروض يكونوا بنفس الحجم تقريبًا. لو لقيت الـairway متوسع والـartery بتبان صغيرة، فكّر في bronchiectasis — التوسع هنا حقيقي في الـairway مش وهم.",
     "captionEn": "The clinical pearl: in the axial plane an airway and its accompanying pulmonary artery should be about the same size. If the airway is dilated and the artery looks small, think bronchiectasis; the dilatation is real and in the airway.",
     "durAr": 17.0,
     "durEn": 14.0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-lung1/page-09.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-09-en.mp3",
     "titleEn": "The vasculature: arteries versus veins",
     "captionAr": "السلايد دي بتفرّق بين الـpulmonary arteries والـpulmonary veins: الـarteries بتبان زرقا في الـdiagram لأنها شايلة دم غير مؤكسج، والـveins حمرا لأنها شايلة دم مؤكسج. الاتنين بيمشوا في الرئة بس باتجاهات وقواعد مختلفة، ولازم تفرق بينهم على الـCT.",
     "captionEn": "This slide separates pulmonary arteries from pulmonary veins: arteries are shown in blue because they carry deoxygenated blood, veins in red because they carry oxygenated blood. Both run through the lung but with different courses and rules, and they must be told apart on CT.",
     "durAr": 15.7,
     "durEn": 16.1,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-lung1/page-10.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-10-en.mp3",
     "titleEn": "Pulmonary arteries",
     "captionAr": "الـpulmonary arteries في الـdiagram بالأزرق، وبتبدأ من الـright ventricle وتتفرع مع الـbronchi. القاعدة اللي بتميزها: الـarteries بتمشي جنب الـbronchi وتتفرع معاهم، فلو لقيت وعاء جنب bronchus بنفس المستوى فهو artery.",
     "captionEn": "The pulmonary arteries are shown in blue; they arise from the right ventricle and branch alongside the bronchi. The rule that identifies them is that arteries follow the bronchi and branch with them, so a vessel running beside a bronchus at the same level is an artery.",
     "durAr": 15.6,
     "durEn": 15.4,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-lung1/page-11.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-11-en.mp3",
     "titleEn": "Pulmonary veins",
     "captionAr": "الـpulmonary veins في الـdiagram بالأحمر: أربع أوردة بتصرف الدم المؤكسج للـleft atrium. القاعدة: الـveins بتمشي في الـsepta بين الـsegments ومش بتتبع الـbronchi، وده اللي بيفرقها عن الـarteries.",
     "captionEn": "The pulmonary veins are shown in red: four veins draining oxygenated blood to the left atrium. The rule is that veins run in the septa between segments and do not follow the bronchi, which separates them from the arteries.",
     "durAr": 14.5,
     "durEn": 13.2,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-lung1/page-12.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-12-en.mp3",
     "titleEn": "Pulmonary trunk and its branches",
     "captionAr": "الـpulmonary trunk بيتقسم لاتنين: الـright والـleft main pulmonary arteries، وبعدها الـlobar branches، وبعدها الـsegmental والـsubsegmental branches. الشجرة دي بتمشي بالتوازي مع الشجرة الهوائية، وده اللي بيسهل تتبعها على الـCT.",
     "captionEn": "The pulmonary trunk divides into two, the right and left main pulmonary arteries, then the lobar branches, then the segmental and subsegmental branches. This tree runs in parallel with the airway tree, which makes it easy to follow on CT.",
     "durAr": 14.4,
     "durEn": 13.6,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/cta-lung1/page-13.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-13-en.mp3",
     "titleEn": "Four pulmonary veins",
     "captionAr": "أربع أوردة رئوية: right superior وright inferior وleft superior وleft inferior، كلهم بيصبوا في الـleft atrium. العدد ده مهم: أربعة مش اتنين، وده اللي بيميز الـpulmonary veins عن باقي الأوعية في الـmediastinum.",
     "captionEn": "Four pulmonary veins: right superior, right inferior, left superior and left inferior, all draining into the left atrium. The number matters: four, not two, which distinguishes the pulmonary veins from the other mediastinal vessels.",
     "durAr": 16.7,
     "durEn": 14.7,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-lung1/page-14.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-14-en.mp3",
     "titleEn": "Pulmonary arteries — details",
     "captionAr": "تفاصيل الـpulmonary arteries: شايلة دم غير مؤكسج، والمسار: pulmonary trunk ← right وleft main pulmonary arteries ← lobar branches ← segmental وsubsegmental branches. والقاعدة الأهم: الـarteries بتمشي مع الـbronchi وبتتفرع معاهم في نفس الوقت.",
     "captionEn": "The details of the pulmonary arteries: they carry deoxygenated blood, and the course runs pulmonary trunk to right and left main pulmonary arteries, to lobar branches, to segmental and subsegmental branches. The key rule is that the arteries follow the bronchi and branch together with them.",
     "durAr": 17.4,
     "durEn": 17.2,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-lung1/page-15.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-15-en.mp3",
     "titleEn": "Pulmonary veins — details",
     "captionAr": "تفاصيل الـpulmonary veins: شايلة دم مؤكسج، وأربع أوردة (right superior وinferior، left superior وinferior)، وبتمشي بين الـsegments ناحية الـleft atrium. يعني عكس الـarteries: مش بتتبع الـbronchi، وده الفرق الأساسي على الـCT.",
     "captionEn": "The details of the pulmonary veins: they carry oxygenated blood, there are four of them, right superior and inferior and left superior and inferior, and they run between the segments towards the left atrium. Unlike the arteries they do not follow the bronchi, and that is the main difference on CT.",
     "durAr": 16.7,
     "durEn": 17.9,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-lung1/page-16.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-16-en.mp3",
     "titleEn": "Lobes and fissures",
     "captionAr": "السلايد دي مدخل لقسم الـlobes والـfissures: الرئة مقسمة لـlobes بـfissures، والـfissures دي هي اللي بتحدد على الـCT أنت في أنهي lobe. من غير ما تعرف الـfissures مش هتقدر تقول الـlesion في أنهي lobe.",
     "captionEn": "This slide opens the lobes and fissures section: the lung is divided into lobes by fissures, and the fissures are what tell you on CT which lobe you are in. Without knowing the fissures you cannot say which lobe a lesion lies in.",
     "durAr": 12.0,
     "durEn": 13.0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-lung1/page-17.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-17-en.mp3",
     "titleEn": "Lobes and fissures — diagram",
     "captionAr": "الـdiagram بيورّي الرئتين والـlobes: اليمين فيه upper وmiddle وlower، والشمال فيه upper وlower بس، والـlingula هي المكافئ الأيسر للـmiddle lobe. والـfissures مكتوبة على الرسم: oblique fissure وhorizontal fissure على اليمين، وoblique fissure على الشمال، والـcardiac notch في الرئة الشمال.",
     "captionEn": "The diagram shows both lungs and their lobes: on the right upper, middle and lower; on the left only upper and lower, with the lingula as the left equivalent of the middle lobe. The fissures are labelled: oblique and horizontal on the right, oblique on the left, with the cardiac notch on the left lung.",
     "durAr": 16.7,
     "durEn": 17.4,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/cta-lung1/page-18.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-18-en.mp3",
     "titleEn": "Fissures on CT",
     "captionAr": "صور CT بتورّي الـfissures: (a) مقطع axial و(b) مقطع coronal، والأسهم بتأشر على الـmajor (oblique) fissure والـminor (horizontal) fissure. الـfissures بتبان كخطوط رقيقة، وهي اللي بتفصل الـlobes على الصورة.",
     "captionEn": "CT images showing the fissures: (a) axial and (b) coronal, with arrows pointing to the major oblique fissure and the minor horizontal fissure. The fissures appear as thin lines and they are what separates the lobes on the image.",
     "durAr": 15.8,
     "durEn": 12.9,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-lung1/page-19.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-19-en.mp3",
     "titleEn": "One airway, one lobe",
     "captionAr": "قاعدة عملية: عند مستوى فيه airway واحد (الـtrachea) بيبقى فيه lobe واحد (الـupper lobe). يعني عدد الـairways في المقطع بيدلك على عدد الـlobes اللي أنت واقف عندها، وده أسرع طريقة تحدد بيها مستواك على الـCT.",
     "captionEn": "A practical rule: at a level where there is one airway, the trachea, there is one lobe, the upper lobe. The number of airways in the slice tells you how many lobes you are at, which is the quickest way to know your level on the CT.",
     "durAr": 14.6,
     "durEn": 12.6,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-lung1/page-20.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-20-en.mp3",
     "titleEn": "Two airways, two lobes",
     "captionAr": "قاعدة تانية: عند مستوى فيه اتنين airway (اتنين bronchi) بيبقى فيه lobeين (upper وlower). القاعدة دي بتخليك تعرف مستواك بسرعة من عدد الـairways اللي شايفها في المقطع.",
     "captionEn": "The next rule: at a level with two airways, two bronchi, there are two lobes, upper and lower. This lets you recognise your level quickly from the number of airways in the slice.",
     "durAr": 11.2,
     "durEn": 11.3,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-lung1/page-21.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-21-en.mp3",
     "titleEn": "Heart level: middle lobe and lingula",
     "captionAr": "عند مستوى القلب بيبان الـmiddle lobe على اليمين والـlingula على الشمال، وجنبهم صورة lateral radiograph بتورّي نفس المستوى. يعني لما تنزل لمستوى القلب، الـlobes اللي بتشوفها هي الـmiddle والـlingula، وده اللي بيكمل الصورة عندك.",
     "captionEn": "At the level of the heart the middle lobe appears on the right and the lingula on the left, with a lateral radiograph beside it showing the same level. So when you descend to the heart, the lobes in view are the middle lobe and the lingula.",
     "durAr": 13.8,
     "durEn": 13.8,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-lung1/page-22.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-22-en.mp3",
     "titleEn": "Lobes and fissures — summary",
     "captionAr": "الملخص: الرئة اليمين ٣ lobes (upper وmiddle وlower)، والشمال ٢ lobes (upper وlower). والـfissures: الـmajor (oblique) fissure بتفصل الـupper/middle عن الـlower وكتير بتكون incomplete، والـminor (horizontal) fissure على اليمين بس وبتفصل الـRUL عن الـRML.",
     "captionEn": "The summary: the right lung has three lobes, upper, middle and lower, and the left has two, upper and lower. The fissures: the major oblique fissure separates upper and middle from lower and is often incomplete, and the minor horizontal fissure is on the right only and separates the RUL from the RML.",
     "durAr": 22.8,
     "durEn": 19.5,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-lung1/page-23.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "q": "Which structure is checked first in the search pattern?",
     "opts": [
      "Trachea and central airways",
      "Upper abdomen",
      "Pleura",
      "Hila"
     ],
     "a": 0,
     "ex": "The pattern begins with the trachea and central airways.",
     "tag": "Search pattern"
    },
    {
     "q": "The carina is the ridge separating the:",
     "opts": [
      "Right and left mainstem bronchi",
      "Upper and lower lobes",
      "Two pulmonary veins",
      "Trachea from the larynx"
     ],
     "a": 0,
     "ex": "The carina separates the two mainstem bronchi.",
     "tag": "Airways"
    },
    {
     "q": "Foreign bodies go to the right main bronchus because it is:",
     "opts": [
      "Wider, shorter and more vertical",
      "Narrower and longer",
      "More horizontal",
      "Non-cartilaginous"
     ],
     "a": 0,
     "ex": "The right main bronchus is wider, shorter and more vertical.",
     "tag": "Airways"
    },
    {
     "q": "Pulmonary arteries are identified on CT because they:",
     "opts": [
      "Follow the bronchi",
      "Run in the septa",
      "Drain to the left atrium",
      "Cross between segments"
     ],
     "a": 0,
     "ex": "Arteries follow the bronchi and branch with them.",
     "tag": "Vasculature"
    },
    {
     "q": "The number of pulmonary veins is:",
     "opts": [
      "Four",
      "Two",
      "Three",
      "Six"
     ],
     "a": 0,
     "ex": "There are four pulmonary veins, two right and two left.",
     "tag": "Vasculature"
    },
    {
     "q": "The minor (horizontal) fissure is found:",
     "opts": [
      "On the right side only",
      "On the left side only",
      "On both sides",
      "In the lower lobe only"
     ],
     "a": 0,
     "ex": "The horizontal fissure separates the RUL from the RML, right side only.",
     "tag": "Lobes"
    },
    {
     "q": "At heart level the lobe seen on the left is the:",
     "opts": [
      "Lingula",
      "Middle lobe",
      "Lower lobe",
      "Apical segment"
     ],
     "a": 0,
     "ex": "The middle lobe is right and the lingula left at heart level.",
     "tag": "Lobes"
    },
    {
     "q": "A dilated airway with a small accompanying artery suggests:",
     "opts": [
      "Bronchiectasis",
      "Pulmonary embolism",
      "Pneumothorax",
      "Pleural effusion"
     ],
     "a": 0,
     "ex": "That combination is the clinical pearl for bronchiectasis.",
     "tag": "Airways"
    }
   ],
   "partLecture": 5,
   "part": null,
   "label": "5",
   "kickerEn": "Lecture 5",
   "kickerAr": "المحاضرة 5"
  },
  {
   "n": 6,
   "status": "ready",
   "titleAr": "تشريح الرئة بالـ CT — الجزء الثاني",
   "titleEn": "CT lung anatomy — part 2",
   "source": "6.CT Lung Anatomy P 2 .pdf",
   "rangeAr": "١٨ سلايد",
   "rangeEn": "18 slides",
   "summaryAr": "الـsegments (١٠ يمين و٨ شمال)، والـmediastinum بـ٤ compartments ومحتويات كل واحد، والـhilum وقاعدة V-A-B، والـsecondary pulmonary lobule ومكوناته، والـHRCT، والـupper abdomen اللي ما ينفعش تفوته.",
   "summaryEn": "The segments, ten on the right and eight on the left; the mediastinum in four compartments with their contents; the hilum and the V-A-B rule; the secondary pulmonary lobule and its components; HRCT; and the upper abdomen that must not be missed.",
   "objectivesAr": [
    "يعدّد segments كل lobe على اليمين والشمال.",
    "يوزّع محتويات الـmediastinum على ٤ compartments.",
    "يطبّق قاعدة V-A-B في الـhilum.",
    "يشرح مكونات الـsecondary pulmonary lobule.",
    "يشرح ليه الـupper abdomen جزء من القراءة."
   ],
   "objectivesEn": [
    "List the segments of each lobe on both sides.",
    "Distribute the mediastinal contents over four compartments.",
    "Apply the V-A-B rule at the hilum.",
    "Explain the components of the secondary pulmonary lobule.",
    "Explain why the upper abdomen is part of the read."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-lung2/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "CT lung anatomy — part 2",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-lung2/page-02.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-02-en.mp3",
     "titleEn": "Lung segments — diagram",
     "captionAr": "الـdiagram بيورّي شجرة الـsegments: (A) الشجرة من الـtrachea للـsegmental bronchi، وكل segment بلون، و(B) نفس الـsegments مرسومة على الرئة من anterior وposterior وlateral وmedial. الـupper lobe فيه apical وposterior وanterior، والـmiddle lobe فيه lateral وmedial، والـlower lobe فيه superior وmedial basal وanterior basal وlateral basal وposterior basal.",
     "captionEn": "The diagram shows the segmental tree: (A) the tree from the trachea to the segmental bronchi with each segment coloured, and (B) the same segments painted on the lung in anterior, posterior, lateral and medial views. The upper lobe has apical, posterior and anterior segments, the middle lobe lateral and medial, and the lower lobe superior, medial basal, anterior basal, lateral basal and posterior basal.",
     "durAr": 25.4,
     "durEn": 24.6,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-lung2/page-03.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-03-en.mp3",
     "titleEn": "Right lung ten segments, left lung eight",
     "captionAr": "الرئة اليمين ١٠ segments: الـRUL ٣ (apical وposterior وanterior)، والـRML ٢ (lateral وmedial)، والـRLL ٥ (superior وmedial basal وanterior basal وlateral basal وposterior basal). والرئة الشمال ٨ segments: الـLUL ٤ — الـapical والـposterior بيتحدوا كتير ويعملوا apicoposterior، والـanterior، والـlingula فيها superior وinferior زي الـRML — والـLLL عادة ٤ (superior وanterior وlateral basal وposterior basal) ومن غير medial segment.",
     "captionEn": "The right lung has ten segments: the RUL three, apical, posterior and anterior; the RML two, lateral and medial; the RLL five, superior, medial basal, anterior basal, lateral basal and posterior basal. The left lung has eight: the LUL four, where the apical and posterior often fuse to form the apicoposterior segment, plus the anterior, and the lingula with a superior and inferior segment analogous to the RML; and the LLL usually four, superior, anterior, lateral basal and posterior basal, with no medial segment.",
     "durAr": 40.3,
     "durEn": 37.9,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-lung2/page-04.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-04-en.mp3",
     "titleEn": "The mediastinum: a compartmental approach",
     "captionAr": "السلايد دي مدخل لقسم الـmediastinum: بدل ما تحفظ كل حاجة جواه، بتقسّمه compartments وكل compartment له محتوياته. التقسيم ده هو اللي بيخليك تقرأ الـmediastinum بسرعة وتعرف الـmass جاية من أنهي مجموعة.",
     "captionEn": "This slide opens the mediastinum section: instead of memorising everything inside it, you divide it into compartments, each with its own contents. The division is what lets you read the mediastinum quickly and know which group a mass belongs to.",
     "durAr": 15.1,
     "durEn": 12.9,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-lung2/page-05.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-05-en.mp3",
     "titleEn": "Mediastinal compartments — diagram",
     "captionAr": "الـdiagram بيورّي التقسيم من الجنب: anterior mediastinum قدام (فيه الـsternum)، وmiddle mediastinum في النص (فيه الـaorta والقلب)، وposterior mediastinum ورا (فيه الـspine). التقسيم ده هو اللي بيحدد الـdifferential لما تلاقي mass.",
     "captionEn": "The diagram shows the division from the side: the anterior mediastinum in front with the sternum, the middle mediastinum in the centre with the aorta and heart, and the posterior mediastinum behind with the spine. This division is what defines the differential when a mass is found.",
     "durAr": 13.9,
     "durEn": 16.5,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-lung2/page-06.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-06-en.mp3",
     "titleEn": "Sagittal chest CT anatomy",
     "captionAr": "صورة sagittal CT للصدر مع الـlabels: القلب والرئة والعمود الفقري، ومنظر من الجنب بيورّي علاقات الـmediastinum ببعضه. الصورة دي بتثبت إن التقسيم لـcompartments مش نظري — أنت شايفه على المقطع.",
     "captionEn": "A sagittal CT image of the chest with labels showing the heart, lung and spine, a side view that displays the relations within the mediastinum. The image shows that the compartmental division is not theoretical; it is visible on the slice.",
     "durAr": 14.4,
     "durEn": 14.5,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-lung2/page-07.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-07-en.mp3",
     "titleEn": "The four-compartment model",
     "captionAr": "الموديل المبسّط ٤ compartments: الـsuperior mediastinum فيه الـaortic arch وفروعه (brachiocephalic وleft common carotid وleft subclavian) والـbrachiocephalic veins اللي بتنتهي في الـSVC؛ والـanterior mediastinum فيه الـthymus والـlymph nodes والدهن؛ والـmiddle mediastinum فيه القلب والـpericardium والـgreat vessels؛ والـposterior mediastinum فيه الـdescending aorta والـesophagus والـazygos/hemiazygos veins والأعصاب والـlymph nodes.",
     "captionEn": "The simplified four-compartment model: the superior mediastinum contains the aortic arch and its branches, the brachiocephalic, left common carotid and left subclavian, and the two brachiocephalic veins ending in the SVC; the anterior mediastinum contains the thymus, lymph nodes and fat; the middle mediastinum contains the heart, pericardium and great vessels; the posterior mediastinum contains the descending aorta, oesophagus, azygos and hemiazygos veins, nerves and lymph nodes.",
     "durAr": 28.9,
     "durEn": 31.5,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-lung2/page-08.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-08-en.mp3",
     "titleEn": "Clinical pearl: localise the mass",
     "captionAr": "الـclinical pearl: لما تلاقي mass، أول حاجة حددها لـcompartment. الخطوة دي لوحدها بتقلل الـdifferential من حوالي ٥٠ احتمال لحوالي ٥، لأن كل compartment له أورامه المعروفة.",
     "captionEn": "The clinical pearl: when you see a mass, first localise it to a compartment. That single step narrows the differential from about fifty possibilities to about five, because each compartment has its own known tumours.",
     "durAr": 14.4,
     "durEn": 13.0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-lung2/page-09.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-09-en.mp3",
     "titleEn": "The hilum: don't get lost",
     "captionAr": "الـhilum هو المدخل اللي الأوعية والـbronchi بيخرجوا منه للرئة، ومحدد باللون الأخضر على الرسم. الفكرة إن الـhilum منطقة مزدحمة، ولازم تعرف ترتيب محتوياته عشان ما تتوهش فيه.",
     "captionEn": "The hilum is the entry through which the vessels and bronchi leave for the lung, highlighted in green on the drawing. The point is that the hilum is a crowded region, and its contents have a fixed order that must be known so as not to get lost.",
     "durAr": 11.7,
     "durEn": 13.0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-lung2/page-10.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-10-en.mp3",
     "titleEn": "Hilum order: vein, artery, bronchus",
     "captionAr": "الترتيب في الـhilum من قدام لورا: vein ثم artery ثم bronchus، وباختصار V-A-B. الترتيب ده هو اللي بيمنعك من إنك تخلط بين الأوعية والـbronchus في المقطع الـaxial.",
     "captionEn": "The order in the hilum from anterior to posterior is vein, then artery, then bronchus, V-A-B for short. That order keeps you from confusing the vessels with the bronchus on an axial slice.",
     "durAr": 12.9,
     "durEn": 12.0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-lung2/page-11.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-11-en.mp3",
     "titleEn": "Identify the hilum",
     "captionAr": "مقطع axial وعليه أسامي الأوعية: الـSVC والـascending aorta والـdescending aorta والـpulmonary trunk، وجنبهم الـbronchi. التمرين إنك تحدد كل وعاء بمكانه بالنسبة للـbronchus، وده اللي بيثبتلك قاعدة V-A-B عمليًا.",
     "captionEn": "An axial slice labelled with the vessels: SVC, ascending aorta, descending aorta and pulmonary trunk, with the bronchi beside them. The exercise is to place each vessel relative to the bronchus, which proves the V-A-B rule in practice.",
     "durAr": 18.4,
     "durEn": 15.0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-lung2/page-12.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-12-en.mp3",
     "titleEn": "The lung parenchyma: secondary pulmonary lobule",
     "captionAr": "السلايد دي مدخل للـparenchyma: الوحدة الأساسية هي الـsecondary pulmonary lobule. فهمها هو اللي بيخليك تقرأ الـHRCT وتعرف المرض في الـcore ولا في الـperiphery.",
     "captionEn": "This slide opens the parenchyma section: the basic unit is the secondary pulmonary lobule. Understanding it is what lets you read HRCT and decide whether disease is in the core or the periphery.",
     "durAr": 10.5,
     "durEn": 12.4,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/cta-lung2/page-13.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-13-en.mp3",
     "titleEn": "Secondary lobule on CT",
     "captionAr": "صور axial للرئة: (a) صورة عادية و(b) نفس الصورة وعليها الـlobule محدد باللون الأصفر. الـlobule بتبان كوحدة صغيرة محاطة بـsepta، وده اللي بيخليك تحدد إذا المرض centrilobular ولا perilymphatic.",
     "captionEn": "Axial lung images: (a) a plain slice and (b) the same slice with the lobule outlined in yellow. The lobule appears as a small unit bounded by septa, which lets you decide whether disease is centrilobular or perilymphatic.",
     "durAr": 14.2,
     "durEn": 14.3,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-lung2/page-14.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-14-en.mp3",
     "titleEn": "Normal secondary pulmonary lobule",
     "captionAr": "الرسم بيورّي تركيب الـlobule: الـcentrilobular artery والـbronchiole في النص، والـlymphatics والـsepta على المحيط، وجنبه صورة CT بتورّي نفس الشكل. القاعدة: المرض اللي في النص centrilobular، واللي على المحيط perilymphatic أو septal.",
     "captionEn": "The drawing shows the structure of the lobule: the centrilobular artery and bronchiole in the centre, the lymphatics and septa at the periphery, with a CT image beside it showing the same pattern. The rule: disease in the centre is centrilobular, disease at the periphery is perilymphatic or septal.",
     "durAr": 16.8,
     "durEn": 18.0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-lung2/page-15.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-15-en.mp3",
     "titleEn": "High resolution CT",
     "captionAr": "الـHRCT: تعريفه إنه تصوير بيورّي أصغر وحدة في الرئة اللي محاطة بـconnective tissue septa، ومكوناته: الـcentrilobular artery والـbronchiole في النص، والـlymphatics والـsepta على المحيط. والفرق بين lobular core disease والـseptal/peripheral disease هو مفتاح تفسير الـHRCT.",
     "captionEn": "HRCT shows the smallest unit of the lung surrounded by connective tissue septa. Its components are the centrilobular artery and bronchiole at the centre, and the lymphatics and septa at the periphery. The distinction between lobular core disease and septal or peripheral disease is the key to HRCT interpretation.",
     "durAr": 19.4,
     "durEn": 19.2,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-lung2/page-16.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-16-en.mp3",
     "titleEn": "Upper abdomen: liver, spleen and adrenals",
     "captionAr": "في آخر أي CT chest لازم تبص على الـupper abdomen: الكبد والطحال والـadrenals. السلايد بتحذّر Don't miss، لأن الـadrenals على وشك إنها تفوت، وفيها metastases أو adenomas كتير بتتكشف بالصدفة.",
     "captionEn": "At the end of every CT chest the upper abdomen must be checked: liver, spleen and adrenals. The slide warns not to miss them, because the adrenals are easy to overlook and metastases or adenomas are often found there incidentally.",
     "durAr": 15.6,
     "durEn": 13.6,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-lung2/page-17.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-17-en.mp3",
     "titleEn": "Summary and homework",
     "captionAr": "الملخص: الأناتومي هي لغة الأشعة، والطريقة المنظمة هي اللي بتمنع الأخطاء. والواجب: بص على CT طبيعي واحد الأسبوع ده (حالة CT chest طبيعية من Radiopedia)، واستخدم anatomy atlas.",
     "captionEn": "The summary: anatomy is the language of radiology, and a systematic approach prevents errors. The homework is to look at one normal CT this week, a normal CT chest case from Radiopedia, and to use an anatomy atlas.",
     "durAr": 14.0,
     "durEn": 14.0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/cta-lung2/page-18.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "q": "The right lower lobe contains how many segments?",
     "opts": [
      "Five",
      "Three",
      "Two",
      "Four"
     ],
     "a": 0,
     "ex": "The RLL has five segments.",
     "tag": "Segments"
    },
    {
     "q": "The thymus lies in which compartment?",
     "opts": [
      "Anterior mediastinum",
      "Superior mediastinum",
      "Middle mediastinum",
      "Posterior mediastinum"
     ],
     "a": 0,
     "ex": "The anterior mediastinum contains thymus, nodes and fat.",
     "tag": "Mediastinum"
    },
    {
     "q": "Localising a mass to a compartment narrows the differential to about:",
     "opts": [
      "Five possibilities",
      "Fifty",
      "Ten",
      "Two"
     ],
     "a": 0,
     "ex": "From about fifty to about five possibilities.",
     "tag": "Mediastinum"
    },
    {
     "q": "From anterior to posterior, the hilum order is:",
     "opts": [
      "Vein, artery, bronchus",
      "Bronchus, artery, vein",
      "Artery, vein, bronchus",
      "Vein, bronchus, artery"
     ],
     "a": 0,
     "ex": "The V-A-B rule: vein, artery, bronchus.",
     "tag": "Hilum"
    },
    {
     "q": "The centre of the secondary pulmonary lobule contains:",
     "opts": [
      "Centrilobular artery and bronchiole",
      "Lymphatics and septa",
      "Pleura",
      "Pulmonary vein"
     ],
     "a": 0,
     "ex": "Artery and bronchiole are central, lymphatics and septa peripheral.",
     "tag": "Parenchyma"
    },
    {
     "q": "The key to HRCT interpretation is distinguishing:",
     "opts": [
      "Lobular core from septal/peripheral disease",
      "Arteries from veins",
      "Lobes from segments",
      "Bone from soft tissue"
     ],
     "a": 0,
     "ex": "The slide states this distinction is the key to HRCT.",
     "tag": "HRCT"
    },
    {
     "q": "Which upper abdominal organs must not be missed on a chest CT?",
     "opts": [
      "Liver, spleen and adrenals",
      "Kidneys and bladder",
      "Pancreas and bowel",
      "Stomach only"
     ],
     "a": 0,
     "ex": "The slide warns not to miss liver, spleen and adrenals.",
     "tag": "Search pattern"
    },
    {
     "q": "The left lung has how many segments?",
     "opts": [
      "Eight",
      "Ten",
      "Six",
      "Twelve"
     ],
     "a": 0,
     "ex": "The left lung has eight segments.",
     "tag": "Segments"
    }
   ],
   "partLecture": 6,
   "part": null,
   "label": "6",
   "kickerEn": "Lecture 6",
   "kickerAr": "المحاضرة 6"
  },
  {
   "n": 7,
   "status": "ready",
   "titleAr": "تشريح البطن والحوض بالـ CT — الجزء الأول",
   "titleEn": "Mastering CT anatomy: abdomen and pelvis (1)",
   "source": "4_5999049313613782937.pptx — Dr Ahmed Elsawaf",
   "rangeAr": "٢٦ سلايد",
   "rangeEn": "26 slides",
   "summaryAr": "أساسيات قراءة الـCT (الـdensities والـHounsfield units)، والـcontrast phases والتوقيت، والطريقة الـsystematic لمراجعة أي scan، وبعدها الـliver بالتفصيل (الـanatomical lobes، الـportal والـhepatic veins، والـsegments بحدودها)، والـspleen والـpancreas والـadrenals.",
   "summaryEn": "The basics of reading CT (densities and Hounsfield units), contrast phases and timing, and a systematic way to review any scan; then the liver in detail (anatomical lobes, portal and hepatic veins, and the segments with their boundaries), followed by the spleen, pancreas and adrenals.",
   "objectivesAr": [
    "يقرا الـCT بالـdensities والـHU.",
    "يختار الـcontrast phase المناسب.",
    "يمشي على طريقة systematic في أي scan.",
    "يسمّي الـliver segments بحدودها ويوصف الـspleen والـpancreas والـadrenals."
   ],
   "objectivesEn": [
    "Read CT by density and Hounsfield units.",
    "Choose the appropriate contrast phase.",
    "Follow a systematic approach to any scan.",
    "Name the liver segments with their boundaries and describe the spleen, pancreas and adrenals."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-abd1/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Mastering CT anatomy: abdomen and pelvis (1) — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-abd1/page-02.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-02-en.mp3",
     "titleEn": "Learning objectives",
     "captionAr": "أهداف المحاضرة: إنك تعرف كل الـmajor organs والـvessels والـbony structures على الـaxial والـcoronal والـsagittal، وتطبّق طريقة مراجعة systematic لأي CT، وتشرح فايدة كل contrast phase وتختار المناسب.",
     "captionEn": "The objectives: identify the major organs, vessels and bony structures on axial, coronal and sagittal images; apply a systematic approach to reviewing any CT; and explain the purpose of each contrast phase and choose the right one.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-abd1/page-03.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-03-en.mp3",
     "titleEn": "CT densities",
     "captionAr": "السلايد دي أساس القراءة: على الـCT بنفرّق بين الأنسجة بالكثافة — air وfat وwater وsoft tissue وcalcium وcontrast. كل واحدة ليها لون مختلف من الأسود للabyad، وده اللي بيخليك تعرف إنت واقف على إيه من غير ما تقرا رقم.",
     "captionEn": "This is the basis of reading: CT separates tissues by density, air, fat, water, soft tissue, calcium and contrast. Each has its own shade from black to white, which is how you recognise what you are looking at before you read a number.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-abd1/page-04.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-04-en.mp3",
     "titleEn": "Hounsfield unit scale",
     "captionAr": "السلايد دي بتحوّل الكثافة لأرقام: air ‎-1000 HU أسود في الـlungs والـstomach والـbowel، والـfat من ‎-50 لـ‎-100 رمادي غامق في الـsubcutaneous fat والـmesentery، والـwater 0 رمادي في النص زي الـsimple cysts والـCSF والـgallbladder والـbladder، والـsoft tissue والـblood من +30 لـ+60 رمادي فاتح زي الـmuscle والـsolid organs.",
     "captionEn": "This slide turns density into numbers: air is about -1000 HU, black, in the lungs, stomach and bowel; fat is -50 to -100 HU, dark grey, in subcutaneous fat and mesentery; water is 0 HU, mid-grey, as in simple cysts, CSF, the gallbladder and the bladder; soft tissue and blood are +30 to +60 HU, light grey, as in muscle and solid organs.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-abd1/page-05.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-05-en.mp3",
     "titleEn": "CT triphasic study",
     "captionAr": "الـtriphasic معناها إننا بنصوّر نفس المريض أكتر من مرة بأوقات مختلفة: non-contrast، وبعدها arterial، وبعدها portovenous، وبعدها delayed. كل phase بتورّي حاجة مختلفة، ومش كل حالة محتاجة الأربعة.",
     "captionEn": "A triphasic study means imaging the same patient more than once at different times: non-contrast, then arterial, then portovenous, then delayed. Each phase shows something different, and not every case needs all of them.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-abd1/page-06.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-06-en.mp3",
     "titleEn": "The when matters — intravenous contrast phases",
     "captionAr": "التوقيت هو كل حاجة: الـnon-contrast هو الـbaseline للـcalcifications زي الـgallstones والـrenal stones وللـacute hemorrhage اللي بيبان bright. الـarterial phase بعد ٢٥-٣٥ ثانية بتبقى فيها الـaorta والشرايين بيضاء والـliver parenchyma لسه غامق. وبعدها الـportal phase.",
     "captionEn": "Timing is everything: the non-contrast phase is the baseline for calcifications such as gallstones and renal stones and for acute hemorrhage, which is bright. The arterial phase, at 25 to 35 seconds, shows a bright aorta and arteries while the liver parenchyma is still dark. The portal phase follows.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-abd1/page-07.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-07-en.mp3",
     "titleEn": "Systematic approach",
     "captionAr": "عشان ما تفوّتش حاجة لازم يكون عندك ritual ثابت: من برة لجوه، ومسح من فوق لتحت مع التأكد إن الـscan مغطي الـdiaphragm والـpubic symphysis، وبعدها الـbody wall والـbones (ribs, spine, pelvis, symmetry, edema)، وبعدها الـsolid organs.",
     "captionEn": "So nothing is missed you need a fixed ritual: from the outside in, scanning top to bottom and checking the scan covers the whole diaphragm and the whole pubic symphysis, then the body wall and bones (ribs, spine, pelvis, symmetry, oedema), then the solid organs.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-abd1/page-08.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-08-en.mp3",
     "titleEn": "Liver — anatomical lobes",
     "captionAr": "الـliver بيتقسم تشريحياً بالـfalciform ligament: right lobe وleft lobe، والـgallbladder تحت الـright lobe. الرسمة دي هي الخريطة التشريحية اللي بتختلف عن الـsegments اللي جاية بعد كده.",
     "captionEn": "Anatomically the liver is divided by the falciform ligament into right and left lobes, with the gallbladder under the right lobe. This is the anatomical map, which is not the same as the segments that come later.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-abd1/page-09.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-09-en.mp3",
     "titleEn": "Liver architecture",
     "captionAr": "الـliver في الـRUQ تحت الـdiaphragm. بالـfalciform ligament بيتقسم لـright وleft lobe، وفيه كمان الـcaudate lobe جنب الـIVC والـquadrate lobe. الأربعة دول هما الـanatomical lobes اللي بتتشاف على الـCT.",
     "captionEn": "The liver sits in the right upper quadrant under the diaphragm. The falciform ligament divides it into right and left lobes, and there are also the caudate lobe next to the IVC and the quadrate lobe. Those are the anatomical lobes you see on CT.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-abd1/page-10.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Liver on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-abd1/page-11.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Liver on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-abd1/page-12.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-12-en.mp3",
     "titleEn": "Vascular landmarks — portal and hepatic veins",
     "captionAr": "السلايد دي أهم سلايد في الـliver: الـportal veins بتيجي بالدم من الـintestines للـliver، وحيطانها bright وبتتفرّع زي الشجرة. أما الـhepatic veins فبترجّع الدم المصفّى للـIVC، وحيطانها مش بتتشاف، وبتتجمع عند الـIVC. التفرقة دي هي اللي بتخليك تعرف الـsegment.",
     "captionEn": "This is the key liver slide: the portal veins bring nutrient-rich blood from the intestines to the liver, their walls are bright and they branch like a tree. The hepatic veins drain filtered blood to the IVC, their walls are not visible, and they converge at the IVC. Telling them apart is how you name the segment.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/cta-abd1/page-13.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Liver segmentation",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 14,
     "img": "Assets/cta-abd1/page-14.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-14-en.mp3",
     "titleEn": "Liver segmentation — why bother",
     "captionAr": "ليه بنتعب في الـsegmentation؟ لأن الدقة: بدل \"mass في الـright lobe\" بتقول \"3 cm mass في segment VIII\"، وكل واحد — وبالذات الجراح — يعرف مكانها بالظبط. وكمان التخطيط الجراحي: الجراح بيستأصل segment معين (segmentectomy) على الخريطة دي، لأنها functional anatomy مبنية على توزيع الـportal وhepatic veins.",
     "captionEn": "Why segment at all: precision, so instead of a mass in the right lobe you say a 3 cm mass in segment VIII and everyone, surgeons above all, knows exactly where it is. And surgical planning, because the surgeon can resect a specific segment, a segmentectomy, from this map, which is a functional anatomy built on the portal and hepatic veins.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-abd1/page-15.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Liver segments",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-abd1/page-16.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-16-en.mp3",
     "titleEn": "Segments at the top",
     "captionAr": "على مستوى فوق الـportal veins بتشوف الـsuperior segments: على اليمين VIII (anterior) وVII (posterior) والحد بينهم الـright hepatic vein، وعلى الشمال IVa (medial) وII (lateral) والحد الـleft hepatic vein.",
     "captionEn": "Above the portal veins you see the superior segments: on the right segment VIII anteriorly and VII posteriorly with the right hepatic vein between them, and on the left segment IVa medially and II laterally with the left hepatic vein as the boundary.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-abd1/page-17.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-17-en.mp3",
     "titleEn": "Segments at the bottom",
     "captionAr": "على مستوى تحت الـportal veins بتشوف الـinferior segments: على اليمين V (anterior) وVI (posterior)، وعلى الشمال IVb (medial) وIII (lateral). الـsegment I هو الـcaudate وبيتقاس لوحده لأنه بياخد دمه من فرعين.",
     "captionEn": "Below the portal veins you see the inferior segments: on the right segment V anteriorly and VI posteriorly, and on the left segment IVb medially and III laterally. Segment I is the caudate and is counted on its own because it takes blood from both sides.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/cta-abd1/page-18.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-18-en.mp3",
     "titleEn": "Segments at the top — second view",
     "captionAr": "نفس المنطق من زاوية تانية: فوق الـportal veins الأرقام الكبيرة (VII وVIII يمين، II وIVa شمال)، والحدود هي الـhepatic veins. لو حفظت الحدود دي مش هتغلط في الترقيم.",
     "captionEn": "The same logic from a second view: above the portal veins come the higher numbers, VII and VIII on the right and II and IVa on the left, and the boundaries are the hepatic veins. Learn the boundaries and the numbering stops going wrong.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-abd1/page-19.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-19-en.mp3",
     "titleEn": "Segments at the bottom — second view",
     "captionAr": "وتحت الـportal veins الأرقام الأصغر (V وVI يمين، III وIVb شمال). الـtransverse plane هنا هو مستوى الـportal veins نفسه، وهو اللي بيفصل فوق عن تحت.",
     "captionEn": "Below the portal veins come the lower numbers, V and VI on the right and III and IVb on the left. The transverse plane here is the level of the portal veins themselves, which separates above from below.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-abd1/page-20.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-20-en.mp3",
     "titleEn": "The planes of division",
     "captionAr": "التقسيم مبني على ٣ planes رأسية وplane أفقي: الـmiddle hepatic vein هو أهم plane لأنه بيمشي من الـMHV للـgallbladder fossa وبيقسم الـliver لـright وleft، والـright hepatic vein بيقسم الـright lobe لـanterior وposterior sections، والـleft hepatic vein بيكمّل التقسيم على الشمال.",
     "captionEn": "The division rests on three vertical planes and one transverse plane: the middle hepatic vein is the most important, running from the MHV down to the gallbladder fossa and dividing the liver into right and left; the right hepatic vein divides the right lobe into anterior and posterior sections; and the left hepatic vein completes the split on the left.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-abd1/page-21.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-21-en.mp3",
     "titleEn": "Segments by level",
     "captionAr": "الملخص العملي: فوق (cranial للـportal veins) تشوف VIII وVII يمين والحد الـRHV، وIVa وII شمال والحد الـLHV؛ وعلى مستوى الـmain portal vein بيتحدد الباقي. يعني الرقم بيتحدد من مستواك بالنسبة للـportal veins.",
     "captionEn": "The practical summary: above, cranial to the portal veins, you see VIII and VII on the right with the RHV as boundary, and IVa and II on the left with the LHV; at the main portal vein level the rest is set. The number follows your level relative to the portal veins.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-abd1/page-22.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-22-en.mp3",
     "titleEn": "Spleen",
     "captionAr": "الـspleen في الـLUQ تحت الـdiaphragm وورا الـstomach، وبيبان homogeneous وبـenhancement، ودرجة كثافته أقل شوية من الـliver. المقاس مهم: أي حاجة فوق ١٣ سم تبقى splenomegaly.",
     "captionEn": "The spleen sits in the left upper quadrant under the diaphragm and behind the stomach. It enhances homogeneously and should be slightly less dense than the liver. Size matters: anything over 13 cm counts as splenomegaly.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-abd1/page-23.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-23-en.mp3",
     "titleEn": "Pancreas",
     "captionAr": "الـpancreas في الـretroperitoneum وممتد بالعرض، وليه head وuncinate process وneck وbody وtail. أهم tip: دوّر على الـsplenic vein — الـbody والـtail قاعدين قدامه بالظبط، وامشي عليه للـneck حيث بيتقابل مع الـSMV ويكوّنوا الـportal vein.",
     "captionEn": "The pancreas lies in the retroperitoneum across the midline, with a head, uncinate process, neck, body and tail. The best tip: find the splenic vein, the body and tail sit directly in front of it, and follow it to the neck where it meets the SMV to form the portal vein.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-abd1/page-24.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Pancreas on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-abd1/page-25.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-25.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-25-en.mp3",
     "titleEn": "Adrenal glands",
     "captionAr": "الـadrenals قاعدين فوق الـkidneys (suprarenal)، وشكلهم Y أو V أو inverted Y، والـlimbs بتاعتهم لازم تكون رفيعة ومتساوية وأقل من ١٠ مم. أي تسمين أو عدم انتظام في الـlimb يستدعي وقفة.",
     "captionEn": "The adrenals sit on top of the kidneys, hence suprarenal, and have a Y, V or inverted Y shape. Their limbs should be thin, uniform and less than 10 mm. Any thickening or irregularity of a limb deserves a second look.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/cta-abd1/page-26.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "q": "Water on the Hounsfield scale is:",
     "opts": [
      "0 HU",
      "-1000 HU",
      "+60 HU",
      "-100 HU"
     ],
     "a": 0,
     "ex": "Water 0 HU, mid-grey.",
     "tag": "HU scale"
    },
    {
     "q": "The arterial phase is acquired at:",
     "opts": [
      "25-35 seconds",
      "5 seconds",
      "2 minutes",
      "10 minutes"
     ],
     "a": 0,
     "ex": "Arterial phase 25-35 s.",
     "tag": "Contrast"
    },
    {
     "q": "Which vein has bright enhancing walls and branches like a tree?",
     "opts": [
      "Portal vein",
      "Hepatic vein",
      "Renal vein",
      "Azygos vein"
     ],
     "a": 0,
     "ex": "Portal veins have bright walls; hepatic veins do not.",
     "tag": "Liver vessels"
    },
    {
     "q": "The middle hepatic vein plane divides the liver into:",
     "opts": [
      "Right and left lobes",
      "Anterior and posterior sections",
      "Superior and inferior segments",
      "Caudate and quadrate lobes"
     ],
     "a": 0,
     "ex": "MHV plane runs to the gallbladder fossa and divides right from left.",
     "tag": "Segmentation"
    },
    {
     "q": "Segments VIII and VII lie:",
     "opts": [
      "Above the portal veins",
      "Below the portal veins",
      "At the splenic hilum",
      "In the left lobe only"
     ],
     "a": 0,
     "ex": "Cranial to the portal veins are the superior segments.",
     "tag": "Segmentation"
    },
    {
     "q": "Splenomegaly is called above:",
     "opts": [
      "13 cm",
      "10 cm",
      "15 cm",
      "8 cm"
     ],
     "a": 0,
     "ex": "Over 13 cm is splenomegaly.",
     "tag": "Spleen"
    },
    {
     "q": "The pancreatic body and tail sit directly in front of the:",
     "opts": [
      "Splenic vein",
      "Portal vein",
      "Right renal vein",
      "Aorta"
     ],
     "a": 0,
     "ex": "Find the splenic vein to find the pancreas.",
     "tag": "Pancreas"
    },
    {
     "q": "Adrenal limbs should measure less than:",
     "opts": [
      "10 mm",
      "3 mm",
      "20 mm",
      "15 mm"
     ],
     "a": 0,
     "ex": "Limbs thin and uniform (<10 mm).",
     "tag": "Adrenals"
    }
   ],
   "partLecture": 7,
   "part": null,
   "label": "7",
   "kickerEn": "Lecture 7",
   "kickerAr": "المحاضرة 7"
  },
  {
   "n": 8,
   "status": "ready",
   "titleAr": "تشريح البطن والحوض بالـ CT — الجزء الثاني",
   "titleEn": "Mastering CT anatomy: abdomen and pelvis (2)",
   "source": "4_6041939827694247042.pptx — Dr Ahmed Elsawaf",
   "rangeAr": "٣٥ سلايد",
   "rangeEn": "35 slides",
   "summaryAr": "الـadrenals والـkidneys، والـaorta وفروعها (celiac, SMA, renal, IMA, bifurcation)، والـstomach والـduodenum والـsmall والـlarge bowel، وأعضاء الحوض في الذكر والأنثى، والـurethra، والـperitoneal recesses (Morison's pouch والـparacolic gutters).",
   "summaryEn": "The adrenals and kidneys; the aorta and its branches (celiac, SMA, renal, IMA and the bifurcation); the stomach, duodenum, small and large bowel; the male and female pelvic organs; the urethra; and the peritoneal recesses, Morison's pouch and the paracolic gutters.",
   "objectivesAr": [
    "يتعرّف على الـkidneys والـadrenals على الـCT.",
    "يتتبّع فروع الـaorta بالترتيب ومستوى كل فرع.",
    "يميّز أجزاء الـGI tract من الـstomach للـcolon.",
    "يوصف أعضاء الحوض والـperitoneal recesses."
   ],
   "objectivesEn": [
    "Recognise the kidneys and adrenals on CT.",
    "Follow the aortic branches in order with the level of each.",
    "Distinguish the parts of the GI tract from stomach to colon.",
    "Describe the pelvic organs and the peritoneal recesses."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-abd2/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Mastering CT anatomy: abdomen and pelvis (2) — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-abd2/page-02.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-02-en.mp3",
     "titleEn": "Adrenal glands",
     "captionAr": "الـadrenals قاعدين فوق الـkidneys (suprarenal)، وشكلهم Y أو V أو inverted Y، والـlimbs رفيعة ومتساوية وأقل من ١٠ مم. الجزء ده تكملة للجزء الأول، وبدأ بيهم قبل ما ينزل على الـkidneys.",
     "captionEn": "The adrenals sit on top of the kidneys, suprarenal, and take a Y, V or inverted Y shape with thin uniform limbs under 10 mm. The lecture opens with them before moving down to the kidneys.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-abd2/page-03.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Adrenals on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-abd2/page-04.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-04-en.mp3",
     "titleEn": "Kidneys",
     "captionAr": "الـkidneys في الـretroperitoneum على جنبي الـspine، والـright kidney عادةً أقل شوية من الـleft بسبب الـliver. على الـCT الـcortex الخارجي بيـenhance بقوة، والـmedullary pyramids جواه أقل enhancement، والـcollecting system في النص هو اللي بيجمع البول قبل الـureter.",
     "captionEn": "The kidneys are retroperitoneal on either side of the spine, and the right kidney usually sits slightly lower because of the liver. On CT the outer cortex enhances brightly, the inner medullary pyramids less so, and the central collecting system is where urine gathers before draining to the ureter.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-abd2/page-05.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-05-en.mp3",
     "titleEn": "Great vessels",
     "captionAr": "الوعاءين الكبار: الـaorta شريان كبير مستدير في النص وبيبان bright، والـIVC وريد كبير وأحيانًا oval على يمين الـaorta وبيرجّع الدم للقلب. الاتنين هما الـlandmark اللي بتقيس بيهم أي مستوى في البطن.",
     "captionEn": "The two great vessels: the aorta is the large round bright artery in the midline, and the IVC is the large, sometimes oval vein to its right returning blood to the heart. They are the landmarks you measure any abdominal level against.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-abd2/page-06.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-06-en.mp3",
     "titleEn": "Aortic branches — SMA and IMA",
     "captionAr": "الصورة بتورّي الـSMA والـIMA على الـsagittal: الاتنين بيطلعوا من الـanterior aorta بمسافات مختلفة، والـSMA أعلى (L1) والـIMA أقل (L3). ترتيبهم على الطول هو اللي بيحدد مستوى أي مقطع.",
     "captionEn": "The image shows the SMA and the IMA on sagittal: both leave the anterior aorta at different levels, the SMA higher at L1 and the IMA lower at L3. Their order along the aorta is what sets the level of any slice.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-abd2/page-07.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-07-en.mp3",
     "titleEn": "The aorta — three groups of branches",
     "captionAr": "الـaorta هو الـmain arterial pipeline للبطن والحوض، وبنمشي عليه من الـdiaphragm لتحت. بنقسّم فروعه لـ٣ مجموعات: visceral (للأعضاء)، وparietal (لجدار الجسم)، وterminal (في الآخر).",
     "captionEn": "The aorta is the main arterial pipeline for the abdomen and pelvis and you follow it from the diaphragm down. Its branches fall into three groups: visceral to the organs, parietal to the body wall, and terminal at the end.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-abd2/page-08.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-08-en.mp3",
     "titleEn": "Aortic branches on CT",
     "captionAr": "السلايد دي بتورّي الفروع على الـCT بالترتيب من فوق لتحت، وده اللي بيخليك تعرف إنت واقف على مستوى الـceliac ولا الـSMA ولا الـrenals ولا الـIMA من شكل الفروع اللي طالعة.",
     "captionEn": "This slide shows the branches on CT in order from above down, which is how you tell whether you are at the celiac, the SMA, the renals or the IMA from the pattern of branches leaving the aorta.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-abd2/page-09.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-09-en.mp3",
     "titleEn": "Celiac axis",
     "captionAr": "الـceliac axis هو أول فرع كبير، عند مستوى T12 تقريبًا، وهو trunk قصير بيطلع منه ٣ شرايين فورًا: الـcommon hepatic artery (للكبد والـgallbladder وجزء من الـpancreas والـstomach)، والـsplenic artery (وله مسار tortuous على الـpancreas)، والتالت زي الـleft gastric.",
     "captionEn": "The celiac axis is the first major branch, around T12, a short trunk that immediately gives three arteries: the common hepatic artery to the liver, gallbladder and part of the pancreas and stomach; the splenic artery with its tortuous course along the pancreas; and the third of the trio, the left gastric.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-abd2/page-10.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Celiac axis on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-abd2/page-11.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-11-en.mp3",
     "titleEn": "Superior mesenteric artery",
     "captionAr": "الـSMA بيطلع تحت الـceliac عند L1، وبيغذّي كل الـsmall intestine ما عدا الـduodenum، والـlarge intestine القريب من الـcecum للـsplenic flexure. وهو landmark مهم: الـleft renal vein بتعدّي قدام الـaorta وورا الـSMA، وبينهم بتتحشر.",
     "captionEn": "The SMA arises just below the celiac axis at L1. It supplies the whole small intestine except the duodenum, and the proximal large intestine from the caecum to the splenic flexure. It is an important landmark: the left renal vein passes anterior to the aorta but posterior to the SMA, caught between them.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-abd2/page-12.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "SMA on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/cta-abd2/page-13.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-13-en.mp3",
     "titleEn": "Renal arteries",
     "captionAr": "الـrenal arteries بتطلع من جنب الـaorta عند L1-L2 تحت الـSMA، والـright renal artery أطول وبتعدّي ورا الـIVC، وده اللي بيخليها أصعب شوية في التتبع على الـCT.",
     "captionEn": "The renal arteries arise laterally from the aorta around L1-L2, just below the SMA. The right renal artery is longer and passes posterior to the IVC, which makes it a little harder to follow on CT.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-abd2/page-14.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-14-en.mp3",
     "titleEn": "Inferior mesenteric artery",
     "captionAr": "الـIMA فرع أصغر بيطلع من الـanterior aorta عند L3، وبيغذّي الـdistal large intestine من الـsplenic flexure لحد الـupper rectum. صغره هو اللي بيخليه يتشاف بصعوبة على المقاطع العادية.",
     "captionEn": "The IMA is a smaller branch from the anterior aorta at L3. It supplies the distal large intestine from the splenic flexure to the upper rectum, and its small size is why it is harder to spot on routine slices.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-abd2/page-15.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-15-en.mp3",
     "titleEn": "IMA — territory",
     "captionAr": "نفس الفكرة بس بالتفصيل: الـIMA بيغطي من الـsplenic flexure للـupper rectum، وده اللي بيفسّر إن انسداده بيأثر على الجزء الأخير من الـcolon.",
     "captionEn": "The same point in detail: the IMA covers from the splenic flexure to the upper rectum, which is why its occlusion affects the last stretch of the colon.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-abd2/page-16.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-16-en.mp3",
     "titleEn": "Aortic bifurcation",
     "captionAr": "عند مستوى L4 الـaorta بتتقسم لـcommon iliac arteries، وكل واحدة بتتقسم بعدها لـinternal وexternal iliac. الـbifurcation ده علامة مستوى مهمة، وأي انسداد عنده بيأثر على الرجلين.",
     "captionEn": "At L4 the aorta splits into the two common iliac arteries, each of which then divides into internal and external iliac arteries. The bifurcation is an important level marker, and disease here affects both legs.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-abd2/page-17.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-17-en.mp3",
     "titleEn": "Terminal bifurcation — detail",
     "captionAr": "التفصيل: الـbifurcation عند L4، والـcommon iliacs بتكمل وتتقسم لـinternal (للحوض) وexternal (للرجل). وده آخر جزء في قصة الـaorta اللي بنمشي عليها.",
     "captionEn": "The detail: the bifurcation is at L4, and the common iliacs continue and divide into internal branches for the pelvis and external branches for the leg. This is the end of the aortic story you follow down.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/cta-abd2/page-18.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-18-en.mp3",
     "titleEn": "The stomach — labelled anatomy",
     "captionAr": "السلايد دي بتسمّي أجزاء الـstomach: الـcardia عند دخول الـesophagus، والـfundus القبة اللي فوق، والـlesser curvature وgreater curvature، والـincisura angularis، والـpyloric antrum، والـpylorus والـpyloro-duodenal opening.",
     "captionEn": "This slide labels the parts of the stomach: the cardia where the oesophagus enters, the dome-shaped fundus above, the lesser and greater curvatures, the incisura angularis, the pyloric antrum, the pylorus and the pyloro-duodenal opening.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-abd2/page-19.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-19-en.mp3",
     "titleEn": "The stomach — regions",
     "captionAr": "الـstomach في الـLUQ تحت الـleft diaphragm، وأجزاؤه من الأول للآخر: cardia (مدخل الـesophagus)، وfundus (القبة العلوية وبتتجمّع فيها الهوا = gastric bubble)، وbody، وبعدين الـpylorus. ترتيبهم ده هو اللي بيمشي عليه البولوس.",
     "captionEn": "The stomach sits in the left upper quadrant under the left diaphragm, and its regions run proximal to distal: the cardia at the oesophageal entry, the fundus, the dome-shaped superior part often filled with air as the gastric bubble, then the body and the pylorus. That order is the path the contents follow.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-abd2/page-20.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-20-en.mp3",
     "titleEn": "The duodenum — parts",
     "captionAr": "الـduodenum ٤ أجزاء بالترتيب: الأول (bulb/cap) وده intraperitoneal، والتاني (descending) وده retroperitoneal وبينزل على يمين الـspine وفيه بتفتح الـampulla of Vater، والتالت والرابع لحد الـduodenojejunal junction.",
     "captionEn": "The duodenum has four parts in order: the first, the bulb or cap, which is intraperitoneal; the second, descending, which is retroperitoneal and runs down the right side of the spine and receives the ampulla of Vater; then the third and fourth down to the duodenojejunal junction.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-abd2/page-21.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-21-en.mp3",
     "titleEn": "The duodenum — detail",
     "captionAr": "تفصيل مهم للـCT: الجزء الأول intraperitoneal فبيتحرك، والباقي retroperitoneal فمثبّت، وده اللي بيفسّر ليه الـtrauma والـfluid بيتجمعوا حواليه بشكل معين، والـampulla of Vater بتفتح في الجزء التاني.",
     "captionEn": "The detail that matters on CT: the first part is intraperitoneal and mobile while the rest is retroperitoneal and fixed, which explains how fluid and trauma behave around it, and the ampulla of Vater opens into the second part.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-abd2/page-22.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Duodenum on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-abd2/page-23.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-23-en.mp3",
     "titleEn": "Large and small bowel",
     "captionAr": "الصورة بتفرّق بين الـlarge bowel والـsmall bowel: الـlarge bowel على المحيط وفيه haustra (انتفاخات مش كاملة العرض)، والـsmall bowel في النص وفيه valvulae conniventes.",
     "captionEn": "The image separates large from small bowel: the large bowel frames the periphery and shows haustra, sacculations that do not cross the whole lumen, while the small bowel sits centrally with valvulae conniventes.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-abd2/page-24.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-24-en.mp3",
     "titleEn": "Small bowel — jejunum and ileum",
     "captionAr": "الـjejunum في الـLUQ والنص، وليه folds دائرية بارزة اسمها valvulae conniventes بتديله شكل feathery. والـileum في الـRLQ، وfolds أقل وأملس، وده اللي بيفرّقهم على الـCT.",
     "captionEn": "The jejunum sits in the left upper quadrant and centrally, with prominent circular folds, the valvulae conniventes, that give it a feathery look. The ileum lies in the right lower quadrant with fewer folds and a smoother wall, and that is how they are told apart on CT.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-abd2/page-25.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-25.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-25-en.mp3",
     "titleEn": "Large bowel — colon",
     "captionAr": "الـcolon بيلف على محيط البطن، وبيتعرف بالـhaustra (الانتفاخات اللي مش بتعدّي كل الـlumen) ووجود هوا أو stool جواه. أجزاؤه: cecum، ascending، transverse، descending، sigmoid، rectum، والـlandmarks المهمة هي الـhepatic والـsplenic flexures.",
     "captionEn": "The colon frames the periphery of the abdomen and is recognised by its haustra, the sacculations that do not cross the whole lumen, and by the air or stool inside. Its parts are caecum, ascending, transverse, descending, sigmoid and rectum, with the hepatic and splenic flexures as key landmarks.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/cta-abd2/page-26.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-26.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-26-en.mp3",
     "titleEn": "Pelvic anatomy — labelled",
     "captionAr": "السلايد دي بتسمّي أعضاء الحوض على الـCT: الـbladder قدام في النص، والـrectum ورا في النص، والـprostate أو الـseminal vesicles أو الـuterus في النص بينهم، وده الترتيب اللي بتحفظه.",
     "captionEn": "This slide labels the pelvic organs on CT: the bladder anteriorly in the midline, the rectum posteriorly in the midline, and the prostate, seminal vesicles or uterus in between, which is the order to memorise.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 27,
     "img": "Assets/cta-abd2/page-27.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-27.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-27-en.mp3",
     "titleEn": "Pelvic anatomy — male",
     "captionAr": "في الذكر: الـurinary bladder قدام في النص، ولما يمتلي بيبقى water density، وفي الـdelayed phase بيتملي contrast bright. والـrectum ورا في النص وفيه هوا أو stool، والـprostate gland homogeneous في قاعدة الـbladder، والـseminal vesicles وراه وفوقه.",
     "captionEn": "In the male: the urinary bladder lies anteriorly in the midline, water density when full and filling with bright contrast in the delayed phase; the rectum lies posteriorly in the midline, often with air or stool; the prostate is a homogeneous gland at the base of the bladder, and the seminal vesicles sit posterosuperior to it.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 28,
     "img": "Assets/cta-abd2/page-28.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Male pelvis on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 29,
     "img": "Assets/cta-abd2/page-29.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-29.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-29-en.mp3",
     "titleEn": "Pelvic anatomy — female",
     "captionAr": "في الأنثى: الـbladder والـrectum زي الذكر بالظبط، وبينهم الـuterus — عضلي، وممكن يبقى anteverted أو retroverted، والـendometrial cavity بتتغير مع الـcycle. والـovaries على الجنبين في الحوض جنب الـiliac vessels.",
     "captionEn": "In the female: bladder and rectum are as in the male, with the uterus between them, a muscular organ that can be anteverted or retroverted and whose endometrial cavity changes with the menstrual cycle. The ovaries lie laterally in the pelvis near the iliac vessels.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 30,
     "img": "Assets/cta-abd2/page-30.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-30.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-30-en.mp3",
     "titleEn": "Urethra — male versus female",
     "captionAr": "الـurethra: في الذكر ٤ أجزاء وطويل، وفي الأنثى جزء واحد وقصير. الفرق في الطول والعدد هو اللي بيفسّر إن الـinfection والـtrauma بيصيبوا الذكر والأنثى بشكل مختلف.",
     "captionEn": "The urethra: four parts and long in the male, one part and short in the female. The difference in length and number explains why infection and trauma hit the two sexes differently.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 31,
     "img": "Assets/cta-abd2/page-31.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-31.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-31-en.mp3",
     "titleEn": "Female urethra",
     "captionAr": "الـfemale urethra قصيرة حوالي ٤ سم، وبتمشي شبه رأسي من الـbladder neck قدام الـvagina لحد الـexternal meatus. وعلى الـCT العادي مش بتتشوف بوضوح إلا لو dilated أو حوالينها contrast في CT urethrogram.",
     "captionEn": "The female urethra is short, about 4 cm, running almost vertically from the bladder neck anterior to the vagina to the external urethral meatus. On routine CT it is not clearly seen unless dilated or surrounded by contrast in a CT urethrogram.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 32,
     "img": "Assets/cta-abd2/page-32.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-32.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-32-en.mp3",
     "titleEn": "Male urethra",
     "captionAr": "الـmale urethra طويلة ١٥-٢٠ سم، ومتقسمة ٤ أجزاء، لكن على الـCT بنركّز على جزئين: الـposterior urethra (الـprostatic اللي بيعدّي في نص الـprostate، والـmembranous اللي بيعدّي في الـurogenital diaphragm) والـanterior.",
     "captionEn": "The male urethra is long, 15 to 20 cm, divided into four parts, but on CT the focus is two segments: the posterior urethra, made of the prostatic part passing through the centre of the prostate and the membranous part passing through the urogenital diaphragm, and the anterior urethra.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 33,
     "img": "Assets/cta-abd2/page-33.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-33.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-33-en.mp3",
     "titleEn": "Peritoneal recesses",
     "captionAr": "السلايد دي بتسمّي الـparacolic gutters والـMorison pouch، ودي الأماكن اللي الـfluid بيتجمع فيها أول حاجة، وعشان كده بتدور عليها في أي trauma أو ascites.",
     "captionEn": "This slide labels the paracolic gutters and Morison's pouch, the places fluid collects first, which is why you look for them in any trauma or ascites.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 34,
     "img": "Assets/cta-abd2/page-34.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-34.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-34-en.mp3",
     "titleEn": "Peritoneal cavity",
     "captionAr": "الـperitoneum كيس بيبطّن التجويف وبيغطي الأعضاء. والـMorison's pouch (hepatorenal recess) هي المسافة بين الـliver والـright kidney، وهي أكثر جزء dependent في أعلى البطن في المريض المستلقي، فالدم أو الـfluid أو الـinfection بيتجمعوا فيها الأول. والـparacolic gutters على الجنبين بتوصّل الـfluid لباقي الحوض.",
     "captionEn": "The peritoneum is a sac that lines the cavity and covers the organs. Morison's pouch, the hepatorenal recess, is the space between the liver and the right kidney and the most dependent part of the upper abdomen in a supine patient, so fluid, blood or infection collects there first. The paracolic gutters run down the sides and carry fluid into the pelvis.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 35,
     "img": "Assets/cta-abd2/page-35.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "q": "Which kidney is usually slightly lower?",
     "opts": [
      "Right",
      "Left",
      "They are level",
      "Depends on age"
     ],
     "a": 0,
     "ex": "The right kidney sits lower because of the liver.",
     "tag": "Kidneys"
    },
    {
     "q": "The celiac axis arises at:",
     "opts": [
      "T12",
      "L1",
      "L3",
      "L4"
     ],
     "a": 0,
     "ex": "Celiac axis around T12.",
     "tag": "Aorta"
    },
    {
     "q": "The IMA arises at:",
     "opts": [
      "L3",
      "T12",
      "L1",
      "L4"
     ],
     "a": 0,
     "ex": "IMA from the anterior aorta at L3.",
     "tag": "Aorta"
    },
    {
     "q": "The left renal vein passes posterior to the:",
     "opts": [
      "SMA",
      "IMA",
      "IVC",
      "Aorta"
     ],
     "a": 0,
     "ex": "Between the aorta and the SMA.",
     "tag": "Aorta"
    },
    {
     "q": "The aortic bifurcation is at the level of:",
     "opts": [
      "L4",
      "L3",
      "L5",
      "S1"
     ],
     "a": 0,
     "ex": "At L4 into the common iliac arteries.",
     "tag": "Aorta"
    },
    {
     "q": "Which duodenal part is intraperitoneal?",
     "opts": [
      "First (bulb/cap)",
      "Second",
      "Third",
      "Fourth"
     ],
     "a": 0,
     "ex": "The bulb is intraperitoneal; the rest retroperitoneal.",
     "tag": "Duodenum"
    },
    {
     "q": "Morison's pouch lies between the liver and the:",
     "opts": [
      "Right kidney",
      "Spleen",
      "Stomach",
      "Bladder"
     ],
     "a": 0,
     "ex": "Hepatorenal recess.",
     "tag": "Peritoneum"
    },
    {
     "q": "The female urethra is approximately:",
     "opts": [
      "4 cm",
      "10 cm",
      "15 cm",
      "20 cm"
     ],
     "a": 0,
     "ex": "Short, about 4 cm.",
     "tag": "Urethra"
    }
   ],
   "partLecture": 8,
   "part": null,
   "label": "8",
   "kickerEn": "Lecture 8",
   "kickerAr": "المحاضرة 8"
  },
  {
   "n": 9,
   "status": "ready",
   "titleAr": "تشريح الـparanasal sinuses بالـ CT",
   "titleEn": "Cross sectional anatomy of the paranasal sinuses",
   "source": "PNS.pdf — Dr. Mohamed Kamel",
   "rangeAr": "٥٤ سلايد",
   "rangeEn": "54 slides",
   "summaryAr": "الـparanasal sinuses: وظيفتها وتقسيمها السريري ووقت ظهورها، والـmaxillary والـfrontal والـethmoid والـsphenoid بعلاقاتهم، والـnasal conchae والـmeatuses والـostiomeatal complex، والـaxial والـcoronal CT، والـanatomical variations (concha bullosa، uncinate، agger nasi، Onodi، Haller).",
   "summaryEn": "The paranasal sinuses: their function, clinical grouping and the age each appears; the maxillary, frontal, ethmoid and sphenoid sinuses with their relations; the nasal conchae, meatuses and the ostiomeatal complex; axial and coronal CT; and the anatomical variations, concha bullosa, uncinate variants, agger nasi, Onodi and Haller cells.",
   "objectivesAr": [
    "يشرح وظيفة الـsinuses وتقسيمها.",
    "يسمّي علاقات كل sinus ويحذر من الخطير فيها.",
    "يفهم الـostiomeatal complex ومكوناته.",
    "يقرا الـaxial والـcoronal CT ويعرف الـvariations."
   ],
   "objectivesEn": [
    "Explain the function and grouping of the sinuses.",
    "Name the relations of each sinus and the dangerous ones.",
    "Understand the ostiomeatal complex and its components.",
    "Read axial and coronal CT and recognise the variants."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-pns/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Cross sectional anatomy of the paranasal sinuses — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-pns/page-02.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-02-en.mp3",
     "titleEn": "Paranasal sinuses — function",
     "captionAr": "الـparanasal sinuses تجاويف مليانة هوا جوه عظام الـskull، ووظيفتها إنها تخفّف وزن الـfacial skeleton، وتعمل air-conditioning (ترطيب وتدفية الهوا)، وتدّي resonance للصوت.",
     "captionEn": "The paranasal sinuses are air-containing cavities inside certain bones of the skull. They lighten the facial skeleton, air-condition the inspired air by humidifying and warming it, and give resonance to the voice.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-pns/page-03.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-03-en.mp3",
     "titleEn": "Clinical grouping",
     "captionAr": "سريريًا السلايدات بتقسمهم مجموعتين: الـanterior group (maxillary، frontal، والـanterior والـmiddle ethmoidal cells) وكلهم بيفتحوا في الـmiddle meatus، والـposterior group (الـposterior ethmoidal) وبتفتح في الـsuperior meatus.",
     "captionEn": "Clinically they are divided into two groups: the anterior group, maxillary, frontal and the anterior and middle ethmoidal air cells, all opening into the middle meatus, and the posterior group, the posterior ethmoidal sinuses, opening into the superior meatus.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-pns/page-04.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-04-en.mp3",
     "titleEn": "Radiological appearance by age",
     "captionAr": "راديولوجيًا كل sinus بيظهر في سن مختلفة: الـmaxillary بيتشاف من ٤-٥ شهور، والـethmoids عند سنة، والـsphenoids عند ٤ سنين، والـfrontals عند ٦ سنين. المعلومة دي بتفرق في تقارير الأطفال.",
     "captionEn": "Radiologically each sinus appears at a different age: the maxillary sinuses can be identified at 4 to 5 months, the ethmoids at 1 year, the sphenoids at 4 years and the frontals at 6 years. That is what makes a paediatric report different.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-pns/page-05.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Maxillary sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 6,
     "img": "Assets/cta-pns/page-06.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Maxillary bone",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 7,
     "img": "Assets/cta-pns/page-07.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-07-en.mp3",
     "titleEn": "Maxilla — surfaces and processes",
     "captionAr": "الـmaxilla ليها ٤ أسطح (anterior وposterior وorbital وnasal) و٤ processes: zygomatic وfrontal وalveolar وpalatine، وكمان nasal crest. الحاجات دي هي حدود الـmaxillary sinus.",
     "captionEn": "The maxilla has four surfaces, anterior, posterior, orbital and nasal, and four processes, zygomatic, frontal, alveolar and palatine, plus the nasal crest. Those are the boundaries of the maxillary sinus.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-pns/page-08.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-08-en.mp3",
     "titleEn": "Maxillary sinus",
     "captionAr": "الـmaxillary sinus هو أكبر sinus، وبيصرف في الـmiddle meatus عن طريق الـostiomeatal complex. علاقاته: antero-laterally الـfacial surface والـcheek، وposterior wall الـpterygo-palatine والـinfratemporal fossa.",
     "captionEn": "The maxillary sinus is the largest paranasal sinus and drains to the middle meatus through the ostiomeatal complex. Its relations: anterolaterally the facial surface of the maxilla and the cheek, and posteriorly the pterygopalatine and infratemporal fossae.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-pns/page-09.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Frontal sinus",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 10,
     "img": "Assets/cta-pns/page-10.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-10-en.mp3",
     "titleEn": "Frontal sinus",
     "captionAr": "الـfrontal sinuses زوج في الـfrontal bone، وبيصرفوا عن طريق الـfrontal recess للـmiddle meatus عبر الـostiomeatal complex. وممكن يغيبوا خالص على جنب أو على الجنبين، وده variant طبيعي.",
     "captionEn": "The frontal sinuses are paired, in the frontal bone, and drain through the frontal recess to the middle meatus via the ostiomeatal complex. They may be absent on one or both sides, which is a normal variant.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-pns/page-11.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-11-en.mp3",
     "titleEn": "Relations of the frontal sinus",
     "captionAr": "علاقات الـfrontal sinus: الـanterior wall هو الجلد اللي على الجبهة، والـinferior wall هو الـorbit ومحتوياته، والـposterior wall هو الـmeninges والـfrontal lobe. الوال الخلفي تحديدًا هو اللي يخلي أي infection هنا خطيرة.",
     "captionEn": "The relations: the anterior wall is the skin over the forehead, the inferior wall is the orbit and its contents, and the posterior wall is the meninges and the frontal lobe. The posterior wall is exactly why infection here is dangerous.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-pns/page-12.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Ethmoid sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 13,
     "img": "Assets/cta-pns/page-13.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Ethmoid bone",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 14,
     "img": "Assets/cta-pns/page-14.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-14-en.mp3",
     "titleEn": "Ethmoid bone — parts",
     "captionAr": "الـethmoid bone فيه horizontal (cribriform) plate اللي بيعدّي فيها الـolfactory nerve، وvertical plate اللي بيعمل الـnasal septum، و٢ lateral masses (labyrinths) اللي جواهم الـanterior والـposterior ethmoidal air cells.",
     "captionEn": "The ethmoid bone has a horizontal cribriform plate for the olfactory nerve, a vertical plate forming the nasal septum, and two lateral masses, the labyrinths, which house the anterior and posterior ethmoidal air cells.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-pns/page-15.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-15-en.mp3",
     "titleEn": "Ethmoidal sinuses",
     "captionAr": "الـethmoidal sinuses في الـlateral masses، وسريريًا الـcells ٣: anterior وmiddle (بيفتحوا في الـmiddle meatus) وposterior (بيفتح في الـsuperior meatus).",
     "captionEn": "The ethmoidal sinuses sit in the lateral masses of the ethmoid bone, and clinically the cells are three: anterior and middle, draining into the middle meatus, and posterior, draining into the superior meatus.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-pns/page-16.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-16-en.mp3",
     "titleEn": "Relations of the ethmoid sinus",
     "captionAr": "علاقات الـethmoid: الـroof هو الـanterior cranial fossa، والـfloor هو الـmaxillary sinus والـhiatus semilunaris، والـlateral wall هو الـorbit، ومن ناحية الـmedial الـnasal cavity. أي كسر في الـroof بيوصّل للـCSF leak.",
     "captionEn": "The relations: the roof is the anterior cranial fossa, the floor the maxillary sinus and hiatus semilunaris, the lateral wall the orbit, and medially the nasal cavity. A roof fracture is how a CSF leak happens.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-pns/page-17.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Sphenoid sinus",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 18,
     "img": "Assets/cta-pns/page-18.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-18-en.mp3",
     "titleEn": "Sphenoid sinus",
     "captionAr": "الـsphenoid sinus في جسم الـsphenoid، وبيصرف في الـsphenoethmoidal recess. علاقاته مهمة جدًا للجراح: الـroof جنبه الـpituitary gland في الـsella turcica، والـlateral wall جنبه الـcavernous sinus.",
     "captionEn": "The sphenoid sinus occupies the body of the sphenoid and drains into the sphenoethmoidal recess. Its relations matter to the surgeon: the roof is related to the pituitary gland in the sella turcica, and the lateral wall to the cavernous sinus.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-pns/page-19.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Sphenoid region",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-pns/page-20.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Nasal septum",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 21,
     "img": "Assets/cta-pns/page-21.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-21-en.mp3",
     "titleEn": "Nasal conchae and meatuses",
     "captionAr": "الـnasal cavity فيها ٣ بروزات: superior وmiddle وinferior conchae، والمسافة اللي تحت كل concha اسمها meatus. وكل meatus بيصرف فيه حاجة مختلفة، وده مفتاح فهم الـsinuses.",
     "captionEn": "The nasal cavity carries three projections, the superior, middle and inferior conchae, and the space below each is a meatus. Each meatus receives different drainage, and that is the key to understanding the sinuses.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-pns/page-22.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-22-en.mp3",
     "titleEn": "What drains into each meatus",
     "captionAr": "التوزيع: الـinferior meatus بيصرف فيه الـnasolacrimal duct، والـmiddle meatus فيه الـfrontal sinus والـanterior والـmiddle ethmoid، والـsuperior meatus فيه الـposterior ethmoid، والـsphenoethmoidal recess فيه الـsphenoid.",
     "captionEn": "The drainage map: the inferior meatus receives the nasolacrimal duct; the middle meatus receives the frontal sinus and the anterior and middle ethmoid sinuses; the superior meatus receives the posterior ethmoid; and the sphenoethmoidal recess receives the sphenoid sinus.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-pns/page-23.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-23-en.mp3",
     "titleEn": "Middle meatus — labelled",
     "captionAr": "السلايد دي بتسمّي المهم على الجنب: الـmiddle turbinate والـmiddle meatus، والـuncinate process، والـseptum، والـinferior turbinate، والـostiomeatal complex. الـOMC هو المنطقة اللي بين الـmiddle turbinate والـuncinate.",
     "captionEn": "This slide labels the lateral wall: the middle turbinate and middle meatus, the uncinate process, the septum, the inferior turbinate and the ostiomeatal complex, which is the region between the middle turbinate and the uncinate process.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-pns/page-24.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-24-en.mp3",
     "titleEn": "Osteomeatal complex",
     "captionAr": "الـostiomeatal complex (أو unit) هو قناة مشتركة بتوصل الـfrontal sinus والـanterior والـmiddle ethmoid والـmaxillary sinus بالـmiddle meatus، ومتكوّن من ٥ حاجات: الـmaxillary ostium والـinfundibulum والـhiatus semilunaris والـbulla ethmoidalis والـuncinate process. لو اتقفل، كل الـsinuses دي بتتأثر.",
     "captionEn": "The ostiomeatal complex is a common channel linking the frontal sinus, the anterior and middle ethmoid sinuses and the maxillary sinus to the middle meatus. It is made of five structures: the maxillary ostium, the infundibulum, the hiatus semilunaris, the bulla ethmoidalis and the uncinate process. When it blocks, all of those sinuses suffer.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-pns/page-25.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Osteomeatal region",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/cta-pns/page-26.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Osteomeatal complex",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 27,
     "img": "Assets/cta-pns/page-27.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Cross sectional anatomy — axial",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 28,
     "img": "Assets/cta-pns/page-28.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Axial CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 29,
     "img": "Assets/cta-pns/page-29.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Axial CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 30,
     "img": "Assets/cta-pns/page-30.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Axial CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 31,
     "img": "Assets/cta-pns/page-31.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Axial CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 32,
     "img": "Assets/cta-pns/page-32.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-32.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-32-en.mp3",
     "titleEn": "Axial CT — anterior process of the maxilla",
     "captionAr": "على الـaxial بتشوف الـanterior process بتاع الـmaxilla، وهو landmark على الجنب في المقاطع الوسطى، وبيتشاف مع الـinferior turbinate في نفس المستوى.",
     "captionEn": "On the axial slice you see the anterior process of the maxilla, a lateral landmark in the mid slices, seen at the same level as the inferior turbinate.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 33,
     "img": "Assets/cta-pns/page-33.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-33.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-33-en.mp3",
     "titleEn": "Axial CT — inferior orbital foramen",
     "captionAr": "نفس المستوى بس أعمق شوية: مع الـanterior process بيبان الـinferior orbital foramen، وده اللي بيمشي فيه العصب تحت الحجاج، فمعرفته مهمة قبل أي جراحة في الـmaxilla.",
     "captionEn": "Slightly deeper at the same level, the inferior orbital foramen appears with the anterior process of the maxilla. The infraorbital nerve runs through it, so it matters before any maxillary surgery.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 34,
     "img": "Assets/cta-pns/page-34.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-34.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-34-en.mp3",
     "titleEn": "Axial CT — inferior turbinate",
     "captionAr": "الـinferior turbinate بيبان على الـaxial كبروز جوه الـnasal cavity على الجنبين، وتحته الـinferior meatus. وده أول landmark بتعرف بيه إنك في مستوى الأنف مش الـsinuses.",
     "captionEn": "The inferior turbinate appears on axial as a projection into the nasal cavity on each side, with the inferior meatus below it. It is the first landmark telling you that you are at the level of the nose rather than the sinuses.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 35,
     "img": "Assets/cta-pns/page-35.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-35.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-35-en.mp3",
     "titleEn": "Axial CT — foramina",
     "captionAr": "السلايد دي بتورّي الـforamina على الـaxial، وكل foramen بيمشي فيه عصب أو وعاء، ومعرفتها هي اللي بتخليك تقرا الـCT مش بس تشوف العظام.",
     "captionEn": "This slide shows the foramina on axial. Each carries a nerve or vessel, and knowing them is what turns looking at bone into reading the scan.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 36,
     "img": "Assets/cta-pns/page-36.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal anatomy",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 37,
     "img": "Assets/cta-pns/page-37.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 38,
     "img": "Assets/cta-pns/page-38.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 39,
     "img": "Assets/cta-pns/page-39.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 40,
     "img": "Assets/cta-pns/page-40.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 41,
     "img": "Assets/cta-pns/page-41.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 42,
     "img": "Assets/cta-pns/page-42.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 43,
     "img": "Assets/cta-pns/page-43.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 44,
     "img": "Assets/cta-pns/page-44.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 45,
     "img": "Assets/cta-pns/page-45.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 46,
     "img": "Assets/cta-pns/page-46.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT — paranasal sinuses",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 47,
     "img": "Assets/cta-pns/page-47.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Anatomical variations",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 48,
     "img": "Assets/cta-pns/page-48.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-48.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-48-en.mp3",
     "titleEn": "Middle turbinate variations",
     "captionAr": "الـmiddle turbinate عادةً convexity بتاعته ناحية الـnasal septum. لو الـconvexity اتجهت للجنب (paradoxical middle turbinate) بتبقى variant، وبتضيّق الـmiddle meatus وممكن تعمل obstruction.",
     "captionEn": "The middle turbinate normally has its convexity directed medially toward the nasal septum. When the convexity turns laterally, a paradoxical middle turbinate, it narrows the middle meatus and can obstruct it.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 49,
     "img": "Assets/cta-pns/page-49.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-49.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-49-en.mp3",
     "titleEn": "Concha bullosa",
     "captionAr": "الـconcha bullosa معناها إن الـpneumatization دخلت في الـbulbous portion بتاعة الـmiddle turbinate، فبيبقى الـturbinate نفسه مليان هوا. وده variant شائع وبيأثر على تصريف الـmiddle meatus.",
     "captionEn": "Concha bullosa means pneumatisation has involved the bulbous portion of the middle turbinate, so the turbinate itself contains air. It is a common variant and it affects drainage through the middle meatus.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 50,
     "img": "Assets/cta-pns/page-50.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-50.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-50-en.mp3",
     "titleEn": "Uncinate process variations",
     "captionAr": "الـuncinate process ممكن يبقى medialized أو lateralized أو pneumatized أو bent. الـlateralization خطيرة لأنها بتسد الـinfundibulum، والـpneumatization بتعمل ما يشبه الـbulla ethmoidalis وتأثر على التصريف.",
     "captionEn": "The uncinate process can be medialised, lateralised, pneumatised or bent. Lateralisation matters because it obstructs the infundibulum, and pneumatisation creates a bulla-like effect that disturbs drainage.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 51,
     "img": "Assets/cta-pns/page-51.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-51.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-51-en.mp3",
     "titleEn": "Agger nasi cells",
     "captionAr": "الـagger nasi cells هي أكثر الـcells أمامية، وموجودة فوق الـmiddle turbinate وقبل الـfrontal recess، وحجمها بيأثر مباشرة على اتساع الـfrontal recess والـmiddle meatus.",
     "captionEn": "The agger nasi cells are the most anterior of the ethmoidal cells, lying above the middle turbinate and in front of the frontal recess. Their size directly influences the patency of the frontal recess and the middle meatus.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 52,
     "img": "Assets/cta-pns/page-52.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-52.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-52-en.mp3",
     "titleEn": "Onodi cells",
     "captionAr": "الـOnodi cells هي خلايا ethmoidal خلفية بتدخل جوه الـsphenoid bone، وبتيجي جنب الـoptic nerve أو حواليه. ولأنها ملزوقة في العصب، أي جراحة هنا لازم تاخد بالها.",
     "captionEn": "Onodi cells are posterior ethmoidal cells that extend into the sphenoid bone, lying adjacent to or around the optic nerve. Because they sit against the nerve, surgery here has to take account of them.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 53,
     "img": "Assets/cta-pns/page-53.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-53.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-53-en.mp3",
     "titleEn": "Haller cells",
     "captionAr": "الـHaller cells خلايا ethmoidal برّه الـlabyrinth بتمتد في الـinferomedial orbital floor، وموجودة في حوالي ٢٠٪ من المرضى. بتتلتهب وبتنقل الـinfection للـorbit، وبتضيّق الـmaxillary ostium.",
     "captionEn": "Haller cells are extramural ethmoidal air cells extending into the inferomedial orbital floor, present in about 20 per cent of patients. They become infected with potential spread into the orbit, and they narrow the maxillary ostium.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 54,
     "img": "Assets/cta-pns/page-54.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Coronal CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "q": "Which sinus is the largest paranasal sinus?",
     "opts": [
      "Maxillary",
      "Frontal",
      "Ethmoid",
      "Sphenoid"
     ],
     "a": 0,
     "ex": "The maxillary sinus is the largest.",
     "tag": "Sinuses"
    },
    {
     "q": "The posterior ethmoidal cells drain into the:",
     "opts": [
      "Superior meatus",
      "Middle meatus",
      "Inferior meatus",
      "Sphenoethmoidal recess"
     ],
     "a": 0,
     "ex": "Posterior ethmoid drains to the superior meatus.",
     "tag": "Drainage"
    },
    {
     "q": "The ostiomeatal complex is composed of how many structures?",
     "opts": [
      "5",
      "3",
      "4",
      "6"
     ],
     "a": 0,
     "ex": "Five structures.",
     "tag": "OMC"
    },
    {
     "q": "The roof of the sphenoid sinus is related to the:",
     "opts": [
      "Pituitary gland",
      "Frontal lobe",
      "Orbit",
      "Maxillary sinus"
     ],
     "a": 0,
     "ex": "Roof related to the pituitary in the sella turcica.",
     "tag": "Sphenoid"
    },
    {
     "q": "Concha bullosa is pneumatisation of the:",
     "opts": [
      "Bulbous portion of the middle turbinate",
      "Uncinate process",
      "Frontal recess",
      "Maxillary ostium"
     ],
     "a": 0,
     "ex": "Pneumatisation of the middle turbinate bulb.",
     "tag": "Variants"
    },
    {
     "q": "Onodi cells extend into the:",
     "opts": [
      "Sphenoid bone",
      "Frontal bone",
      "Maxilla",
      "Orbit"
     ],
     "a": 0,
     "ex": "Posterior ethmoidal cells in the sphenoid bone near the optic nerve.",
     "tag": "Variants"
    },
    {
     "q": "Haller cells are found in about:",
     "opts": [
      "20% of patients",
      "5%",
      "50%",
      "80%"
     ],
     "a": 0,
     "ex": "Approx. 20%.",
     "tag": "Variants"
    },
    {
     "q": "The maxillary sinuses appear radiologically at:",
     "opts": [
      "4-5 months",
      "1 year",
      "4 years",
      "6 years"
     ],
     "a": 0,
     "ex": "Maxillary at 4-5 months.",
     "tag": "Development"
    }
   ],
   "partLecture": 9,
   "part": null,
   "label": "9",
   "kickerEn": "Lecture 9",
   "kickerAr": "المحاضرة 9"
  },
  {
   "n": 10,
   "status": "ready",
   "titleAr": "تشريح الـtemporal bone والـpetrous بالـ CT",
   "titleEn": "Cross sectional anatomy of the temporal bone (petrous)",
   "source": "PNS/petrous.pdf — Dr. Mohamed Kamel",
   "rangeAr": "٢٥ سلايد",
   "rangeEn": "25 slides",
   "summaryAr": "الـtemporal bone بأجزائه الخمسة (squamous, tympanic, petrous, mastoid, styloid)، وبعدها الـgroups of 3: الـEAC، والـmiddle ear (epitympanum, mesotympanum, hypotympanum) والـossicles، والـinner ear (cochlea, vestibule, semicircular canals) والأعصاب في الـIAC، وأخيرًا الـCT axial وcoronal بتاع الـpetrous bone.",
   "summaryEn": "The five parts of the temporal bone, then the groups of three: the external canal; the middle ear with its three levels and the ossicles; the inner ear with the cochlea, vestibule and semicircular canals and the nerves of the internal auditory canal; finally the axial and coronal CT of the petrous bone.",
   "objectivesAr": [
    "يسمّي أجزاء الـtemporal bone الخمسة ووظيفة كل جزء.",
    "يقسّم الـmiddle ear لـ٣ مستويات ويحدد حدود كل واحد.",
    "يسمّي الـossicles والـinner ear ومحتويات الـIAC.",
    "يقرأ الـaxial والـcoronal CT للـpetrous bone ويعرف الـlandmarks."
   ],
   "objectivesEn": [
    "Name the five parts of the temporal bone and the job of each.",
    "Divide the middle ear into its three levels with their boundaries.",
    "Name the ossicles, the parts of the inner ear and the contents of the internal auditory canal.",
    "Read the axial and coronal CT of the petrous bone and recognise the landmarks."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-petrous/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Cross sectional anatomy of the temporal bone — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-petrous/page-02.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-02-en.mp3",
     "titleEn": "Temporal bone — five parts",
     "captionAr": "الـtemporal bone بتتكوّن من ٥ أجزاء: الـsquamous، والـtympanic، والـpetrous، والـmastoid، والـstyloid. الترتيب ده هو اللي بنمشي عليه في المحاضرة، وكل جزء ليه وظيفته وموقعه، وعلى الـCT بندور على كل واحد فيهم.",
     "captionEn": "The temporal bone consists of five parts: squamous, tympanic, petrous, mastoid and styloid. The lecture takes them one by one, and each has its own position and job, and on CT you look for each of them.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-petrous/page-03.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-03-en.mp3",
     "titleEn": "Squamous part",
     "captionAr": "الـsquamous part هي الجزء اللي بيكوّن الـlateral wall بتاعة الـmiddle cranial fossa، وشكلها رقيقة ومسطحة، وده اللي بيخليها تتشوف بسهولة على الـaxial CT كصفيحة عظمية على الجنب.",
     "captionEn": "The squamous part forms the lateral wall of the middle cranial fossa. It is thin and flat, which makes it easy to see on axial CT as a bony plate on the side.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-petrous/page-04.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-04-en.mp3",
     "titleEn": "Styloid part",
     "captionAr": "الـstyloid part بروز spike-like نازل من الـinferior aspect بتاعة الـtemporal bone، وطويل ورقيق، وبيتشاف على الـcoronal والـsagittal أكتر من الـaxial.",
     "captionEn": "The styloid part is a spike-like projection from the inferior aspect of the temporal bone. It is long and slender, and is easier to see on coronal and sagittal than on axial images.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-petrous/page-05.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-05-en.mp3",
     "titleEn": "Tympanic part",
     "captionAr": "الـtympanic part بتكوّن الجزء العظمي من الـexternal auditory canal (EAC)، وده اللي بيوصل بين برة الـear والـtympanic membrane.",
     "captionEn": "The tympanic part forms the bony part of the external auditory canal, the passage that leads from outside to the tympanic membrane.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-petrous/page-06.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-06-en.mp3",
     "titleEn": "Petrous part",
     "captionAr": "الـpetrous part هي الجزء الإنسي على شكل pyramid، وبتفصل بين الـmiddle والـposterior cranial fossae، وجواها الـmiddle ear والـinner ear cavities. ودي أهم جزء في المحاضرة لأنه اللي فيه كل التفاصيل اللي بنشوفها على الـCT.",
     "captionEn": "The petrous part is the pyramid-shaped medial part of the temporal bone. It separates the middle and posterior cranial fossae and contains the middle and inner ear cavities. It is the most important part for imaging because it holds the detail you look at on CT.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-petrous/page-07.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-07-en.mp3",
     "titleEn": "Mastoid part",
     "captionAr": "الـmastoid part فيه الـmastoid air cells، وده اللي بيخلي شكله على الـCT خلية خلية (aerated)، وبيتصل بالـmiddle ear، وده اللي بيخلي الـinfection توصل من الـmiddle ear للـmastoid.",
     "captionEn": "The mastoid part contains the mastoid air cells, which give it its aerated, honeycombed look on CT. It communicates with the middle ear, which is how infection spreads from the middle ear into the mastoid.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-petrous/page-08.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-08-en.mp3",
     "titleEn": "Inner ear — overview",
     "captionAr": "الرسمة بتورّي الأذن من برة لجوه: الـouter ear والـear canal، وبعدها الـmiddle ear، وجوّه الـinner ear، ومعه الـfacial nerve والـvestibular nerve. الرسمة دي هي الخريطة اللي بنستخدمها بعد كده في كل مقطع.",
     "captionEn": "The drawing runs from outside in: the outer ear and the ear canal, then the middle ear, then the inner ear, with the facial nerve and the vestibular nerve alongside. This drawing is the map used for every section that follows.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-petrous/page-09.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-09-en.mp3",
     "titleEn": "Groups of 3 — the three regions",
     "captionAr": "المحاضرة بتمشي بنظام groups of 3: مجموعة الـEAC، ومجموعة الـmiddle ear والـmastoid، ومجموعة الـinner ear (الـbony والـmembranous labyrinth). النظام ده بيسهّل الحفظ لأن كل منطقة ليها ٣ حاجات تتشوف.",
     "captionEn": "The lecture is organised in groups of three: the external auditory canal, the middle ear with the mastoid, and the inner ear with its bony and membranous labyrinth. Grouping them this way makes each region easy to hold in mind on the images.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-petrous/page-10.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-10-en.mp3",
     "titleEn": "Groups of 3 — middle ear",
     "captionAr": "الـmiddle ear بيتقسم بالطول لـ٣ أجزاء: الـepitympanum (الـattic) من الـtegmen tympani للـscutum، والـmesotympanum من الـscutum للـtympanic annulus، والـhypotympanum من الـtympanic annulus للأرضية. التقسيم ده هو اللي بيخليك تحدد الـlevel في أي مقطع axial.",
     "captionEn": "The middle ear is divided vertically into three: the epitympanum, or attic, from the tegmen tympani to the scutum; the mesotympanum from the scutum to the tympanic annulus; and the hypotympanum from the tympanic annulus to the floor. That division is what lets you name the level of any axial slice.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-petrous/page-11.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-11-en.mp3",
     "titleEn": "Groups of 3 — ossicles",
     "captionAr": "الـossicles ٣: الـmalleus والـincus والـstapes. على الـCT بتتعرف من شكلهم: الـmalleus والـincus في الـepitympanum وبعدين الـstapes في الـmesotympanum عند الـoval window.",
     "captionEn": "There are three ossicles: the malleus, the incus and the stapes. On CT you identify them by their shape: malleus and incus sit in the epitympanum, and the stapes sits lower at the oval window in the mesotympanum.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-petrous/page-12.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-12-en.mp3",
     "titleEn": "Groups of 3 — inner ear",
     "captionAr": "الـinner ear ٣ أجزاء: الـcochlea والـvestibule والـsemicircular canals. الـosseous labyrinth هو الـotic capsule اللي حواليهم، وجواه الـmembranous labyrinth اللي فيه الـendolymph، ومعه الـvestibular والـcochlear nerves.",
     "captionEn": "The inner ear has three parts: the cochlea, the vestibule and the semicircular canals. The osseous labyrinth is the otic capsule around them, and inside it lies the membranous labyrinth with the endolymph, alongside the vestibular and cochlear nerves.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/cta-petrous/page-13.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-13-en.mp3",
     "titleEn": "Group of 3 — semicircular canals",
     "captionAr": "الـsemicircular canals ٣: الـlateral والـposterior والـsuperior. الـlateral هو اللي بيتشوف أسهل على الـaxial، والـsuperior والـposterior على الـcoronal، وده اللي بيخليك تعرف اتجاه المقطع من أول نظرة.",
     "captionEn": "The semicircular canals are three: lateral, posterior and superior. The lateral canal is the easiest to see on axial images, while the superior and posterior are seen on coronal, which tells you the plane of the section at a glance.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-petrous/page-14.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-14-en.mp3",
     "titleEn": "Group of 3 — nerves in the internal auditory canal",
     "captionAr": "في الـinternal auditory canal بيمشي الـfacial nerve والـvestibular nerve والـcochlear nerve (الـauditory nerve). الـfacial لوحده قدام وفوق، والـvestibular ورا وفوق، والـcochlear قدام وتحت، وده اللي بيفرّقهم على الـCT.",
     "captionEn": "The internal auditory canal carries the facial nerve, the vestibular nerve and the cochlear nerve. The facial nerve runs anteriorly and superiorly, the vestibular posteriorly and superiorly, and the cochlear anteriorly and inferiorly, and that is how they are told apart on CT.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-petrous/page-15.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-15-en.mp3",
     "titleEn": "Inner ear — relations",
     "captionAr": "السلايد دي بترجّعك للرسمة الكبيرة: الـinner ear في النص، وحواليه الـfacial nerve والـvestibular nerve والـauditory nerve، والـear canal قدام. الفكرة إن أي حاجة جوه الـpetrous لازم تعرف جارها إيه قبل ما تسميها.",
     "captionEn": "This slide returns to the overview: the inner ear in the middle, with the facial nerve, vestibular nerve and auditory nerve around it, and the ear canal in front. The point is that anything inside the petrous bone is named by its neighbours as much as by its own shape.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-petrous/page-16.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "CT petrous bone",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 17,
     "img": "Assets/cta-petrous/page-17.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Petrous bone on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/cta-petrous/page-18.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-18-en.mp3",
     "titleEn": "Axial view — epitympanum",
     "captionAr": "على الـaxial في مستوى الـepitympanum بتشوف الـvestibule والـfacial nerve، والـcochlea، والـmastoid air cells. المستوى ده فوق الـossicles، فلو شفت الـmalleus واقف يبقى نازل شوية لتحت.",
     "captionEn": "On the axial epitympanum level you see the vestibule, the facial nerve, the cochlea and the mastoid air cells. This level sits above the ossicles, so if the malleus is standing there you are a slice lower.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-petrous/page-19.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-19-en.mp3",
     "titleEn": "Axial view — labelled epitympanum",
     "captionAr": "السلايد دي بتسمّي كل حاجة على نفس المقطع: الـsquamous temporal bone على الجنب، والـhead of malleus، والـshort process of incus، والـlateral semicircular canal، والـsigmoid sinus وplate، والـinternal auditory canal، والـvestibule، والـvestibular aqueduct، والـposterior semicircular canal، والـsuperior aspect of apical turn of cochlea. دي أهم سلايد في المحاضرة للـaxial.",
     "captionEn": "This slide labels the same section completely: the squamous temporal bone laterally, the head of malleus, the short process of incus, the lateral semicircular canal, the sigmoid sinus and its plate, the internal auditory canal, the vestibule, the vestibular aqueduct, the posterior semicircular canal, and the superior aspect of the apical turn of the cochlea. It is the key axial slide of the lecture.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-petrous/page-20.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-20-en.mp3",
     "titleEn": "Axial view — mesotympanum",
     "captionAr": "في مستوى الـmesotympanum بتشوف الـneck of malleus والـoval window والـfacial nerve (tympanic segment) والـmastoid air cells، والـcochlea بـapical وmiddle turns والـmodiolus. ده المستوى اللي فيه الـossicular chain شغالة.",
     "captionEn": "At the mesotympanum level you see the neck of malleus, the oval window, the tympanic segment of the facial nerve and the mastoid air cells, with the cochlea showing its apical and middle turns and the modiolus. This is the level where the ossicular chain works.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-petrous/page-21.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-21-en.mp3",
     "titleEn": "Axial view — hypotympanum",
     "captionAr": "في مستوى الـhypotympanum بتشوف الـsinus tympani والـfacial recess والـEustachian tube والـmastoid. المستوى ده تحت الـoval window، والـfacial recess هنا علامة مهمة للجراح.",
     "captionEn": "At the hypotympanum level you see the sinus tympani, the facial recess, the Eustachian tube and the mastoid. This level lies below the oval window, and the facial recess here is an important surgical landmark.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-petrous/page-22.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-22-en.mp3",
     "titleEn": "Coronal view",
     "captionAr": "على الـcoronal بتشوف الـIAC في النص، والـSSCC (superior semicircular canal) والـLSCC (lateral) والـvestibule والـcochlea، والـfacial nerve (CN VII) نازل، والـjugular foramen تحت. الـcoronal هو اللي بيوريك العلاقة بين الـmiddle ear والـinner ear رأسياً.",
     "captionEn": "On coronal you see the internal auditory canal in the middle, the superior and lateral semicircular canals, the vestibule and the cochlea, the facial nerve (CN VII) running down, and the jugular foramen below. Coronal is the plane that shows the vertical relation between middle and inner ear.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-petrous/page-23.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-23-en.mp3",
     "titleEn": "Coronal view — middle ear detail",
     "captionAr": "السلايد دي بتفصّل الـmiddle ear على الـcoronal: الـtympanic membrane والـscutum والـPrussak's space والـhypotympanum والـstapes. ومكتوب تحت إن قاعدة الـstapes بتتحرك جوه وخارج الـoval window، والاهتزازات بتتنقل بالـendolymph لهير خلايا الـorgan of Corti.",
     "captionEn": "This slide details the middle ear on coronal: the tympanic membrane, the scutum, Prussak's space, the hypotympanum and the stapes. The caption explains that the base of the stapes rocks in and out of the oval window and the vibrations travel through the endolymph to the hair cells of the organ of Corti.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-petrous/page-24.jpg",
     "audioAr": "Finals/lecture-10/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-10/audio/slide-24-en.mp3",
     "titleEn": "Coronal view — facial nerve and hypotympanum",
     "captionAr": "السلايد الأخيرة في الـcoronal بتورّي الـtympanic segment بتاع الـfacial nerve، والـtensor tympani، والـhypotympanum، والـsynchondroses. الفكرة إن الـfacial nerve بيمشي في مسار ثابت، وأي تغيّر فيه على الـCT معناه pathology.",
     "captionEn": "The last coronal slide shows the tympanic segment of the facial nerve, the tensor tympani, the hypotympanum and the synchondroses. The point is that the facial nerve follows a fixed course, and any change in it on CT means pathology.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-petrous/page-25.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "q": "How many parts form the temporal bone?",
     "opts": [
      "5",
      "3",
      "4",
      "6"
     ],
     "a": 0,
     "ex": "Squamous, tympanic, petrous, mastoid, styloid.",
     "tag": "Temporal bone"
    },
    {
     "q": "Which part forms the bony part of the external auditory canal?",
     "opts": [
      "Tympanic",
      "Squamous",
      "Mastoid",
      "Styloid"
     ],
     "a": 0,
     "ex": "The tympanic part forms the bony EAC.",
     "tag": "Temporal bone"
    },
    {
     "q": "The epitympanum extends from the tegmen tympani to the:",
     "opts": [
      "Scutum",
      "Tympanic annulus",
      "Floor",
      "Oval window"
     ],
     "a": 0,
     "ex": "Epitympanum/attic: tegmen tympani to scutum.",
     "tag": "Middle ear"
    },
    {
     "q": "Which ossicle sits at the oval window?",
     "opts": [
      "Stapes",
      "Malleus",
      "Incus",
      "None"
     ],
     "a": 0,
     "ex": "The stapes sits at the oval window in the mesotympanum.",
     "tag": "Ossicles"
    },
    {
     "q": "Which semicircular canal is easiest to see on axial CT?",
     "opts": [
      "Lateral",
      "Superior",
      "Posterior",
      "All equally"
     ],
     "a": 0,
     "ex": "Lateral canal is seen on axial; superior and posterior on coronal.",
     "tag": "Inner ear"
    },
    {
     "q": "Which nerve is labelled in the anterior superior part of the IAC?",
     "opts": [
      "Facial",
      "Cochlear",
      "Vestibular",
      "Trigeminal"
     ],
     "a": 0,
     "ex": "Facial anteriorly and superiorly, vestibular posteriorly and superiorly.",
     "tag": "IAC"
    },
    {
     "q": "Prussak's space is seen on the coronal view of the:",
     "opts": [
      "Middle ear",
      "Inner ear",
      "Mastoid",
      "External canal"
     ],
     "a": 0,
     "ex": "It is labelled with the scutum and tympanic membrane.",
     "tag": "Coronal"
    },
    {
     "q": "The base of the stapes rocks in and out against the:",
     "opts": [
      "Oval window",
      "Round window",
      "Scutum",
      "Tegmen"
     ],
     "a": 0,
     "ex": "Vibrations pass via endolymph to the hair cells of the organ of Corti.",
     "tag": "Hearing"
    }
   ],
   "partLecture": 10,
   "part": null,
   "label": "10",
   "kickerEn": "Lecture 10",
   "kickerAr": "المحاضرة 10"
  },
  {
   "n": 11,
   "status": "ready",
   "titleAr": "تشريح العمود الفقري بالـ CT",
   "titleEn": "CT anatomy of the spine",
   "source": "4_5814317233196_9977869.pptx — Dr Ahmed Elsawaf",
   "rangeAr": "٢٧ سلايد",
   "rangeEn": "27 slides",
   "summaryAr": "تشريح العمود الفقري على الـCT من أول الفقرة الأساسية لحد الـsacrum والـcoccyx: الـbody والـpedicles والـlamina والـprocesses والـfacets، والـcervical والـthoracic والـlumbar، والـC1 والـC2 والـatlantoaxial joint، والـspinal canal والـneural foramina.",
   "summaryEn": "The spine on CT from the basic vertebra to the sacrum and coccyx: body, pedicles, lamina, processes and facets; the cervical, thoracic and lumbar regions; C1, C2 and the atlantoaxial joint; the spinal canal and neural foramina.",
   "objectivesAr": [
    "يحدد الـkey bony structures في الـcervical والـthoracic والـlumbar spine على الـCT.",
    "يفرّق بين الـtypical vertebrae والـunique (C1, C2, C7, Sacrum).",
    "يسمّي أجزاء الـatlas والـaxis ويشرح الـatlantoaxial joint.",
    "يشرح حدود الـspinal canal والـneural foramina والـfacet joints."
   ],
   "objectivesEn": [
    "Identify the key bony structures of the cervical, thoracic and lumbar spine on CT.",
    "Differentiate typical vertebrae from the unique ones (C1, C2, C7, Sacrum).",
    "Name the parts of the atlas and axis and describe the atlantoaxial joint.",
    "Describe the borders of the spinal canal, the neural foramina and the facet joints."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/cta-spine/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "CT anatomy of the spine — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/cta-spine/page-02.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-02-en.mp3",
     "titleEn": "Lecture objectives",
     "captionAr": "السلايد دي بتقول هنخرج بإيه من المحاضرة: إننا نعرف الـkey bony structures بتاعة الـcervical والـthoracic والـlumbar spine على الـCT، ونفرّق بين الـtypical vertebrae والـunique vertebrae اللي هي C1 وC2 وC7 والـsacrum. يعني المحاضرة كلها ماشية بالترتيب ده: كل region لوحده، وبعدها الأربعة اللي شكلهم مختلف.",
     "captionEn": "The slide lists what you should be able to do by the end: identify the key bony structures of the cervical, thoracic and lumbar spine on CT, and differentiate typical vertebrae from the unique ones, C1, C2, C7 and the sacrum. The lecture follows that order, one region at a time, then the four vertebrae that break the pattern.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/cta-spine/page-03.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-03-en.mp3",
     "titleEn": "The basic vertebral anatomy",
     "captionAr": "الشكل بيجمع حاجتين: رسمة لفقرة من فوق ومن الجنب، وجنبها مقطع CT axial لنفس الفقرة. الأجزاء اللي مكتوبة هي الـvertebral body قدام، والـpedicle اللي بيوصل الجسم بالـposterior elements، والـlamina اللي بتقفل الـvertebral foramen من ورا، والـtransverse process على الجنب، والـspinous process ورا، والـsuperior وinferior articular processes اللي بيعملوا الـarticular facets. في مقطع الـCT نفس الأجزاء بتتشاف بالترتيب ده، والـforamen في النص. الدكتور في المحاضرة سمّى الـpedicle محور الارتكاز وقال إنه أقوى جزء في الفقرة وبيتكسر بصعوبة بالغة، وفي الحوادث باقي أجزاء الفقرة بتتكسر إلا هو.",
     "captionEn": "The figure pairs a drawn vertebra, seen from above and from the side, with an axial CT section of the same vertebra. The labels name the vertebral body in front, the pedicle joining the body to the posterior elements, the lamina closing the vertebral foramen behind, the transverse process laterally, the spinous process posteriorly, and the superior and inferior articular processes that make the articular facets. On the CT section the same parts appear in the same order, with the foramen in the middle. In the lecture the pedicle was called the pivot of the vertebra: it is the strongest part and fractures with great difficulty, so in trauma the rest of the vertebra breaks before the pedicle does.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/cta-spine/page-04.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-04-en.mp3",
     "titleEn": "Key structures",
     "captionAr": "السلايد دي بتعرّف كل جزء بجملة: الـvertebral body هو الجزء الأمامي اللي بيشيل الوزن، والـpedicles هم short stalks بيوصلوا الجسم بالـposterior elements، والـlamina ألواح بتعمل الـposterior arch للـvertebral foramen، والـspinous process هو البروز اللي ورا واللي بيتحس باليد، والـtransverse processes بروزات على الجنب، والـarticular processes/facets superior وinferior وبيكوّنوا الـfacet joints، وأخيرًا الـspinal canal. وضّح كذلك إن الـpedicle هو اللي بيبدأ منه كل الـprocesses: الـsuperior والـinferior articular والـtransverse والـlamina والـspinous.",
     "captionEn": "The slide defines each part in one line: the vertebral body is the anterior, weight-bearing portion; the pedicles are the short stalks connecting the body to the posterior elements; the lamina are the plates forming the posterior arch of the vertebral foramen; the spinous process is the posterior projection you can feel; the transverse processes are the lateral projections; the articular processes and facets are superior and inferior and form the facet joints; and finally the spinal canal. The lecture also made the point that every process takes origin from the pedicle: the superior and inferior articular, the transverse, and the lamina with the spinous process.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/cta-spine/page-05.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-05-en.mp3",
     "titleEn": "The spinal column",
     "captionAr": "الصورة بتقسّم العمود الفقري بالأرقام: ٧ فقرات cervical، و١٢ thoracic، و٥ lumbar، والـsacrum ٥ فقرات ملتحمة، والـcoccyx ٤ ملتحمة. الرقم ده هو الأساس اللي أي counting على الـCT بيتقارن بيه.",
     "captionEn": "The figure counts the column out: seven cervical vertebrae, twelve thoracic, five lumbar, then a sacrum of five fused vertebrae and a coccyx of four fused ones. Those numbers are the reference you count against on any CT.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/cta-spine/page-06.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-06-en.mp3",
     "titleEn": "Regions of the spine",
     "captionAr": "كل region وليه شكله ووظيفته: الـcervical من C1 لـC7 فيه lordosis وحركة عالية، والـthoracic من T1 لـT12 فيه kyphosis وبيتصل بالـribs، والـlumbar من L1 لـL5 فيه lordosis وأجسام كبيرة للوزن. والـsacrum (٥ ملتحمة) والـcoccyx بيكوّنوا الجزء الخلفي من الـpelvis.",
     "captionEn": "Each region has its own shape and job: the cervical spine, C1 to C7, has lordosis and high mobility; the thoracic, T1 to T12, has kyphosis and articulates with the ribs; the lumbar, L1 to L5, has lordosis and large bodies for weight-bearing. The sacrum, five fused vertebrae, and the coccyx form the posterior pelvis.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/cta-spine/page-07.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-07-en.mp3",
     "titleEn": "The cervical spine — unique features",
     "captionAr": "الرسمتين بيوضحوا الفقرة العنقية: الـspinous process فيها bifid، والـvertebral foramen، والـpedicle، والـsuperior articular process، والـtransverse process، والـtransverse foramen اللي جوه الـtransverse process، والـbody، وgroove for spinal nerve. أهم حاجة إن الـtransverse foramen ده اللي بيعدّي فيه الـvertebral artery.",
     "captionEn": "The two drawings show the cervical vertebra: a bifid spinous process, the vertebral foramen, the pedicle, the superior articular process, the transverse process, the transverse foramen inside the transverse process, the body, and the groove for the spinal nerve. The important one is the transverse foramen, the canal the vertebral artery runs through.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/cta-spine/page-08.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-08-en.mp3",
     "titleEn": "CT cervical spine",
     "captionAr": "على الـCT الـaxial بتشوف الفقرة العنقية من فوق: الـtransverse process، والـpedicle، والـlamina، والـspinous process. وجنبها إعادة بناء sagittal بتورّي الـanterior arch والـodontoid والـspinous process والـskull، ودي اللي بتخليك تتابع المستوى على طول العمود.",
     "captionEn": "On the axial CT you see the cervical vertebra from above: the transverse process, the pedicle, the lamina and the spinous process. Beside it a sagittal reconstruction runs down the spine and shows the anterior arch, the odontoid, the spinous process and the skull, which is how you follow a level along the column.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/cta-spine/page-09.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-09-en.mp3",
     "titleEn": "Cervical spine — key points",
     "captionAr": "أهم نقط الـcervical: هي أصغر وأكتر فقرات متحركة. الـtransverse foramina فتحات في الـtransverse processes بيعدّي فيها الـvertebral arteries، وده اللي بيخلي أي إصابة فيها خطيرة لأنها بتعرّض الشريان. والـbifid spinous processes موجودة من C2 لـC6. الدكتور لخّص الفرق في تلات حاجات: حجم صغير، وspinous process مقسوم (bifid)، وtransverse foramen جواه شريان. وقال إنه في الحادثة مش الخوف من كسر الفقرة نفسه قد الخوف من كسر الـtransverse process لأنه ممكن يقطع الـvertebral artery.",
     "captionEn": "The key points for the cervical spine: it is the smallest and most mobile part of the column. The transverse foramina are holes in the transverse processes for the vertebral arteries, which is why injury here is dangerous, the artery is at risk. Bifid spinous processes are seen from C2 to C6. The lecture summed the cervical differences up as three things: small size, a bifid spinous process, and a transverse foramen carrying an artery. In trauma the fear is less the vertebral fracture itself than a broken transverse process cutting the vertebral artery.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/cta-spine/page-10.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-10-en.mp3",
     "titleEn": "Atlas and axis (atlantoaxial joint)",
     "captionAr": "السلايد دي مدخل للـC1 والـC2: الـatlas فوق من غير جسم، والـaxis تحته وطالع منه الـdens. الرسمة على اليمين بتورّي المفصل بينهم من فوق، والـdens هو المحور اللي الـC1 بيلف عليه.",
     "captionEn": "This slide introduces C1 and C2: the atlas above with no body, and the axis below with the dens pointing up into it. The drawing on the right shows the joint from above, with the dens acting as the pivot the atlas rotates around.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/cta-spine/page-11.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-11-en.mp3",
     "titleEn": "Atlas (C1) and axis (C2)",
     "captionAr": "الرسمة بتفصّل الاتنين: الـC1 فيه anterior arch وposterior arch ولateral mass، وعليه الـsuperior articular facet، وgroove for vertebral artery على الـposterior arch. والـC2 فيه الـodontoid process (dens) اللي طالع لفوق، والـsuperior articular facet، والـtransverse foramen، والـbifid spinous process. وفي المحاضرة اتقال إن الـatlantoaxial joint هو اللي بيعمل حركة الرأس يمين وشمال، وإن الـlateral masses بتاعة الـatlas هي اللي شايلة الـskull، وإن أي كسر أو خلع في المفصل ده خطر على الحياة.",
     "captionEn": "The drawing separates the two: C1 has an anterior arch, a posterior arch and a lateral mass, carries the superior articular facet, and has the groove for the vertebral artery on its posterior arch. C2 carries the odontoid process, the dens, pointing up, with the superior articular facet, the transverse foramen and a bifid spinous process. The lecture added that the atlantoaxial joint produces the side-to-side rotation of the head, that the lateral masses of the atlas carry the skull, and that any fracture or dislocation at this joint is life-threatening.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/cta-spine/page-12.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-12-en.mp3",
     "titleEn": "Superior view of the axis",
     "captionAr": "دي صورة الـaxis من فوق ومعاها رسم توضيحي: الـdens في النص، والـsuperior articular facet على الجنبين، والـtransverse process والـtransverse foramen، والـlamina والـspinous process ورا. الصورة بتبيّن إن الـdens جزء من جسم الـC2 نفسه ومش فقرة منفصلة.",
     "captionEn": "This is the axis from above with a matching drawing: the dens in the middle, the superior articular facets on either side, the transverse process and transverse foramen, and the lamina and spinous process behind. The picture makes the point that the dens is part of the C2 body itself, not a separate vertebra.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/cta-spine/page-13.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "C1–C2 on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/cta-spine/page-14.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-14-en.mp3",
     "titleEn": "Atlas and axis — key points",
     "captionAr": "أهم نقط الـC1 والـC2: الـatlas من غير جسم، عنده anterior وposterior arch بس، والـlateral masses بتتمفصل مع الـoccipital condyles بتاعة الجمجمة. والـaxis عنده الـdens اللي شغال كـpivot للـC1. والنصيحة المهمة: وصلة C1-C2 مكان شائع للإصابة، فلازم تتضمنها في أي trauma scan. ونقطة مهمة من المحاضرة: المسافة بين الـatlas والـdens بتتقاس بالمليمترات، ولو وصلت ٣ مم بتبقى حرجة لأن المفصل اتفك والمريض محتاج عملية، لأن الفقرة ممكن تضغط على الـspinal cord أو الـbrainstem.",
     "captionEn": "The key points: the atlas has no body, only an anterior and a posterior arch, and its lateral masses articulate with the occipital condyles of the skull. The axis carries the dens, which acts as a pivot for C1. The practical tip: the C1-C2 junction is a common site of injury, so it must be included in trauma scans. An important point from the lecture: the gap between the atlas and the dens is measured in millimetres, and if it reaches 3 mm it is critical, the joint has failed, the patient needs surgery, because the vertebra can compress the spinal cord or the brainstem.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/cta-spine/page-15.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-15-en.mp3",
     "titleEn": "The thoracic spine — rib articulations",
     "captionAr": "الرسمة والـCT بيوضحوا حاجتين: الـcostovertebral joint بين رأس الـrib والـdemi-facet على جسم الفقرة، والـcostotransverse joint بين tubercle الـrib والـtransverse process. الاتنين هما اللي بيثبّتوا الضلع على الفقرة.",
     "captionEn": "The drawing and the CT show two joints: the costovertebral joint between the head of the rib and the demifacet on the vertebral body, and the costotransverse joint between the rib tubercle and the transverse process. Together they anchor the rib to the vertebra.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/cta-spine/page-16.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-16-en.mp3",
     "titleEn": "Thoracic spine — key points",
     "captionAr": "أهم نقط الـthoracic: الـdemi-facets على أجسام الفقرات عشان رؤوس الـribs، والـcostotransverse facets على الـtransverse processes عشان tubercles الـribs، والـspinous processes طويلة ورقيقة ومائلة لتحت، وده اللي بيدي الـthoracic شكله المميز على الـsagittal.",
     "captionEn": "The key points: demifacets on the vertebral bodies for the heads of the ribs, costotransverse facets on the transverse processes for the rib tubercles, and long, slender, inferiorly sloping spinous processes, which give the thoracic spine its characteristic look on sagittal images.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/cta-spine/page-17.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "The lumbar spine — strength and stability",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 18,
     "img": "Assets/cta-spine/page-18.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-18-en.mp3",
     "titleEn": "Lumbar spine — key points",
     "captionAr": "أهم نقط الـlumbar: أجسام كبيرة على شكل kidney للوزن، وpedicles وlaminae قصيرة وتخينة، وspinous processes ضخمة وغير حادة. الـfacet joints هنا معظمها في الـsagittal plane وده اللي بيسمح بالـflexion والـextension. والنصيحة: الـconus medullaris بينتهي عادةً عند L1-L2، واللي تحته nerve roots الـcauda equina. وفي المحاضرة اتقال إن الـlumbar هو الـtypical vertebra بالظبط، بس أكبر نسخة منه: أكبر body، وأطول transverse processes، وأكبر articular processes، وأقوى facet joints، وده اللي بيدي العمود ثباته. وأي خلع أو كسر في الـfacet joint (مثلاً كسر في الـpars) بيخلي الفقرتين يفكّوا من بعض، والمريض بيشتكي من طرقعة ووجع شديد مع أي حركة.",
     "captionEn": "The key points: large kidney-shaped bodies for weight-bearing, short thick pedicles and laminae, and massive blunt spinous processes. The facet joints here sit mostly in the sagittal plane, which allows flexion and extension. The tip: the conus medullaris usually ends at L1-L2, and below that are the nerve roots of the cauda equina. The lecture stressed that the lumbar vertebra is exactly the typical vertebra, only the largest version of it: biggest body, longest transverse processes, largest articular processes and strongest facet joints, which is where the stability of the column comes from. A dislocation or fracture at the facet joint, a pars fracture for example, lets the two vertebrae come apart, and the patient reports clicking and severe pain with movement.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/cta-spine/page-19.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-19-en.mp3",
     "titleEn": "The sacrum and coccyx",
     "captionAr": "الرسمة والـCT بيورّوا الـsacrum من قدام: جسم أول فقرة عجزية، والـtransverse ridges اللي هي أماكن التحام الفقرات، والـsacral foramina، والـsacral ala، والـcoccyx في الآخر.",
     "captionEn": "The drawing and the CT show the sacrum from the front: the body of the first sacral vertebra, the transverse ridges marking where the vertebrae fused, the sacral foramina, the sacral ala and the coccyx at the end.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/cta-spine/page-20.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-20-en.mp3",
     "titleEn": "Sacrum and coccyx — key points",
     "captionAr": "أهم النقط: الـsacrum ٥ فقرات ملتحمة، والـsacral foramina بتمر فيها الـanterior والـposterior sacral nerves، والـsacral ala هي الأجنحة اللي بتتمفصل مع الـilium في الـsacroiliac joints. والـcoccyx من ٣ لـ٥ فقرات ضامرة ملتحمة. الدكتور وصف الـsacrum كمجموعة فقرات لزقت في بعض (حوالي ٥) وعملت عظمة واحدة، والـsacral foramina بتطلع منها الأعصاب يمين وشمال، والـala هي الجناح اللي بيتقابل مع الـilium في الـsacroiliac joint.",
     "captionEn": "The key points: the sacrum is five fused vertebrae, the sacral foramina transmit the anterior and posterior sacral nerves, and the sacral ala are the wings that articulate with the ilium at the sacroiliac joints. The coccyx is three to five fused rudimentary vertebrae. The lecture described the sacrum as a group of fused vertebrae, about five, forming one bone, with the sacral foramina letting the sacral nerves out on both sides, and the ala as the wing meeting the ilium at the sacroiliac joint.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/cta-spine/page-21.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-21-en.mp3",
     "titleEn": "The spinal canal and neural foramina",
     "captionAr": "السلايد بتورّي الـspinal canal على الـaxial والـsagittal: الـcanal هو الحلقة اللي في النص والـlamina بتقفلها من ورا، والـneural foramina هي الفتحات اللي بين كل فقرتين واللي بيخرج منها الـnerve root.",
     "captionEn": "The slide shows the spinal canal on axial and sagittal images: the canal is the ring in the middle closed behind by the lamina, and the neural foramina are the openings between adjacent vertebrae through which the nerve roots leave.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/cta-spine/page-22.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Spinal canal and foramina on CT",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/cta-spine/page-23.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-23-en.mp3",
     "titleEn": "Spinal canal and neural foramina — key points",
     "captionAr": "الـspinal canal حلقة عظمية بتتكوّن من الـvertebral foramen لكل فقرة، وجواها الـspinal cord والـnerve roots والـmeninges والـfat والأوعية. والـneural (intervertebral) foramina هي الشبابيك اللي بيخرج منها الـnerve root، وحدودها: الـpedicles فوق وتحت، والـvertebral body أو الـdisc قدام، والـfacet joint ورا. وأهم نقطة عملية من المحاضرة: الـX-ray بيورّي شكل الفقرات والـalignment، لكن الـCT بيتعمل أصلاً عشان الاتنين دول: الـspinal canal والـneural foramina. والـcanal بيتقاس على الـsagittal، حوالي ١٢ مم عند L4 طبيعي، ولو نزل عن ١٣ مم بيبقى ضيق بسيط، وتحت ١٠ مم بيبقى ضيق شديد ومحتاج توسيع جراحي.",
     "captionEn": "The spinal canal is the bony ring formed by the vertebral foramen of each vertebra, and it holds the spinal cord, nerve roots, meninges, fat and vessels. The neural foramina are the windows the nerve roots exit through, bordered by the pedicles above and below, the vertebral body or disc in front, and the facet joint behind. The practical point from the lecture: plain X-ray shows the shape and alignment of the vertebrae, but CT is done specifically for these two structures, the spinal canal and the neural foramina. The canal is measured on sagittal, around 12 mm at L4 is normal, below 13 mm is mild narrowing, and under 10 mm is severe stenosis that needs surgical widening.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/cta-spine/page-24.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-24-en.mp3",
     "titleEn": "The facet (zygapophyseal) joints",
     "captionAr": "الصورتين بيوضحوا الـfacet joint على الـaxial والـsagittal: هو المفصل بين الـinferior articular process للفقرة اللي فوق والـsuperior articular process للفقرة اللي تحت، وبيتشاف كـline على الـsagittal.",
     "captionEn": "The two images show the facet joint on axial and sagittal: it is the joint between the inferior articular process of the vertebra above and the superior articular process of the vertebra below, and on sagittal it is seen as a line.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/cta-spine/page-25.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-25.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-25-en.mp3",
     "titleEn": "Facet joints — key points",
     "captionAr": "الـfacet joints هي synovial joints بين الـinferior articular process لفقرة والـsuperior articular process للفقرة اللي تحتها، ولأنها synovial فبتقدر تعمل arthritis وتتسبب في وجع وتضيق في الـforamen. والمحاضرة ربطت الـfacet joint بالـneural foramen: أي خشونة أو osteophytes أو كسر في الـpars بيضيّق الـforamen اللي بيخرج منه الـnerve root، وده اللي بيفسّر وجع العصب.",
     "captionEn": "The facet joints are synovial joints between the inferior articular process of one vertebra and the superior articular process of the vertebra below. Being synovial, they can develop arthritis, which causes pain and narrowing of the foramen. The lecture linked the facet joint to the neural foramen: osteoarthritis, osteophytes or a pars fracture narrow the foramen the nerve root exits through, which explains the nerve pain.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/cta-spine/page-26.jpg",
     "audioAr": "Finals/lecture-11/audio/slide-26.mp3",
     "audioEn": "Finals/lecture-11/audio/slide-26-en.mp3",
     "titleEn": "Summary and key takeaways",
     "captionAr": "الملخص: العمود الفقري مقطعي ومنظّم، وكل region ليه اختلافاته. إتقان الـbony anatomy (body, pedicles, lamina, facets, processes) حاجة مش قابلة للتفاوض، وفهم الـspinal canal والـneural foramina هو مفتاح إنك تشوف الـpathology.",
     "captionEn": "The summary: the spine is a complex, segmented structure with regional variations. Mastery of the bony anatomy, body, pedicles, lamina, facets and processes, is non-negotiable, and understanding the spinal canal and neural foramina is the key to recognising pathology.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 27,
     "img": "Assets/cta-spine/page-27.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thank you",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    }
   ],
   "quiz": [
    {
     "q": "How many fused vertebrae form the sacrum?",
     "opts": [
      "5",
      "4",
      "7",
      "12"
     ],
     "a": 0,
     "ex": "The slide gives Sacrum (5, fused).",
     "tag": "Spine regions"
    },
    {
     "q": "Which feature is unique to cervical vertebrae?",
     "opts": [
      "Transverse foramen",
      "Demi-facet",
      "Kidney-shaped body",
      "Massive blunt spinous process"
     ],
     "a": 0,
     "ex": "Transverse foramina carry the vertebral arteries in the cervical spine.",
     "tag": "Cervical"
    },
    {
     "q": "The dens belongs to which vertebra?",
     "opts": [
      "C2",
      "C1",
      "C7",
      "T1"
     ],
     "a": 0,
     "ex": "The dens is the odontoid process of the axis (C2).",
     "tag": "C1-C2"
    },
    {
     "q": "Thoracic vertebrae articulate with ribs through:",
     "opts": [
      "Demi-facets and costotransverse facets",
      "Transverse foramina",
      "Lateral masses",
      "Sacral ala"
     ],
     "a": 0,
     "ex": "Demi-facets on the bodies and costotransverse facets on the transverse processes.",
     "tag": "Thoracic"
    },
    {
     "q": "Where does the conus medullaris typically end?",
     "opts": [
      "L1-L2",
      "T12",
      "L4-L5",
      "S1"
     ],
     "a": 0,
     "ex": "Below L1-L2 lie the nerve roots of the cauda equina.",
     "tag": "Lumbar"
    },
    {
     "q": "The neural foramina are bordered posteriorly by the:",
     "opts": [
      "Facet joint",
      "Vertebral body",
      "Pedicles",
      "Lamina"
     ],
     "a": 0,
     "ex": "Bordered by pedicles (superior/inferior), body/disc (anterior) and facet joint (posterior).",
     "tag": "Canal and foramina"
    },
    {
     "q": "The facet (zygapophyseal) joints are:",
     "opts": [
      "Synovial joints",
      "Fibrous joints",
      "Cartilaginous joints",
      "Symphyses"
     ],
     "a": 0,
     "ex": "Synovial joints between inferior and superior articular processes.",
     "tag": "Facet joints"
    },
    {
     "q": "The atlas is characterised by:",
     "opts": [
      "No body, with anterior and posterior arch",
      "A dens",
      "Demi-facets",
      "A massive body"
     ],
     "a": 0,
     "ex": "C1 has no body; its lateral masses articulate with the occipital condyles.",
     "tag": "C1-C2"
    }
   ],
   "partLecture": 11,
   "part": null,
   "label": "11",
   "kickerEn": "Lecture 11",
   "kickerAr": "المحاضرة 11"
  }
 ]
};
