/* Finals — Nuclear Medicine. Built from the four lecture PDFs in Nuclear Medicine/Originals.
   Multiple choice, fill in the blank and short answer on every slide; the lecture quiz unlocks after every MCQ slide is answered. */
const FINALS ={
 "subject": "nuclear-medicine",
 "version": 1,
 "essayOnly": false,
 "lectures": [
  {
   "n": 1,
   "status": "ready",
   "titleAr": "سينتيجرافي العظم — الجزء الأول",
   "titleEn": "Bone scintigraphy — part 1",
   "source": "1.Bone scitigraphy.pdf",
   "rangeAr": "٢٣ سلايد",
   "rangeEn": "23 slides",
   "summaryAr": "أساسيات فحص العظم: تعريف الـbone scintigraphy، ومبدأ الـbone remodelling وخلاياه ومراحل الدورة، والـradiopharmaceuticals والـ99mTc-MDP، وميكانيزم الـuptake، وإنتاج الـ99mTc من الـgenerator، والـthree phases (flow وblood pool وdelayed).",
   "summaryEn": "Bone scan basics: the definition of bone scintigraphy, the principle of bone remodelling with its cells and cycle, the radiopharmaceuticals and 99mTc-MDP, the mechanism of uptake, 99mTc production from the generator, and the three phases (flow, blood pool, delayed).",
   "objectivesAr": [
    "يعرّف الـbone scintigraphy ويشرح مبدأ الـbone remodelling.",
    "يعدّد الـradiopharmaceuticals ويشرح الـ99mTc-MDP.",
    "يفسّر ميكانيزم uptake الـtracer في العظم.",
    "يشرح إنتاج الـ99mTc من الـgenerator.",
    "يفرّق بين الـthree phases وهدف كل واحدة."
   ],
   "objectivesEn": [
    "Define bone scintigraphy and explain the principle of bone remodelling.",
    "List the radiopharmaceuticals and explain 99mTc-MDP.",
    "Explain the mechanism of tracer uptake in bone.",
    "Explain 99mTc production from the generator.",
    "Differentiate the three phases and the purpose of each."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-L1/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Bone scintigraphy — lecture 1",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-L1/page-02.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-02-en.mp3",
     "titleEn": "Learning objectives",
     "captionAr": "أهداف المحاضرة: إن الفني يقدر يشرح مبدأ الـbone scintigraphy، ويوصف الـradiopharmaceuticals المستخدمة في تصوير العظم، ويجهّز ويحقن الـradiopharmaceutical بأمان، ويعمل التلات phases بتاعة الفحص، ويفهم تحضير المريض وبروتوكولات التصوير، ويتعرّف على التوزيع الطبيعي في الهيكل العظمي.",
     "captionEn": "The learning objectives: by the end of the lecture the technologist should be able to explain the principle of bone scintigraphy, describe the radiopharmaceuticals used for bone imaging, prepare and administer the radiopharmaceutical safely, perform the three phases of bone scintigraphy, understand patient preparation and imaging protocols, and recognise the normal skeletal distribution.",
     "durAr": 21.0,
     "durEn": 22.6,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-L1/page-03.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-03-en.mp3",
     "titleEn": "Definition of bone scintigraphy",
     "captionAr": "الـbone scintigraphy تقنية تصوير في الطب النووي بتستخدم لتقييم الـosteoblastic activity والـregional bone turnover، يعني بتصوّر نشاط تكوين العظم مش الشكل التشريحي بس.",
     "captionEn": "Bone scintigraphy is a nuclear medicine imaging technique used to evaluate osteoblastic activity and regional bone turnover; it images the activity of bone formation rather than anatomy alone.",
     "durAr": 11.2,
     "durEn": 12.0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-L1/page-04.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-04-en.mp3",
     "titleEn": "Principle — bone remodelling",
     "captionAr": "مبدأ الفحص إن العظم مش نسيج ساكن: العظم بيتغير طول العمر، والعملية دي اسمها bone remodelling، وهي بتحمي السلامة التركيبية للهيكل العظمي وبتساهم في توازن الكالسيوم والفوسفور في الجسم. والـremodelling بيشمل resorption للعظم القديم أو التالف.",
     "captionEn": "The principle is that bones are not inert: they continue to change throughout life, a process called bone remodelling, which both protects the structural integrity of the skeleton and contributes metabolically to the body's balance of calcium and phosphorus. Remodelling entails the resorption of old or damaged bone.",
     "durAr": 18.3,
     "durEn": 17.7,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-L1/page-05.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-05-en.mp3",
     "titleEn": "Cells of bone remodelling",
     "captionAr": "فيه نوعين أساسيين من الخلايا مسئولين عن الـresorption والـdeposition في الـbone remodelling: الـosteoclasts والـosteoblasts، والـosteocytes ليهم دور كمان. ونشاط الخلايا دي، وخصوصًا الـosteoclasts، بيتأثر مباشرة أو غير مباشرة بالإشارات الهرمونية، والتفاعل بين خلايا الـremodelling والهرمونات هو اللي بيدي فرصة لأمراض كتير تظهر على الفحص.",
     "captionEn": "Two primary cells are responsible for the resorption and deposition phases of bone remodelling, the osteoclasts and the osteoblasts, and osteocytes also have a role. The activity of these cells, particularly the osteoclasts, is influenced directly or indirectly by hormonal signals, and this interaction between the remodelling cells and hormones creates the opportunity for many diseases to become visible.",
     "durAr": 22.0,
     "durEn": 22.6,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-L1/page-06.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-06-en.mp3",
     "titleEn": "Phases of the remodelling cycle",
     "captionAr": "دورة الـremodelling: في حالة الـresting يكون سطح الـbone matrix مغطى بـbone lining cells، ولما تبدأ مرحلة الـresorption بيتجنّد الـosteoclasts لامتصاص نسيج العظم، وبين الـresorption والـformation بتحصل مرحلة اسمها reserval phase بتهاجر فيها خلايا mononuclear للمكان، وبعدها بتتجند osteoblast progenitor cells وبتتحول لـosteoblasts تبني عظم جديد.",
     "captionEn": "In the remodelling cycle: during the resting state the bone matrix surface is covered by bone lining cells; when resorption starts, osteoclasts are recruited to resorb bone tissue; between resorption and formation the reversal phase takes place, in which mononuclear cells migrate to the resorbed site; then osteoblast progenitor cells are recruited to the resorbed bone and differentiate into osteoblasts that lay down new bone.",
     "durAr": 23.5,
     "durEn": 25.1,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-L1/page-07.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-07-en.mp3",
     "titleEn": "Radiopharmaceuticals",
     "captionAr": "أشهر radiopharmaceutical هو 99mTc-labeled diphosphonate، وبالأخص 99mTc-MDP (methylene diphosphonate) و99mTc-HDP (hydroxymethylene diphosphonate). والـradiopharmaceutical بيتجمّع بشكل تفضيلي في المناطق اللي فيها bone remodelling زايد.",
     "captionEn": "The most commonly used radiopharmaceutical is a 99mTc-labelled diphosphonate, particularly 99mTc-MDP, methylene diphosphonate, and 99mTc-HDP, hydroxymethylene diphosphonate. The radiopharmaceutical accumulates preferentially in areas of increased bone remodelling.",
     "durAr": 21.1,
     "durEn": 19.1,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-L1/page-08.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-08-en.mp3",
     "titleEn": "99mTc-MDP — physical properties",
     "captionAr": "الـradionuclide هو Technetium-99m، والـphysical half-life حوالي ٦ ساعات، وأهم gamma energy ١٤٠ كيلو إلكترون فولت، والتصوير بيتعمل بـgamma camera. الرقمين دول (٦ ساعات و١٤٠ keV) هما اللي بيتسألوا.",
     "captionEn": "The radionuclide is technetium-99m, the physical half-life is approximately 6 hours, the principal gamma energy is 140 keV, and imaging is done with a gamma camera. Those two numbers, 6 hours and 140 keV, are the ones asked.",
     "durAr": 14.6,
     "durEn": 15.3,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-L1/page-09.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-09-en.mp3",
     "titleEn": "Mechanism of uptake",
     "captionAr": "بعد الحقن الوريدي: 99mTc-diphosphonate بيروح للدورة الدموية وبعدها للعظم وبيتعمل له adsorption على crystals الـhydroxyapatite. وكمية الـtracer اللي بتتاخد بتعتمد أساسًا على: blood flow، والـbone blood pool، والـosteoblastic activity، ومساحة سطح الـhydroxyapatite المكشوفة. وعشان كده الـbone scan هو دراسة لـbone turnover مش دراسة تشريحية للعظم.",
     "captionEn": "After intravenous injection, 99mTc-diphosphonate passes into the circulation and then to bone, where it is adsorbed onto hydroxyapatite crystals. The amount of tracer uptake depends mainly on blood flow, the bone blood pool, osteoblastic activity, and the surface area of exposed hydroxyapatite. Therefore a bone scan is primarily a study of bone turnover rather than simply an anatomical study of bone.",
     "durAr": 24.6,
     "durEn": 26.6,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/nm-L1/page-10.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-10-en.mp3",
     "titleEn": "Bone cells and remodelling diagram",
     "captionAr": "الشكل بيوضح الخلايا الأربعة: الـosteocyte (الـosteoblast المدفون بعد تكوين العظم، بيعمل شبكة تحسّ بالحمل الميكانيكي ويربط نشاط الـosteoblasts والـosteoclasts)، والـosteoclast (خلية بلعمية متعددة الأنوية وظيفتها resorption)، والـosteoblast (خلية تكوين العظم)، والدورة بين activation وbone resorption وbone formation وequilibrium.",
     "captionEn": "The figure shows the bone cells: the osteocyte, a buried osteoblast that networks to detect mechanical load and links osteoblast and osteoclast activity; the osteoclast, a phagocytic multinucleated cell whose function is resorption; and the osteoblast, the cell of bone formation, with the cycle between activation, bone resorption, bone formation and equilibrium.",
     "durAr": 23.6,
     "durEn": 20.6,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-L1/page-11.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-11-en.mp3",
     "titleEn": "What the scan detects",
     "captionAr": "التصوير بـ99mTc-labelled phosphonates بيكشف الـactive bone formation في الهيكل العظمي كله، وتكوين العظم النشط بيتغير بسبب أمراض حميدة وخبيثة كتير، وأكترها زيادة تكوين العظم مكان الالتهاب، وفي الـosteoblastic metastasis، وتكوين عظم جديد مكان التروما. والـuptake بيعكس مزيج من العوامل دي.",
     "captionEn": "Imaging with 99mTc-labelled phosphonates detects active bone formation throughout the skeleton. Active bone formation is altered by many benign and malignant conditions, most frequently by increased bone formation at the site of infection, in osteoblastic metastases, and new bone formation at sites of trauma. Bone uptake reflects a combination of these factors.",
     "durAr": 21.1,
     "durEn": 21.4,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-L1/page-12.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-12-en.mp3",
     "titleEn": "Technetium-99m as a radionuclide",
     "captionAr": "الـ99mTc هو radionuclide مناسب جدًا للتصوير الطبي، والـradiopharmaceuticals المبنية عليه بتستخدم في العالم كله وبتشكل حوالي ٨٥٪ من تشخيصات الطب النووي. والأقسام بتستخدمه من مولد 99Mo/99mTc، والـ99Mo اللي half-life بتاعه 2.77 يوم بيعمل precursor للـ99mTc. والـ99Mo half-life بتاعه ٦٦ ساعة (2.77 يوم) والـ99mTc ٦ ساعات، والفرق ده هو اللي بيخلي الـgenerator يشتغل أيام.",
     "captionEn": "Technetium-99m is a well-suited radionuclide for medical imaging; radiopharmaceuticals based on it are used worldwide and account for about 85 percent of all nuclear medicine diagnostics. Departments use 99mTc extracted from a 99Mo/99mTc generator, where 99Mo with a half-life of 2.77 days acts as the precursor of 99mTc. The half-life of 99Mo is 66 hours (2.77 days) against 6 hours for 99mTc, and that difference is what lets a generator keep working for days.",
     "durAr": 34.6,
     "durEn": 35.4,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-L1/page-13.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-13-en.mp3",
     "titleEn": "Production of molybdenum-99",
     "captionAr": "فيه عمليتين أساسيتين لإنتاج الـMo99: الأول fission لليورانيوم-235، والتاني neutron capture للموليبدينوم-98. والاختيار بينهم بيتحدد على حسب توفر المفاعل والتكنولوجيا. والـMo-99 half-life ٦٦ ساعة، وبيتحول لـTc-99m اللي half-life بتاعه ٦ ساعات، والـTc-99 النهائي عمره 2.1×10⁵ سنة.",
     "captionEn": "There are two primary processes for producing molybdenum-99: fission of uranium-235, and neutron capture of molybdenum-98. The choice depends on reactor availability and technology. Mo-99 has a 66-hour half-life and decays to Tc-99m with a 6-hour half-life, while the final Tc-99 has a half-life of 2.1x10^5 years.",
     "durAr": 24.0,
     "durEn": 23.6,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-L1/page-14.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-14-en.mp3",
     "titleEn": "Generator decay scheme",
     "captionAr": "الشكل بيوضح سلسلة الاضمحلال في المولد: الـ99Mo بيتحول بـβ decay (half-life ٦٥.٩٤ ساعة) للـ99mTc، والـ99mTc بيعمل γ transition (half-life ٦.٠١ ساعة) للـ99Tc، والـ99Tc بيتحول بـβ decay (half-life 2.1×10⁵ سنة) للـ99Ru. الفرق بين الـ65.94 ساعة والـ6.01 ساعة هو اللي بيسمح بإنتاج الـ99mTc في المولد.",
     "captionEn": "The figure shows the generator decay chain: 99Mo decays by beta emission with a half-life of 65.94 hours to 99mTc; 99mTc undergoes gamma transition with a half-life of 6.01 hours to 99Tc; and 99Tc decays by beta emission with a half-life of 2.1 x 10 to the fifth years to 99Ru. The difference between 65.94 hours and 6.01 hours is what allows 99mTc to be produced in the generator.",
     "durAr": 32.3,
     "durEn": 32.0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-L1/page-15.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-15-en.mp3",
     "titleEn": "Imaging protocol — three phases",
     "captionAr": "الـbone scan التقليدي ممكن يشمل three-phase bone scan: الـflow phase، والـblood-pool phase، والـdelayed skeletal phase. التلاتة مع بعض بيدّوا صورة عن الـperfusion والـsoft tissue والعظم.",
     "captionEn": "A conventional bone scan can include a three-phase study: the flow phase, the blood-pool phase, and the delayed skeletal phase. Together they give information about perfusion, soft tissue and bone.",
     "durAr": 12.6,
     "durEn": 12.1,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/nm-L1/page-16.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-16-en.mp3",
     "titleEn": "Purpose of the three phases",
     "captionAr": "الـthree-phase scintigraphy مصممة تفصل بين الـvascular perfusion والـsoft-tissue blood-pool activity والـdelayed skeletal uptake. وبالنسبة للفني، دقة التوقيت وثبات هندسة التصوير (acquisition geometry) مهمين جدًا لأن التفسير بيعتمد على مقارنة التلات phases ببعض.",
     "captionEn": "Three-phase bone scintigraphy is designed to separate vascular perfusion, soft-tissue blood-pool activity and delayed skeletal uptake. For the technologist, accurate timing and consistent acquisition geometry are critical because interpretation depends on comparing the three phases.",
     "durAr": 15.6,
     "durEn": 16.0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/nm-L1/page-17.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-17-en.mp3",
     "titleEn": "Phase I — flow / perfusion",
     "captionAr": "الـflow phase بتقيّم الـarterial blood flow والـregional vascularity لحظة الحقن، وبتفيد بالأخص في: osteomyelitis، cellulitis، acute inflammation، fracture، complex regional pain syndrome، الأورام الـhypervascular، ومضاعفات الـprosthetic joint. والمريض بيتحط بحيث الجزء المطلوب يبقى في مجال الكاميرا وقت الحقن. والـflow phase كلها حوالي ٣٠ ثانية (frame كل ٢–٣ ثواني)، فالكاميرا لازم تبقى شغالة مع الحقن بالظبط وإلا الـphase تفوت.",
     "captionEn": "The flow phase evaluates arterial blood flow and regional vascularity at the moment of tracer injection. It is particularly important in osteomyelitis, cellulitis, acute inflammation, fracture, complex regional pain syndrome, hypervascular tumours and prosthetic-joint complications. The patient is positioned so that the region of interest is in the camera field at the time of injection. The whole flow phase lasts about 30 seconds, with a frame every 2 to 3 seconds, so the camera has to run from the moment of injection or the phase is missed.",
     "durAr": 28.6,
     "durEn": 31.6,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/nm-L1/page-18.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-18-en.mp3",
     "titleEn": "Flow phase — projections",
     "captionAr": "اختيار الـprojection في الـflow phase بيعتمد على المنطقة: القدم والكاحل posterior أو plantar/dorsal حسب الـindication، والركبة anterior، والورك anterior، واليد والرسغ anterior/posterior أو palmar/dorsal. القاعدة إنك تختار الـview اللي بيبيّن المنطقة اللي بندور عليها وهي أقرب للكاميرا.",
     "captionEn": "The projection in the flow phase depends on the region: foot and ankle posterior or plantar/dorsal depending on the indication, knee anterior, hip anterior, and hand and wrist an appropriate anterior or posterior, palmar or dorsal view. The rule is to choose the view that shows the region of interest closest to the camera.",
     "durAr": 21.8,
     "durEn": 20.0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/nm-L1/page-19.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-19-en.mp3",
     "titleEn": "Phase II — blood pool",
     "captionAr": "الـblood-pool phase بتتعمل بعد الـflow acquisition على طول، وعادة في خلال دقايق قليلة من الحقن، وبتمثل الـtracer الموجود في الأوعية والـcapillary/interstitial space والأنسجة الـhyperemic، فبتدي معلومة عن الـsoft-tissue vascularity والـhyperemia، وبتتصور static planar images. والتوقيت العملي ٥–١٠ دقايق بعد الحقن، لأن بعد كده الـbone uptake بيبدأ والـphase ما بتبقاش soft tissue.",
     "captionEn": "The blood-pool phase is obtained immediately after the flow acquisition, generally within several minutes of injection. It represents tracer within blood vessels, the capillary and interstitial space and hyperaemic soft tissues, so it gives information about soft-tissue vascularity and hyperaemia, and it is acquired as static planar images. In practice it is taken 5 to 10 minutes after injection, because later the bone uptake starts and the phase is no longer soft tissue.",
     "durAr": 25.3,
     "durEn": 30.2,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/nm-L1/page-20.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-20-en.mp3",
     "titleEn": "Projections and comparable positioning",
     "captionAr": "الـprojections الشائعة: anterior وposterior وlateral وoblique، والـviews بالظبط بتعتمد على المنطقة التشريحية. وأهم سبب لاستخدام نفس الوضع في التلات phases إن الصور تبقى spatially comparable، فتعرف تحدد إذا كان الشاذ vascular ثم soft tissue ثم bone، بدل ما يبان في مكان مختلف بسبب إعادة تنويم المريض.",
     "captionEn": "Common projections are anterior, posterior, lateral and oblique, and the exact views depend on the anatomical region. The main reason for using the same positioning is that the flow, blood-pool and delayed images should be spatially comparable, so you can tell whether an abnormality is vascular, then soft tissue, then bone, rather than appearing in a different place because the patient was repositioned.",
     "durAr": 20.1,
     "durEn": 22.5,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/nm-L1/page-21.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-21-en.mp3",
     "titleEn": "Flow and blood-pool images",
     "captionAr": "السلايد دي صور للـflow phase والـblood-pool phase جنب بعض، وبتوضح إزاي الـhyperaemia في الأنسجة الطرية بتبان في الصورتين الأولانيين وبعدين الـbone uptake بيبان في الصورة المتأخرة. المقارنة دي هي أساس التفسير.",
     "captionEn": "This slide shows the flow and blood-pool images side by side, illustrating how soft-tissue hyperaemia appears in the first two phases and the bone uptake appears in the delayed image. That comparison is the basis of interpretation.",
     "durAr": 15.4,
     "durEn": 13.7,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/nm-L1/page-22.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-22-en.mp3",
     "titleEn": "Phase III — delayed skeletal phase",
     "captionAr": "الـdelayed phase بتقيّم bone tracer uptake، وبتتعمل عادة بعد حوالي ٢–٤ ساعات من الحقن. والتوقيت بالظبط بيعتمد على الـradiopharmaceutical والـclinical indication وبروتوكول القسم وclearance المريض والحاجة لـSPECT/SPECT-CT.",
     "captionEn": "The delayed phase evaluates bone tracer uptake and is usually performed about 2 to 4 hours after injection. The exact timing depends on the radiopharmaceutical, the clinical indication, the departmental protocol, patient clearance, and the need for SPECT or SPECT-CT.",
     "durAr": 16.2,
     "durEn": 15.7,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/nm-L1/page-23.jpg",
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
     "q": "Which of the following is one of the stated learning objectives of this lecture?",
     "opts": [
      "Perform the three phases of bone scintigraphy",
      "Interpret every bone scan independently",
      "Report CT images",
      "Prescribe chemotherapy"
     ],
     "a": 0,
     "ex": "The objectives list performing the three phases of bone scintigraphy.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "The process of skeletal change throughout life is known as:",
     "opts": [
      "Bone remodelling",
      "Ossification",
      "Calcification",
      "Sclerosis"
     ],
     "a": 0,
     "ex": "The slide names it bone remodelling.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Which phase lies between bone resorption and bone formation?",
     "opts": [
      "The reversal phase",
      "The resting phase",
      "The flow phase",
      "The delayed phase"
     ],
     "a": 0,
     "ex": "The slide describes the reversal (reserval) phase between resorption and formation.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "The principal gamma energy of technetium-99m is:",
     "opts": [
      "140 keV",
      "511 keV",
      "364 keV",
      "245 keV"
     ],
     "a": 0,
     "ex": "The slide states 140 keV for 99mTc.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Which bone cell is a phagocytic multinucleated cell responsible for bone resorption?",
     "opts": [
      "Osteoclast",
      "Osteoblast",
      "Osteocyte",
      "Bone lining cell"
     ],
     "a": 0,
     "ex": "The figure labels the osteoclast as a phagocytic multinucleated cell with the function of bone resorption.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Radiopharmaceuticals based on 99mTc account for about what percentage of nuclear medicine diagnostics?",
     "opts": [
      "85%",
      "50%",
      "25%",
      "10%"
     ],
     "a": 0,
     "ex": "The slide states about 85% of all nuclear medicine diagnostics.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "The half-life of 99Mo in the generator is:",
     "opts": [
      "65.94 hours",
      "6.01 hours",
      "2.77 days",
      "2.1 x 10^5 years"
     ],
     "a": 0,
     "ex": "The figure gives 65.94 hours for 99Mo and 6.01 hours for 99mTc.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Why are accurate timing and consistent acquisition geometry critical in a three-phase bone scan?",
     "opts": [
      "Because interpretation depends on comparing the three phases",
      "Because the camera is slow",
      "Because the tracer decays quickly",
      "Because the patient must fast"
     ],
     "a": 0,
     "ex": "The slide states that interpretation depends on comparing the three phases.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Which projection is used for the knee in the flow phase?",
     "opts": [
      "Anterior",
      "Posterior",
      "Lateral",
      "Oblique"
     ],
     "a": 0,
     "ex": "The slide lists knee as anterior.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Why should the same positioning be used for all three phases?",
     "opts": [
      "So the images are spatially comparable",
      "To reduce radiation dose",
      "To shorten the injection",
      "To avoid fasting"
     ],
     "a": 0,
     "ex": "The slide states the images should be spatially comparable.",
     "tag": "Bone scintigraphy"
    }
   ],
   "partLecture": 1,
   "part": null,
   "label": "01",
   "kickerEn": "Lecture 1",
   "kickerAr": "المحاضرة 1"
  },
  {
   "n": 2,
   "status": "ready",
   "titleAr": "سينتيجرافي العظم — الجزء الثاني",
   "titleEn": "Bone scintigraphy — part 2",
   "source": "2.Bone scitigraphy part 2.pdf",
   "rangeAr": "٢٤ سلايد",
   "rangeEn": "24 slides",
   "summaryAr": "الجزء العملي: تحضير المريض، والـspot views، والـSPECT والـSPECT/CT ومزاياه، والشكل الطبيعي في كل منطقة من الرأس لل limbs والـpaediatric epiphyses، والـindications الأونكولوجية وغير الأونكولوجية، والفرق بين الـosteoblastic والـosteolytic metastases.",
   "summaryEn": "The practical part: patient preparation, spot views, SPECT and SPECT/CT and their advantages, normal appearances region by region from the head to the limbs and paediatric epiphyses, oncologic and non-oncologic indications, and the difference between osteoblastic and osteolytic metastases.",
   "objectivesAr": [
    "يشرح تحضير المريض قبل التصوير المتأخر.",
    "يفرّق بين الـspot views والـSPECT والـSPECT/CT.",
    "يوصف الشكل الطبيعي في كل منطقة.",
    "يعدّد الـindications الأونكولوجية وغير الأونكولوجية.",
    "يفرّق بين الـosteoblastic والـosteolytic metastases."
   ],
   "objectivesEn": [
    "Explain patient preparation before delayed imaging.",
    "Differentiate spot views, SPECT and SPECT/CT.",
    "Describe the normal appearance in each region.",
    "List oncologic and non-oncologic indications.",
    "Differentiate osteoblastic and osteolytic metastases."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-L2/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Bone scintigraphy — lecture 2",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-L2/page-02.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-02-en.mp3",
     "titleEn": "Learning objectives",
     "captionAr": "نفس أهداف المحاضرة الأولى: مبدأ الـbone scintigraphy، والـradiopharmaceuticals، والتحضير والحقن الآمن، والتلات phases، وتحضير المريض وبروتوكولات التصوير، والتوزيع الطبيعي في الهيكل العظمي. والمحاضرة دي بتركّز على التحضير والـprotocol والشكل الطبيعي والـindications.",
     "captionEn": "The same objectives as the first lecture: the principle of bone scintigraphy, the radiopharmaceuticals, safe preparation and administration, the three phases, patient preparation and imaging protocols, and normal skeletal distribution. This lecture concentrates on preparation, protocol, normal appearances and indications.",
     "durAr": 18.4,
     "durEn": 20.6,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-L2/page-03.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-03-en.mp3",
     "titleEn": "Patient preparation before delayed imaging",
     "captionAr": "خلال فترة الـuptake (بين الحقن والتصوير): نشجّع الـhydration والمريض يشرب سوائل إلا لو فيه مانع طبي، ونشجّعه على الـfrequent voiding ويتبوّل قبل التصوير على طول. ده بيقلل جرعة الإشعاع على المثانة، وبيقلل الـbackground activity، وبيحسّن جودة صور الحوض. والتصوير المتأخر بيبقى whole-body acquisition. والكمية للبالغ العادي ١.٥–٢ لتر مية، وتقل في الـheart failure والـrenal failure بمشورة الدكتور، واللي مش قادر يشرب بياخد IV fluids أو catheter.",
     "captionEn": "During the uptake period the patient is encouraged to keep hydrated and drink fluids unless medically contraindicated, and to void frequently, emptying the bladder immediately before imaging. This reduces the radiation dose to the urinary bladder, reduces background activity, and improves pelvic image quality. Delayed imaging is a whole-body acquisition. For a normal adult the amount is 1.5 to 2 litres of water; it is reduced in heart failure and renal failure on medical advice, and a patient who cannot drink gets intravenous fluids or a catheter.",
     "durAr": 32.0,
     "durEn": 31.9,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-L2/page-04.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-04-en.mp3",
     "titleEn": "Spot views",
     "captionAr": "بنضيف صور static إضافية لما الشاذ يكون: poorly characterized في الـwhole-body، أو صغير جدًا، أو في منطقة تشريحية معقدة ومشكوك في كسر أو التهاب فيها. والـviews الممكنة: anterior وposterior وlateral وoblique. مثال: ليزيون مشكوك فيها في ضلع في الـwhole-body ممكن تحتاج views مخصوصة.",
     "captionEn": "Additional static images are obtained when an abnormality is poorly characterised on whole-body imaging, very small, or located in a complex anatomical region suspected of fracture or infection. Possible views include anterior, posterior, lateral and oblique. For example, a suspicious rib lesion on whole-body imaging may need dedicated views.",
     "durAr": 20.9,
     "durEn": 21.8,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-L2/page-05.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-05-en.mp3",
     "titleEn": "SPECT and SPECT-CT",
     "captionAr": "الـSPECT أو SPECT/CT ممكن يتعملوا في الـdelayed phase، وده مهم جدًا لما الـplanar imaging يبان فيه ليزيون equivocal. مزايا الـSPECT: tomographic localization، وcontrast أحسن، وlesion conspicuity أفضل، وفصل التركيبات المتراكبة عن بعضها.",
     "captionEn": "SPECT or SPECT/CT can be performed during the delayed phase, and this is particularly valuable when planar imaging demonstrates an equivocal lesion. The advantages of SPECT are tomographic localisation, improved contrast, better lesion conspicuity, and separation of overlapping structures.",
     "durAr": 16.8,
     "durEn": 16.8,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-L2/page-06.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-06-en.mp3",
     "titleEn": "Case — planar, SPECT and SPECT/CT",
     "captionAr": "الحالة على السلايد: صور planar whole-body (A وB) بتبيّن bone metastasis في الـsternum وL2 وL3 والـilium الشمال، والـSPECT/CT (C وD) حدد مكان الـmetastasis بدقة، ولقى كمان liver metastasis غير متوقعة (E) من lung cancer متزامن مش معروف قبل كده. ده يوضح قيمة الـSPECT/CT في اكتشاف حاجات مش باينة على الـplanar.",
     "captionEn": "The case on this slide: planar whole-body images (A and B) show bone metastases in the sternum, L2, L3 and the left ilium; SPECT/CT (C and D) localises the bone metastasis, and finds an unsuspected liver metastasis (E) from a previously unknown synchronous lung cancer. This shows the value of SPECT/CT for findings invisible on planar images.",
     "durAr": 24.2,
     "durEn": 25.7,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-L2/page-07.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-07-en.mp3",
     "titleEn": "SPECT/CT advantages",
     "captionAr": "الـSPECT/CT بيجمع المعلومة الوظيفية من الـSPECT مع المعلومة التشريحية من الـCT، وده مفيد بالأخص في: العمود الفقري، والحوض، والـsternum، والأضلاع، والـsacroiliac joints، والمفاصل المعقدة، والأناتومي بعد العمليات، والمفاصل الصناعية.",
     "captionEn": "SPECT/CT combines the functional information from SPECT with the anatomical information from CT. This is especially useful in the spine, pelvis, sternum, ribs, sacroiliac joints, complex joints, postoperative anatomy and prosthetic joints.",
     "durAr": 17.7,
     "durEn": 16.9,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-L2/page-08.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-08-en.mp3",
     "titleEn": "The three-phase examination in practice",
     "captionAr": "الـthree-phase examination بيدي معلومة إضافية مهمة: dynamic flow study للمنطقة بصور متتالية سريعة كل ٢–٣ ثواني لمدة ٣٠ ثانية، وبعدها blood pool image عند دقيقة واحدة لما الـradiopharmaceutical يبقى أساسًا في الـvascular compartment، وبعدها delayed static images بعد ٢–٤ ساعات (ونادرًا ٢٤ ساعة).",
     "captionEn": "A three-phase examination provides valuable additional information: a dynamic flow study of the area with rapid sequential images every 2 to 3 seconds for 30 seconds, followed by a blood-pool image at 1 minute while the radiopharmaceutical is still predominantly within the vascular compartment, and then delayed static images at 2 to 4 hours, and rarely at 24 hours.",
     "durAr": 22.9,
     "durEn": 21.2,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-L2/page-09.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Normal appearances",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 10,
     "img": "Assets/nm-L2/page-10.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-10-en.mp3",
     "titleEn": "Normal appearances — symmetry",
     "captionAr": "أهم ميزة واحدة في الـscintigram الطبيعي هي الـsymmetry حول الـmidline في المستوى الـsagittal، يعني النصين يمين وشمال صور متطابقة تقريبًا. والـcount rate بيكون أعلى في الأجزاء اللي بتتعرض لأكبر stress وبالتالي أسرع turnover، زي الـsacroiliac joints.",
     "captionEn": "The most important single feature in a normal skeletal scintigram is symmetry about the midline in the sagittal plane: the left and right halves are virtually mirror images. The count rate is greatest in the parts of the skeleton subjected to the greatest stress and therefore the fastest turnover, for example the sacroiliac joints.",
     "durAr": 16.3,
     "durEn": 18.5,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-L2/page-11.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-11-en.mp3",
     "titleEn": "Normal appearances — head",
     "captionAr": "الـcount rate من الجمجمة منخفض نسبيًا، وممكن يبان اختلاف في الـuptake جوه الجمجمة خصوصًا عند خطوط الـsutures. وفي الـanterior projection بيبان الـorbits وعظام الوش بوضوح، والـcount rate أعلى من عظام الوش خصوصًا الـmaxilla والـethmoids، لأن مضغ الأكل بيعمل stress في المناطق دي.",
     "captionEn": "The count rate detected from the skull is comparatively low, and variations in uptake within the skull may be seen, especially in relation to suture lines. In the anterior projection the orbits and facial bones are clearly visualised, with a higher count rate from the facial bones, especially the maxilla and ethmoids, where the stresses of mastication are transmitted.",
     "durAr": 18.1,
     "durEn": 20.8,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-L2/page-12.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-12-en.mp3",
     "titleEn": "Normal appearances — the paediatric skull suture",
     "captionAr": "في الأطفال الكبار والمراهقين ممكن يحصل لبس لو مش عارفين إن فيه suture مهم ونشط جدًا بين الـsphenoid والـbasiocciput. وده طبيعي وماينفعش يتفسّر غلط على إنه sphenoidal sinusitis أو باثولوجي في منطقة الـclivus. والصورة lateral لجمجمة طفل ٧ سنين بتبيّن الـuptake العالي في المنطقة دي.",
     "captionEn": "In older children and adolescents difficulty may arise if it is not appreciated that there is an important and very active suture between the sphenoid and the basiocciput. This is a normal feature and must not be confused with sphenoidal sinusitis or pathology in the region of the clivus. The lateral projection of a 7-year-old skull shows the high uptake in this region.",
     "durAr": 18.6,
     "durEn": 21.3,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-L2/page-13.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-13-en.mp3",
     "titleEn": "Normal appearances — dentition",
     "captionAr": "أثناء eruption الأسنان ممكن الـuptake في الـmaxilla والـmandible يبقى غير متساوي (uneven)، وده طبيعي في الأطفال. والصورة lateral لجمجمة طفل ١٠ سنين بتبيّن السوتشر بين الـsphenoid والـbasiocciput نشطة أكتر، وعدم تماثل أكبر في الـmaxilla بسبب eruption الأسنان.",
     "captionEn": "During the eruption of dentition, uptake in the maxilla and mandible may be uneven, which is normal in children. The lateral skull of a 10-year-old shows the suture between the sphenoid and basiocciput much more active, and much more asymmetry in the maxilla because of the eruption of various teeth.",
     "durAr": 17.3,
     "durEn": 17.0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-L2/page-14.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-14-en.mp3",
     "titleEn": "Normal appearances — neck",
     "captionAr": "الـspinous process بتاع الـvertebra prominens (C-7) عادة بيبان ومتميز وممكن يكون الـcount rate بتاعه أعلى من العظام اللي جنبه. والـuptake في الرقبة في غياب الـfree pertechnetate عادة بيكون في الـthyroid cartilage (اللي مش لازم تكون متكلسة على الأشعة) أو الـhyoid، مش في الغدة الدرقية.",
     "captionEn": "The spinous process of the vertebra prominens, C7, is usually visible and distinct and may have a higher count rate than adjacent bones. Uptake in the neck in the absence of free pertechnetate is usually in the thyroid cartilage, which is not necessarily calcified radiologically, or the hyoid, rather than in the thyroid gland.",
     "durAr": 19.6,
     "durEn": 19.6,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-L2/page-15.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-15-en.mp3",
     "titleEn": "Normal appearances — thorax, sternum",
     "captionAr": "في الـanterior projection للصدر الـsternum بيبان بوضوح وخصوصًا في كبار السن، والـthyroid cartilage ممكن تبان فوقه. والـsternomanubrial joint غالبًا نشط نسبيًا خصوصًا في كبار السن، وفي بعض الأفراد بيبان uptake عالي في الـsternoclavicular joints.",
     "captionEn": "In the anterior projection of the thorax the sternum is clearly seen, particularly in older subjects, and the thyroid cartilage may be identified above it. The sternomanubrial joint is often relatively active, particularly in older subjects, and in occasional individuals there is high tracer uptake at the sternoclavicular joints.",
     "durAr": 15.5,
     "durEn": 20.4,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/nm-L2/page-16.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-16-en.mp3",
     "titleEn": "Normal appearances — thorax, ribs and scapulae",
     "captionAr": "الـclavicles مش بتبان كويس، لكن الـacromioclavicular joints غالبًا بتبيّن uptake عالي نسبيًا ومتماثل. والـcalcified costal cartilages بتبان كتير في كبار السن، وكل الأضلاع لازم تبان في الـposterior projection، والـscapulae بتبان كويس والـuptake فيها مركز أساسًا عند الـangles حيث stress العضلات.",
     "captionEn": "The clavicles are not well seen, but the acromioclavicular joints often show relatively high, usually symmetrical uptake. Calcified costal cartilages are often visualised in older subjects, all the ribs should be visible in the posterior projection, and the scapulae are well seen with uptake concentrated at the angles where muscle stress is greatest.",
     "durAr": 18.6,
     "durEn": 21.1,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/nm-L2/page-17.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-17-en.mp3",
     "titleEn": "Normal appearances — spine",
     "captionAr": "الفقرات الصدرية العليا مش بتتميز كل واحدة لوحدها، لكن المفروض مفيش صعوبة في رؤية الـdisc spaces بين الفقرات السفلية. وفي الشخص الطبيعي الـpedicles والـspinous processes في الفقرات الصدرية السفلية والقطنية بتبان بوضوح، والـlumbar lordosis الطبيعية بتخلي الفقرات القطنية السفلية باينة أكتر في الـanterior views.",
     "captionEn": "The upper thoracic vertebrae cannot be individually identified, but there should be no difficulty in visualising the disc spaces between the lower ones. In the normal subject the lower thoracic and lumbar pedicles and spinous processes are readily identified, and the normal lumbar lordosis often makes the lower lumbar vertebrae appear prominent on anterior views.",
     "durAr": 20.0,
     "durEn": 22.6,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/nm-L2/page-18.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-18-en.mp3",
     "titleEn": "Normal appearances — pelvis",
     "captionAr": "غالبًا فيه activity متبقية في المثانة، ومكانها وشكلها الظاهر بيختلف بين الـanterior والـposterior projections، وممكن يتغير بين الاستلقاء على الظهر أو البطن أو الوقوف. وعشان كده الـsymphysis والمناطق المجاورة من الـpubis والـischium غالبًا بتبقى محجوبة.",
     "captionEn": "There is often some residual activity in the bladder, whose apparent position and shape differ in the anterior and posterior projections and may also change between supine, prone and erect. The symphysis and the adjacent parts of the pubis and ischium are consequently often obscured.",
     "durAr": 17.0,
     "durEn": 16.7,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/nm-L2/page-19.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-19-en.mp3",
     "titleEn": "Normal appearances — limbs",
     "captionAr": "الـfemoral heads الطبيعية بتبان بشكل خافت في الكبار، لكن منطقة الـgreater trochanter والـintertrochanteric ridge عادة بتتميز، وفي الأطفال الـepiphysis بتاعة الـgreater trochanter وبتاعة راس الفخذ بتبان بوضوح. أما shafts العظام الطويلة فتقريبًا مش بتبان عند intensity settings المناسبة للـdiagnosis.",
     "captionEn": "Normal femoral heads are seen only faintly in the adult, although the region of the greater trochanter and the intertrochanteric ridge can usually be identified; in children the epiphysis for the greater trochanter and for the head of the femur are readily visible. The shafts of the long bones are virtually invisible at intensity settings suitable for diagnosis.",
     "durAr": 20.8,
     "durEn": 20.5,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/nm-L2/page-20.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-20-en.mp3",
     "titleEn": "Normal appearances — paediatric epiphyses",
     "captionAr": "في الطفولة النمو بيحصل أساسًا في الـepiphyses اللي جنب الركبة وبعيد عن الكوع. ونشاط الـepiphyses بيتغير كتير مع العمر، والعمر اللي بتلتحم فيه الـepiphyses على الأشعة موثّق، ومعظم الـepiphyses بتبان نشطة أكتر شوية قبل الالتحام.",
     "captionEn": "In childhood growth occurs principally in the epiphyses adjacent to the knee and away from the elbows. The activity of the epiphyses varies considerably with age; the age at which epiphyses fuse radiographically is well documented, and most epiphyses appear to become more active shortly before fusion.",
     "durAr": 15.6,
     "durEn": 18.2,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/nm-L2/page-21.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-21-en.mp3",
     "titleEn": "Indications — oncology",
     "captionAr": "الـindications الأونكولوجية: اكتشاف skeletal metastases، وتقييم شك في إصابة العظم، وتقييم response للعلاج في حالات مختارة. والأورام الأولية الشائعة اللي بتعمل bone metastases: breast وprostate وlung وrenal وthyroid.",
     "captionEn": "The oncological indications: detection of skeletal metastases, assessment of suspected bone involvement, and evaluation of treatment response in selected circumstances. Common primary tumours associated with bone metastases are breast, prostate, lung, renal and thyroid cancer.",
     "durAr": 18.0,
     "durEn": 19.8,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/nm-L2/page-22.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-22-en.mp3",
     "titleEn": "Non-oncologic indications",
     "captionAr": "الـindications غير الأونكولوجية: occult fractures، وstress fractures، وosteomyelitis، ومضاعفات المفاصل الصناعية، والـavascular necrosis، والـPaget disease، والـarthropathies، وإصابات الرياضة، وألم العظم غير المفسّر. وعلى السلايد صورة bone scan بتوضح uptake في الجمجمة والفقرات والحوض suggestive لـPaget disease، وعلامة الـMickey Mouse sign في الـPaget.",
     "captionEn": "The non-oncologic indications: occult fractures, stress fractures, osteomyelitis, prosthetic joint complications, avascular necrosis, Paget disease, arthropathies, sports injuries and unexplained bone pain. The slide shows a baseline bone scan with uptake in the skull, vertebrae and pelvis suggestive of Paget disease, and the Mickey Mouse sign of Paget disease.",
     "durAr": 25.0,
     "durEn": 26.2,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/nm-L2/page-23.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-23-en.mp3",
     "titleEn": "Osteoblastic and osteolytic metastases",
     "captionAr": "الـosteoblastic metastases عادة بتعمل زيادة في الـuptake (hot lesion)، وبتتربط كلاسيكيًا بـprostate carcinoma وبعض حالات breast cancer والأورام الـneuroendocrine. أما الـosteolytic lesions فممكن تبان بـnormal uptake أو reduced uptake أو mild uptake، أو increased لو فيه مكوّن osteoblastic تفاعلي. وعشان كده: الـbone scan السلبي ما يستبعدش كل الـbone metastases.",
     "captionEn": "Osteoblastic metastases usually produce increased tracer uptake, a hot lesion, and are classically associated with prostate carcinoma, some breast cancers and neuroendocrine tumours. Osteolytic lesions may show normal uptake, reduced uptake or mild uptake, or increased uptake if there is a reactive osteoblastic component. Therefore a negative bone scan does not exclude all bone metastases.",
     "durAr": 24.6,
     "durEn": 24.6,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/nm-L2/page-24.jpg",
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
     "q": "Which item is listed among the learning objectives of this lecture?",
     "opts": [
      "Recognise normal skeletal distribution",
      "Interpret MRI",
      "Perform CT angiography",
      "Read plain radiographs"
     ],
     "a": 0,
     "ex": "The objectives include recognising the normal skeletal distribution.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Spot views are added when an abnormality is:",
     "opts": [
      "Very small or in a complex anatomical region",
      "Always in the skull",
      "Only in the pelvis",
      "Symptomatic and large"
     ],
     "a": 0,
     "ex": "The slide lists poorly characterised, very small, or in a complex region suspected of fracture or infection.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "In this case, what did SPECT/CT show that planar imaging did not?",
     "opts": [
      "An unsuspected liver metastasis",
      "A fractured rib",
      "A prosthetic joint",
      "Renal obstruction"
     ],
     "a": 0,
     "ex": "The slide states SPECT/CT found unsuspected liver metastasis from an unknown lung cancer.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "In a three-phase study, the flow images are acquired every:",
     "opts": [
      "2-3 seconds for 30 seconds",
      "1 minute for 5 minutes",
      "10 seconds for 2 minutes",
      "5 minutes for 30 minutes"
     ],
     "a": 0,
     "ex": "The slide states rapid sequential images every 2-3 s for 30 s.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Which facial bones show a higher count rate on the anterior projection?",
     "opts": [
      "Maxilla and ethmoids",
      "Mandible only",
      "Nasal bone only",
      "Zygoma only"
     ],
     "a": 0,
     "ex": "The slide states the maxilla and ethmoids, where stresses from mastication are transmitted.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Uneven uptake in the maxilla and mandible in a child is usually due to:",
     "opts": [
      "Eruption of dentition",
      "Osteomyelitis",
      "Metastasis",
      "Paget disease"
     ],
     "a": 0,
     "ex": "The slide attributes uneven maxillary and mandibular uptake to the eruption of dentition.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Which joint is often relatively active on the anterior thoracic projection, especially in older subjects?",
     "opts": [
      "The sternomanubrial joint",
      "The hip joint",
      "The ankle joint",
      "The elbow joint"
     ],
     "a": 0,
     "ex": "The slide states the sternomanubrial joint is often relatively active in older subjects.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Which vertebrae cannot be individually identified on a normal bone scan?",
     "opts": [
      "The upper thoracic vertebrae",
      "The lumbar vertebrae",
      "The lower thoracic vertebrae",
      "The sacrum"
     ],
     "a": 0,
     "ex": "The slide states the upper thoracic vertebrae cannot be individually identified.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "In the adult, the normal femoral heads are seen:",
     "opts": [
      "Only faintly",
      "Very intensely",
      "Not at all",
      "Only on SPECT"
     ],
     "a": 0,
     "ex": "The slide states they are seen only faintly in the adult.",
     "tag": "Bone scintigraphy"
    },
    {
     "q": "Which primary tumour is classically associated with bone metastases and listed on this slide?",
     "opts": [
      "Prostate cancer",
      "Colon cancer",
      "Pancreatic cancer",
      "Ovarian cancer"
     ],
     "a": 0,
     "ex": "The slide lists breast, prostate, lung, renal and thyroid cancer.",
     "tag": "Bone scintigraphy"
    }
   ],
   "partLecture": 2,
   "part": null,
   "label": "02",
   "kickerEn": "Lecture 2",
   "kickerAr": "المحاضرة 2"
  },
  {
   "n": 3,
   "status": "ready",
   "titleAr": "سينتيجرافي الغدة الدرقية — الجزء الأول",
   "titleEn": "Thyroid scintigraphy — part 1",
   "source": "3. Thyroid scan part 1.pdf",
   "rangeAr": "٢٣ سلايد",
   "rangeEn": "23 slides",
   "summaryAr": "الغدة الدرقية ووظيفتها، والـiodide uptake عن طريق الـNIS، والـthyroid function tests والـT4 كـpro-hormone، وخطوات تصنيع الهرمون، وإيه اللي بيبينه الـthyroid scintigraphy، والـradiopharmaceuticals: الـ99mTc-pertechnetate والـI-123 والـI-131 ومقارنتهم.",
   "summaryEn": "The thyroid gland and its function, iodide uptake through NIS, thyroid function tests and T4 as a pro-hormone, the steps of hormone synthesis, what thyroid scintigraphy shows, and the radiopharmaceuticals 99mTc-pertechnetate, I-123 and I-131 with their comparison.",
   "objectivesAr": [
    "يشرح وظيفة الغدة الدرقية والـiodide uptake.",
    "يذكر الـthyroid function tests والـT4.",
    "يوصف خطوات تصنيع الهرمون.",
    "يشرح إيه اللي بيبينه الـscintigraphy.",
    "يقارن الـpertechnetate والـI-123 والـI-131."
   ],
   "objectivesEn": [
    "Explain thyroid function and iodide uptake.",
    "State the thyroid function tests and T4.",
    "Describe the steps of hormone synthesis.",
    "Explain what scintigraphy shows.",
    "Compare pertechnetate, I-123 and I-131."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-L3/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thyroid scintigraphy — lecture 3",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-L3/page-02.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-02-en.mp3",
     "titleEn": "Learning objectives",
     "captionAr": "أهداف المحاضرة: شرح الأساس الفسيولوجي لالتقاط الـradionuclide في الغدة الدرقية، ووصف الخواص الفيزيائية والبيولوجية لـ99mTc-pertechnetate و123I-sodium iodide و131I-sodium iodide، والتفريق بين الـthyroid trapping والـiodine organification، وتحديد الـindications الإكلينيكية المناسبة.",
     "captionEn": "The objectives: explain the physiological basis of thyroid radionuclide uptake, describe the physical and biological properties of 99mTc-pertechnetate, 123I-sodium iodide and 131I-sodium iodide, explain the difference between thyroid trapping and iodine organification, and identify appropriate clinical indications.",
     "durAr": 24.4,
     "durEn": 22.1,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-L3/page-03.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-03-en.mp3",
     "titleEn": "The thyroid gland",
     "captionAr": "الغدة الدرقية موجودة قدام الرقبة تحت الـthyroid cartilage، ووزنها في الكبار الأصحاء من ١٥ لـ٣٠ جرام، وبتتكوّن من فصين متوصلين بـisthmus في النص، والـpyramidal lobe اللي بيطلع من الـisthmus أو من الجزء المجاور من أي فص لحد الـhyoid bone بيبان في ٢٠٪ من الحالات. وبتمتد من C5 لـT1، وكل فص حوالي ٥×٣×٢ سم، والـisthmus حوالي ١.٢ سم.",
     "captionEn": "The thyroid gland lies in front of the neck below the thyroid cartilage; its average weight in healthy adults is 15 to 30 g. It consists of two lobes connected by an isthmus in the middle, and the pyramidal lobe, which ascends from the isthmus or the adjacent part of either lobe up to the hyoid bone, can be seen in 20 percent of people. It extends from C5 to T1, each lobe measures about 5 by 3 by 2 cm, and the isthmus is about 1.2 cm.",
     "durAr": 25.7,
     "durEn": 27.8,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-L3/page-04.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-04-en.mp3",
     "titleEn": "Function of the thyroid",
     "captionAr": "الغدة الدرقية مسئولة عن إنتاج وإفراز الهرمونات الدرقية والحفاظ على توازن اليود في الجسم. وبتنتج أساسًا الهرمون غير النشط thyroxine (T4) والهرمون النشط triiodothyronine (T3) اللي بينظموا الـmetabolism. واضطراب الغدة بيحصل لما تفرز زيادة أو نقص.",
     "captionEn": "The thyroid is responsible for the production and secretion of thyroid hormones and for maintaining iodine homeostasis in the body. It produces mainly the inactive hormone thyroxine (T4) and the active hormone triiodothyronine (T3), which regulate metabolism. A thyroid disorder occurs when the gland hypersecretes or hyposecretes.",
     "durAr": 17.8,
     "durEn": 20.3,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-L3/page-05.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-05-en.mp3",
     "titleEn": "Physiology — iodide uptake through NIS",
     "captionAr": "اليوديد في الدم بيتنقل لجوه خلايا الـfollicular عن طريق الـSodium-Iodide Symporter (NIS) اللي موجود على الـbasolateral membrane. وبعد كده الـiodide بيدخل الخلية، ويتنقل ناحية الـcolloid، ويتأكسد، ويعمل organification، ويرتبط بالـthyroglobulin، ويتكوّن منه T3 وT4. السلسلة دي هي أساس أي تصوير باليود المشع.",
     "captionEn": "Iodide in the blood is transported into the thyroid follicular cells through the sodium-iodide symporter, NIS, which is located on the basolateral membrane. Iodide then enters the follicular cell, is transported toward the colloid, is oxidised, undergoes organification, binds to thyroglobulin, and T3 and T4 are synthesised. This chain is the basis of any radioiodine imaging.",
     "durAr": 24.3,
     "durEn": 23.7,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-L3/page-06.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-06-en.mp3",
     "titleEn": "Dietary iodine",
     "captionAr": "الصورة بتبيّن الأكلات الغنية باليود: الأسماك والمأكولات البحرية والأعشاب البحرية والبيض واللبن والبطاطس والفراولة والبقوليات والملح المعالج باليود. الـdietary iodine بيتّمتص أساسًا في صورة iodide (I⁻) للدورة الدموية، والغدة بتركّزه من الدم لأن تصنيع الهرمون محتاج يود.",
     "captionEn": "The picture shows iodine-rich foods: fish and seafood, seaweed, eggs, milk, potatoes, strawberries, pulses and iodised salt. Dietary iodine is absorbed mainly as iodide into the circulation, and the thyroid actively concentrates iodide from the blood because hormone synthesis requires iodine.",
     "durAr": 20.0,
     "durEn": 19.3,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-L3/page-07.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-07-en.mp3",
     "titleEn": "Thyroid function tests",
     "captionAr": "الجدول بيلخّص نتائج تحاليل الغدة: الطبيعي TSH من 0.45 لـ4.5 mIU/L والـfree T4 من 12 لـ30 pmol/L والـfree T3 2.7 pmol/L وأكتر. في الـhyperthyroidism الـTSH low والـT4 high والـT3 high، وفي الـsubclinical hyperthyroidism الـTSH low والباقي normal، وفي الـprimary hypothyroidism الـTSH high والـT4 low، وفي الـsecondary/tertiary الـTSH low أو normal والـT4 low، وفي الـsubclinical hypothyroidism الـTSH high والـT4 normal.",
     "captionEn": "The table summarises thyroid function results: normal TSH 0.45 to 4.5 mIU/L, free T4 12 to 30 pmol/L and free T3 2.7 pmol/L or more. In hyperthyroidism TSH is low with high T4 and T3; in subclinical hyperthyroidism TSH is low with normal T4 and T3; in primary hypothyroidism TSH is high with low T4; in secondary or tertiary hypothyroidism TSH is low or normal with low T4; and in subclinical hypothyroidism TSH is high with normal T4.",
     "durAr": 38.8,
     "durEn": 38.6,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-L3/page-08.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-08-en.mp3",
     "titleEn": "T4 — the pro-hormone",
     "captionAr": "الـT4 هو الـpro-hormone اللي بتنتجه الغدة، والغدة بتفرز منه ٨٠–١٠٠ ميكروجرام يوميًا، والـhalf-life في الدم من ٦ لـ٧ أيام، وعشان كده لو المريض فوّت جرعة الصبح يوم العملية الأثر بسيط. والـT4 بيتحول للـT3 النشط أو للـreverse T3 غير النشط، والـT3 بيتكوّن في الأنسجة خارج الغدة. والـT3 half-life بتاعه ٢٤–٣٠ ساعة، و٢٠٪ من الـT3 بيتصنع في الغدة مباشرة و٨٠٪ بييجي من تحويل الـT4 في الأنسجة.",
     "captionEn": "T4 is the pro-hormone product of the gland; the thyroid secretes 80 to 100 micrograms of T4 daily and its half-life in the circulation is 6 to 7 days, so missing a morning dose of replacement T4 on the morning of surgery has minimal impact. T4 is metabolised to biologically active T3 or inactive reverse T3, and T3 is formed by extrathyroidal conversion in the tissues. T3 has a half-life of 24 to 30 hours, and 20 percent of T3 is made directly in the gland while 80 percent comes from peripheral conversion of T4.",
     "durAr": 25.2,
     "durEn": 33.8,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-L3/page-09.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thyroid hormone synthesis",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 10,
     "img": "Assets/nm-L3/page-10.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-10-en.mp3",
     "titleEn": "Synthesis — trapping and organification",
     "captionAr": "الخطوة الأولى iodine trapping: اليود في الأكل بيتّمتص كـiodide في الدم، والغدة بتركّزه بنشاط من الدم لأن تصنيع الهرمون محتاج يود. والخطوة التانية organification: دي الخطوة البيوكيميائية الحرجة اللي فيها الـinorganic iodide بيتربط تساهميًا بالـtyrosine residues في الـthyroglobulin، والعملية دي بتحتاج الـTPO.",
     "captionEn": "Step one is iodine trapping: dietary iodine is absorbed mainly as iodide into the circulation and the thyroid actively concentrates iodide from the blood because hormone synthesis requires iodine. Step two is organification, the critical biochemical step in which inorganic iodide becomes covalently attached to tyrosine residues within thyroglobulin, a reaction that requires thyroid peroxidase.",
     "durAr": 20.4,
     "durEn": 26.2,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-L3/page-11.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-11-en.mp3",
     "titleEn": "Synthesis — coupling and release",
     "captionAr": "الخطوة التالتة coupling: ارتباط الـiodinated tyrosine residues، وفيه تفاعلين أساسيين: DIT + DIT بيعمل T4 (thyroxine / tetraiodothyronine)، وMIT + DIT بيعمل T3 (triiodothyronine). والخطوة الرابعة hormone release: الـT3 والـT4 بيتخزنوا في الـcolloid مرتبطين بالـthyroglobulin لحد ما الجسم يحتاجهم، والـTSH بيحفّز الـendocytosis وتكسير الـthyroglobulin وإطلاق الهرمون.",
     "captionEn": "Step three is coupling of iodinated tyrosine residues, with two major reactions: DIT plus DIT gives T4, thyroxine or tetraiodothyronine, and MIT plus DIT gives T3, triiodothyronine. Step four is hormone release: T3 and T4 are stored in the colloid bound to thyroglobulin until needed, and TSH stimulates endocytosis, thyroglobulin breakdown and hormone release.",
     "durAr": 32.0,
     "durEn": 28.7,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-L3/page-12.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-12-en.mp3",
     "titleEn": "Synthesis diagram",
     "captionAr": "الشكل بيلخّص الأربع خطوات: iodine trapping من الدم عن طريق NIS، وبعدها organification للـthyroglobulin بواسطة الـTPO، وبعدها coupling لتكوين T4 وT3 على الـTg المعالج باليود، وأخيرًا hormone release بالـendocytosis وتكسير الـlysosome وإطلاق T4 وT3 للدورة الدموية. السلسلة دي بتشرح ليه اليود المشع بيروح للغدة وليه الـ99mTc ما بيكملش لنهاية السلسلة.",
     "captionEn": "The diagram summarises the four steps: iodine trapping from the blood through NIS, organification of thyroglobulin by peroxidase, coupling to form T4 and T3 on iodinated thyroglobulin, and finally hormone release by endocytosis and lysosomal degradation into the circulation. This chain explains why radioiodine goes to the thyroid and why 99mTc-pertechnetate does not complete the pathway.",
     "durAr": 30.0,
     "durEn": 25.8,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-L3/page-13.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-13-en.mp3",
     "titleEn": "What thyroid scintigraphy shows",
     "captionAr": "الـthyroid scintigraphy فحص تصوير وظيفي في الطب النووي بيوضح توزيع الـradionuclide جوه نسيج الغدة. وبييدي معلومات عن: مكان الغدة، وحجمها، وشكلها، والتوزيع الوظيفي، والـfocal abnormalities، والـdiffuse abnormalities، والـectopic thyroid tissue، والـautonomous functioning.",
     "captionEn": "Thyroid scintigraphy is a functional nuclear medicine imaging study that demonstrates the distribution of radionuclide within thyroid tissue. It provides information about thyroid location, size, shape, functional distribution, focal abnormalities, diffuse abnormalities, ectopic thyroid tissue, and autonomous functioning.",
     "durAr": 20.0,
     "durEn": 21.0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-L3/page-14.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-14-en.mp3",
     "titleEn": "Why the thyroid can be imaged",
     "captionAr": "الغدة الدرقية ليها قدرة فريدة على تركيز اليوديد، واليود المشع بيتصرف فسيولوجيًا زي اليود المستقر، والـgamma camera بتكتشف الـphotons اللي بتطلع من الـradionuclide وتعمل خريطة وظيفية لنسيج الغدة. يعني الصورة انعكاس لتوزيع الوظيفة مش الشكل بس.",
     "captionEn": "The thyroid has a unique ability to concentrate iodide, so radioactive iodine behaves physiologically like stable iodide; the gamma camera detects the photons emitted from the radionuclide and creates a functional map of thyroid tissue. The image therefore reflects distribution of function, not just shape.",
     "durAr": 15.2,
     "durEn": 17.9,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-L3/page-15.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Main radiopharmaceuticals",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 16,
     "img": "Assets/nm-L3/page-16.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-16-en.mp3",
     "titleEn": "Example scans",
     "captionAr": "السلايد دي أمثلة: صور RAI-123 anterior وposterior بتبيّن uptake في الغدة وفي masses في البطن، وصور 131I whole body scan (A–C) وبدون star artifact (D) بعد أول جرعة من العلاج باليود المشع. الأمثلة دي بتوضح إن الفحص ممكن يكون تشخيصي (بالـ123I) أو علاجي/متابعة (بالـ131I).",
     "captionEn": "This slide gives examples: anterior and posterior RAI-123 images showing uptake by the thyroid and by abdominal masses, and 131I whole body scan images with and without star artifact after the first dose of radioactive iodine treatment. The examples show that imaging can be diagnostic, with I-123, or therapeutic and follow-up, with I-131.",
     "durAr": 23.2,
     "durEn": 24.7,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/nm-L3/page-17.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-17-en.mp3",
     "titleEn": "99mTc-pertechnetate — mechanism",
     "captionAr": "الـ99mTc-pertechnetate بيتحجز (trapped) لكن ما بيعملش organification. أما الـradioiodine فبيتحجز ويتنقل ويتعمل له organification ويتخزن. والفرق ده هو اللي بيفسّر بعض حالات الـdiscordant thyroid scans. والـ99mTcO₄⁻ بيتصرف كـanalogue لليوديد على مستوى الـNIS وبيتحجز بنشاط في خلايا الغدة.",
     "captionEn": "99mTc-pertechnetate is trapped but not organified, whereas radioiodine is trapped, transported, organified and retained. This difference explains some discordant thyroid scans. 99mTcO4- behaves as an iodide analogue at the level of the sodium-iodide symporter and is actively trapped by thyroid follicular cells.",
     "durAr": 23.1,
     "durEn": 22.9,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/nm-L3/page-18.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-18-en.mp3",
     "titleEn": "99mTc-pertechnetate — advantages",
     "captionAr": "مزايا الـ99mTc-pertechnetate: متوفر على نطاق واسع، ورخيص نسبيًا، وphysical half-life قصير، وخصائص ممتازة للـgamma camera لأن فوتون 140 keV مناسب جدًا للأجهزة التقليدية، وعبء إشعاعي أقل مقارنة بدراسات اليود التشخيصية، والفحص سريع.",
     "captionEn": "The advantages of 99mTc-pertechnetate: widely available, relatively inexpensive, short physical half-life, excellent gamma-camera characteristics because the 140 keV photon suits conventional cameras, lower radiation burden than diagnostic radioiodine studies, and a rapid examination.",
     "durAr": 20.1,
     "durEn": 22.1,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/nm-L3/page-19.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-19-en.mp3",
     "titleEn": "I-123 sodium iodide",
     "captionAr": "الـI-123 sodium iodide هو الـradioiodine المفضّل للتصوير لما يكون متاح: gamma energy ممتازة 159 keV، وتصرف فسيولوجي طبيعي لليود، وبيسمح بتقييم الـtrapping والـorganification مع بعض، وجودة تصوير كويسة، وعبء إشعاعي أقل من الـI-131 في التصوير التشخيصي.",
     "captionEn": "I-123 sodium iodide is generally the preferred radioiodine imaging agent when available: excellent gamma energy of 159 keV, physiological iodine handling, assessment of both trapping and organification, good quality thyroid imaging, and a lower radiation burden than I-131 for diagnostic imaging.",
     "durAr": 20.4,
     "durEn": 21.0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/nm-L3/page-20.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-20-en.mp3",
     "titleEn": "I-131",
     "captionAr": "الـI-131 بيطلع beta particles وgamma photons، والـgamma photon حوالي ٣٦٤ keV. وبسبب جرعته الإشعاعية العالية نسبيًا وخصائص تصويره الأقل ملاءمة، هو مش الـradionuclide المفضّل للتصوير التشخيصي الروتيني لما يكون الـI-123 أو الـ99mTc متاحين. وأهميته الكبرى في الـradioiodine therapy. والـhalf-life بتاعه ٨ أيام، والـbeta particles بتشيل ٨٠–٨٥٪ من الطاقة، وده سبب استخدامه في العلاج مش في التصوير التشخيصي.",
     "captionEn": "I-131 emits beta particles and gamma photons, the gamma photon being approximately 364 keV. Because of its relatively high radiation dose and less favourable imaging characteristics, it is generally not the preferred radionuclide for routine diagnostic thyroid scintigraphy when I-123 or 99mTc is available. Its major importance is in radioiodine therapy. Its half-life is 8 days and the beta particles carry 80 to 85 percent of the energy, which is why it is used for therapy rather than routine diagnostic imaging.",
     "durAr": 31.5,
     "durEn": 35.0,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/nm-L3/page-21.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-21-en.mp3",
     "titleEn": "99mTc-pertechnetate vs I-123",
     "captionAr": "الجدول بيقارن الاتنين: half-life حوالي ٦ ساعات للـ99mTc و١٣ ساعة للـ123I، والطاقة 140 keV مقابل 159 keV، والـNIS trapping في الاتنين، والـorganification لا في الـ99mTc ونعم في الـ123I، والتوفر ممتاز مقابل أكثر تحديدًا، والتكلفة أقل مقابل أعلى، والـradiation dose منخفض في الاتنين، والفحص الروتيني بيستخدم الـ99mTc بشكل شائع جدًا، والـ123I بديل ممتاز ومفضّل لما يكون متاح، والـorganification defects ما ينفعش تتقيّم بالـ99mTc لكن ينفع بالـ123I.",
     "captionEn": "The table compares the two: half-life about 6 hours for 99mTc and 13 hours for I-123; energy 140 keV versus 159 keV; NIS trapping in both; organification no with 99mTc and yes with I-123; availability excellent versus more limited; cost lower versus higher; radiation dose low for both; the routine scan very commonly uses 99mTc while I-123 is an excellent alternative preferred when available; and organification defects cannot be evaluated with 99mTc but can be assessed with I-123.",
     "durAr": 38.7,
     "durEn": 41.0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/nm-L3/page-22.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-22-en.mp3",
     "titleEn": "Advantages and disadvantages",
     "captionAr": "جدول المزايا والعيوب: الـTc-99m pertechnetate أقل تكلفة وأكثر توفرًا وأسرع في الفحص، لكن عيوبه إنه trapped ومش organified، وإن النشاط في الـesophagus أو الأوعية ممكن يضلّل، وإن جودة الصورة ضعيفة لما الـuptake قليل. والـI-123 iodide ميزته إنه أفضل في تصوير النسيج الدرقي الـretrosternal وبيدي صور أحسن لما الـuptake قليل، لكن عيوبه التكلفة الأعلى، وإنه ممكن يكون أقل راحة للمريض لأن التصوير المتأخر بيتم بعد ٢٤ ساعة غالبًا، وأقل توفرًا، ووقت تصوير أطول.",
     "captionEn": "The advantages and disadvantages table: Tc-99m pertechnetate is less expensive, more readily available and allows a more rapid examination, but it is trapped and not organified, activity in the oesophagus or vascular structures can be misleading, and image quality is poor when uptake is low. I-123 iodide gives better visualisation of retrosternal thyroid tissue and better images when uptake is low, but it is more expensive, may be less convenient because delayed imaging at 24 hours is often used, is less readily available and imaging times are generally longer.",
     "durAr": 37.7,
     "durEn": 35.8,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/nm-L3/page-23.jpg",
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
     "q": "Which radionuclides are described in the objectives of this lecture?",
     "opts": [
      "99mTc-pertechnetate, 123I and 131I",
      "18F-FDG and 67Ga",
      "201Tl and 99mTc-MDP",
      "111In and 131I"
     ],
     "a": 0,
     "ex": "The objectives name 99mTc-pertechnetate, 123I-sodium iodide and 131I-sodium iodide.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "The average weight of the thyroid gland in healthy adults is:",
     "opts": [
      "15 to 30 g",
      "5 to 10 g",
      "50 to 70 g",
      "80 to 100 g"
     ],
     "a": 0,
     "ex": "The slide gives 15 to 30 g.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Which thyroid hormone is the active one?",
     "opts": [
      "Triiodothyronine (T3)",
      "Thyroxine (T4)",
      "Reverse T3",
      "Thyroglobulin"
     ],
     "a": 0,
     "ex": "The slide describes T3 as the active thyroid hormone and T4 as the inactive one.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Iodide is transported into thyroid follicular cells by:",
     "opts": [
      "The sodium-iodide symporter (NIS)",
      "The sodium-potassium pump",
      "Aquaporins",
      "Glucose transporters"
     ],
     "a": 0,
     "ex": "The slide names the sodium-iodide symporter.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Dietary iodine is absorbed mainly as:",
     "opts": [
      "Iodide (I-)",
      "Molecular iodine (I2)",
      "Thyroxine",
      "Thyroglobulin"
     ],
     "a": 0,
     "ex": "The slide states dietary iodine is absorbed mainly as iodide.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "In primary hypothyroidism the expected results are:",
     "opts": [
      "High TSH and low free T4",
      "Low TSH and high free T4",
      "Low TSH and low free T4",
      "Normal TSH and normal free T4"
     ],
     "a": 0,
     "ex": "The table shows primary hypothyroidism as high TSH with low free T4.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "The half-life of T4 in the circulation is:",
     "opts": [
      "6 to 7 days",
      "6 to 7 hours",
      "80 to 100 days",
      "2.7 days"
     ],
     "a": 0,
     "ex": "The slide states a half-life of 6 to 7 days.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "The critical step in which inorganic iodide becomes covalently attached to tyrosine residues is called:",
     "opts": [
      "Organification",
      "Trapping",
      "Coupling",
      "Release"
     ],
     "a": 0,
     "ex": "The slide names organification as that step.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "DIT + DIT gives:",
     "opts": [
      "T4",
      "T3",
      "Reverse T3",
      "MIT"
     ],
     "a": 0,
     "ex": "The slide states DIT + DIT gives T4.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Which enzyme is responsible for organification of thyroglobulin in this diagram?",
     "opts": [
      "Thyroid peroxidase (TPO)",
      "NIS",
      "TSH",
      "Deiodinase"
     ],
     "a": 0,
     "ex": "The diagram labels TPO for organification.",
     "tag": "Thyroid scintigraphy"
    }
   ],
   "partLecture": 3,
   "part": null,
   "label": "03",
   "kickerEn": "Lecture 3",
   "kickerAr": "المحاضرة 3"
  },
  {
   "n": 4,
   "status": "ready",
   "titleAr": "تصوير الغدة الدرقية — الجزء الثاني (الطبيعي والتسمم الدرقي)",
   "titleEn": "Thyroid scintigraphy — part 2 (normal and thyrotoxicosis)",
   "source": "4. Thyroid scan part 2.pdf",
   "rangeAr": "١٥ سلايد",
   "rangeEn": "15 slides",
   "summaryAr": "الشكل الطبيعي والـlandmarks، والـindications: الـthyrotoxicosis بأنواعها، والـnodule مع TSH مكبوت والـhot والـcold، والـectopic thyroid وأماكنه وتطوره وتشخيصه، والـthyroiditis، والأطفال والعيوب الخلقية، ومتابعة ما بعد العلاج بالـI-131، والحماية من الإشعاع.",
   "summaryEn": "Normal appearance and landmarks, indications: the causes of thyrotoxicosis, the nodule with suppressed TSH, hot and cold nodules, ectopic thyroid with its sites, embryology and diagnosis, thyroiditis, paediatric and congenital conditions, follow-up after I-131 therapy, and radiation protection.",
   "objectivesAr": [
    "يوصف الشكل الطبيعي والـlandmarks.",
    "يفرّق بين أنماط الـthyrotoxicosis على الفحص.",
    "يفسّر الـhot والـcold nodule.",
    "يشرح الـectopic thyroid وتشخيصه.",
    "يشرح استخدام الـI-131 والمتابعة والحماية من الإشعاع."
   ],
   "objectivesEn": [
    "Describe the normal appearance and landmarks.",
    "Differentiate the patterns of thyrotoxicosis.",
    "Explain hot and cold nodules.",
    "Explain ectopic thyroid and its diagnosis.",
    "Explain I-131 use, follow-up and radiation protection."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-L4/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thyroid scintigraphy — lecture 4",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-L4/page-02.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Normal thyroid scintigraphy",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 3,
     "img": "Assets/nm-L4/page-03.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-03-en.mp3",
     "titleEn": "Normal appearance",
     "captionAr": "الشكل الطبيعي: غدة على شكل فراشة، فصين يمين وشمال متوصلين بـisthmus، وتوزيع الـtracer متجانس نسبيًا، والـpyramidal lobe ممكن تبان أحيانًا. والسلايد بتحط جنب بعض صورة بالـI-123 وصورة بالـTc99m. وبالـTc-99m التصوير بيتم بعد ١٥–٣٠ دقيقة من الحقن وبياخد ١٥–٢٠ دقيقة.",
     "captionEn": "The typical appearance: a butterfly-shaped gland with right and left lobes connected by an isthmus, a relatively homogeneous tracer distribution, and occasionally a visible pyramidal lobe. The slide places an iodine-123 scan beside a Tc-99m scan. With Tc-99m imaging is done 15 to 30 minutes after injection and takes about 15 to 20 minutes.",
     "durAr": 23.9,
     "durEn": 23.5,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-L4/page-04.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-04-en.mp3",
     "titleEn": "Normal anatomical landmarks",
     "captionAr": "الـlandmarks المفيدة: الـthyroid cartilage، والـcricoid cartilage، والـsternal notch، والـsalivary glands، وممكن نستخدم marker مشع أو علامة تشريحية خارجية عشان نربط أي palpable abnormality بالنتيجة على الـscintigraphy. والماركر على الـsternal notch مهم عمليًا: لو الـuptake واصل لحد الماركر مش تقدر تحدد إذا كان فيه امتداد تحت الـsternum، لأن الـsternum بيمنع الـgamma rays، وفي التقرير بتكتب إنك مش قادر تقيّم الـmediastinum.",
     "captionEn": "Useful landmarks are the thyroid cartilage, the cricoid cartilage, the sternal notch and the salivary glands, and a radioactive or external anatomical marker can help correlate a palpable abnormality with the scintigraphic findings. The marker at the sternal notch matters in practice: if uptake reaches the marker you cannot tell whether there is retrosternal extension, because the sternum attenuates the gamma rays, and the report says the mediastinum cannot be assessed.",
     "durAr": 28.3,
     "durEn": 27.2,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-L4/page-05.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Indications for thyroid scintigraphy",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 6,
     "img": "Assets/nm-L4/page-06.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-06-en.mp3",
     "titleEn": "Indications — overview",
     "captionAr": "الـindications: أولاً الـthyrotoxicosis (Graves disease، toxic adenoma، toxic multinodular goiter، thyroiditis، exogenous thyroid hormone، iodine-induced thyrotoxicosis)، وتانيًا الـthyroid nodule مع TSH مكبوت (hyperfunctioning أو isofunctioning أو hypofunctioning)، وتالتًا اكتشاف الـectopic thyroid tissue.",
     "captionEn": "The indications: first, thyrotoxicosis, including Graves disease, toxic adenoma, toxic multinodular goitre, thyroiditis, exogenous thyroid hormone and iodine-induced thyrotoxicosis; second, a thyroid nodule with suppressed TSH, whether hyperfunctioning, isofunctioning or hypofunctioning; third, detection of ectopic thyroid tissue.",
     "durAr": 24.0,
     "durEn": 24.9,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-L4/page-07.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-07-en.mp3",
     "titleEn": "Thyrotoxicosis",
     "captionAr": "أهم indication هو الـthyrotoxicosis خصوصًا لما نحتاج نحدد السبب، والأمثلة: Graves disease، toxic adenoma، toxic multinodular goiter، thyroiditis، exogenous thyroid hormone، iodine-induced thyrotoxicosis. والـhyperthyroidism معناه إن الغدة بتصنع وتفرز هرمون أكتر من اللازم.",
     "captionEn": "The major indication is thyrotoxicosis, particularly when the cause needs to be determined; examples are Graves disease, toxic adenoma, toxic multinodular goitre, thyroiditis, exogenous thyroid hormone and iodine-induced thyrotoxicosis. Hyperthyroidism means the gland makes and releases too much hormone.",
     "durAr": 20.6,
     "durEn": 20.9,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-L4/page-08.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-08-en.mp3",
     "titleEn": "Graves disease",
     "captionAr": "نمط الـGraves على الفحص: uptake منتشر وزايد، وغدة متضخمة، وتوزيع متجانس، ونشاط زايد، وغالبًا بيبان الفصين والـisthmus، والنمط ده اسمه diffuse toxic goiter. والـmechanism: تحفيز مستقبلات الـTSH، فزيادة نشاط الـNIS، وزيادة الـiodine trapping وتصنيع الهرمون.",
     "captionEn": "The Graves pattern is diffuse increased uptake, an enlarged gland, homogeneous distribution and increased activity, often with visualisation of both lobes and the isthmus; the pattern is called diffuse toxic goitre. The mechanism is TSH-receptor stimulation, leading to increased NIS activity, increased iodine trapping and increased hormone synthesis.",
     "durAr": 21.8,
     "durEn": 23.0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-L4/page-09.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-09-en.mp3",
     "titleEn": "Toxic adenoma",
     "captionAr": "الـtoxic adenoma: nodule واحد focal hot مع كبت (suppression) لباقي نسيج الغدة. والنمط إن الـnodule شغال باستقلال عن تنظيم الـTSH الطبيعي، فباقي الغدة بيبقى شبه مش باين.",
     "captionEn": "Toxic adenoma: a single focal hot nodule with suppression of the remaining thyroid tissue. The autonomous nodule functions independently of normal TSH regulation, so the rest of the gland is suppressed.",
     "durAr": 13.0,
     "durEn": 13.6,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/nm-L4/page-10.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-10-en.mp3",
     "titleEn": "Toxic multinodular goiter",
     "captionAr": "الـtoxic multinodular goiter: مناطق متعددة فيها uptake زايد ومناطق متعددة فيها uptake قليل، وتوزيع heterogeneous، وكبت لجزء من النسيج الطبيعي، والشكل اسمه patchy أو heterogeneous uptake.",
     "captionEn": "Toxic multinodular goitre: multiple areas of increased uptake and multiple areas of reduced uptake, a heterogeneous distribution, suppression of some normal thyroid tissue, and an appearance described as patchy or heterogeneous uptake.",
     "durAr": 14.4,
     "durEn": 15.6,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-L4/page-11.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-11-en.mp3",
     "titleEn": "Thyroiditis",
     "captionAr": "أمثلة الـthyroiditis: subacute thyroiditis، painless thyroiditis، postpartum thyroiditis. والنمط في المرحلة الـthyrotoxic: uptake منخفض جدًا في الغدة، لأن زيادة الهرمون سببها إطلاق هرمون متكوّن بالفعل مش زيادة تصنيع. والفرق ده مهم جدًا عن Graves.",
     "captionEn": "Examples of thyroiditis are subacute thyroiditis, painless thyroiditis and postpartum thyroiditis. The typical pattern during the thyrotoxic phase is very low thyroid uptake, because the hormone excess is due predominantly to release of preformed hormone rather than increased synthesis. This is an important distinction from Graves disease.",
     "durAr": 20.7,
     "durEn": 20.3,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-L4/page-12.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-12-en.mp3",
     "titleEn": "Thyrotoxic phase images",
     "captionAr": "السلايد دي صور توضيحية للـthyroiditis في المرحلة الـthyrotoxic: الغدة بتبان ضعيفة أو مش باينة تقريبًا، بينما الـsalivary glands باينة أكتر منها. النمط ده هو اللي بيفرّق الالتهاب عن فرط النشاط الحقيقي.",
     "captionEn": "This slide shows illustrative images of thyroiditis in the thyrotoxic phase: the gland is faint or almost invisible while the salivary glands are more prominent. This pattern is what separates thyroiditis from true hyperfunction.",
     "durAr": 13.2,
     "durEn": 12.9,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-L4/page-13.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-13-en.mp3",
     "titleEn": "Thyroid nodule with suppressed TSH",
     "captionAr": "ده indication مهم: لو الـTSH مكبوت يبقى لازم نفكر في نسيج درقي شغال باستقلال (autonomous)، والـscintigraphy بتحدد إذا كان الـnodule hyperfunctioning أو isofunctioning أو hypofunctioning.",
     "captionEn": "This is an important indication: if TSH is suppressed, autonomous thyroid tissue should be considered, and scintigraphy can determine whether the nodule is hyperfunctioning, isofunctioning or hypofunctioning.",
     "durAr": 13.2,
     "durEn": 13.1,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-L4/page-14.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-14-en.mp3",
     "titleEn": "Hot nodule",
     "captionAr": "الـhot nodule: uptake زايد، وعادة بيمثل نسيج درقي شغال باستقلال. والـhyperfunctioning nodule احتمال كونه خبيث أقل من الـnonfunctioning nodule، لكن الـscintigraphy لوحدها ما بتستبعدش الخباثة.",
     "captionEn": "A hot nodule shows increased tracer uptake and usually represents autonomously functioning thyroid tissue. A hyperfunctioning nodule is generally less likely to be malignant than a non-functioning nodule, although scintigraphy does not by itself exclude malignancy.",
     "durAr": 14.7,
     "durEn": 16.8,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-L4/page-15.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-15-en.mp3",
     "titleEn": "Cold nodule",
     "captionAr": "الـcold nodule: uptake قليل أو غايب. ومهم جدًا: cold ≠ cancer — معظم الـcold nodules حميدة، لكن ممكن تحتاج تقييم على حسب الـultrasound risk stratification والسياق الإكلينيكي، والـultrasound هو الفحص التشريحي الأساسي لتقييم الـstructural thyroid nodules. ونسبة الـcancer في الـcold nodule ١–٢٪ (وفي كتب لحد ٢٠٪)، فالتقييم بيكمل بالـultrasound وFNA.",
     "captionEn": "A cold nodule shows reduced or absent tracer uptake. Importantly, cold does not mean cancer: most cold nodules are benign, but they may require evaluation according to ultrasound risk stratification and clinical context, and ultrasound remains the principal anatomical examination for structural thyroid nodule assessment. The cancer rate in a cold nodule is 1 to 2 percent, up to 20 percent in some texts, so assessment continues with ultrasound and FNA.",
     "durAr": 26.7,
     "durEn": 26.3,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "q": "The typical shape of a normal thyroid on scintigraphy is:",
     "opts": [
      "Butterfly-shaped",
      "Spherical",
      "Crescentic",
      "Triangular"
     ],
     "a": 0,
     "ex": "The slide describes a butterfly-shaped gland.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Which of the following is listed as a cause of thyrotoxicosis?",
     "opts": [
      "Toxic multinodular goiter",
      "Cold nodule",
      "Thyroid agenesis",
      "Papillary carcinoma"
     ],
     "a": 0,
     "ex": "The slide lists toxic multinodular goiter among the causes of thyrotoxicosis.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "The typical scintigraphic pattern of Graves disease is:",
     "opts": [
      "Diffuse increased uptake in an enlarged gland",
      "A single hot nodule with suppressed tissue",
      "Patchy heterogeneous uptake",
      "Absent uptake"
     ],
     "a": 0,
     "ex": "The slide describes diffuse increased uptake with an enlarged gland and homogeneous distribution.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Toxic multinodular goiter characteristically shows:",
     "opts": [
      "Patchy heterogeneous uptake",
      "Uniform diffuse uptake",
      "A single hot nodule",
      "No uptake at all"
     ],
     "a": 0,
     "ex": "The slide describes patchy or heterogeneous uptake.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "In thyroiditis, which structures may appear relatively more prominent than the thyroid?",
     "opts": [
      "The salivary glands",
      "The sternum",
      "The liver",
      "The kidneys"
     ],
     "a": 0,
     "ex": "The slide notes relatively prominent uptake in salivary glands in thyroiditis.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "A hot nodule usually represents:",
     "opts": [
      "Autonomously functioning thyroid tissue",
      "Fibrosis",
      "A cyst",
      "Thyroid agenesis"
     ],
     "a": 0,
     "ex": "The slide states a hot nodule usually represents autonomously functioning tissue.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "The commonest site of ectopic thyroid tissue is:",
     "opts": [
      "Lingual, at the base of the tongue",
      "Sublingual",
      "Prelaryngeal",
      "Mediastinal"
     ],
     "a": 0,
     "ex": "The slide gives lingual at the base of the tongue as 90%.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Which investigation is considered the gold standard for ectopic thyroid?",
     "opts": [
      "Thyroid scintigraphy",
      "Ultrasound alone",
      "Plain radiography",
      "Fine needle aspiration"
     ],
     "a": 0,
     "ex": "The slide states thyroid scintigraphy is considered the gold standard.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "In this case the planar images were acquired how long after injection?",
     "opts": [
      "20 minutes",
      "2 hours",
      "4 hours",
      "24 hours"
     ],
     "a": 0,
     "ex": "The slide states images were acquired 20 minutes post injection.",
     "tag": "Thyroid scintigraphy"
    },
    {
     "q": "Thyroid hormones are essential for:",
     "opts": [
      "Brain development and normal cognitive function",
      "Bone length only",
      "Muscle bulk only",
      "Renal filtration only"
     ],
     "a": 0,
     "ex": "The slide states thyroid hormones are essential for brain development and normal cognitive function.",
     "tag": "Thyroid scintigraphy"
    }
   ],
   "partLecture": 4,
   "part": null,
   "label": "04",
   "kickerEn": "Lecture 4",
   "kickerAr": "المحاضرة 4"
  },
  {
   "n": 5,
   "status": "ready",
   "titleAr": "تصوير الغدة الدرقية — الجزء الثالث (الغدة الهاجرة والالتهاب والحالات الخلقية والمتابعة)",
   "titleEn": "Thyroid scintigraphy — part 3 (ectopic, thyroiditis, paediatric and follow-up)",
   "source": "4. Thyroid scan part 2.pdf",
   "rangeAr": "١٦ سلايد",
   "rangeEn": "16 slides",
   "summaryAr": "الغدة الهاجرة (التعريف والمواقع والـembryology والتشخيص والحالات)، والـthyroiditis، والحالات الخلقية والـcongenital hypothyroidism والـagenesis، والمتابعة بعد العلاج والجراحة بـI-131 والـwhole body scan والـradiation protection.",
   "summaryEn": "Ectopic thyroid (definition, sites, embryology, diagnosis and cases); thyroiditis; congenital and paediatric conditions with congenital hypothyroidism and agenesis; post-treatment and surgical follow-up with I-131, whole body scanning and radiation protection.",
   "objectivesAr": [
    "يفسّر الـembryology ومواقع الغدة الهاجرة.",
    "يفرّق بين أنواع الـthyroiditis على المسح.",
    "يعرف الحالات الخلقية وأثرها على المسح.",
    "يشرح المتابعة بـI-131 والـradiation protection."
   ],
   "objectivesEn": [
    "Explain the embryology and sites of ectopic thyroid.",
    "Differentiate the types of thyroiditis on the scan.",
    "Recognise congenital conditions and their scan findings.",
    "Explain follow-up with I-131 and radiation protection."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-L4/page-16.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Ectopic thyroid tissue",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-L4/page-17.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-02-en.mp3",
     "titleEn": "Definition and sites of ectopic thyroid",
     "captionAr": "الـectopic thyroid gland هي غدة موجودة في مكان غير مكانها الطبيعي قدام الـlaryngeal cartilages. والأماكن: lingual عند قاعدة اللسان (٩٠٪)، وsublingual تحت اللسان، وprelaryngeal، وأماكن تانية زي الـmediastinum (أقل من ١٪) وداخل القصبة الهوائية.",
     "captionEn": "An ectopic thyroid gland is one located somewhere other than its normal position anterior to the laryngeal cartilages. The sites are lingual at the base of the tongue, 90 percent, sublingual below the tongue, prelaryngeal, and other sites such as the mediastinum, less than 1 percent, and intratracheal.",
     "durAr": 16.9,
     "durEn": 19.9,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-L4/page-18.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-03-en.mp3",
     "titleEn": "Embryology of ectopic thyroid",
     "captionAr": "أثناء التطور الجنيني الغدة بتهاجر من الـforamen cecum في الجزء الخلفي من اللسان لمكانها الدائم في الـinfrahyoid neck، والهجرة الطبيعية دي ممكن تتوقف في أي نقطة، أو تروح لمكان غلط فيستقر نسيج الغدة في مكان غير معتاد.",
     "captionEn": "During embryological development the thyroid migrates down from the foramen cecum at the posterior aspect of the tongue to its permanent location in the infrahyoid neck. This normal migration can be halted at any point, or can go off-target so that thyroid tissue comes to rest in an unusual site.",
     "durAr": 14.2,
     "durEn": 17.4,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-L4/page-19.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-04-en.mp3",
     "titleEn": "Diagnosis of ectopic thyroid",
     "captionAr": "الـectopic thyroid حالة نادرة ناتجة عن تطور جنيني شاذ، وأغلبها في المنطقة الـlingual. والـdiagnostic methods: ultrasound وCT وMRI، والـthyroid scintigraphy بتعتبر الـgold standard. والصورة (A) anterior و(B) lateral لطفل عنده ectopic thyroid.",
     "captionEn": "Ectopic thyroid is a rare condition resulting from aberrant embryological development, mostly involving abnormal migration, with the lingual region the commonest site. Diagnostic methods include ultrasound, CT and MRI, and thyroid scintigraphy is considered the gold standard. The figure shows anterior and lateral images of a child with ectopic thyroid.",
     "durAr": 17.6,
     "durEn": 20.1,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-L4/page-20.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-05-en.mp3",
     "titleEn": "Ectopic thyroid — Tc-99m case",
     "captionAr": "حالة: Tc-99m thyroid scan بيّن uptake في تلات مستويات مختلفة غير مكان الغدة الطبيعي. ده بيوضح إن الـscintigraphy بتشوف النسيج الوظيفي في أي مكان، وهي اللي بتحدد عدد البؤر ومكانها.",
     "captionEn": "A case: a Tc-99m thyroid scan revealed tracer uptake at three different levels other than the normal thyroid region. This shows that scintigraphy detects functioning tissue wherever it lies and defines the number and site of foci.",
     "durAr": 12.6,
     "durEn": 14.4,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-L4/page-21.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-06-en.mp3",
     "titleEn": "Lingual thyroid — case description",
     "captionAr": "حالة: Tc-99m pertechnetate اتحقن وريدياً واتاخدت صور planar anterior وleft anterior oblique وright anterior oblique بعد ٢٠ دقيقة من الحقن، وبان area well-circumscribed من تركيز الـradiotracer في أرضية الفم الخلفية تمثل lingual thyroid، ومفيش uptake في مكان الغدة الطبيعي.",
     "captionEn": "A case: Tc-99m pertechnetate was given intravenously and planar images in anterior, left anterior oblique and right anterior oblique projections were acquired 20 minutes after injection. A well-circumscribed area of radiotracer concentration in the posterior floor of the mouth represented a lingual thyroid, with no uptake in the normal thyroid position.",
     "durAr": 19.5,
     "durEn": 21.2,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-L4/page-22.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Thyroiditis",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 8,
     "img": "Assets/nm-L4/page-23.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-08-en.mp3",
     "titleEn": "Thyroiditis — scan findings",
     "captionAr": "في الـthyroiditis: uptake غايب في المكان المتوقع للغدة، وuptake في الـsalivary glands بيبان نسبيًا أبرز. والسهم في الصورة بيشاور على نقص uptake الـtechnetium جوه الغدة، وده suggestive لـthyroiditis.",
     "captionEn": "In thyroiditis there is absent uptake in the expected position of the gland with relatively prominent uptake in the salivary glands. The arrow on the image shows decreased uptake of technetium within the gland, suggestive of thyroiditis.",
     "durAr": 14.3,
     "durEn": 14.6,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-L4/page-24.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Paediatric and congenital conditions",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 10,
     "img": "Assets/nm-L4/page-25.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-10-en.mp3",
     "titleEn": "Congenital hypothyroidism",
     "captionAr": "في حالة نقص هرمون الغدة اللي بيظهر عند الولادة: الهرمونات الدرقية أساسية لتطور المخ والوظيفة الإدراكية الطبيعية. وأعراض الـcongenital hypothyroidism الشائعة: الإمساك، وقلة النشاط، وزيادة النوم، وصعوبة الرضاعة. والعلامات الشائعة: جلد جاف، وملامح مميزة. والفحص الإجباري بيعمل تحليل TSH من عينة دم من كعب الطفل في أول ٢٤ ساعة من الولادة، ولو النتيجة إيجابية الطفل يبدأ levothyroxine طول حياته، لأن كل أسبوع تأخير في العلاج بيأثر على الـIQ.",
     "captionEn": "In thyroid hormone deficiency presenting at birth, thyroid hormones are essential for brain development and normal cognitive function. Common symptoms of congenital hypothyroidism include constipation, decreased activity, increased sleep and feeding difficulty; common signs include dry skin and characteristic facial features. The mandatory screening test measures TSH from a heel-prick sample in the first 24 hours of life, and if positive the child starts lifelong levothyroxine, because every week of delay in treatment affects the IQ.",
     "durAr": 30.6,
     "durEn": 30.2,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-L4/page-26.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-11-en.mp3",
     "titleEn": "Thyroid agenesis on Tc-99m",
     "captionAr": "حالة: Tc-99m pertechnetate اتحقن وريدياً مع sternal notch marker، ومفيش uptake في منطقة الرقبة ولا قاعدة اللسان، والصور بالشكل ده بترجّح thyroid gland agenesis. الـmarker هنا مهم عشان يحدد المستوى التشريحي.",
     "captionEn": "A case: Tc-99m pertechnetate was administered intravenously with a sternal notch marker; there was no isotope uptake in the cervical region or tongue base, and the appearances most likely represent thyroid gland agenesis. The marker is important to define the anatomical level.",
     "durAr": 15.0,
     "durEn": 17.0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-L4/page-27.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Post-treatment and surgical monitoring",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 13,
     "img": "Assets/nm-L4/page-28.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-13-en.mp3",
     "titleEn": "I-131 in differentiated thyroid cancer",
     "captionAr": "الـI-131 داخل في إدارة الـdifferentiated thyroid cancer (DTC) من سنين. وبعد الـtotal thyroidectomy كان الـI-131 جزء مهم من خطة العلاج الأولية، ومع الوقت دور الـpostoperative I-131 ablation اتغير. والـpostoperative scan بيفيد في اكتشاف بقايا النسيج الدرقي أو مرض متبقي.",
     "captionEn": "I-131 has been incorporated into the management of differentiated thyroid cancer for many years. Following total thyroidectomy it has traditionally been an important part of the initial treatment algorithm, and over time the role of postoperative I-131 ablation has changed. The postoperative scan helps detect remnant thyroid tissue or residual disease.",
     "durAr": 22.0,
     "durEn": 20.7,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-L4/page-29.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-14-en.mp3",
     "titleEn": "Post-thyroidectomy whole body scan",
     "captionAr": "حالة DTC بعد total thyroidectomy: (a) صور planar I-131 whole-body anterior وposterior قبل العلاج بالـI-131، و(b) صور post-treatment whole-body بعد الجرعة، وبيبان uptake عالي في ٣ بؤر في الـthyroid bed وقلّ بشكل واضح بعد العلاج. ده اللي بنقيس بيه نجاح الـablation.",
     "captionEn": "A DTC case after total thyroidectomy: (a) planar I-131 whole-body anterior and posterior images before I-131 therapy, and (b) post-treatment whole-body images showing high radioiodine uptake in three foci in the thyroid bed, which is significantly reduced after treatment. This is how ablation success is judged.",
     "durAr": 20.8,
     "durEn": 18.6,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-L4/page-30.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-15-en.mp3",
     "titleEn": "Radiation protection",
     "captionAr": "الحماية من الإشعاع: مبدأ ALARA يعني As Low As Reasonably Achievable، والمبادئ التلاتة: الوقت (قلّل وقت التعرض غير الضروري)، والمسافة (كبّر المسافة من المصادر المشعة)، والـshielding (استخدم حواجز واقية مناسبة). وكمان مكافحة الـcontamination: منع تلوث أسطح العمل والأدوات والملابس.",
     "captionEn": "Radiation protection: the ALARA principle means As Low As Reasonably Achievable, and the three principles are time, minimising unnecessary exposure time; distance, maximising distance from radioactive sources; and shielding, using appropriate shielding and barriers. Contamination control means preventing contamination of work surfaces, equipment and clothing.",
     "durAr": 25.7,
     "durEn": 24.0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/nm-L4/page-31.jpg",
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
   "quiz": [],
   "partLecture": 5,
   "part": null,
   "label": "5",
   "kickerEn": "Lecture 5",
   "kickerAr": "المحاضرة 5"
  },
  {
   "titleAr": "تصوير الغدد الجاردرقية (Parathyroid)",
   "titleEn": "Parathyroid scintigraphy",
   "source": "Parathyroid Scintigraphy — Practical 6, Dr. Eman Abdelrazek",
   "rangeAr": "٢٥ سلايد",
   "rangeEn": "25 slides",
   "summaryAr": "تشريح الغدد الجاردرقية وتنظيم الكالسيوم ووظايف الـPTH، وتقسيم الـhyperparathyroidism وأهمية التصوير في كل نوع، والـTc-99m MIBI وميكانيزم الـuptake والـtracers البديلة، والدواعي والـlimitations وتحضير المريض، وبروتوكولات dual-phase والـdual-tracer subtraction والـSPECT/CT.",
   "summaryEn": "Parathyroid anatomy, calcium homeostasis and the actions of PTH; the classification of hyperparathyroidism and the imaging relevance of each type; Tc-99m MIBI, its uptake mechanism and the alternative tracers; indications, limitations and patient preparation; and the dual-phase, dual-tracer subtraction and SPECT/CT protocols.",
   "objectivesAr": [
    "يشرح الـpathophysiology والدواعي.",
    "يوصف ميكانيزم الـMIBI.",
    "يقارن البروتوكولات التلاتة.",
    "يفسّر النتيجة ويعرف الـlimitations."
   ],
   "objectivesEn": [
    "Explain the pathophysiology and indications.",
    "Describe the MIBI uptake mechanism.",
    "Compare the three protocols.",
    "Interpret findings and know the limitations."
   ],
   "n": 6,
   "status": "ready",
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-para/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Parathyroid scintigraphy — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-para/page-02.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Parathyroid glands",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-para/page-03.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-03-en.mp3",
     "titleEn": "Learning outcomes",
     "captionAr": "أهداف المحاضرة: إنك تشرح الـpathophysiology والـindications لتصوير الـparathyroid، وتوصف ميكانيزم uptake وretention الـTc99m-sestamibi، وتقارن بين الـdual-phase والـdual-tracer subtraction والـSPECT/CT، وتفسّر النتائج في سياق الـbiochemistry، وتذكر الـlimitations والـpitfalls.",
     "captionEn": "By the end of this lecture the student should be able to explain the pathophysiology and indications for parathyroid imaging, describe the mechanism of Tc99m-sestamibi uptake and retention, compare dual-phase and dual-tracer subtraction imaging and SPECT/CT, interpret the findings in the biochemical context, and state the limitations and pitfalls.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-para/page-04.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-04-en.mp3",
     "titleEn": "Parathyroid anatomy",
     "captionAr": "الـparathyroids عادةً أربع غدد: superior وinferior يمين وشمال. الـsuperior glands غالبًا بتطلع من الـfourth pharyngeal pouch وممكن تبقى posterior للـupper أو الـmiddle thyroid. الـinferior glands بتطلع من الـthird pharyngeal pouch وتهاجر مع الـthymus، وعشان كده الـectopic glands ممكن تبقى في الـthymus أو الـmediastinum أو على طول الـthyrothymic ligament، وممكن كمان retroesophageal أو intrathyroidal.",
     "captionEn": "There are usually four glands, superior and inferior on the right and left. The superior glands generally originate from the fourth pharyngeal pouch and may lie posterior to the upper or middle thyroid. The inferior glands originate from the third pharyngeal pouch and migrate with the thymus, so ectopic glands may occur in the thymus, the mediastinum or along the thyrothymic ligament. Ectopic glands can also occur in retroesophageal, intrathyroidal and other locations.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-para/page-05.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-05-en.mp3",
     "titleEn": "Calcium homeostasis",
     "captionAr": "الـparathyroids بتظبط الكالسيوم في الدم والعظام وكل الجسم عن طريق هرمون الـPTH. الكالسيوم أهم عنصر في جسم الإنسان وبيتنظّم بعناية أكتر من أي عنصر تاني، وهو العنصر الوحيد اللي ليه نظام تنظيم خاص بيه. الرسم بيورّي الـlow serum Ca بيزوّد إفراز الـPTH، والـPTH بيزوّد resorption العظم، وreabsorption الكالسيوم في الكلى، وتكوين الـ1,25-dihydroxy vitamin D، وبيقلل reabsorption الفوسفات.",
     "captionEn": "The parathyroid glands control calcium in the blood, in bone and throughout the body by producing parathyroid hormone. Calcium is the most important element in the human body and is regulated more carefully than any other element; it is the only element with its own regulatory system, the parathyroid glands. The diagram shows that low serum calcium raises PTH, and PTH increases bone resorption, renal calcium reabsorption and formation of 1,25-dihydroxy vitamin D, while reducing phosphate reabsorption.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-para/page-06.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-06-en.mp3",
     "titleEn": "Actions of PTH on bone, kidney and gut",
     "captionAr": "على العظم: الـPTH بينشّط الـosteoclasts اللي بتكسّر خلايا العظم وتطلّع الكالسيوم للدم فيرتفع مستواه. على الكلى: بيشتغل بطريقتين، بيزوّد resorption الكالسيوم من البول للدم في الـrenal tubules، وبيعمل block لـresorption الفوسفات اللي بيربط الكالسيوم في الدم ويخليه مش متاح. على الـgut: تأثيره غير مباشر، لأنه في الكلى بيحوّل الـ25-OH vitamin D للشكل النشط 1,25-OH vitamin D3، والـvitamin D النشط ده بيشتغل على الـintestinal epithelial cells ويزوّد دخول الكالسيوم للدم.",
     "captionEn": "On bone, PTH activates osteoclasts, which break down bone cells and release calcium into the bloodstream, raising blood levels. On the kidney it acts in two ways: it acts on the renal tubules to increase resorption of calcium from urine back into the blood, and it blocks resorption of phosphate, which binds calcium in the bloodstream and makes it unavailable for use. On the gut the effect is indirect: in the kidneys PTH promotes conversion of 25-OH vitamin D to its active form 1,25-OH vitamin D3, and that active vitamin D acts on intestinal epithelial cells to promote flow of calcium ions into the bloodstream.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-para/page-07.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-07-en.mp3",
     "titleEn": "Parathyroid scintigraphy — definition and objective",
     "captionAr": "الـparathyroid scintigraphy فحص نووي وظيفي بيتستخدم أساسًا لتحديد مكان الـhyperfunctioning parathyroid tissue في المرضى اللي عندهم دليل biochemical على الـhyperparathyroidism. الهدف السريري الأساسي هو الـpreoperative localization مش تشخيص الـhyperparathyroidism نفسه؛ التشخيص بيتعمل بالـbiochemistry وخصوصًا serum calcium والـPTH. الصورة بتورّي pertechnetate وsestamibi، وحالة بدون residual uptake في الغدد مع كالسيوم وintact PTH عاليين بتعتبر hyperplasia.",
     "captionEn": "Parathyroid scintigraphy is a functional nuclear medicine examination used primarily to localise hyperfunctioning parathyroid tissue in patients with biochemical evidence of hyperparathyroidism. The main clinical objective is preoperative localisation, not the primary diagnosis of hyperparathyroidism; that diagnosis is established biochemically, particularly by serum calcium and parathyroid hormone. The figure shows pertechnetate and sestamibi images, and a case with no residual parathyroid uptake but elevated calcium and intact PTH, considered to reflect hyperplasia.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-para/page-08.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-08-en.mp3",
     "titleEn": "Classification of hyperparathyroidism",
     "captionAr": "الـhyperparathyroidism بيتقسّم لثلاثة أنواع: primary وsecondary وtertiary. التقسيم ده هو اللي بيحدد إيه اللي بتدور عليه في الصورة وإيه اللي بيتوقع إنك تلاقيه.",
     "captionEn": "Hyperparathyroidism is classified into three types: primary, secondary and tertiary. This classification frames what imaging is expected to show.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-para/page-09.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-09-en.mp3",
     "titleEn": "Primary hyperparathyroidism",
     "captionAr": "الـprimary hyperparathyroidism نتيجة hyperfunction في الغدد نفسها، والـoversecretion للـPTH بسبب parathyroid adenoma أو hyperplasia أو نادرًا carcinoma. الصور بتورّي الغدد الطبيعية، وغدة واحدة متضخمة (adenoma)، وadenoma مزدوج، وhyperplasia في الأربع غدد.",
     "captionEn": "Primary hyperparathyroidism results from hyperfunction of the parathyroid glands themselves. The oversecretion of PTH is due to a parathyroid adenoma, parathyroid hyperplasia, or rarely a parathyroid carcinoma. The figures show normal glands, a single enlarged gland (adenoma), a double adenoma and hyperplasia of all four glands.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/nm-para/page-10.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-10-en.mp3",
     "titleEn": "Secondary hyperparathyroidism",
     "captionAr": "الـsecondary hyperparathyroidism بيحصل بسبب إفراز physiological أي مناسب للـPTH ردًا على الـhypocalcemia. أشهر الأسباب نقص فيتامين D، واللي بيقلل امتصاص الكالسيوم من الأمعاء فيحصل hypocalcemia ويزيد إفراز الـPTH، وده بيزوّد bone resorption.",
     "captionEn": "Secondary hyperparathyroidism is due to physiological, that is appropriate, secretion of PTH by the parathyroid glands in response to hypocalcemia. The most common causes are vitamin D deficiency; lack of vitamin D reduces calcium absorption by the intestine, leading to hypocalcemia and increased PTH secretion, which in turn increases bone resorption.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-para/page-11.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-11-en.mp3",
     "titleEn": "Tertiary hyperparathyroidism",
     "captionAr": "الـtertiary hyperparathyroidism بيظهر في اللي عندهم secondary hyperparathyroidism مزمن، واللي في الآخر بيوصل لـhyperplasia في الغدد وفقدان استجابتها لمستوى الكالسيوم في الدم. الاضطراب ده أكتر شيوعًا في مرضى الـend-stage kidney disease.",
     "captionEn": "Tertiary hyperparathyroidism is seen in those with long-term secondary hyperparathyroidism, which eventually leads to hyperplasia of the parathyroid glands and a loss of response to serum calcium levels. This disorder is most often seen in patients with end-stage kidney disease.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-para/page-12.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-12-en.mp3",
     "titleEn": "Types of hyperparathyroidism — imaging relevance",
     "captionAr": "الجدول بيربط كل نوع بالـmechanism وبأهمية التصوير: الـprimary سببه adenoma أو multigland hyperplasia أو نادرًا carcinoma وأهمية التصوير فيه هي الـpreoperative localization، والـsecondary سببه CKD ونقص فيتامين D وممكن يكون فيه multigland hyperplasia، والـtertiary هو autonomous PTH secretion بعد secondary طويل والـlocalization ممكن تساعد حالات جراحية مختارة. ومهم: الـnegative scan مش بينفي الـhyperparathyroidism، والـpositive scan لوحده مش بيثبت التشخيص الـbiochemical.",
     "captionEn": "The table links each type to its mechanism and imaging relevance: primary is adenoma, multigland hyperplasia or rarely carcinoma, with preoperative localisation as the imaging role; secondary is chronic kidney disease, vitamin D deficiency and other causes, where multigland hyperplasia may be present; tertiary is autonomous PTH secretion after prolonged secondary hyperparathyroidism, where localisation may help selected surgical cases. Importantly, a negative scan does not exclude hyperparathyroidism, and a positive scan alone does not establish the biochemical diagnosis.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-para/page-13.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-13-en.mp3",
     "titleEn": "Technetium-99m sestamibi — physical properties",
     "captionAr": "الـradiopharmaceutical الأساسي هو Tc-99m sestamibi (MIBI). خصائصه: الـradionuclide Tc-99m، والـphoton energy ١٤٠ keV، والـphysical half-life حوالي ٦ ساعات، والـdetection بالـgamma camera، والـcollimator low-energy high-resolution (LEHR).",
     "captionEn": "The main radiopharmaceutical is technetium-99m sestamibi. Its physical properties are: radionuclide technetium-99m, photon energy 140 keV, physical half-life approximately 6 hours, detection with a gamma camera, and a low-energy high-resolution (LEHR) collimator.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-para/page-14.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-14-en.mp3",
     "titleEn": "Mechanism of MIBI uptake",
     "captionAr": "الـMIBI lipophilic cation بيعدّي الـcell membranes ويتراكم في الـmitochondria حسب الـmembrane potentials. الـhyperfunctioning parathyroid tissue غالبًا بيبقى فيه mitochondrial content أعلى وtracer retention أعلى. الـuptake بيعتمد على عوامل كتير: الـcellular composition والـperfusion وحجم الـlesion وخصائص الـmitochondria. ومهم إن الـMIBI مش نوعي للـparathyroid؛ الـnormal thyroid tissue وبعض الـthyroid nodules ممكن تحتفظ بيه كمان.",
     "captionEn": "MIBI is a lipophilic cation that crosses cell membranes and accumulates in mitochondria according to membrane potentials. Hyperfunctioning parathyroid tissue often shows increased mitochondrial content and tracer retention. Uptake depends on several factors including cellular composition, perfusion, lesion size and mitochondrial characteristics. MIBI is not specific to parathyroid tissue; normal thyroid tissue and some thyroid nodules can also retain it.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-para/page-15.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-15-en.mp3",
     "titleEn": "Other tracers",
     "captionAr": "الجدول بيعدّد tracers تانية: Tc-99m MIBI وهو الأكثر استخدامًا، وTc-99m tetrofosmin كـlipophilic cation بديل، وTc-99m pertechnetate اللي بيرسم الـthyroid tissue في بروتوكولات الـsubtraction، و131-iodide كـthyroid-specific tracer بديل للـsubtraction، و18F-fluorocholine PET/CT اللي بيفيد كبديل في حالات مختارة negative أو equivocal.",
     "captionEn": "The table lists other tracers: Tc-99m MIBI, the most widely used routine tracer; Tc-99m tetrofosmin, an alternative lipophilic cation; Tc-99m pertechnetate, which maps thyroid tissue in subtraction protocols; 131-iodide, an alternative thyroid-specific tracer for subtraction; and 18F-fluorocholine PET/CT, useful for selected negative or equivocal cases.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/nm-para/page-16.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-16-en.mp3",
     "titleEn": "Indications",
     "captionAr": "الدواعي: الـprimary hyperparathyroidism مع خطة parathyroidectomy، وتحديد مكان adenoma مشتبه فيه قبل الجراحة الـminimally invasive، والـectopic parathyroid tissue، والـpersistent أو recurrent hyperparathyroidism بعد جراحة سابقة، وحالات مختارة من الـsecondary أو tertiary خصوصًا لو فيه شك في ectopic tissue.",
     "captionEn": "The indications are primary hyperparathyroidism with a planned parathyroidectomy; localisation of a suspected adenoma before minimally invasive surgery; ectopic parathyroid tissue; persistent or recurrent hyperparathyroidism after previous surgery; and selected patients with secondary or tertiary hyperparathyroidism, especially when ectopic tissue is suspected.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/nm-para/page-17.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-17-en.mp3",
     "titleEn": "Limitations",
     "captionAr": "الـlimitations: الـmultigland hyperplasia أصعب في الاكتشاف من الـsolitary adenoma، والـthyroid nodules ممكن تعمل false-positive، والـrapid MIBI washout ممكن يعمل false-negative، والجراحة السابقة على الـthyroid أو الـparathyroid بتغيّر الـanatomy وتوزيع الـtracer، والـsmall lesions ممكن تقع تحت الـspatial co-resolution.",
     "captionEn": "The limitations are that multigland hyperplasia can be more difficult to detect than a solitary adenoma; thyroid nodules can cause false-positive findings; rapid MIBI washout can cause false-negative results; previous thyroid or parathyroid surgery can alter anatomy and tracer distribution; and small lesions may fall below spatial co-resolution.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/nm-para/page-18.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-18-en.mp3",
     "titleEn": "Patient preparation and safety — what to review",
     "captionAr": "قبل التصوير تراجع: serum PTH، والكالسيوم الـalbumin-corrected أو الـionized، و25-hydroxyvitamin D، ووظيفة الكلى والفوسفات وأي تصوير سابق له علاقة، وتاريخ جراحة الرقبة والـthyroid nodules وتاريخ الـMEN syndrome لما يكون مناسب.",
     "captionEn": "Before imaging, review serum parathyroid hormone, albumin-corrected or ionized calcium, 25-hydroxyvitamin D, renal function, phosphate and previous relevant imaging, and previous neck surgery, thyroid nodules and MEN syndrome history when relevant.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/nm-para/page-19.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-19-en.mp3",
     "titleEn": "Patient preparation and safety — practical points",
     "captionAr": "الصيام الروتيني مش لازم في الـstandard MIBI study، لكن تتبع تعليمات الـradiopharmaceutical المحلية وبروتوكولات القسم. راجع الحمل والرضاعة حسب إجراءات الـradiation safety المحلية. شجّع الـhydration والـfrequent voiding بعد التصوير لما يكون مناسبًا سريريًا. وتغيير الأدوية مش بيتعمل روتيني بدون سبب سريري محدد واستشارة الطبيب المسؤول.",
     "captionEn": "Routine fasting is generally unnecessary for a standard MIBI study, but local radiopharmaceutical instructions and departmental protocols should be followed. Review pregnancy and breastfeeding status according to local radiation-safety procedures. Encourage hydration and frequent voiding after imaging when clinically appropriate. Medication changes should not be made routinely without a specific clinical reason and consultation with the responsible physician.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/nm-para/page-20.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-20-en.mp3",
     "titleEn": "Protocol A — dual-phase Tc-99m MIBI",
     "captionAr": "بروتوكول A هو الـdual-phase Tc-99m MIBI وهو الأكثر استخدامًا روتينيًا. الحقن: IV Tc-99m MIBI بجرعة للبالغ حوالي ٥٥٥-٩٢٥ MBq (١٥-٢٥ mCi) وبتتظبط حسب البروتوكول المحلي والجهاز. الصور الـearly: حوالي ١٠-١٥ دقيقة بعد الحقن. الصور الـdelayed: حوالي ٩٠-١٥٠ دقيقة بعد الحقن، وممكن تتأخر أكتر لو محتاج. الـfield of view: الرقبة والـmediastinum من الـskull base للـheart base. إضافات: anterior وoblique planar، وpinhole للـthyroid bed لو متاح، وSPECT أو الأفضل SPECT/CT لو متاح ومستدعى.",
     "captionEn": "Protocol A is dual-phase Tc-99m MIBI, a commonly used routine protocol. Injection: IV Tc-99m MIBI with adult activity commonly around 555-925 MBq (15-25 mCi), adjusted to local protocol and equipment. Early images are acquired approximately 10-15 minutes after injection, delayed images approximately 90-150 minutes after injection with later imaging used when needed. The field of view is the neck and mediastinum, ideally from skull base to heart base, with anterior and oblique planar images, pinhole images of the thyroid bed if available, and SPECT or preferably SPECT/CT when available and indicated.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/nm-para/page-21.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-21-en.mp3",
     "titleEn": "Protocol A — practical notes",
     "captionAr": "الجرعة دي مثال لممارسة adult شائعة ومش prescription عالمي؛ اتبع سياسات الجرعة المحلية واحتياطات الحمل وتعليمات الشركة المصنّعة. ومن ناحية التفسير: منطقة uptake focal بتفضل ظاهرة في الصور الـdelayed بينما نشاط الـthyroid بيقل بتدعم وجود hyperfunctioning parathyroid lesion، لكنها مش تشخيص لوحدها.",
     "captionEn": "The activity range is an example of commonly used adult practice, not a universal prescription; follow current local dose policies, pregnancy precautions and the manufacturer's instructions. On interpretation, a focal area of uptake that persists on delayed images while thyroid activity decreases supports a hyperfunctioning parathyroid lesion, but it is not diagnostic in isolation.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/nm-para/page-22.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-22-en.mp3",
     "titleEn": "Protocol B — dual-tracer subtraction, steps 1 and 2",
     "captionAr": "بروتوكول B هو الـdual-tracer subtraction والهدف منه إنه يفرّق نشاط الـthyroid عن نشاط الـparathyroid المشتبه فيه. الخطوة ١: ترسم الـthyroid بصورة بـTc-99m pertechnetate أو 131-I. الخطوة ٢: تصوّر بالـMIBI بتوقيت ووضع مريض مناسبين.",
     "captionEn": "Protocol B is dual-tracer subtraction, and its aim is to distinguish thyroid activity from suspected parathyroid activity. Step 1 maps the thyroid with an image acquired using Tc-99m pertechnetate or 131-I. Step 2 acquires MIBI images with appropriate timing and patient positioning.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/nm-para/page-23.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-23-en.mp3",
     "titleEn": "Protocol B — step 3, subtraction",
     "captionAr": "الخطوة ٣: بعد registration وnormalization مناسِبين، تطرح صورة الـthyroid من صورة الـMIBI. النشاط الـfocal المتبقي خارج الـthyroid أو على حافته ممكن يدل على parathyroid lesion. والتسلسل الدقيق والتوقيت وطريقة معالجة الصور بتعتمد على تركيبة الـtracers والبروتوكول المحلي.",
     "captionEn": "Step 3 subtracts the thyroid image from the MIBI image after suitable image registration and normalization. Focal residual activity outside or at the margin of the thyroid can indicate a parathyroid lesion. The exact sequence, timing and image-processing approach depend on the tracer combination and local protocol.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/nm-para/page-24.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-24-en.mp3",
     "titleEn": "Protocol C — SPECT/CT",
     "captionAr": "بروتوكول C هو الـSPECT/CT اللي بيجمع localization ثلاثي الأبعاد للـtracer مع التفاصيل التشريحية. تغطّي الرقبة والـmediastinum من الـskull base للـheart base لو ممكن، وتخلّي المريض supine مرتاح والرقبة ممدودة بشكل مناسب لو بيتحمّل، وتتجنب الحركة بين الـacquisitions، وتستخدم low-dose CT لتصحيح الـattenuation والـanatomical localization إلا لو فيه داعي لـdiagnostic CT، وتراجع الصور الـfused في axial وcoronal وsagittal. والـSPECT/CT مفيد خصوصًا في الـdeep lesions والـectopic glands والـretroesophageal lesions والـmediastinal adenomas وفي الحالات اللي الـanatomy اتغير فيها بعد الجراحة.",
     "captionEn": "Protocol C is SPECT/CT, which combines three-dimensional tracer localisation with anatomical detail. Cover the neck and mediastinum from the skull base to the heart base where feasible, keep the patient comfortably supine with the neck appropriately extended if tolerated, avoid movement between acquisitions, use a low-dose CT for attenuation correction and anatomical localisation unless diagnostic CT is specifically indicated, and review fused images in axial, coronal and sagittal planes. SPECT/CT is especially useful for deep lesions, ectopic glands, retroesophageal lesions, mediastinal adenomas and localisation in altered postoperative anatomy.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/nm-para/page-25.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Parathyroid scintigraphy — closing",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    }
   ],
   "quiz": [],
   "partLecture": 6,
   "part": null,
   "label": "6",
   "kickerEn": "Lecture 6",
   "kickerAr": "المحاضرة 6"
  },
  {
   "titleAr": "تصوير الكلى النووي — الجزء الأول (Static)",
   "titleEn": "Renal scintigraphy — part 1 (static)",
   "source": "7_Static_renal_scintigraphy.pdf — Dr. Eman Abdelrazek",
   "rangeAr": "١٨ سلايد",
   "rangeEn": "18 slides",
   "summaryAr": "الفرق بين الـstatic والـdynamic renal scintigraphy، وتشريح الكلية ووظايف الـcortex والـmedulla، ومبدأ الـTc-99m DMSA ودواعي استخدامه وتحضيره، والـequipment وتحضير المريض وخطوات الـacquisition، وتفسير الصورة والـrelative renal function والـpitfalls.",
   "summaryEn": "The difference between static and dynamic renal scintigraphy; kidney anatomy and the functions of cortex and medulla; the principle of Tc-99m DMSA, its indications and preparation; equipment, patient preparation and the acquisition workflow; image interpretation, relative renal function and pitfalls.",
   "objectivesAr": [
    "يفرّق بين الـstatic والـdynamic.",
    "يختار الـradiopharmaceutical المناسب.",
    "يجهّز المريض ويضبط الـacquisition.",
    "يحسب الـrelative renal function ويعرف الـpitfalls."
   ],
   "objectivesEn": [
    "Differentiate static from dynamic imaging.",
    "Select the appropriate radiopharmaceutical.",
    "Prepare the patient and set the acquisition.",
    "Calculate relative renal function and know the pitfalls."
   ],
   "n": 7,
   "status": "ready",
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-srenal/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Renal scintigraphy part 1 (static) — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-srenal/page-02.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-02-en.mp3",
     "titleEn": "Learning outcomes",
     "captionAr": "أهداف المحاضرة: إنك تفرّق بين الـstatic cortical imaging والـdynamic renal scintigraphy، وتختار الـradiopharmaceutical المناسب للسؤال السريري، وتجهّز وتضع المريض وتختار الـacquisition parameters، وتعالج الصور وترسم الـROIs.",
     "captionEn": "The outcomes: differentiate static cortical imaging from dynamic renal scintigraphy, select the appropriate radiopharmaceutical for the clinical question, prepare and position patients and choose suitable acquisition parameters, and process the images and draw regions of interest.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-srenal/page-03.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-03-en.mp3",
     "titleEn": "Renal scintigraphy — overview",
     "captionAr": "الـrenal scintigraphy فحص نووي وظيفي بيقيّم توزيع الـtracer على الـcortex، والـperfusion، والـuptake، والـexcretion، والـurinary drainage، وبيكمّل التصوير التشريحي زي الـUS والـCT والـMRI. وليه نوعين: dynamic وstatic.",
     "captionEn": "Renal scintigraphy is a functional nuclear medicine examination that evaluates renal cortical distribution, perfusion, tracer uptake, excretion and urinary drainage, and it complements anatomical imaging such as ultrasound, CT and MRI. It comes in two forms, dynamic and static.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-srenal/page-04.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-04-en.mp3",
     "titleEn": "Anatomy of the kidney",
     "captionAr": "كل كلية فيها cortex وmedulla وsinus/calices، والـnephron هو الوحدة الوظيفية الأساسية اللي بتشيل الـmetabolic waste والمية من الدم. الصورة بتورّي الـurinary tract من قدام: الكليتين والـureters والـbladder والـrenal artery وvein.",
     "captionEn": "Each kidney has a cortex, a medulla and a sinus with calices, and the nephron is the main functional unit, removing metabolic waste and water from the blood. The figure shows the urinary tract from the front, with the kidneys, ureters, bladder, renal artery and vein.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-srenal/page-05.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-05-en.mp3",
     "titleEn": "Function of the renal cortex",
     "captionAr": "الـcortex هو الطبقة الخارجية المايلة للأحمر تحت الـcapsule، وفيه الـglomeruli (شعيرات دموية دقيقة هي وحدات الفلترة الأساسية للـnephrons) مع الـproximal tubules، وده اللي بيفلتر الدم.",
     "captionEn": "The cortex is the outer, reddish layer just beneath the capsule. It contains the glomeruli, the tiny capillary clusters that are the primary filtering units of the nephrons, along with the proximal tubules, and that is where blood is filtered.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-srenal/page-06.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-06-en.mp3",
     "titleEn": "Function of the renal medulla",
     "captionAr": "الـmedulla هي المنطقة الداخلية، ومنظمة على شكل أهرامات (renal pyramids). وظيفتها تركيز البول وتنظيم الماء: مع نزول السائل في الـLoop of Henle والـcollecting ducts بتظبط الماء والأملاح، وده اللي بيعمل الـconcentration.",
     "captionEn": "The medulla is the inner region, organised into cone-shaped renal pyramids. Its job is urine concentration and water balance: as fluid moves deeper through the Loop of Henle and collecting ducts it regulates water, and that is what concentrates the urine.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-srenal/page-07.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-07-en.mp3",
     "titleEn": "Static renal scintigraphy — principle",
     "captionAr": "الـTc-99m DMSA بيتمركز أساسًا في الـfunctioning renal cortex، والمناطق اللي uptake فيها أقل بشكل focal أو wedge-shaped ممكن تكون cortical injury أو scarring — لكن الـacute inflammation والعوامل الفنية والـanatomical variants ممكن تدّي نفس الشكل.",
     "captionEn": "Tc-99m DMSA localises predominantly in the functioning renal cortex. Focal or wedge-shaped areas of reduced uptake may reflect cortical injury or scarring, but acute inflammation, technical factors and anatomical variants can produce a similar picture.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-srenal/page-08.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-08-en.mp3",
     "titleEn": "Principle — tubular uptake",
     "captionAr": "الـfunctional mass بتتشاف بالـDMSA لأنه بيتاخد بواسطة الـproximal tubular cells في الـcortical والـjuxtamedullary nephrons بعد استخراجه من الـperi-tubular space، وبيتبقى في الـcortex، وعشان كده الصورة بتورّي الـcortex مش الـexcretion.",
     "captionEn": "The functional mass is shown with DMSA because it is taken up by the proximal tubular cells of cortical and juxtamedullary nephrons after extraction from the peri-tubular space, and it is retained in the cortex. That is why the image shows the cortex rather than excretion.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-srenal/page-09.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-09-en.mp3",
     "titleEn": "Clinical indications",
     "captionAr": "الـindications: اكتشاف الـrenal scars في متابعة الـUTI عند الأطفال، واكتشاف إصابة الـparenchyma في الـacute febrile pyelonephritis، وتقييم الـrelative renal function لما كلية وظيفتها ضعيفة أو فيها space-occupying lesion، واكتشاف الحالات المرتبطة.",
     "captionEn": "The indications: detection of renal scars in the follow-up of UTI in children; detection of parenchymal involvement during acute febrile pyelonephritis; assessment of relative renal function when one kidney has poor function or a space-occupying lesion; and detection of associated findings.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/nm-srenal/page-10.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-10-en.mp3",
     "titleEn": "Radiopharmaceutical — DMSA",
     "captionAr": "الـradiopharmaceutical هو Tc-99m DMSA، وبيتحضّر بـ99mTc-pertechnetate ولازم يستخدم في خلال ٣٠ دقيقة. والأكسدة بتقلل الـtubular reabsorption وتزود الـurinary excretion، فلازم تتجنبها. وكل ما الـrenal function أحسن كل ما الـuptake أعلى.",
     "captionEn": "The radiopharmaceutical is technetium-99m DMSA, reconstituted with 99mTc-pertechnetate and used within 30 minutes. Oxidation of the product reduces tubular reabsorption and increases urinary excretion, so it must be prevented. The better the renal function, the higher the uptake.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-srenal/page-11.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-11-en.mp3",
     "titleEn": "Equipment",
     "captionAr": "الـequipment: gamma camera براس واحدة أو راسين، بـlow energy high resolution (LEHR) parallel hole collimator، أو pinhole collimator للأطفال الرضع.",
     "captionEn": "The equipment is a single- or double-headed gamma camera with a low energy, high resolution parallel hole collimator, or a pinhole collimator for infants.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-srenal/page-12.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-12-en.mp3",
     "titleEn": "Patient preparation",
     "captionAr": "قبل الحقن: تتأكد من الهوية والـindication والتصوير السابق وتاريخ الـurinary infection، وتشرح الحقن والتصوير المتأخر، وتقيّم الحمل والرضاعة لو ينطبق، وتريّح المريض وتتبع سياسة القسم مع الأطفال.",
     "captionEn": "Before injection: confirm identity, indication, previous imaging and relevant urinary infection history; explain the injection and the delayed imaging and assess pregnancy and breastfeeding where applicable; ensure the patient is comfortable and follow departmental policy for children.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-srenal/page-13.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-13-en.mp3",
     "titleEn": "Acquisition workflow",
     "captionAr": "الـworkflow: تحقن جرعة Tc-99m DMSA في الوريد وتسجّل مكان الحقن، وتستنى الـvalidated uptake interval (عادة ٢-٣ ساعات)، وتضع المريض supine بحيث الكليتين داخل الـfield، وتاخد views posterior ومائلة، ولو محتاج anterior.",
     "captionEn": "The workflow: give the prescribed Tc-99m DMSA activity intravenously and document the injection site, allow the validated uptake interval, commonly about 2 to 3 hours, then position the patient supine with both kidneys in the field and obtain posterior and appropriate oblique views, and an anterior view when needed.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-srenal/page-14.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-14-en.mp3",
     "titleEn": "Image interpretation",
     "captionAr": "في التفسير بتقيّم حجم الكلية وشكلها والـrelative cortical uptake وتجانسها والـfocal defects. الـscar بيبان focal cortical photopenia وأحيانًا contour retraction، ولازم تربط الشك في الـpost-infectious scarring بالـclinical timeline والتصوير القديم.",
     "captionEn": "In interpretation you assess renal size, contour, relative cortical uptake, uniformity and focal defects. A scar may appear as focal cortical photopenia and sometimes contour retraction, and suspected post-infectious scarring must be correlated with the clinical timeline and prior imaging.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-srenal/page-15.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-15-en.mp3",
     "titleEn": "Relative renal function",
     "captionAr": "الـrelative renal function بتتحسب من الـbackground-corrected counts في الـROIs: النسبة = عدد الكلية / (يمين + شمال) × ١٠٠. مثال السلايد: يمين ٥٤٠٠٠ وشمال ٤٦٠٠٠ ← اليمين ٥٤٪ والشمال ٤٦٪.",
     "captionEn": "Relative function is calculated from background-corrected counts in the right and left kidney ROIs: right function % = R / (R + L) x 100, and left = L / (R + L) x 100. In the slide's example, right 54,000 counts and left 46,000 give 54% right and 46% left.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/nm-srenal/page-16.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-16-en.mp3",
     "titleEn": "Pitfalls",
     "captionAr": "الـpitfalls: الحركة، وcounts قليلة، وbackground عالي، وعدم تغطية الكلية كاملة، ووضع الـROI غلط أو background subtraction غير مناسب، وعدم إدخال ectopic kidney في الـfield، والخلط بين الـacute inflammatory defects والـpermanent scars.",
     "captionEn": "The pitfalls: motion, inadequate counts, excessive background or incomplete kidney coverage; incorrect kidney ROI placement or inappropriate background subtraction; failure to include an ectopic kidney in the field of view; and confusing acute inflammatory defects with permanent scars.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/nm-srenal/page-17.jpg",
     "audioAr": "Finals/lecture-07/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-07/audio/slide-17-en.mp3",
     "titleEn": "Case example",
     "captionAr": "السلايد دي حالة: التصوير اتعمل ساعتين بعد الحقن، والجرعة الموصى بها حسب السن والوزن ١-٥ mCi، والمريض supine على dual head gamma camera بـlow-energy parallel-hole collimator، والـcontribution اتحسب بعد تصحيح الـbackground.",
     "captionEn": "This slide is a case: imaging was performed two hours after injection, the recommended dose according to age and weight is 1 to 5 mCi, the patient lay supine on a dual head gamma camera with a low-energy parallel-hole collimator, and the contribution was calculated after background correction.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/nm-srenal/page-18.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Renal scintigraphy",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    }
   ],
   "quiz": [],
   "partLecture": 7,
   "part": null,
   "label": "7",
   "kickerEn": "Lecture 7",
   "kickerAr": "المحاضرة 7"
  },
  {
   "titleAr": "تصوير الكلى النووي — الجزء الثاني (Dynamic)",
   "titleEn": "Renal scintigraphy — part 2 (dynamic)",
   "source": "Renal Scintigraphy Part 2 (Dynamic) — Dr. Eman Abdelrazek",
   "rangeAr": "٣٥ سلايد",
   "rangeEn": "35 slides",
   "summaryAr": "مبدأ الـdynamic renography ومراحلها، والـDTPA والـMAG3، والـequipment والـacquisition، وتفسير المنحنيات والحالات (no obstruction، partial obstruction، total obstruction)، والـdiuretic renal scan ودواعيه وتفاصيله وبروتوكولات الـLasix، وحساب الـT½ والمتغيرات اللي بتأثر عليه.",
   "summaryEn": "The principle and phases of dynamic renography; DTPA and MAG3; equipment and acquisition; reading the curves and the cases of no obstruction, partial obstruction and total obstruction; the diuretic renal scan, its indications, procedure and furosemide timing protocols; and the T half calculation with the variables that affect it.",
   "objectivesAr": [
    "يشرح مراحل الـrenogram.",
    "يختار الـtracer المناسب.",
    "يفسّر حالات الـobstruction.",
    "يعمل ويقيّم الـdiuretic scan."
   ],
   "objectivesEn": [
    "Explain the renogram phases.",
    "Select the right tracer.",
    "Interpret obstruction cases.",
    "Run and interpret the diuretic scan."
   ],
   "n": 8,
   "status": "ready",
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-drenal/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Renal scintigraphy part 2 (dynamic) — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-drenal/page-02.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-02-en.mp3",
     "titleEn": "Learning outcomes",
     "captionAr": "أهداف المحاضرة: تفرّق بين الـstatic cortical imaging والـdynamic renal scintigraphy، وتختار الـradiopharmaceutical المناسب للسؤال السريري، وتجهّز المريض وتختار الـacquisition parameters، وتعالج الصور وترسم الـROIs وتحسب الـdifferential renal function، وتوصف الـpurpose والـworkflow والـsafety والـlimitations، وتتعرف على الـartifacts وتوثّق الـtechnical limitations.",
     "captionEn": "The outcomes are to differentiate static cortical imaging from dynamic renal scintigraphy, select the appropriate radiopharmaceutical for the clinical question, prepare and position patients and select suitable acquisition parameters, process the images, draw regions of interest and calculate differential renal function, describe the purpose, workflow, safety considerations and limitations of the scan, and identify common artifacts and document technical limitations.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-drenal/page-03.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-drenal/page-04.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-04-en.mp3",
     "titleEn": "Renal radionuclide studies — general aim",
     "captionAr": "الدراسات النووية للكلى بتستخدم بشكل شائع وخصوصًا في الأطفال. الهدف إنك تحصل على معلومات وظيفية وتشريحية موثوقة بطريقة non-invasive، وتدي الطبيب معلومات تشخيصية وتنبؤية مع بعض.",
     "captionEn": "Renal radionuclide studies are commonly used procedures, particularly in paediatrics. The goal is to obtain reliable functional and structural information in a non-invasive way and to provide the clinician with both diagnostic and prognostic information.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-drenal/page-05.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-05-en.mp3",
     "titleEn": "Dynamic renal scintigraphy — what it is",
     "captionAr": "الإجراء ده بيتسمى كمان renography أو renogram، لكن دراسات الـgamma camera الحديثة بتشمل أكتر من مجرد تسجيل time-activity curves من مناطق الكلى. الـdynamic renography بتتابع مرور الـradiopharmaceutical في الكلى: المرحلة المبكرة بتعكس tracer delivery/perfusion، والـuptake phase بتعكس الـextraction والـaccumulation، والـexcretory phase بتورّي الحركة للـcollecting systems والـureters والـbladder.",
     "captionEn": "This procedure is also called renography or renogram, although modern gamma camera studies include much more than simply recording time-activity curves from the various regions of the kidneys. Dynamic renography tracks radiopharmaceutical passage through the kidneys: the early phase reflects tracer delivery and perfusion, the uptake phase reflects extraction and accumulation, and the excretory phase shows movement into the collecting systems, ureters and bladder.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-drenal/page-06.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-06-en.mp3",
     "titleEn": "Principle of dynamic renal scintigraphy",
     "captionAr": "المبدأ: بتقيّم uptake الكلى للـtracer، ومروره في الـnephrons، وإخراجه في الـpelvis وبعدين عبر الـureters للـbladder. والـtracer لازم يكون non-reabsorbable وممكن يتحجز بالـglomeruli أو يتفرز بالـrenal tubules أو الاتنين مع بعض.",
     "captionEn": "The principle is that uptake of a tracer substance by the kidneys, its transit through the nephrons and its excretion into the pelvis and then through the ureters into the bladder are evaluated. The tracer should be non-reabsorbable and can be filtered by the glomeruli, excreted by the renal tubules, or a combination of both.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-drenal/page-07.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-07-en.mp3",
     "titleEn": "Nephron and electrolyte handling",
     "captionAr": "الرسم بيورّي الدم وهو داخل الـglomerulus محمّل بالـwaste وبيطلع منه بعد الفلترة، والـnephron بيدخل ويطلع من الـcortex (الخط المتقطع)، والـelectrolytes بتبدّل والبول بيتركّز قبل ما يتصب في الـcalyces. النسب على الرسم: حوالي ٦٥-٧٠٪ من الـNa بيتعاد امتصاصه في الـproximal convoluted tubule، وحوالي ١-٢٪ بس بيوصل للـdistal، وحوالي ٥٪ في الـthick ascending limb، والباقي في الـcollecting duct.",
     "captionEn": "The diagram shows blood entering the glomerulus carrying waste and leaving it filtered; the nephron travels into and out of the cortex (separated by the dashed line), and electrolytes are exchanged and urine concentrated before being excreted into the calyces. The figures shown are about 65-70% sodium reabsorbed in the proximal convoluted tubule, only about 1-2% reaching the distal convoluted tubule, about 5% in the thick ascending limb, and the rest in the collecting duct.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-drenal/page-08.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-08-en.mp3",
     "titleEn": "Filtered versus secreted, and the renogram",
     "captionAr": "الكمية المفلترة بتعتمد على درجة الـprotein binding للـagent في الـplasma، والكمية المفرزة بتعتمد على affinity مواقع النقل في الـproximal tubules للـagent. التغيّر في نشاط الكلية مع الوقت بيتسجل وتتعمل منه time-activity curves من مناطق الكلى (renograms)، وعلى أساس المنحنيات دي ممكن نستخرج مؤشرات أو قياسات مرتبطة بفسيولوجيا الكلى زي uptake function وtransit time وoutflow efficiency. الرسم بيورّي خصائص الـMAG3 والـrenogram والصور، و٧٣٪ من النشاط في البول.",
     "captionEn": "The amount filtered depends on the degree of protein binding of the agent in the plasma, and the amount secreted depends on the affinity of the transport sites in the proximal tubules for the agent. Changes of kidney activity with time are recorded and time-activity curves from the kidney regions are created, the renograms, and from these curves descriptive indices or measurements related to renal physiology may be obtained, such as uptake function, transit time and outflow efficiency. The figure shows MAG3 properties, the renogram and the images, with 73% of the activity in the urine.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-drenal/page-09.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-09-en.mp3",
     "titleEn": "Clinical indications",
     "captionAr": "الدواعي: شك في pelviureteric junction obstruction أو hydronephrosis مش واضح أهمية الوظيفية، والـdifferential renal function وبعض قياسات الـclearance/GFR، وperfusion ووظيفة الـrenal transplant، والمتابعة بعد بعض الإجراءات الـurological، وبعض حالات الـrenovascular hypertension.",
     "captionEn": "The indications are suspected pelviureteric junction obstruction or hydronephrosis with uncertain functional significance; differential renal function and selected renal clearance or GFR assessments; renal transplant perfusion and function; follow-up after selected urological procedures; and selected investigations of renovascular hypertension.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/nm-drenal/page-10.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-10-en.mp3",
     "titleEn": "Technetium-99m DTPA",
     "captionAr": "الـTc-99m DTPA بيتستخدم كـmarker للـGFR بعد الحقن في الـplasma، لأنه تقريبًا مفيش protein binding وclearance من الدم بيحصل بالـfiltration بس.",
     "captionEn": "Technetium-99m DTPA is used as a marker of the GFR after injection into the plasma, because it shows almost no protein binding and blood clearance takes place only by filtration.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-drenal/page-11.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-11-en.mp3",
     "titleEn": "Technetium-99m MAG3",
     "captionAr": "الـTc-99m MAG3 هو الـradiopharmaceutical المفضّل حاليًا للـradionuclide renography. هو strongly protein bound، وأقل من ٢٪ منه بيتفلتر بالـglomeruli.",
     "captionEn": "Technetium-99m MAG3 is currently the radiopharmaceutical of choice for radionuclide renography. It is strongly protein bound and less than 2% of it is filtered by the glomeruli.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-drenal/page-12.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-12-en.mp3",
     "titleEn": "Equipment",
     "captionAr": "مطلوب gamma camera بـlarge FOV عشان الـleft ventricle والكلى والـpelvis والـproximal ureters يبقوا كلهم في الـFOV. والـlow energy parallel hole collimator بـhigh resolution هو المفضل لأشهر agents الـ99mTc. البيانات بتتنقل للكمبيوتر on-line في matrix 128x128 أو 64x64، والـelectronic zoom بيتستخدم في الأطفال الصغيرين.",
     "captionEn": "A large field-of-view gamma camera is required so that the left ventricle of the heart, the kidneys, the pelvis and the proximal ureters are in the field of view. A low-energy, parallel-hole collimator with high resolution is preferred for the most widely used 99mTc agents. The data are transferred to a computer on-line in a 128x128 or 64x64 matrix, and electronic zoom should be used for small children.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-drenal/page-13.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-13-en.mp3",
     "titleEn": "Renogram phases",
     "captionAr": "الـrenogram ليه تلات مراحل: الـvascular phase (flow study) والوقت من الأورطى للكلية حوالي ٣ ثوانٍ، والـparenchymal phase (kidney-to-background) والـTpeak أقل من ٥ دقايق، والـwashout أو الـexcretory phase. والرسم بيورّي الـrenogram curves مع الوقت بالدقايق.",
     "captionEn": "The renogram has three phases: the vascular phase (flow study), with aorta-to-kidney time of about 3 seconds; the parenchymal phase (kidney-to-background), with Tpeak less than 5 minutes; and the washout, or excretory, phase. The figure shows the renogram curves against time in minutes.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-drenal/page-14.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-14-en.mp3",
     "titleEn": "Acquisition of the two phases",
     "captionAr": "الصور بتتقسم جزئين: (A) الـfirst-minute blood flow phase بـframes كل ثانية (أول ١٢ ثانية معروضة)، و(B) الـdynamic phase بـframes كل ٣٠ ثانية (الدقايق ٢-٧ معروضة). المرحلتين مهمين لتقييم وظيفة الـparenchyma وتصريف البول.",
     "captionEn": "The study is split into two parts: (A) the first-minute blood flow phase with frames acquired every second, the first 12 seconds displayed; and (B) the dynamic phase with frames acquired every 30 seconds, minutes 2 to 7 displayed. The phases help assess both parenchymal function and urine drainage.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-drenal/page-15.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-15-en.mp3",
     "titleEn": "Case — no obstruction",
     "captionAr": "حالة بدون obstruction: صور selected وposterior views، والأرقام بتدل على الدقايق بعد الحقن اللي اتصورت عندها صور الـ٢ دقيقة وعليها كمان نقاط الزمن على الـrenogram. E = صورة intensity-enhanced، وFL = first-pass flow (صورة ٣ ثوانٍ).",
     "captionEn": "A case with no obstruction: selected posterior views, where the numbers indicate minutes after injection when 2-minute images were obtained and also the time points on the renogram. E is an intensity-enhanced image and FL is the first-pass flow, a 3-second image.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/nm-drenal/page-16.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-16-en.mp3",
     "titleEn": "Case — partial obstruction, proximal and distal",
     "captionAr": "(A) partial obstruction proximal (ureteropelvic junction) متوسطة: hydronephrosis عند ٢ دقيقة، filling متأخر، وبعدها retention (stasis) في pelvis الكلية اليمين من ٦ لـ٢٢، والـureter بيبان متقطع بدون stasis، والـcortical retention خفيف، والكلية الشمال صغيرة hypofunctioning (atrophic) لكن بتصرّف طبيعي. (A) partial obstruction distal (ureterovesical junction) شديدة: flow ووظيفة الكلية اليمين قليلين وcortical retention واضح، ونشاط delayed عند ٢٠ دقيقة عالي ومستمر (stasis) في الـpelvis والـureter.",
     "captionEn": "Partial proximal obstruction at the ureteropelvic junction, moderate: hydronephrosis at 2 minutes, late filling and then retention (stasis) within the pelvis of the right kidney from 6 to 22; the ureter is seen intermittently without stasis; cortical retention is mild; and the left kidney is small and hypofunctioning (atrophic) but drains normally. Partial distal obstruction at the ureterovesical junction, severe: decreased flow and function of the right kidney with cortical retention, and delayed 20-minute persistent high-intensity activity (stasis) in the pelvis and ureter.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/nm-drenal/page-17.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-17-en.mp3",
     "titleEn": "Case — acute total obstruction",
     "captionAr": "acute total obstruction: impairment شديد في الـflow والوظيفة في الكلية اليمين، وpersistent cortical nephrogram، وعدم رؤية الـdrainage system حتى بعد الـenhancement (22E)، وrising renogram. وعدم رؤية الـureter اليمين حتى بعد الـenhancement (22E) نقطة حرجة في التفريق بين الـtotal obstruction والـstunned kidney.",
     "captionEn": "Acute total obstruction: severe impairment of flow and function in the right kidney, a persistent cortical nephrogram, no visualisation of the drainage system even after enhancement (22E), and a rising renogram. Non-visualisation of the right ureter even after enhancement (22E) is critical in differentiating total obstruction from a stunned kidney.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/nm-drenal/page-18.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-18-en.mp3",
     "titleEn": "Diuretic renal scan — indications",
     "captionAr": "دواعي الـdiuretic renal scan: تقييم الأهمية الوظيفية للـhydronephrosis، وتحديد الحاجة للجراحة (الـobstructive hydronephrosis بتتعالج جراحيًا والـnon-obstructive طبيًا)، ومتابعة تأثير العلاج.",
     "captionEn": "The indications of the diuretic renal scan are to evaluate the functional significance of hydronephrosis, to determine the need for surgery, where obstructive hydronephrosis needs surgery and non-obstructive hydronephrosis medical treatment, and to monitor the effect of therapy.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/nm-drenal/page-19.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-19-en.mp3",
     "titleEn": "Obstruction and the diuretic principle",
     "captionAr": "الـobstruction لخروج البول بتعمل obstructive uropathy (hydronephrosis وhydroureter) وممكن توصل لـobstructive nephropathy بفقدان وظيفة الكلى. ومبدأ الـdiuretic scan: الـhydronephrosis فيها tracer pooling في pelvis متوسعة، والـLasix بيزوّد تدفق البول، فلو فيه obstruction مش هيحصل wash out، ولو مجرد dilatation بدون obstruction هيحصل wash out، وممكن نكمّم معدل الـwashout بالـT½.",
     "captionEn": "Obstruction to urine outflow leads to obstructive uropathy, hydronephrosis and hydroureter, and may lead to obstructive nephropathy with loss of renal function. The diuretic scan principle is that in hydronephrosis the tracer pools in a dilated renal pelvis, Lasix increases urine flow, so an obstructed system will not wash out while a dilated but non-obstructed system will wash out, and the rate of washout can be quantified as the T half.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/nm-drenal/page-20.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-20-en.mp3",
     "titleEn": "Diuretic renal scan — indications (continued)",
     "captionAr": "نفس الدواعي مرة تانية: تقييم الأهمية الوظيفية للـhydronephrosis، وتحديد الحاجة للجراحة (obstructive = جراحة، non-obstructive = علاج طبي)، ومتابعة تأثير العلاج.",
     "captionEn": "The same indications are repeated: evaluate the functional significance of hydronephrosis, determine the need for surgery, with obstructive hydronephrosis treated surgically and non-obstructive hydronephrosis medically, and monitor the effect of therapy.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/nm-drenal/page-21.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-21-en.mp3",
     "titleEn": "Procedure — preparation, tracer and acquisition",
     "captionAr": "تحضير المريض: hydration للبالغين oral أو ٣٦٠ مل/م² IV على ٣٠ دقيقة، وللأطفال ١٠-١٥ مل/كجم من D5 0.3-0.45% NS، والـvoiding قبل الحقن، وهل يحتاج bladder catheterization. الـtracer: Tc-99m MAG3 بجرعة ٥-١٠ mCi وهو المفضل على الـDTPA. الـacquisition: supine لحد ما الـpelvis يتملى وممكن الجلوس بعد الـLasix، والـflow (angiogram) ٢-٣ ثوانٍ/frame لمدة دقيقة.",
     "captionEn": "Patient preparation: hydration for adults orally or 360 ml/m2 intravenously over 30 minutes, and for children 10-15 ml/kg of D5 0.3-0.45% NS; void before injection; and consider bladder catheterisation. The tracer is Tc-99m MAG3, 5-10 mCi, preferred over DTPA. Acquisition is supine until the pelvis is full, with a switch to sitting after Lasix possible, and the flow (angiogram) at 2-3 seconds per frame for 1 minute.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/nm-drenal/page-22.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-22-en.mp3",
     "titleEn": "Procedure — dynamic phase and Lasix rules",
     "captionAr": "الـdynamic: ١٥-٣٠ ثانية/frame لمدة ٢٠-٣٠ دقيقة. void قبل الـLasix. الـLasix: ٤٠ مجم للبالغ و١ مجم/كجم للطفل IV عند حوالي ١٠-٢٠ دقيقة (لما الـpelvis يتملى) أو عند ١٥ دقيقة (طريقة F-15)، والـacquisition لمدة ٣٠ دقيقة بعد الـLasix، وتقيّم كفاية الـdiuresis وتقيس الـvoided volume، والبالغ بيعمل حوالي ٢٠٠-٣٠٠ مل بول بعد الـLasix. ومتديش Lasix لو: الـcollecting system لسه بيتملى، أو مش ممتلئ عند ٦٠ دقيقة، أو بيصرّف تلقائيًا، أو الوظيفة الـipsilateral ضعيفة (أقل من ٢٠٪).",
     "captionEn": "The dynamic phase runs at 15-30 seconds per frame for 20-30 minutes. Void before Lasix. Lasix is 40 mg for adults and 1 mg/kg for children intravenously at about 10-20 minutes, when the pelvis is full, or at 15 minutes by the F-15 method; acquisition continues for 30 minutes after Lasix; assess the adequacy of diuresis and measure the voided volume, with adults producing about 200-300 ml of urine after Lasix. Do not give Lasix if the collecting system is still filling, is not full by 60 minutes, drains spontaneously, or if ipsilateral function is poor, under 20%.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/nm-drenal/page-23.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-23-en.mp3",
     "titleEn": "Furosemide timing protocols",
     "captionAr": "بروتوكولات توقيت الـfurosemide: الـF بتعني furosemide (Lasix)، والرقم بيدل على وقت إعطاء الـfurosemide بالنسبة لحقن الـradiopharmaceutical (الوقت صفر) مش بداية تصوير الـacquisition. F-15: الحقن ١٥ دقيقة قبل الـtracer (furosemide ثم ١٥ دقيقة ثم tracer). F0: مع الـtracer في نفس الوقت. F+15: ١٥ دقيقة بعد الـtracer (tracer ثم ١٥ دقيقة ثم furosemide).",
     "captionEn": "The furosemide timing protocols: F means furosemide, Lasix, and the number indicates when furosemide is administered in relation to the radiopharmaceutical injection, time 0, not the start of image acquisition. F-15 gives furosemide 15 minutes before the tracer; F0 gives furosemide at the same time as the tracer; F+15 gives furosemide 15 minutes after the tracer.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 24,
     "img": "Assets/nm-drenal/page-24.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-24.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-24-en.mp3",
     "titleEn": "Comparing the timing protocols",
     "captionAr": "F-15: الـfurosemide بيتدي الأول فالـdiuresis بتكون قايمة وقت حقن الـtracer، وممكن يفيد في حالات مختارة زي متابعة دراسة F0 غير حاسمة، لكنه مش بيوفر baseline drainage phase بدون تدخل. F0: الـfurosemide والـtracer بيتحقنوا مع بعض، بسيط وشائع وبيتجنب تأخير حقنة منفصلة. F+15: الـtracer بيتحقن الأول فيسمح بفترة أولية لتقييم الـuptake والـdrainage، وبعد ١٥ دقيقة يتدي الـfurosemide، وF+20 كمان بروتوكول delayed-diuretic شائع. والتفسير بيتعمل حسب البروتوكول اللي اتعمل فعلًا.",
     "captionEn": "With F-15 furosemide is given first, so diuresis is established when the tracer is injected; it may be useful in selected cases including follow-up after an indeterminate F0 study, but it does not provide an untreated baseline drainage phase. With F0 furosemide and tracer are injected simultaneously; it is simple, commonly used and avoids a separate injection delay. With F+15 the tracer is injected first, allowing an initial period to assess uptake and drainage, and furosemide is given 15 minutes later; F+20 is also a widely used delayed-diuretic protocol. Interpret results according to the protocol actually used.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 25,
     "img": "Assets/nm-drenal/page-25.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-25.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-25-en.mp3",
     "titleEn": "Normal and abnormal Lasix renogram",
     "captionAr": "السلايد بيقارن الـnormal Lasix renogram بالـabnormal Lasix renogram كجزء من إجراء الـdiuretic renal scan، والفرق بينهم هو اللي بيحدد لو فيه obstruction ولا لأ.",
     "captionEn": "The slide compares the normal Lasix renogram with the abnormal Lasix renogram as part of the diuretic renal scan procedure, and the difference between them is what determines whether there is obstruction.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 26,
     "img": "Assets/nm-drenal/page-26.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 27,
     "img": "Assets/nm-drenal/page-27.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 28,
     "img": "Assets/nm-drenal/page-28.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-28.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-28-en.mp3",
     "titleEn": "Case — left hydronephrosis in a 3-week-old baby",
     "captionAr": "حالة: hydronephrosis في الكلية الشمال عند طفل عمره ٣ أسابيع. الصور بتورّي الـrenogram والـimages بتاعة الحالة.",
     "captionEn": "A case of left hydronephrosis in a 3-week-old baby, with the renogram and images of the case.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 29,
     "img": "Assets/nm-drenal/page-29.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-29.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-29-en.mp3",
     "titleEn": "Case — left UPJ obstruction",
     "captionAr": "حالة: obstruction في الـUPJ (ureteropelvic junction) على الشمال، والصور بتورّي الـrenogram والـimages.",
     "captionEn": "A case of left UPJ (ureteropelvic junction) obstruction, with the renogram and images.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 30,
     "img": "Assets/nm-drenal/page-30.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-30.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-30-en.mp3",
     "titleEn": "Case — left UPJ obstruction (continued)",
     "captionAr": "تكملة حالة الـUPJ obstruction على الشمال بالصور والمنحنى.",
     "captionEn": "Continued images and curve of the left UPJ obstruction case.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 31,
     "img": "Assets/nm-drenal/page-31.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-31.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-31-en.mp3",
     "titleEn": "Case — left UPJ obstruction (continued)",
     "captionAr": "تكملة حالة الـUPJ obstruction على الشمال بالصور والمنحنى.",
     "captionEn": "Continued images and curve of the left UPJ obstruction case.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 32,
     "img": "Assets/nm-drenal/page-32.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 33,
     "img": "Assets/nm-drenal/page-33.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-33.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-33-en.mp3",
     "titleEn": "T half — definition and cut-offs",
     "captionAr": "الـT½ هو الوقت اللازم لخروج ٥٠٪ من الـtracer من الوحدة المتوسعة، أي الوقت اللازم لنزول النشاط لـ٥٠٪ من الـpeak. القيم: normal أقل من ١٠ دقايق، وobstructed أكبر من ٢٠ دقيقة، وindeterminate بين ١٠ و٢٠ دقيقة.",
     "captionEn": "T half is the time required for 50% of the tracer to leave the dilated unit, that is the time required for activity to fall to 50% of peak. Normal is less than 10 minutes, obstructed is more than 20 minutes, and indeterminate is 10 to 20 minutes.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 34,
     "img": "Assets/nm-drenal/page-34.jpg",
     "audioAr": "Finals/lecture-08/audio/slide-34.mp3",
     "audioEn": "Finals/lecture-08/audio/slide-34-en.mp3",
     "titleEn": "Variables influencing the T half value",
     "captionAr": "الـT½ بيتأثر بمتغيرات كتير: نوع الـtracer، وحالة الـhydration، وحجم الـpelvis المتوسعة، وbladder catheterization، وجرعة الـLasix، ووظيفة الكلى (الاستجابة للـLasix)، والـROI (كلية ولا pelvis)، وطريقة حساب الـT½ (من الحقن ولا من الاستجابة، وcurve fit).",
     "captionEn": "The T half is influenced by several variables: the tracer, the state of hydration, the volume of the dilated pelvis, bladder catheterisation, the dose of Lasix, renal function and its response to Lasix, the ROI chosen, whether kidney or pelvis, and the method of calculating the T half, from injection or from the response, and the curve fit.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 35,
     "img": "Assets/nm-drenal/page-35.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    }
   ],
   "quiz": [],
   "partLecture": 8,
   "part": null,
   "label": "8",
   "kickerEn": "Lecture 8",
   "kickerAr": "المحاضرة 8"
  },
  {
   "titleAr": "تصوير القلب النووي (Cardiac Scintigraphy)",
   "titleEn": "Cardiac scintigraphy",
   "source": "Cardiac Scintigraphy, Lec 10 — Dr. Eman Abdelrazek",
   "rangeAr": "١٩ سلايد",
   "rangeEn": "19 slides",
   "summaryAr": "مبدأ الـmyocardial perfusion imaging والـreversible والـfixed defects والدواعي، والـMIBI والـtetrofosmin والـThallium-201، ومكونات الدراسة والـstress-rest workflow، وطرق الـstress (exercise وvasodilator وdobutamine)، وتحضير المريض وتجهيز الجهاز، والـthallium redistribution، وأمان المريض والحماية من الإشعاع.",
   "summaryEn": "The principle of myocardial perfusion imaging, reversible and fixed defects and the indications; MIBI, tetrofosmin and thallium-201; study components and the stress-rest workflow; exercise, vasodilator and dobutamine stress; patient preparation and room readiness; thallium redistribution; and patient safety and radiation protection.",
   "objectivesAr": [
    "يفهم مبدأ الـperfusion imaging.",
    "يختار الـtracer والـstress method.",
    "يجهّز المريض والجهاز.",
    "يميّز الـartifacts ويطبّق الـquality control."
   ],
   "objectivesEn": [
    "Understand perfusion imaging.",
    "Choose the tracer and stress method.",
    "Prepare the patient and the room.",
    "Recognise artifacts and apply quality control."
   ],
   "n": 9,
   "status": "ready",
   "slides": [
    {
     "n": 1,
     "img": "Assets/nm-cardiac/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Cardiac scintigraphy — title slide",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/nm-cardiac/page-02.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-02-en.mp3",
     "titleEn": "Learning objectives",
     "captionAr": "الأهداف: إنك تشرح الغرض والمبادئ الأساسية للـmyocardial perfusion imaging، وتحدد الـradiopharmaceuticals وطرق الـstress الشائعة، وتجهّز المريض والجهاز بأمان، وتعمل الـstress/rest workflow وتصوّر صور تشخيصية، وتتعرف على الـartifacts وتعمل فحوصات الـquality control الأساسية، وتفهم parameters الـgated SPECT وأهمية جودة الـECG.",
     "captionEn": "By the end of this lecture the student should be able to explain the purpose and basic principles of myocardial perfusion imaging; identify common radiopharmaceuticals and stress methods; prepare patients and equipment safely; perform the assigned stress/rest workflow and acquire diagnostic images; recognise common artifacts and apply basic quality-control checks; and understand gated SPECT parameters and the importance of ECG quality.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/nm-cardiac/page-03.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-03-en.mp3",
     "titleEn": "Myocardial perfusion imaging — principle",
     "captionAr": "الـMPI فحص نووي وظيفي بيقيّم التوزيع النسبي لتدفق الدم للـmyocardium وقت الـstress ووقت الـrest. بيتم حقن perfusion tracer في الوريد، وبيتاخد بواسطة الـviable myocardial cells بنسبة الـregional delivery والـextraction الخاص بالـtracer. والصور بتتاخد بـgamma camera (SPECT) أو جهاز PET.",
     "captionEn": "Myocardial perfusion imaging is a functional nuclear medicine examination that evaluates the relative distribution of blood flow to the myocardium at stress and rest. A perfusion tracer is injected intravenously and taken up by viable myocardial cells in proportion to regional delivery and tracer-specific extraction. Images are acquired with a gamma camera (SPECT) or a PET system.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/nm-cardiac/page-04.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-04-en.mp3",
     "titleEn": "Rest and stress myocardial blood flow",
     "captionAr": "الرسم بيقارن تدفق الدم للـmyocardium وقت الـrest ووقت الـstress، وده أساس المقارنة بين الصورتين في الفحص.",
     "captionEn": "The figure compares myocardial blood flow at rest and at stress, which is the basis of comparing the two sets of images in the study.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/nm-cardiac/page-05.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-05-en.mp3",
     "titleEn": "Reversible versus fixed defects",
     "captionAr": "صور الـstress بتتقارن بصور الـrest. الـdefect اللي بيظهر في الـstress وبيتحسن أو بيختفي في الـrest بيتسمى reversible وممكن يدل على inducible ischemia. والـdefect اللي بيفضل موجود في الـstress والـrest اسمه fixed، واحتمالاته scar أو infarction أو attenuation artifact أو أسباب تانية. وتفسير الصور من مسؤولية الطبيب المعتمد. والرسم بيورّي الـvertical axis والـhorizontal axis.",
     "captionEn": "Stress images are compared with rest images. A defect present during stress but improving or resolving at rest is generally called reversible and may indicate inducible ischemia. A defect persisting at stress and rest is fixed, and possibilities include scar or infarction, attenuation artifact or other causes. Image interpretation belongs to the authorised physician. The figure shows the vertical and horizontal axes.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/nm-cardiac/page-06.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-06-en.mp3",
     "titleEn": "Clinical indications",
     "captionAr": "الدواعي: تقييم الـcoronary artery disease المشتبه فيه أو المعروف وتقييم الـischemia والـrisk، والتقييم بعد الـrevascularization لما يكون مستدعى سريريًا، وتقييم الـmyocardial viability في حالات مختارة، وتقصّي الأعراض لما الفريق السريري يشوف إن الـMPI مناسب.",
     "captionEn": "The indications are evaluation of suspected or known coronary artery disease with assessment of ischemia and risk; evaluation after revascularisation when clinically indicated; assessment of myocardial viability in selected patients; and investigation of symptoms when the clinical team considers MPI appropriate.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/nm-cardiac/page-07.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-07-en.mp3",
     "titleEn": "Radiopharmaceuticals",
     "captionAr": "التلات أدوية: (١) Tc-99m sestamibi (MIBI) وهو lipophilic cation بيدخل الـviable myocardial cells وبيتمركز أساسًا في الـmitochondria، وredistribution عنده قليل نسبيًا، وبيستخدم بشكل واسع في SPECT MPI. (٢) Tc-99m tetrofosmin وهو perfusion agent بـtechnetium وuptake في الـviable tissue وredistribution محدود. (٣) Thallium-201 وهو بيتعمل بالـcyclotron ونصف عمره ٧٢.٩١ ساعة، وهو potassium analogue بيتنقل للـviable myocardial cells، وليه redistribution وبيستخدم في بروتوكولات مختارة منها تقييم الـviability، لكنه بيحمّل إشعاع أكتر من بروتوكولات الـTc-99m الحديثة.",
     "captionEn": "The tracers are: technetium-99m sestamibi, a lipophilic cation that enters viable myocardial cells and localises mainly in mitochondria, with relatively minimal redistribution and wide use for SPECT MPI; technetium-99m tetrofosmin, a technetium-labelled perfusion agent with myocardial uptake in viable tissue and limited redistribution; and thallium-201, produced by cyclotron with a half-life of 72.91 hours, a potassium analogue transported into viable myocardial cells with redistribution properties, used in selected protocols including viability assessment but generally with a higher radiation burden than contemporary Tc-99m protocols.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/nm-cardiac/page-08.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-08-en.mp3",
     "titleEn": "Typical study components",
     "captionAr": "مكونات الدراسة المعتادة: stress only، أو rest-stress، أو stress-rest، أو بروتوكولات اليومين. والتسلسل والنشاط بيعتمدوا على السؤال السريري وحساسية الكاميرا والـbody habitus والـtracer والبروتوكول المحلي واستراتيجية تحسين الجرعة الإشعاعية. والـstress-first ممكن يسمح بإلغاء تصوير الـrest لو صور الـstress طلعت طبيعية والطبيب المشرف وافق.",
     "captionEn": "The typical components are stress only, rest-stress, stress-rest, or two-day protocols. The sequence and activity depend on the clinical question, camera sensitivity, body habitus, tracer, local protocol and radiation-optimisation strategy. Stress-first imaging may allow rest imaging to be omitted when stress images are normal and the supervising physician approves.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/nm-cardiac/page-09.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-09-en.mp3",
     "titleEn": "Stress-rest protocol walkthrough",
     "captionAr": "في بروتوكول stress-rest: بيبدأ بالـstress، والمريض بيمشي على treadmill عشان يـstress قلبه، ولو مش قادر الطبيب بيديله Dobutamine عشان يسرّع القلب ويحاكي المجهود. الـECG بيراقب نظم القلب والضغط بيتقاس كذا مرة، والـtracer بيتحقن في الوريد حوالي دقيقة قبل ما المريض يوقف المجهود، وبعدها بينام على طاولة التصوير والكاميرا بتلف حول الصدر حوالي ٣٠ دقيقة. وبعدها الـrest: المريض يفضل في القسم وميمارش رياضة لمدة ٤ ساعات، وبعدها يتكرر الفحص وهو مرتاح بدون مجهود.",
     "captionEn": "In the stress-rest protocol the test starts with the stress part: the patient walks on a treadmill to stress the heart, or if unable the doctor gives Dobutamine to accelerate the heart and simulate exercise. Heart rhythm is monitored with an ECG and blood pressure is recorded several times; the tracer is injected intravenously about 1 minute before the patient stops exercising, then the patient lies flat on the imaging table while the camera circles slowly around the chest for about 30 minutes. For the rest part the patient stays in the department and does not exercise for 4 hours, then the test is repeated at rest with no exercise.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/nm-cardiac/page-10.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-10-en.mp3",
     "titleEn": "Exercise stress",
     "captionAr": "الـexercise stress غالبًا treadmill أو bicycle مع مراقبة مستمرة للـECG والأعراض. والـtechnologist بيسجل الـworkload والمدة والأعراض ونبض القلب والضغط وملاحظات الـECG. وحقن الـtracer بيتنسّق مع فريق الـstress عند الـendpoint المحدد، والتوقيت حرج. والمراقبة بتستمر خلال الـrecovery.",
     "captionEn": "Exercise stress is usually treadmill or bicycle exercise with continuous ECG and symptom monitoring. The technologist documents workload, duration, symptoms, heart rate, blood pressure and ECG observations. Tracer injection is coordinated with the stress team at the prescribed endpoint and timing is critical. Continue monitoring during recovery.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/nm-cardiac/page-11.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-11-en.mp3",
     "titleEn": "Vasodilator and dobutamine stress",
     "captionAr": "الـvasodilator stress: الـadenosine أو dipyridamole أو regadenoson بيزودوا تدفق الدم في الـcoronary arteries وممكن يظهروا فروق نسبية في التدفق، وبيتّبع بروتوكول التوقيت والحقن/الـinfusion بالظبط. والكافيين والـmethylxanthines ممكن يقللوا الاستجابة، فتحضير المريض لازم يتبع تعليمات المؤسسة الحالية. والـdobutamine stress بيتستخدم في حالات مختارة لما الـexercise أو الـvasodilator مش مناسبين، وبيزود النبض واحتياج الـmyocardium للأكسجين، وبيحتاج مراقبة قريبة للـECG والضغط وزيادة جرعة تحت إشراف الطبيب.",
     "captionEn": "Vasodilator stress uses adenosine, dipyridamole or regadenoson to increase coronary blood flow and may reveal relative flow differences, following the exact timing and infusion or injection protocol; caffeine and methylxanthines can blunt the response, so patient preparation must follow current institutional instructions. Dobutamine stress is used in selected patients when exercise or vasodilator stress is unsuitable; it increases heart rate and myocardial oxygen demand and requires close ECG and blood-pressure monitoring with physician-supervised dose escalation.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/nm-cardiac/page-12.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-12-en.mp3",
     "titleEn": "Patient preparation and screening",
     "captionAr": "التحضير والـscreening: (١) تأكيد هوية المريض بالمعرّفات المعتمدة والفحص المطلوب ومتطلبات الموافقة. (٢) التأكد من الحمل والرضاعة حسب السياسة المحلية. (٣) مراجعة التاريخ السريري والتدخلات التاجية السابقة والأدوية المهمة والحساسية والحركة والسكري والربو/الـbronchospasm وتاريخ الـseizures وأمراض الـconduction والقدرة على المجهود. (٤) وقبل الـvasodilator stress: تعليمات مكتوبة وشفهية عن المشروبات والأكل اللي فيه كافيين — القهوة والشاي والكولا ومشروبات الطاقة والشوكولاتة والأدوية اللي فيها methylxanthine — ومدة الامتناع بتختلف حسب الـagent والدليل الحالي.",
     "captionEn": "The preparation and screening steps are: confirm patient identity using approved identifiers, the requested study and consent requirements; verify pregnancy and breastfeeding status according to local policy; review the clinical history, prior coronary interventions, relevant medications, allergies, mobility, diabetes, asthma or bronchospasm, seizure history, conduction disease and ability to exercise; and before vasodilator stress provide written and verbal instructions about caffeine-containing drinks and foods, coffee, tea, cola, energy drinks, chocolate and methylxanthine-containing medicines, with an abstinence interval that varies by agent and current guideline.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/nm-cardiac/page-13.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-13-en.mp3",
     "titleEn": "Patient preparation and screening — continued",
     "captionAr": "تكملة التحضير: (٥) استخدم البروتوكول المحلي الحالي ومتفترضش مدة واحدة للكل. (٦) إيقاف الأدوية لازم يكون بإذن الطبيب. (٧) عند الوصول: سجّل النبض والضغط والأعراض والـECG الأساسي، وأعمل IV line موثوق، واشرح الإجراء والأعراض المؤقتة المحتملة، وشيل المعادن المعترضة المناسبة، وتأكد من توفر أجهزة الطوارئ والفريق المدرب.",
     "captionEn": "Continuing the preparation: use the current local protocol rather than assuming one universal interval; medication withholding must be authorised by the physician; and on arrival record baseline pulse, blood pressure, symptoms and ECG, establish a reliable IV line, explain the procedure and possible transient symptoms, remove interfering metal where appropriate, and ensure emergency equipment and trained staff are available.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/nm-cardiac/page-14.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-14-en.mp3",
     "titleEn": "Equipment and room readiness",
     "captionAr": "تجهيز الجهاز والغرفة: (١) gamma camera بـcollimator وenergy window مناسبين. (٢) نظام ECG gating وtreadmill/bicycle للـstress أو تجهيز الـpharmacologic stress. (٣) dose calibrator وتجهيزات التعامل مع الحقن والـvial المحجّبة، ومستلزمات الـIV، ومقياس ضغط وpulse oximeter حسب الحاجة، وأكسجين وشفط وdefibrillator وأدوية إنعاش حسب سياسة المعمل. (٤) اعمل الـquality control اليومي وفحوصات الـenergy peaking والـuniformity حسب الشركة المصنعة وجدول القسم. (٥) تأكد من الـECG leads وإشارة الـgating وحركة طاولة الكاميرا والتواصل مع المريض ونظام نداء الطوارئ. (٦) تحقق من هوية الـradiopharmaceutical والنشاط ووقت المعايرة وملصق المريض وحالة الـexpiry والـquality control.",
     "captionEn": "Equipment and room readiness: a gamma camera with the appropriate collimator and energy window; an ECG gating system and a stress treadmill or bicycle or pharmacologic stress setup; a dose calibrator, shielded syringe and vial handling equipment, IV supplies, blood-pressure monitor and pulse oximeter as indicated, and oxygen, suction, defibrillator and resuscitation drugs per laboratory policy; perform daily system quality control and energy peaking and uniformity checks according to the manufacturer and department schedule; confirm ECG leads, gating signal, camera table movement, patient communication and the emergency call system; and verify radiopharmaceutical identity, activity, calibration time, patient label and expiry or quality-control status.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/nm-cardiac/page-15.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-15-en.mp3",
     "titleEn": "Thallium-201 redistribution",
     "captionAr": "الـredistribution ظاهرة في الطب النووي بتستخدم لتقييم تدفق الدم (الـperfusion) وحيوية الأنسجة في عضلة القلب. ولأن الـthallium-201 بيتصرف شبه البوتاسيوم وبيدخل خلايا القلب السليمة بالـactive transport، توزيعه بيتغير مع الوقت: مستوى الدم بيقل، والـtracer بيطلع من الأنسجة الطبيعية أسرع من المناطق اللي فيها تدفق دم أقل.",
     "captionEn": "Thallium-201 redistribution is a nuclear medicine phenomenon used to evaluate blood flow, or perfusion, and tissue viability in the myocardium. Because thallium-201 acts similarly to potassium and enters healthy heart cells by active transport, its distribution changes over time as blood levels drop and the tracer washes out of normal tissue faster than from areas with reduced blood flow.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/nm-cardiac/page-16.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-16.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-16-en.mp3",
     "titleEn": "Initial uptake and redistribution",
     "captionAr": "الـinitial uptake: بعد الحقن فورًا وقت الـstress أو الـrest، الـthallium-201 بيدخل خلايا القلب بنسبة تدفق الدم، فالمناطق اللي فيها شرايين ضيقة أو تدفق أقل بتاخد tracer أقل، وده بيعمل perfusion defect على الصور المبكرة. والـredistribution في التصوير المتأخر: على مدى ٣-٤ ساعات وأحيانًا لحد ٢٤ ساعة، الـthallium-201 بيتشال أبطأ من المناطق ناقصة التدفق مقارنة بالـmyocardium الطبيعي.",
     "captionEn": "Initial uptake: immediately after injection, during stress or rest, thallium-201 enters heart cells in proportion to blood flow, so areas with narrowed arteries or reduced flow take up less tracer and create a perfusion defect on early scans. Redistribution on delayed imaging: over the next 3 to 4 hours, and sometimes up to 24 hours, thallium-201 clears more slowly from under-perfused regions than from normal myocardium.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 17,
     "img": "Assets/nm-cardiac/page-17.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-17-en.mp3",
     "titleEn": "Patient safety and radiation protection",
     "captionAr": "الأمان والحماية من الإشعاع: (١) التزم بالـALARA واستخدم أقل نشاط يدّي جودة تشخيصية تحت البروتوكول المعتمد. (٢) حسّن الـacquisition وامنع تكرار الفحوصات من غير داعي. (٣) استخدم الوقت والمسافة والحجب للحماية المهنية، والبس dosimeters، واتبع إجراءات مراقبة التلوث والنفايات. (٤) أثناء الـstress testing المراقبة المستمرة والوصول الفوري لأجهزة الإنعاش والفريق المدرب أساسيين. (٥) اعرف وبلّغ فورًا عن ألم الصدر أو ضيق النفس الشديد أو الإغماء أو انخفاض/ارتفاع الضغط المهم أو الاضطراب النظمي الخطير أو الـbronchospasm أو الـseizure أو أي أعراض مقلقة.",
     "captionEn": "Patient safety and radiation protection: maintain ALARA and use the lowest activity that produces diagnostic quality under the validated protocol; optimise acquisition and avoid unnecessary repeat scans; use time, distance and shielding for occupational protection, wear personal dosimeters and follow local contamination monitoring and waste procedures; during stress testing continuous monitoring and immediate access to resuscitation equipment and trained personnel are essential; and recognise and promptly report chest pain, severe dyspnoea, syncope, significant hypotension or hypertension, serious arrhythmia, bronchospasm, seizure or other concerning symptoms.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/nm-cardiac/page-18.jpg",
     "audioAr": "Finals/lecture-09/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-09/audio/slide-18-en.mp3",
     "titleEn": "Safety — stopping, advice and follow-up",
     "captionAr": "تكملة الأمان: (٦) إيقاف أو تعديل الفحص بيكون بتوجيه طبيب الـstress وبروتوكول الطوارئ بس. (٧) بعد الفحص إدّي نصائح الأمان الإشعاعي حسب الـradiopharmaceutical والنشاط المعطى. (٨) سياسة الرضاعة والحمل واللوائح المحلية. (٩) شجّع السوائل والـvoiding المتكرر لما يكون مناسبًا سريريًا.",
     "captionEn": "Continuing safety: stop or modify testing only under the stress physician's direction and emergency protocol; after the examination give radiation-safety advice according to the radiopharmaceutical and the administered activity; follow breastfeeding and pregnancy policy and local regulations; and encourage fluids and frequent voiding when clinically appropriate.",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/nm-cardiac/page-19.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": false
    }
   ],
   "quiz": [],
   "partLecture": 9,
   "part": null,
   "label": "9",
   "kickerEn": "Lecture 9",
   "kickerAr": "المحاضرة 9"
  }
 ]
};
