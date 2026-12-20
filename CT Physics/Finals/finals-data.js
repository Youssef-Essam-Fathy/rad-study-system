/* Finals — CT Physics. Built from the source PDFs in Infection/Originals.
   Every slide carries an Arabic (Egyptian) and an English voice explanation; questions stay English. */
const FINALS ={
 "subject": "ct-physics",
 "version": 1,
 "lectures": [
  {
   "n": 1,
   "status": "ready",
   "titleAr": "المحاضرة — المبادئ الأساسية لفيزياء التصوير المقطعي",
   "titleEn": "Lecture 1 — Basic principles of computed tomography physics",
   "source": "CT 1st lecture.pptx",
   "rangeAr": "٢٣ سلايد",
   "rangeEn": "23 slides",
   "summaryAr": "المحاضرة دي بتغطي أساسيات فيزياء الـ CT: الفرق بين الـ conventional radiography (2D) والـ CT (سلسلة X-rays من زوايا مختلفة بتتجمع في 3D model بالكمبيوتر)، ومعنى الاسم (Tomo = picture و Graphy = to write)، ومكوّنات الـ CT acquisition system السبعة، وصورة داخل الـ gantry بأرقامها، وprinciple of work (الـ x-ray tube بيلف حوالين المريض والـ detectors قصاده بالظبط). وبعدها الـ x-ray production: الـ tube كـ energy converter (1% x-radiation و 99% heat)، والـ filament والـ target وباقي المكوّنات، وليه الـ window من beryllium، والـ cathode filament من tungsten 0.2 mm والـ anode بـ angle 5º–15º. الجزء التاني بيدخل في تفاصيل الـ generator: الـ kVp والـ keV والـ mA والـ power، والـ focal spot حوالي 1 mm، و<1% من الطاقة بتتحول إشعاع، والـ elastic و inelastic interactions، والتلات interactions (outer shell للحررارة، inner shell للـ characteristic radiation، nucleus field للـ Bremsstrahlung) وخطوات كل واحدة وأرقام التنجستن (Kα = 59.3 keV و Kβ = 67.6 keV)، وإن 80% من الـ x-rays bremsstrahlung، والـ cathode assembly (فلامنتين wide و small)، والـ anode assembly (fixed و rotating) والتنجستن والـ rhenium. وآخر جزء: خصائص الـ X-ray السبعة، والـ detection of x-rays (down-conversion و secondary quanta و phosphors/scintillating ceramics/pressurized xenon والـ ADC)، وليه أشعة X و gamma مفيدة (penetrating ability و penetration هو inverse of attenuation)، وعوامل النفاذ (energy و atomic number و density و thickness)، والـ photon range والـ average range والقانون Average Range = 1/µ.",
   "summaryEn": "This lecture covers the basics of CT physics: the difference between conventional radiography, which gives a 2D image, and CT, a series of X-rays taken from different angles and assembled into a 3D model by a computer; what the name means, Tomo for picture and Graphy for to write; the seven CT acquisition system components; an annotated internal view of the gantry; and the principle of work, with a rotating x-ray source around the patient and detectors directly opposite it. It then covers x-ray production: the tube as an energy converter with 1 percent x-radiation and 99 percent heat, the filament and target and the other components, why the window is beryllium, the 0.2 mm tungsten cathode filament and the anode set at 5 to 15 degrees. The middle part goes into the generator: kVp, keV, mA and power, a focal spot of about 1 mm, under 1 percent of the energy becoming radiation, elastic and inelastic interactions, and the three interactions, outer shell for heat, inner shell for characteristic radiation and nucleus field for Bremsstrahlung, with their steps and the tungsten values K alpha 59.3 keV and K beta 67.6 keV, the fact that 80 percent of x-rays are Bremsstrahlung, the cathode assembly with its wide and small filaments, and the anode assembly, fixed and rotating, with tungsten and rhenium. The final part covers the seven properties of x-rays, detection of x-rays with down-conversion, secondary quanta, phosphors, scintillating ceramics and pressurized xenon, and the analog-to-digital converter, why x- and gamma rays are useful through penetrating ability with penetration as the inverse of attenuation, the factors of energy, atomic number, density and thickness, and photon range, average range and the relation Average Range equals 1 over mu.",
   "objectivesAr": [
    "يفرّق بين الـ conventional radiography والـ CT ويشرح معنى الاسم.",
    "يعدّد مكوّنات الـ CT acquisition system وأجزاء الـ gantry.",
    "يشرح إنتاج الأشعة في الـ tube والفرق بين characteristic radiation و Bremsstrahlung.",
    "يوصف الـ cathode assembly والـ anode assembly وأنواع الـ anode.",
    "يعدّد خصائص الـ X-ray وطريقة الكشف عنها.",
    "يفسّر النفاذ والـ attenuation والـ photon range والـ average range."
   ],
   "objectivesEn": [
    "Distinguish conventional radiography from CT and explain the name.",
    "List the CT acquisition system components and the parts of the gantry.",
    "Explain x-ray production in the tube and the difference between characteristic radiation and Bremsstrahlung.",
    "Describe the cathode assembly and the anode assembly and the types of anode.",
    "List the properties of x-rays and how they are detected.",
    "Explain penetration, attenuation, photon range and average range."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/ct-physics/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Basic Principles of Computed Tomography Physics",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/ct-physics/page-02.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-02-en.mp3",
     "titleEn": "Conventional radiography and CT",
     "captionAr": "السلايد دي بتقارن الـ conventional radiography بالـ computed tomography (CT). في الـ conventional radiography: an x-ray beam is generated and passed through a patient to a piece of film or a radiation detector، و producing an image in 2D. أما الـ CT: a series of X-rays taken from different angles، و assembled into a 3D model by a computer، و useful for understanding blood vessels and soft tissue. والصورة Fig. 1 بتوضح A: X-ray و B: Computed tomography of head with cochlear implant. والشريط الأحمر تحت بيقول إن الـ metal بيبان white أو radiopaque، والـ bone cortex less white، والـ muscle and fluid gray، والـ fat darker gray، والـ air or gas black أو radiolucent.",
     "captionEn": "This slide compares conventional radiography with computed tomography. In conventional radiography: an x-ray beam is generated and passed through a patient to a piece of film or a radiation detector, producing an image in 2D. CT is a series of X-rays taken from different angles, assembled into a 3D model by a computer, and useful for understanding blood vessels and soft tissue. The figure shows A: X-ray and B: Computed tomography of head with cochlear implant. The red strip underneath reads: metal, white or radiopaque; bone cortex, less white; muscle and fluid, gray; fat, darker gray; air or gas, black or radiolucent.",
     "durAr": 40.2,
     "durEn": 45.6,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/ct-physics/page-03.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-03-en.mp3",
     "titleEn": "Introduction: what CT stands for",
     "captionAr": "السلايد دي INTRODUCTION وبتفك الكلمة: CT = Computed Tomography. و Tomography = Tomo + Graphy، والـ Tomo معناها Picture والـ Graphy معناها To write. وجنبها صورة جهاز CT في غرفة الأشعة.",
     "captionEn": "This introduction slide unpacks the name: CT stands for Computed Tomography, and Tomography is Tomo plus Graphy, where Tomo means picture and Graphy means to write. Beside it is a photograph of a CT scanner in the examination room.",
     "durAr": 15.0,
     "durEn": 15.6,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/ct-physics/page-04.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-04-en.mp3",
     "titleEn": "CT acquisition system components",
     "captionAr": "السلايد دي بتعدّ الـ CT ACQUISITION SYSTEM COMPONENTS: The generator؛ The scanning unit (gantry), which includes one or more X-ray tubes؛ Photon detectors؛ Shielding elements؛ The patient table؛ The image processor؛ The console (control unit). يعني سبعة مكوّنات أساسية.",
     "captionEn": "This slide lists the CT acquisition system components: the generator; the scanning unit, or gantry, which includes one or more X-ray tubes; photon detectors; shielding elements; the patient table; the image processor; and the console, the control unit. That is seven components.",
     "durAr": 22.5,
     "durEn": 17.1,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/ct-physics/page-05.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-05-en.mp3",
     "titleEn": "CT gantry internal view",
     "captionAr": "السلايد دي صورة بعنوان CT GANTRY INTERNAL VIEW، وفيها أرقام على أجزاء الـ gantry: 1. X-Ray Tube؛ 2. Filters, Collimator؛ 4. X-Ray tube heat exchanger (Oil Cooler)؛ 5. High Voltage Generator (0-75 kV)؛ 6. Direct Drive Gantry Motor؛ 7. Rotation Control Unit؛ 8. Data Acquisition System (DAS)؛ 9. Detectors؛ 10. Slip Rings؛ 11. Detector Temperature Controller؛ 12. High Voltage Generator (75-150 kV)؛ 13. Power Unit (AC to DC).",
     "captionEn": "This is a picture titled CT gantry internal view, with numbers on the parts of the gantry: 1 X-Ray Tube; 2 Filters, Collimator; 4 X-Ray tube heat exchanger, oil cooler; 5 High Voltage Generator, 0 to 75 kV; 6 Direct Drive Gantry Motor; 7 Rotation Control Unit; 8 Data Acquisition System, DAS; 9 Detectors; 10 Slip Rings; 11 Detector Temperature Controller; 12 High Voltage Generator, 75 to 150 kV; 13 Power Unit, AC to DC.",
     "durAr": 46.2,
     "durEn": 36.6,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/ct-physics/page-06.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-06-en.mp3",
     "titleEn": "Principle of work",
     "captionAr": "السلايد دي بتشرح Principle of work: for medical imaging, x-rays are generated by an x-ray tube. والـ CT scanner uses a motorized x-ray source that rotates around the circular opening of a donut-shaped structure called a gantry. وأثناء الـ scan، المريض بيتسدّح على bed بيتحرك ببطء جوه الـ gantry، والـ x-ray tube بيلف حواليه ويطلق narrow beams of x-rays. والـ CT scanners بتستخدم special digital x-ray detectors موجودة directly opposite the x-ray source، ولما الـ x-rays تخرج من المريض الـ detectors بتلتقطها وتنقلها لـ computer.",
     "captionEn": "This slide explains the principle of work: for medical imaging, x-rays are generated by an x-ray tube. A CT scanner uses a motorized x-ray source that rotates around the circular opening of a donut-shaped structure called a gantry. During a CT scan the patient lies on a bed that slowly moves through the gantry while the x-ray tube rotates around the patient, shooting narrow beams of x-rays through the body. CT scanners use special digital x-ray detectors located directly opposite the x-ray source; as x-rays leave the patient they are picked up by the detectors and transmitted to a computer.",
     "durAr": 36.6,
     "durEn": 35.7,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/ct-physics/page-07.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-07-en.mp3",
     "titleEn": "Generation of X-rays",
     "captionAr": "السلايد دي عن Generation of X-Rays: an x-ray tube functions as a specific energy converter، بياخد electrical energy ويحوّلها لشكلين تانيين من الطاقة: x-radiation (1%) و heat (99%). والـ x-ray tube فيه two principal elements: 1. filament (also acts as cathode): boils off electrons by thermionic emission؛ 2. target (also acts as anode): electrons strike to produce x-rays. وفيه additional components: expansion bellows (provide space for oil to expand)؛ tube envelope (evacuated)؛ tube housing؛ cooling dielectric oil؛ rotor؛ induction stator؛ tube window: usually made from beryllium, not glass.",
     "captionEn": "This slide covers generation of x-rays: an x-ray tube functions as a specific energy converter, receiving electrical energy and converting it into two other forms of energy, x-radiation at 1 percent and heat at 99 percent. The tube has two principal elements: the filament, which also acts as cathode and boils off electrons by thermionic emission; and the target, which also acts as anode, where electrons strike to produce x-rays. Additional components include expansion bellows, which provide space for oil to expand; the evacuated tube envelope; the tube housing; cooling dielectric oil; the rotor; the induction stator; and the tube window, usually made from beryllium, not glass.",
     "durAr": 42.1,
     "durEn": 43.8,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/ct-physics/page-08.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-08-en.mp3",
     "titleEn": "Why beryllium windows",
     "captionAr": "السلايد دي بتشرح ليه الـ window بيتعمل من beryllium: for X-ray technique and X-ray analysis، radiolucent windows are needed in many cases. والنافذة دي بتعمل كـ transparent gas barrier for X-ray tubes and detectors. وبسبب الـ highly Z-dependent absorption of X-rays، خاصة عند الطاقات المنخفضة، لازم النافذة تكون من low atomic number materials و low thicknesses. والـ beryllium له مكانة خاصة: هو من الـ light metals ومع ذلك له remarkably high melting point و significantly higher young's modulus than steel. وعشان كده ممكن نصنع Be-windows بسماكة 100-8 microns، وتتحمل ضغط الهوا ضد الـ vacuum.",
     "captionEn": "This slide explains why the window is made of beryllium: for X-ray technique and X-ray analysis, radiolucent windows are needed in many cases. These windows work as a transparent gas barrier for X-ray tubes and detectors. Because X-ray absorption is highly Z-dependent, especially at low energies, the window must be made of low atomic number materials in low thicknesses. Beryllium has a special position: it is one of the light metals yet has a remarkably high melting point and a significantly higher Young's modulus than steel. That allows Be-windows with thicknesses of 100 to 8 microns that withstand the load of air pressure against the vacuum.",
     "durAr": 36.8,
     "durEn": 39.0,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/ct-physics/page-09.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-09-en.mp3",
     "titleEn": "Cathode filament and anode",
     "captionAr": "السلايد دي بتفصّل الـ Cathode Filament والـ Anode. الـ filament made of thin (0.2 mm) tungsten wire لأن التنجستن: has a high atomic number (A 184, Z 74)؛ good thermionic emitter؛ can be manufactured into a thin wire؛ و has a very high melting temperature (3422°c). وحجم الـ filament relates to the size of the focal spot، وبعض الـ cathodes فيها two filaments for broad and fine focusing. والـ Anode: target made of tungsten for same reasons as for filament؛ Rhenium added to tungsten to prevent cracking of anode at high temperatures and usage؛ set into an anode disk of molybdenum with stem؛ positively charged to attract electrons؛ set at angle to direct x-ray photon beam down towards patient، والـ usual angle is 5º – 15º.",
     "captionEn": "This slide details the cathode filament and the anode. The filament is made of thin 0.2 mm tungsten wire because tungsten has a high atomic number, A 184, Z 74; is a good thermionic emitter; can be manufactured into a thin wire; and has a very high melting temperature of 3422 degrees Celsius. The size of the filament relates to the size of the focal spot, and some cathodes have two filaments for broad and fine focusing. The anode target is made of tungsten for the same reasons as the filament, with rhenium added to tungsten to prevent cracking of the anode at high temperatures and usage, set into an anode disk of molybdenum with a stem, positively charged to attract electrons, and set at an angle to direct the x-ray photon beam down towards the patient, usually 5 to 15 degrees.",
     "durAr": 46.6,
     "durEn": 46.3,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/ct-physics/page-10.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-10-en.mp3",
     "titleEn": "X-ray generator (X-ray production)",
     "captionAr": "السلايد دي بتشرح الـ X-RAY generator: for medical imaging, x-rays are generated by an x-ray tube، وفيه metal filament بيتسخّن (much like a light bulb) لحد ما energetic electrons تطلع من سطح الـ cathode جوه vacuum. الإلكترونات دي بتتسارع بواسطة electric field وتاخد kinetic energy وهي متجذبة لـ positive anode target. والطاقة الكلية اللي بيكتسبها الإلكترون = الـ potential (peak kilovoltage, kVp) × الـ unit of electrical charge، ووحدتها electron volts (keV). وكمية الشحنة اللي الـ tube بيولدها في وحدة الزمن وحدتها electrical current (mA)، وحاصل ضرب voltage × current = power (watts). وelectrostatic و/أو magnetic fields بتستخدم لتركيز الـ electron beam في small area of the anode target، والـ focal spot عادة حوالي 1 mm. ولما الإلكترونات تصطدم بالـ target، معظم طاقتها بتتحول heat وجزء صغير (<1%) بيتحول electromagnetic radiation. والـ potential gap بين anode و cathode من 20-150kV، والـ thermionic emission هي التيار في الـ filament اللي بيخليه يسخن ويطرد الإلكترونات. وفيه طريقتين لتحويل الإلكترونات دي لـ x-rays عند الـ anode: Bremsstrahlung process و characteristic x-ray production.",
     "captionEn": "This slide explains the x-ray generator: for medical imaging, x-rays are generated by an x-ray tube in which a metal filament is heated, much like a light bulb, until energetic electrons escape from the cathode surface into a vacuum. These electrons are accelerated by an electric field, acquiring kinetic energy while being attracted to a positive anode target. The total energy acquired by the electron equals the potential, peak kilovoltage or kVp, times the unit of electrical charge, in electron volts, keV. The charge generated per unit time is the electrical current in milliamperes, mA, and voltage times current is the power in watts delivered by the tube. Electrostatic and magnetic fields focus the electron beam into a small area of the anode target, typically a focal spot of about 1 mm. When electrons collide with the target, most energy is dissipated as heat and a small fraction, under 1 percent, becomes electromagnetic radiation. The potential gap of 20 to 150 kV is generated between anode and cathode, and thermionic emission, the current in the filament, heats it and expels electrons. Bremsstrahlung and characteristic x-ray production are the two ways of transforming energetic electrons to x-rays at the anode.",
     "durAr": 77.0,
     "durEn": 75.2,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/ct-physics/page-11.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-11-en.mp3",
     "titleEn": "Tube elements and x-ray production at the anode",
     "captionAr": "السلايد دي بتعيد الـ x-ray tube elements: two principal elements، 1. filament (also acts as cathode): boils off electrons by thermionic emission؛ 2. target (also acts as anode): electrons strike to produce x-rays. و additional components: expansion bellows (provide space for oil to expand)؛ tube envelope (evacuated)؛ tube housing؛ cooling dielectric oil؛ rotor؛ induction stator؛ tube window: usually made from beryllium, not glass. وبعدين X-ray production at the anode: الإلكترونات بتضرب الـ anode بأقصى kinetic energy = kVp، وبتفقد طاقتها بطريقتين: Elastic interaction (rare، only happens if kVp < 10 eV، الإلكترون بيتفاعل لكن بيحفظ كل طاقته) و Inelastic interaction (بتسبب excitation / ionization في الذرات وتطلق الطاقة كـ EM radiation و thermal energy).",
     "captionEn": "This slide repeats the x-ray tube elements: two principal elements, the filament which also acts as cathode and boils off electrons by thermionic emission, and the target which also acts as anode where electrons strike to produce x-rays. Additional components are expansion bellows providing space for oil to expand, the evacuated tube envelope, tube housing, cooling dielectric oil, rotor, induction stator, and the tube window, usually beryllium not glass. Then x-ray production at the anode: electrons hit the anode with a maximum kinetic energy of the kVp and interact with the anode by losing energy via an elastic interaction, rare and only happening if kVp is below 10 eV, where electrons interact but conserve all their energy; and an inelastic interaction, which causes excitation or ionization in atoms and releases energy via electromagnetic radiation and thermal energy.",
     "durAr": 58.3,
     "durEn": 56.2,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/ct-physics/page-12.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-12-en.mp3",
     "titleEn": "Interactions at the anode and characteristic radiation",
     "captionAr": "السلايد دي بتعدّ تلات interactions: 1. Outer shell interaction: low energy EM released and quickly converted into heat energy؛ 2. Inner shell interaction: produces characteristic radiation؛ 3. Nucleus field interaction: Bremsstahlung. وبعدين Characteristic radiation بأربع خطوات: 1. A bombarding electron knocks a k-shell or l-shell electron out؛ 2. A higher shell electron moves into the empty space؛ 3. This movement to a lower energy state releases energy in the form of an x-ray photon؛ 4. The bombarding electron continues on its path but is diverted. وسبب التسمية: energy of emitted electrons is dependent upon the anode material, not on the tube voltage، والطاقة بتطلع بقيم characteristic values مربوطة بالـ binding energies للسhells. و For tungsten: Ek – El (aka Kα) = 59.3 keV، و Ek – Em (aka Kβ) = 67.6 keV.",
     "captionEn": "This slide lists three interactions: outer shell interaction, where low energy EM is released and quickly converted into heat energy; inner shell interaction, which produces characteristic radiation; and nucleus field interaction, which is Bremsstrahlung. Characteristic radiation is then given in four steps: a bombarding electron knocks a k-shell or l-shell electron out; a higher shell electron moves into the empty space; that movement to a lower energy state releases energy as an x-ray photon; and the bombarding electron continues on its path but is diverted. It is called characteristic because the energy of the emitted photons depends on the anode material, not on the tube voltage, and energy is released in characteristic values corresponding to the binding energies of different shells. For tungsten, Ek minus El, also called K alpha, is 59.3 keV, and Ek minus Em, also called K beta, is 67.6 keV.",
     "durAr": 63.9,
     "durEn": 59.6,
     "titleOnly": false
    },
    {
     "n": 13,
     "img": "Assets/ct-physics/page-13.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-13.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-13-en.mp3",
     "titleEn": "Bremsstrahlung and the cathode assembly",
     "captionAr": "السلايد دي عن Bremsstrahlung بثلاث خطوات: 1. Bombarding electron approaches the nucleus؛ 2. Electron is diverted by the electric field of the nucleus؛ 3. The energy loss from this diversion is released as a photon (Bremsstrahlung radiation). والـ Bremsstrahlung بيسبب spectrum of photon energies، و 80% من الـ x-rays بتطلع عن طريق Bremsstrahlung. ونادراً الإلكترون بيتوقف تماماً ويدي كل طاقته كفوتون، وأكثر شيوعاً سلسلة تفاعلات بيفقد فيها الطاقة على خطوات. وبعدين Cathode Assembly: الـ cathode unit في نص الـ electrodes، و low voltage x-ray generator بيولّد voltage عبر tube filament، والـ focusing cup فيها tungsten filament coil wire بقطر 2-5 cm وطول 10-20 mm، والإلكترونات بتطلع من tungsten wire، والـ electrical field و filament arrangement بيكوّنوا electrical lens بتحدد مسار الإلكترونات والـ focal point.",
     "captionEn": "This slide covers Bremsstrahlung in three steps: the bombarding electron approaches the nucleus; the electron is diverted by the electric field of the nucleus; and the energy loss from this diversion is released as a photon, the Bremsstrahlung radiation. Bremsstrahlung causes a spectrum of photon energies to be released, and 80 percent of x-rays are emitted via Bremsstrahlung. Rarely the electron is stopped completely and gives up all its energy as a photon; more commonly a series of interactions happen in which the electron loses energy through several steps. The cathode assembly follows: the cathode unit is in the middle of electrodes for an x-ray source, a low voltage generator generates a voltage through the tube filament, the focusing cup has a tungsten filament coil wire 2 to 5 cm in diameter and 10 to 20 mm in length, filament electrons are boiled off tungsten wire, and the electrical field and filament arrangement form an electrical lens that determines the electron pathways and the focal point.",
     "durAr": 53.9,
     "durEn": 57.6,
     "titleOnly": false
    },
    {
     "n": 14,
     "img": "Assets/ct-physics/page-14.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-14.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-14-en.mp3",
     "titleEn": "Cathode assembly and anode assembly",
     "captionAr": "السلايد دي بتكمل الـ cathode والـ anode. في الـ cathode: الهدف focal point صغير قد الإمكان عشان الـ fine detail، وحجم الـ focusing point مرتبط بحجم الـ filament، والـ focus point size بيقل بـ higher heat flow charge on the destination، وعشان كده لازم نقلل الـ highest permissible power (tube current kilovolt peak)، ولو مدة التعرض طويلة الصورة ممكن تطلع movement fluttered. والـ cathode unit عادة فيها two filaments: wider filament للـ high X-ray tube power applications over the short term of exposure، و smaller filament للـ minimal resolution capacity. والـ Anode Assembly: فيه two types، fixed و rotating. الـ fixed anode كان tungsten في fixed copper block، و low thermal ability قللت قوته. والـ rotating anode architecture سمح بزيادة كبيرة في x-ray intensity، لأن الحرارة بتتوزع على مساحة أوسع. والتنجستن مستخدم لأنه high thermal conductivity و low viscosity و high atomic number، والـ rhenium بيضاف بنسبة 10% عشان يقلل التشقق، والتنجستن بيستخدم على molybdenum surface وعلى copper substructure كـ thin pattern.",
     "captionEn": "This slide continues the cathode and anode. In the cathode, the focal point should be as small as possible to fix fine detail, the focusing point size is directly linked to the filament size, the focus point size is decreased by a relatively higher heat flow charge on the destination, so the highest permissible power, the tube current kilovolt peak, must be reduced, and when exposure is too long the picture can be movement fluttered. The cathode unit typically has two filaments: a wider filament for high x-ray tube power over short exposure, and a smaller filament for minimal resolution capacity. The anode assembly has two types, fixed and rotating. The fixed anode was tungsten in a fixed copper block, and its low thermal ability reduced its x-ray strength. The rotating anode architecture allowed a significant input in x-ray intensity because the heat load is dispersed over a much broader region. Tungsten is used for its high thermal conductivity, low viscosity and high atomic number, rhenium is added at about 10 percent to raise thermal distortion power, and tungsten is used on a molybdenum surface and as a thin pattern on a copper substructure.",
     "durAr": 69.1,
     "durEn": 69.5,
     "titleOnly": false
    },
    {
     "n": 15,
     "img": "Assets/ct-physics/page-15.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-15.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-15-en.mp3",
     "titleEn": "Properties and characteristics of X-rays",
     "captionAr": "السلايد دي بتعدّ سبع خصائص للـ X-RAY: 1. electrically neutral في أي electronic أو gravitational أو hybrid field، مفيش interference ولا variation؛ 2. بتتحرك straight at light speed، وده اللي بيسمح بتوجيهها وتركيزها على منطقة محددة؛ 3. بتسبب biological and chemical effects عن طريق ionization و/أو cellular changes اللي ممكن تؤدي لـ disorders أو mutations؛ 4. بتشغل جزء من الـ continuum وليها many wavelengths، وده بيعتمد على factors كتير؛ 5. العين أو الجسم البشري مش بيحسها، فبتتكشف بأجهزة و processing procedures؛ 6. بتعمل radiographic images على photographic films و fluorescence على بعض البلورات، والاتنين مستخدمين في الأفلام والفلوروسكوبي؛ 7. بتطلع secondary radiation و scattered radiation، يعني المادة البيولوجية اللي بتستقبلها بتولّد أشعة جديدة بخصائص مختلفة، وده خطر على اللي شغالين بالأشعة.",
     "captionEn": "This slide lists seven properties of x-rays: they are electrically neutral in an electronic, gravitational or hybrid field, with no interference or variation; they travel straight at light speed, which allows them to be directed and focused on a specific area; they cause biological and chemical effects through ionization or cellular changes that can lead to disorders or additional mutations; they occupy part of the continuum and have many wavelengths, depending on the factors behind their generation; the human eye or body cannot detect them, so only machines and processing procedures detect them; they produce radiographic images on photographic films and fluorescence on certain crystal types, both used in monitoring films and fluoroscopes; and they emit secondary and scattered radiation, so biological material receiving x-rays generates new rays with different characteristics, which is harmful to those working with x-rays.",
     "durAr": 52.1,
     "durEn": 56.7,
     "titleOnly": false
    },
    {
     "n": 16,
     "img": "Assets/ct-physics/page-16.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Basic Principles of Computed Tomography Physics",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 17,
     "img": "Assets/ct-physics/page-17.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-17.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-17-en.mp3",
     "titleEn": "Detection of X-rays",
     "captionAr": "السلايد دي عن Detection of X-Rays بخمس نقط: 1. الكشف بيتم باستخدام special materials بتحول الـ high energies (tens of keV) بتاعة الـ x-ray quantum لـ lower energy forms زي optical photons أو electron-hole pairs بطاقة few electron volts؛ 2. في الـ down-conversion دي بيتولّد many secondary quanta، عادة thousands per primary quanta؛ 3. الـ detector materials زي phosphors أو scintillating ceramics أو pressurized xenon gas بتنتج electrical current أو voltage؛ 4. Electronic amplifiers بتظبط الإشارة، والـ analog-to-digital converter بيحولها لـ digital number؛ 5. الـ range of signals في الـ tomography كبير جداً، من scan of air (no attenuation، أو 100% transmission) لحد large patient with metal implants.",
     "captionEn": "This slide covers detection of x-rays in five points: detection is accomplished using special materials that convert the high energies, tens of keV, of the x-ray quantum into lower energy forms such as optical photons or electron-hole pairs with energies of a few electron volts; in this down-conversion many secondary quanta are generated, typically thousands per primary quanta; the detector materials, such as phosphors, scintillating ceramics or pressurized xenon gas, ultimately produce an electrical current or voltage; electronic amplifiers condition this signal and an analog-to-digital converter converts it into a digital number; and the range of signals produced in tomography is large, from a scan of air with no attenuation or 100 percent transmission, to that of a large patient with metal implants.",
     "durAr": 46.2,
     "durEn": 49.0,
     "titleOnly": false
    },
    {
     "n": 18,
     "img": "Assets/ct-physics/page-18.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-18.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-18-en.mp3",
     "titleEn": "Why X- and gamma radiations are useful for medical imaging",
     "captionAr": "السلايد دي بتجاوب على سؤال ليه أشعة X و gamma مفيدة في التصوير الطبي: السبب الأساسي هو penetrating ability. لما تتوجه لجسم، بعض الفوتونات بتتمتص أو بتتششتت والباقي بيعدي بالكامل، والـ penetration بيتعبّر عنه كـ fraction of radiation passing through the object. ومهم: Penetration is the inverse of attenuation. وكمية الـ penetration بتعتمد على: 1. The energy of the individual photons؛ 2. The atomic number, density, and thickness of the object.",
     "captionEn": "This slide answers why x- and gamma radiations are useful for medical imaging: the main reason is their penetrating ability. When they are directed into an object, some photons are absorbed or scattered while others completely penetrate, and penetration can be expressed as the fraction of radiation passing through the object. Importantly, penetration is the inverse of attenuation. The amount of penetration depends on the energy of the individual photons, and on the atomic number, density and thickness of the object.",
     "durAr": 30.6,
     "durEn": 29.6,
     "titleOnly": false
    },
    {
     "n": 19,
     "img": "Assets/ct-physics/page-19.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-19.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-19-en.mp3",
     "titleEn": "Factors that affect the penetration of radiation",
     "captionAr": "السلايد دي صورة توضيحية بعنوان Factors that affect the penetration of radiation through a specific object. الرسمة فيها X-ray Photons داخلة على Object، والسهم اللي جاي من تحت مكتوب عليه Photon Energy، واللي جاي من تحت الـ Object مكتوب عليه Thickness، Density، Atomic Number (Z). والـ ATTE NUATION بيبان في الجزء اللي بيتوقف جوه الجسم، والـ PENETRATION هو الشعاع اللي بيعدي ويخرج من الناحية التانية.",
     "captionEn": "This slide is a diagram titled factors that affect the penetration of radiation through a specific object. The drawing shows X-ray Photons entering an object, with an arrow labelled photon energy and, under the object, thickness, density and atomic number, Z. Attenuation is the part that stops inside the object, and penetration is the beam that passes through and leaves on the other side.",
     "durAr": 25.0,
     "durEn": 23.8,
     "titleOnly": false
    },
    {
     "n": 20,
     "img": "Assets/ct-physics/page-20.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-20.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-20-en.mp3",
     "titleEn": "Important notes on photon energy",
     "captionAr": "السلايد دي Important notes بتلات نقط: 1. The probability of photons interacting، خاصة مع الـ photoelectric effect، مرتبطة بطاقتها؛ 2. Increasing photon energy generally decreases the probability of interactions (attenuation) وبالتالي increases penetration؛ 3. كقاعدة، high-energy photons أكتر قدرة على النفاذ من low-energy photons.",
     "captionEn": "This slide gives important notes in three points: the probability of photons interacting, especially with the photoelectric effect, is related to their energy; increasing photon energy generally decreases the probability of interactions, that is attenuation, and therefore increases penetration; and as a rule, high-energy photons are more penetrating than low-energy photons.",
     "durAr": 26.0,
     "durEn": 23.2,
     "titleOnly": false
    },
    {
     "n": 21,
     "img": "Assets/ct-physics/page-21.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-21.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-21-en.mp3",
     "titleEn": "Photon range",
     "captionAr": "السلايد دي بتعرّف الـ PHOTON RANGE: هو الـ range أو المسافة اللي بيقطعها الفوتون قبل ما يتمتص أو يتشتت. لما الفوتونات تدخل جسم، بتقطع مسافة قبل ما تتفاعل، والمسافة دي هي الـ range. وملاحظة مهمة: كل الفوتونات مش ليها نفس الـ range حتى لو نفس الطاقة، وفعلاً مفيش طريقة نتوقع بيها range فوتون معين.",
     "captionEn": "This slide defines photon range: the range, or distance, traveled by the individual photons before they are absorbed or scattered. When photons enter an object they travel some distance before interacting, and that distance is the range. A key note: all photons do not have the same range, even when they have the same energy, and there is no way to predict the range of a specific photon.",
     "durAr": 23.0,
     "durEn": 22.6,
     "titleOnly": false
    },
    {
     "n": 22,
     "img": "Assets/ct-physics/page-22.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-22.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-22-en.mp3",
     "titleEn": "Penetration is exponential",
     "captionAr": "السلايد دي بتتكلم عن مجموعة mono-energetic photons داخلة على جسم: بعض الفوتونات بتقطع مسافة قصيرة قبل ما تتفاعل، والباقي بيعدي الجسم. ولو عددنا عدد الفوتونات اللي بتعدي من كل thickness من المادة، بنلاقي خاصية أساسية: العلاقة بين عدد الفوتونات اللي بتوصل لنقطة معينة وسمك المادة لحد النقطة دي exponential.",
     "captionEn": "This slide considers a group of mono-energetic photons entering an object: some photons travel a relatively short distance before interacting, while others pass through. Counting the number of photons penetrating each thickness of material shows a fundamental characteristic of photon penetration: the relationship between the number of photons reaching a specific point and the thickness of material to that point is exponential.",
     "durAr": 22.2,
     "durEn": 22.3,
     "titleOnly": false
    },
    {
     "n": 23,
     "img": "Assets/ct-physics/page-23.jpg",
     "audioAr": "Finals/lecture-01/audio/slide-23.mp3",
     "audioEn": "Finals/lecture-01/audio/slide-23-en.mp3",
     "titleEn": "Average range and attenuation coefficient",
     "captionAr": "السلايد دي بتشرح الـ average range: مجموعة الفوتونات ليها individual ranges مختلفة، ومجتمعة بتدي average range للجروب، وهو average distance traveled by the photons before they interact. و very few photons بيقطعوا مسافة تساوي الـ average range بالظبط. والـ average range of a group inversely related to the attenuation rate، وزيادة الـ attenuation rate (بتغيير طاقة الفوتون أو نوع المادة) بتقلل الـ average range. وفعلاً الـ average photon range = الـ reciprocal of the attenuation coefficient (µ): Average Range (cm) = 1/Attenuation Coefficient (cm-1).",
     "captionEn": "This slide explains average range: a group of photons have different individual ranges which, together, produce an average range for the group, the average distance traveled by the photons before they interact. Very few photons travel a distance exactly equal to the average range. The average range of a group is inversely related to the attenuation rate, and increasing the rate of attenuation by changing photon energy or the type of material decreases the average range. The average photon range equals the reciprocal of the attenuation coefficient: average range in cm equals 1 over the attenuation coefficient in cm to the minus one.",
     "durAr": 35.7,
     "durEn": 35.9,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "tag": "CT vs radiography",
     "q": "Conventional radiography produces an image in:",
     "opts": [
      "2D",
      "3D",
      "4D",
      "none of these"
     ],
     "a": 0,
     "ex": "Slide 2: producing an image in 2D."
    },
    {
     "tag": "Components",
     "q": "Which of these is a CT acquisition system component on the slide?",
     "opts": [
      "Photon detectors",
      "Ultrasound probe",
      "Gamma camera",
      "Film cassette"
     ],
     "a": 0,
     "ex": "Slide 4 lists photon detectors among the components."
    },
    {
     "tag": "Principle of work",
     "q": "The CT detectors are located:",
     "opts": [
      "directly opposite the x-ray source",
      "behind the generator",
      "inside the patient table",
      "in the console"
     ],
     "a": 0,
     "ex": "Slide 6: located directly opposite the x-ray source."
    },
    {
     "tag": "X-ray production",
     "q": "An x-ray tube converts electrical energy into:",
     "opts": [
      "x-radiation (1%) and heat (99%)",
      "x-radiation (99%) and heat (1%)",
      "heat only",
      "light and sound"
     ],
     "a": 0,
     "ex": "Slide 7 gives x-radiation (1%) and heat (99%)."
    },
    {
     "tag": "Anode",
     "q": "The usual anode angle used to direct the x-ray beam towards the patient is:",
     "opts": [
      "5º – 15º",
      "20º – 30º",
      "45º",
      "90º"
     ],
     "a": 0,
     "ex": "Slide 9: Usual angle is 5º – 15º."
    },
    {
     "tag": "Characteristic radiation",
     "q": "Which interaction produces characteristic radiation?",
     "opts": [
      "Inner shell interaction",
      "Outer shell interaction",
      "Nucleus field interaction",
      "Elastic interaction"
     ],
     "a": 0,
     "ex": "Slide 12: Inner shell interaction produces characteristic radiation."
    },
    {
     "tag": "Bremsstrahlung",
     "q": "What percentage of x-rays are emitted via Bremsstrahlung?",
     "opts": [
      "80%",
      "20%",
      "50%",
      "1%"
     ],
     "a": 0,
     "ex": "Slide 13: 80% of x-rays are emitted via Bremsstrahlung."
    },
    {
     "tag": "Properties",
     "q": "X-rays in an electronic, gravitational or hybrid field are:",
     "opts": [
      "electrically neutral",
      "strongly deflected",
      "positively charged",
      "always absorbed"
     ],
     "a": 0,
     "ex": "Slide 15, first property."
    },
    {
     "tag": "Attenuation",
     "q": "Penetration is:",
     "opts": [
      "the inverse of attenuation",
      "the same as attenuation",
      "independent of attenuation",
      "always 100%"
     ],
     "a": 0,
     "ex": "Slide 18: Penetration is the inverse of attenuation."
    },
    {
     "tag": "Average range",
     "q": "Average Range (cm) equals:",
     "opts": [
      "1/Attenuation Coefficient (cm-1)",
      "Attenuation Coefficient (cm-1)",
      "thickness × density",
      "photon energy / charge"
     ],
     "a": 0,
     "ex": "Slide 23 gives Average Range (cm) = 1/Attenuation Coefficient (cm-1)."
    }
   ],
   "partLecture": 1,
   "part": null,
   "label": "1",
   "kickerEn": "Lecture 1",
   "kickerAr": "المحاضرة ١"
  },
  {
   "n": 2,
   "status": "ready",
   "titleAr": "توليد الأشعة السينية والأنبوبة",
   "titleEn": "X-ray generation and the tube",
   "source": "Lect_3_08.10.2025.pdf",
   "rangeAr": "٦ سلايدات",
   "rangeEn": "6 slides",
   "summaryAr": "توليد الأشعة في الأنبوبة: الـkVp والـmA والـpower والـfocal spot، ومكونات الأنبوبة، والتفاعلات عند الـanode (outer shell وinner shell وnucleus)، والـcharacteristic radiation وقيم التنجستن، والـBremsstrahlung، والـcathode assembly والفتيلتين، والـanode الثابت والدوّار، وخصائص الأشعة السينية السبعة.",
   "summaryEn": "X-ray production in the tube: kVp, mA, power and the focal spot; the tube components; the interactions at the anode, outer shell, inner shell and nucleus; characteristic radiation with the tungsten values; Bremsstrahlung; the cathode assembly and its two filaments; fixed and rotating anodes; and the seven properties of X-rays.",
   "objectivesAr": [
    "يفسّر إزاي الإلكترونات بتتحول لأشعة في الأنبوبة.",
    "يعدّد مكونات الأنبوبة ووظيفة كل جزء.",
    "يفرّق بين الـcharacteristic radiation والـBremsstrahlung.",
    "يقارن الفتيلتين والـanode الثابت والدوّار.",
    "يعدّد خصائص الأشعة السينية."
   ],
   "objectivesEn": [
    "Explain how electrons become X-rays in the tube.",
    "List the tube components and the function of each.",
    "Differentiate characteristic radiation from Bremsstrahlung.",
    "Compare the two filaments and fixed versus rotating anodes.",
    "List the properties of X-rays."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/ctp-gen/page-1.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-01.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-01-en.mp3",
     "titleEn": "X-ray generator: how X-rays are produced",
     "captionAr": "في التصوير الطبي الأشعة السينية بتتولد في x-ray tube: فتيلة معدنية بتتسخن زي اللمبة لحد ما الإلكترونات تهرب من الـcathode للـvacuum، وبعدين مجال كهربائي بيعجّلها ناحية الـanode الموجب فبتكتسب طاقة حركة. الطاقة اللي بيكتسبها الإلكترون = الـpotential (kVp) × وحدة الشحنة، ووحدتها keV. وكمية الشحنة في وحدة الزمن هي التيار (mA)، وحاصل ضرب الفولت في التيار هو الـpower بالـwatt. والمجال الكهربائي أو المغناطيسي بيجمع الشعاع الإلكتروني في مساحة صغيرة على الـanode اسمها الـfocal spot وحجمها حوالي 1 mm. ولما الإلكترونات تخبط في الـtarget معظم طاقتها بتتحول حرارة وأقل من ١٪ بس بيتحول لإشعاع كهرومغناطيسي. والفرق الجهد بين الـanode والـcathode من 20 لـ150 kV، والتيار في الفتيلة بيتولد بدائرة منخفضة الجهد، وظاهرة الـthermionic emission هي اللي بتسخن الفتيلة وتطلّق الإلكترونات. والتحويل للأشعة بيتم بطريقتين: Bremsstrahlung وcharacteristic x-ray production، والأشعة بتطلع من الـtube وبتتحكم فيها صناديق الرصاص والـcollimators.",
     "captionEn": "In medical imaging X-rays are generated in an X-ray tube: a metal filament is heated like a light bulb until energetic electrons escape from the cathode into the vacuum, and an electric field accelerates them towards the positive anode so that they acquire kinetic energy. The energy gained equals the potential, kVp, times the unit of charge, in keV. The charge per unit time is the current, mA, and voltage times current is the power in watts. Electrostatic or magnetic fields focus the electron beam onto a small area of the target, the focal spot, about 1 mm across. When the electrons strike the target most of their energy becomes heat and less than 1 percent becomes electromagnetic radiation. The potential difference between anode and cathode is 20 to 150 kV, the filament current comes from a separate low-voltage circuit, and thermionic emission is what heats the filament and releases the electrons. The conversion to X-rays happens by Bremsstrahlung and characteristic X-ray production, and the beam is constrained by lead boxes and collimators to the correct size.",
     "durAr": 65.3,
     "durEn": 58.0,
     "titleOnly": false
    },
    {
     "n": 2,
     "img": "Assets/ctp-gen/page-2.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-02-en.mp3",
     "titleEn": "The X-ray tube and its components",
     "captionAr": "الـtube فيه عنصرين أساسيين: الفتيلة (الـfilament) اللي بتشتغل كـcathode وبتغلي الإلكترونات بالـthermionic emission، والـtarget اللي بيشتغل كـanode والإلكترونات بتخبط فيه فتطلع الأشعة. وفيه مكونات إضافية: expansion bellows بتدي مساحة للزيت يتمدد، وtube envelope مفرّغ من الهوا، وtube housing، وcooling dielectric oil، وrotor، وinduction stator، وtube window عادة من البيريليوم مش زجاج. ولما الإلكترونات تخبط في الـanode بأقصى طاقة حركة = kVp، بتفقد طاقتها إما في elastic interaction (نادرة وبتحدث لو kVp أقل من 10 eV والإلكترون بيحتفظ بكل طاقته)، أو inelastic interaction اللي بتعمل excitation أو ionization في الذرات وبتطلع طاقة في صورة إشعاع كهرومغناطيسي وحرارة.",
     "captionEn": "The tube has two principal elements: the filament, which acts as the cathode and boils off electrons by thermionic emission, and the target, which acts as the anode and produces X-rays when the electrons strike it. Additional components are the expansion bellows that give the oil room to expand, the evacuated tube envelope, the tube housing, the cooling dielectric oil, the rotor, the induction stator and the tube window, usually made of beryllium rather than glass. Electrons hit the anode with a maximum kinetic energy equal to kVp and lose energy either by elastic interaction, which is rare and happens only if kVp is below 10 eV and conserves all their energy, or by inelastic interaction, which excites or ionises atoms and releases energy as electromagnetic radiation and heat.",
     "durAr": 46.7,
     "durEn": 44.9,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/ctp-gen/page-3.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-03-en.mp3",
     "titleEn": "Interactions at the anode and characteristic radiation",
     "captionAr": "عند الـanode الإلكترونات ممكن تتفاعل بثلاث طرق: (١) outer shell interaction وبتطلع EM منخفض الطاقة بيتحول بسرعة لحرارة، (٢) inner shell interaction وبتطلع characteristic radiation، (٣) nucleus field interaction وبتطلع Bremsstrahlung. والـcharacteristic radiation بتحصل كده: إلكترون داخل بيطرد إلكترون من الـK أو L shell، وإلكترون من shell أعلى بينزل مكانه، والنزول لحالة طاقة أقل بيطلع فوتون أشعة سينية، والإلكترون الأصلي بيكمل طريقه بس ينحرف. وسميت characteristic لأن طاقتها بتعتمد على مادة الـanode مش على الـtube voltage، والطاقة بتطلع بقيم مميزة حسب طاقات الترابط: للتنجستن Kα = 59.3 keV وKβ = 67.6 keV.",
     "captionEn": "At the anode the electrons can interact in three ways: outer shell interaction, which releases low-energy electromagnetic radiation quickly converted to heat; inner shell interaction, which produces characteristic radiation; and nucleus field interaction, which produces Bremsstrahlung. Characteristic radiation happens when a bombarding electron knocks a K or L shell electron out, a higher shell electron moves into the empty space, and that move to a lower energy state releases an X-ray photon, while the bombarding electron continues but is diverted. It is called characteristic because the energy depends on the anode material rather than the tube voltage, and the energies are characteristic values of the binding energies: for tungsten K alpha is 59.3 keV and K beta is 67.6 keV.",
     "durAr": 46.5,
     "durEn": 47.8,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/ctp-gen/page-4.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-04-en.mp3",
     "titleEn": "Bremsstrahlung and the cathode assembly",
     "captionAr": "الـBremsstrahlung: الإلكترون بيقرب من النواة، ومجالها الكهربائي بيحرفه، وفقدان الطاقة من الانحراف ده بيطلع فوتون. والـBremsstrahlung بتعمل spectrum من الطاقات، و٨٠٪ من الأشعة السينية بتطلع عن طريقها. ونادرًا الإلكترون بيتوقف تمامًا ويدي كل طاقته فوتون واحد، لكن الأغلب إنه بيفقد طاقته على خطوات. والـcathode assembly: وحدة في وسط الأقطاب، فيها focusing cup بفتيلة تنجستن، والمجال الكهربائي وترتيب الفتيلة بيعملوا عدسة كهربية بتحدد مسار الإلكترونات والـfocal point، والـcathode بيتكون من فتيلة تنجستن جوه focus cup، وفي الأنابيب القياسية فيه فتيلتين بأحجام مختلفة.",
     "captionEn": "Bremsstrahlung happens when a bombarding electron approaches the nucleus, is diverted by its electric field, and the energy lost in that diversion is released as a photon. It produces a spectrum of photon energies, and 80 percent of X-rays are emitted by Bremsstrahlung. Rarely the electron is stopped completely and gives all its energy as one photon, but more commonly it loses energy in a series of steps. The cathode assembly sits in the middle of the electrodes: a focusing cup holds a tungsten filament coil, and the electric field and filament arrangement form an electrical lens that determines the electron paths and the focal point; a cathode mounting with two filament dimensions is used for standard tubes.",
     "durAr": 37.0,
     "durEn": 35.6,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/ctp-gen/page-5.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-05-en.mp3",
     "titleEn": "Filament choice and the anode assembly",
     "captionAr": "اختيار الفتيلة: الفتيلة الكبيرة بتستخدم لما نحتاج تعرضات قصيرة بشدة عالية، والفتيلة الصغيرة بتستخدم لما نحتاج resolution أو لما الحركة مش مشكلة (تعرض أطول). وبنفضّل focal point صغير قد الإمكان لتفاصيل أدق، وحجم الـfocus مرتبط مباشرة بحجم الفتيلة، وتصغير الـfocus بيقلل أقصى power مسموح. والـanode نوعين: ثابت (fixed) ودوّار (rotating). الـfixed كان تنجستن في بلوك نحاس، وقدرته الحرارية المنخفضة بتقلل شدة الأشعة، والـrotating وزّع الحرارة على مساحة أوسع فسمح بشدة أعلى. والتنجستن بيستخدم لأنه عالي التوصيل الحراري وعدده الذري عالي، وبيضاف الرينيوم بحوالي ١٠٪ لتحسين الخواص، والطبقة على الموليبدينوم وفوقها نحاس كطبقة رقيقة.",
     "captionEn": "Filament choice: the large filament is used when short high-intensity exposures are needed, and the smaller filament when resolution is required or when movement is not a concern because exposure is longer. A focal spot as small as possible is preferred for fine detail; its size is linked directly to the filament size, and reducing the focus reduces the maximum permissible power. There are two anode types, fixed and rotating: the fixed anode was tungsten in a copper block and its low heat capacity reduced X-ray intensity, while the rotating anode spreads the heat over a much larger area and allows a significant increase in intensity. Tungsten is used for its high thermal conductivity and high atomic number, rhenium is added to improve its properties, and it sits on molybdenum with copper as a thin layer beneath.",
     "durAr": 47.2,
     "durEn": 45.0,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/ctp-gen/page-6.jpg",
     "audioAr": "Finals/lecture-02/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-02/audio/slide-06-en.mp3",
     "titleEn": "Properties and characteristics of X-rays",
     "captionAr": "خصائص الأشعة السينية: (١) متعادلة كهربيًا فمش بتتأثر بالمجالات الكهربية أو الجاذبية، (٢) بتمشي في خط مستقيم بسرعة الضوء، وده اللي بيسمح بتوجيهها وتركيزها على المنطقة المطلوبة، (٣) بتعمل تأثيرات بيولوجية وكيميائية عن طريق الـionization أو تغيرات خلوية ممكن تسبب اضطرابات أو mutations، (٤) بتشغل جزء من الـcontinuum وليها أطوال موجات كتير مش طول واحد، (٥) العين والجسم مش بيحسوا بيها فالكشف بيبقى بأجهزة، وده سبب مهم في الحماية، (٦) بتعمل صورة على الأفلام الفوتوغرافية وfluorescence على بلورات معينة، وده أساس الأفلام والـfluoroscopes، (٧) بتطلع secondary وscattered radiation، يعني المادة اللي بتستقبل الأشعة بتولّد أشعة جديدة، وده خطر على اللي شغالين.",
     "captionEn": "The properties of X-rays: they are electrically neutral, so electric, gravitational or hybrid fields do not affect them; they travel straight at the speed of light, which is what allows them to be directed and focused on the area under study; they cause biological and chemical effects through ionisation or cellular changes that can lead to disorders or mutations; they occupy a part of the continuum and have many wavelengths rather than one, depending on the factors of generation; the human eye and body cannot detect them, so only machines can, which is essential for radiation protection; they produce images on photographic films and fluorescence in certain crystals, the basis of films and fluoroscopes; and they emit secondary and scattered radiation, since a material receiving X-rays generates new rays, which is harmful to those working with them.",
     "durAr": 50.6,
     "durEn": 46.2,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "q": "The energy acquired by an electron equals:",
     "opts": [
      "kVp x unit of charge",
      "mA x time",
      "kVp / mA",
      "Focal spot size"
     ],
     "a": 0,
     "ex": "Energy equals the potential times the unit of charge, in keV.",
     "tag": "X-ray production"
    },
    {
     "q": "The focal spot is typically about:",
     "opts": [
      "1 mm",
      "1 cm",
      "10 mm",
      "0.01 mm"
     ],
     "a": 0,
     "ex": "The slide gives about 1 mm.",
     "tag": "X-ray production"
    },
    {
     "q": "The tube window is usually made from:",
     "opts": [
      "Beryllium",
      "Glass",
      "Lead",
      "Aluminium"
     ],
     "a": 0,
     "ex": "Beryllium, not glass.",
     "tag": "Tube"
    },
    {
     "q": "Characteristic radiation energy depends on:",
     "opts": [
      "The anode material",
      "The tube voltage",
      "The filament current",
      "The exposure time"
     ],
     "a": 0,
     "ex": "It depends on the anode material, not the tube voltage.",
     "tag": "Interactions"
    },
    {
     "q": "Tungsten K alpha is:",
     "opts": [
      "59.3 keV",
      "67.6 keV",
      "140 keV",
      "0.693 keV"
     ],
     "a": 0,
     "ex": "K alpha for tungsten is 59.3 keV.",
     "tag": "Interactions"
    },
    {
     "q": "The percentage of X-rays from Bremsstrahlung is:",
     "opts": [
      "80%",
      "20%",
      "50%",
      "99%"
     ],
     "a": 0,
     "ex": "80 percent are emitted via Bremsstrahlung.",
     "tag": "Bremsstrahlung"
    },
    {
     "q": "The rotating anode allows higher intensity because it:",
     "opts": [
      "Spreads heat over a larger area",
      "Uses no tungsten",
      "Reduces the kVp",
      "Removes the filament"
     ],
     "a": 0,
     "ex": "Heat is dispersed over a much broader region.",
     "tag": "Anode"
    },
    {
     "q": "X-rays travel:",
     "opts": [
      "Straight at the speed of light",
      "In curved paths",
      "Only in vacuum",
      "At sound speed"
     ],
     "a": 0,
     "ex": "They travel straight at light speed.",
     "tag": "Properties"
    }
   ],
   "partLecture": 2,
   "part": null,
   "label": "2",
   "kickerEn": "Lecture 2",
   "kickerAr": "المحاضرة 2"
  },
  {
   "n": 3,
   "status": "ready",
   "titleAr": "كشف الأشعة السينية",
   "titleEn": "Detection of X-rays",
   "source": "Lect_4_15.10.2025.pdf",
   "rangeAr": "٨ سلايدات",
   "rangeEn": "8 slides",
   "summaryAr": "كشف الأشعة: تحويل الطاقة لأسفل في الـdetectors، وليه الأشعة والجاما مفيدة، والاختراق كعكس الامتصاص، والعوامل اللي بتأثر عليه، وملاحظات عن تفاعل الفوتونات، والـphoton range، والعلاقة الأُسّية، والـaverage range = 1/µ.",
   "summaryEn": "X-ray detection: down-conversion in the detectors, why X- and gamma rays are useful, penetration as the inverse of attenuation, the factors that affect it, notes on photon interactions, photon range, the exponential relationship, and average range = 1/mu.",
   "objectivesAr": [
    "يشرح خطوات الكشف من الـquantum للرقم.",
    "يفسّر ليه الأشعة والجاما مفيدة.",
    "يعرّف الاختراق والامتصاص.",
    "يفرّق بين الـrange والـaverage range.",
    "يكتب علاقة الـaverage range بمعامل الامتصاص."
   ],
   "objectivesEn": [
    "Describe detection from quantum to digital number.",
    "Explain why X- and gamma rays are useful.",
    "Define penetration and attenuation.",
    "Differentiate range from average range.",
    "Write the relation of average range to the attenuation coefficient."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/ctp-det/page-1.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Basic principles of computed tomography physics",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/ctp-det/page-2.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-02-en.mp3",
     "titleEn": "Detection of X-rays",
     "captionAr": "كشف الأشعة السينية بيتم بمواد خاصة بتحول الطاقة العالية للـx-ray quantum (عشرات الـkeV) لطاقات أقل زي الفوتونات الضوئية أو أزواج الإلكترون-فجوة (electron-hole pairs) اللي طاقتها كام إلكترون فولت. في التحويل لأسفل (down-conversion) بيتولد كميات ثانوية كتير، عادة بالآلاف لكل quantum أساسي. ومواد الكشف زي الـphosphors أو الـscintillating ceramics أو غاز الزينون المضغوط بتطلع في الآخر تيار أو جهد كهربي، والـamplifiers بتهيّئ الإشارة والـanalog-to-digital converter بيحولها لرقم. ومدى الإشارات في الـtomography واسع جدًا: من مسح هوا (مفيش امتصاص، يعني ١٠٠٪ transmission) لحد مريض كبير فيه metal implants.",
     "captionEn": "Detection of X-rays uses special materials that convert the high energies of the X-ray quantum, tens of keV, into lower energy forms such as optical photons or electron-hole pairs with energies of a few electron volts. In this down-conversion many secondary quanta are generated, typically thousands per primary quantum. Detector materials such as phosphors, scintillating ceramics or pressurised xenon gas ultimately produce an electrical current or voltage, amplifiers condition the signal, and an analogue-to-digital converter turns it into a digital number. The range of signals in tomography is very large, from a scan of air with no attenuation, that is 100 percent transmission, to a large patient with metal implants.",
     "durAr": 44.0,
     "durEn": 43.7,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/ctp-det/page-3.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-03-en.mp3",
     "titleEn": "Why X- and gamma radiation are useful for medical imaging",
     "captionAr": "السبب الأساسي إن الأشعة السينية والجاما ليها قدرة اختراق: لما تتوجه لجسم، جزء من الفوتونات بيتمتص أو يتشتت وجزء بيعدّي بالكامل. والاختراق بيتعبّر عنه بنسبة الإشعاع اللي بيعدّي في الجسم، والاختراق هو عكس الامتصاص (attenuation). ومقدار الاختراق بيعتمد على: طاقة الفوتونات الفردية، والعدد الذري والكثافة والسُمك للجسم.",
     "captionEn": "The main reason X- and gamma radiations are useful is their penetrating ability: when directed into an object some photons are absorbed or scattered while others penetrate completely. Penetration is expressed as the fraction of radiation passing through the object, and penetration is the inverse of attenuation. The amount of penetration depends on the energy of the individual photons and on the atomic number, density and thickness of the object.",
     "durAr": 25.6,
     "durEn": 25.5,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/ctp-det/page-4.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-04-en.mp3",
     "titleEn": "Factors affecting penetration",
     "captionAr": "الرسم بيوضح العوامل اللي بتأثر على اختراق الإشعاع في جسم: الفوتونات داخلة على الجسم بطاقة معينة، وجزء بيتمتص (attenuation) وجزء بيعدّي (penetration)، واللي بيحدد النسبة هو سُمك الجسم وكثافته وعدده الذري. يعني نفس الشعاع بيدّي اختراق مختلف حسب المادة اللي بيعدّي فيها.",
     "captionEn": "The diagram shows the factors that affect penetration of radiation through an object: photons enter with a given energy, part of the beam is attenuated and part penetrates, and the proportion is set by the thickness, density and atomic number of the object. The same beam therefore gives different penetration depending on the material it passes through.",
     "durAr": 20.2,
     "durEn": 19.7,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/ctp-det/page-5.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-05-en.mp3",
     "titleEn": "Important notes on photon interactions",
     "captionAr": "ملاحظات مهمة: (١) احتمال تفاعل الفوتونات — خصوصًا الـphotoelectric effect — مرتبط بطاقتها، (٢) زيادة طاقة الفوتون عمومًا بتقلل احتمال التفاعل (الامتصاص) وبالتالي بتزيد الاختراق، (٣) كقاعدة، الفوتونات عالية الطاقة أكتر اختراقًا من المنخفضة.",
     "captionEn": "Important notes: the probability of photons interacting, especially by the photoelectric effect, is related to their energy; increasing photon energy generally decreases the probability of interactions, that is attenuation, and therefore increases penetration; and as a rule high-energy photons are more penetrating than low-energy photons.",
     "durAr": 21.0,
     "durEn": 20.4,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/ctp-det/page-6.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-06-en.mp3",
     "titleEn": "Photon range",
     "captionAr": "الـphoton range هو المسافة اللي بيقطعها الفوتون قبل ما يتمتص أو يتشتت. لما الفوتونات تدخل جسم، بتمشي مسافة قبل ما تتفاعل، والمسافة دي هي الـrange. وملحوظة مهمة: مش كل الفوتونات ليها نفس الـrange حتى لو نفس الطاقة، ومفيش طريقة نتوقع بيها range فوتون معين.",
     "captionEn": "Photon range is the distance travelled by an individual photon before it is absorbed or scattered. When photons enter an object they travel some distance before interacting, and that distance is the range. Note that not all photons have the same range even when they have the same energy, and there is no way to predict the range of a specific photon.",
     "durAr": 18.3,
     "durEn": 20.0,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/ctp-det/page-7.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-07-en.mp3",
     "titleEn": "Exponential attenuation",
     "captionAr": "لو خدنا مجموعة فوتونات أحادية الطاقة داخلة جسم، بعضها بيمشي مسافة قصيرة قبل ما يتفاعل وبعضها بيعدّي. ولو عددنا الفوتونات اللي بتعدّي من كل سُمك، بنلاقي إن العلاقة بين عدد الفوتونات اللي بتوصل لنقطة معينة وسُمك المادة لحد النقطة دي علاقة أُسّية (exponential)، والرسم بيوضح كده بمثال µ = 0.1/cm و1000 فوتون.",
     "captionEn": "Consider a group of mono-energetic photons entering an object: some travel a short distance before interacting while others pass through. If the number of photons penetrating each thickness is counted, the relationship between the number reaching a point and the thickness of material up to that point turns out to be exponential, as the graph with mu equal to 0.1 per cm and 1000 photons shows.",
     "durAr": 21.3,
     "durEn": 23.0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/ctp-det/page-8.jpg",
     "audioAr": "Finals/lecture-03/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-03/audio/slide-08-en.mp3",
     "titleEn": "Average range",
     "captionAr": "الفوتونات في موقف معين ليها ranges مختلفة، ومجموعها بيدي متوسط (average range) هو متوسط المسافة اللي بتقطعها الفوتونات قبل ما تتفاعل. وقليل جدًا من الفوتونات بتمشي مسافة تساوي الـaverage بالظبط. والـaverage range بيتناسب عكسيًا مع معدل الامتصاص، وزيادة معدل الامتصاص بتغيير طاقة الفوتون أو نوع المادة بتقلل الـaverage range. وفي الحقيقة الـaverage range بيساوي مقلوب معامل الامتصاص: Average Range (cm) = 1/µ (cm⁻¹).",
     "captionEn": "In a given situation a group of photons have different individual ranges which together produce an average range, the average distance travelled before interacting. Very few photons travel exactly that distance. The average range is inversely related to the attenuation rate, and increasing the attenuation rate by changing photon energy or the type of material decreases the average range. In fact the average range equals the reciprocal of the attenuation coefficient: average range in cm equals 1 over mu in cm to the minus one.",
     "durAr": 30.3,
     "durEn": 32.3,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "q": "In detection, the quantum energy is down-converted into:",
     "opts": [
      "Optical photons or electron-hole pairs",
      "Gamma rays",
      "Magnetic fields",
      "Sound waves"
     ],
     "a": 0,
     "ex": "The slide describes down-conversion into optical photons or electron-hole pairs.",
     "tag": "Detection"
    },
    {
     "q": "Penetration is the inverse of:",
     "opts": [
      "Attenuation",
      "Scatter",
      "Filtration",
      "Amplification"
     ],
     "a": 0,
     "ex": "Penetration is the inverse of attenuation.",
     "tag": "Penetration"
    },
    {
     "q": "Penetration depends on:",
     "opts": [
      "Photon energy, atomic number, density and thickness",
      "Tube current only",
      "Filament size",
      "Exposure time only"
     ],
     "a": 0,
     "ex": "Those are the factors listed.",
     "tag": "Penetration"
    },
    {
     "q": "Increasing photon energy generally:",
     "opts": [
      "Decreases attenuation",
      "Increases attenuation",
      "Has no effect",
      "Increases photoelectric effect"
     ],
     "a": 0,
     "ex": "Higher energy lowers interaction probability.",
     "tag": "Interactions"
    },
    {
     "q": "Photon range is the distance before the photon is:",
     "opts": [
      "Absorbed or scattered",
      "Detected",
      "Amplified",
      "Digitised"
     ],
     "a": 0,
     "ex": "Range ends at absorption or scattering.",
     "tag": "Range"
    },
    {
     "q": "The relationship between photon number and thickness is:",
     "opts": [
      "Exponential",
      "Linear",
      "Inverse square",
      "Constant"
     ],
     "a": 0,
     "ex": "The slide states it is exponential.",
     "tag": "Attenuation"
    },
    {
     "q": "Average range equals:",
     "opts": [
      "1/attenuation coefficient",
      "Attenuation coefficient",
      "2 x HVL",
      "Object thickness"
     ],
     "a": 0,
     "ex": "Average range = 1/mu.",
     "tag": "Range"
    },
    {
     "q": "A scan of air corresponds to:",
     "opts": [
      "100% transmission",
      "0% transmission",
      "50% transmission",
      "25% transmission"
     ],
     "a": 0,
     "ex": "Air gives no attenuation, that is 100 percent transmission.",
     "tag": "Detection"
    }
   ],
   "partLecture": 3,
   "part": null,
   "label": "3",
   "kickerEn": "Lecture 3",
   "kickerAr": "المحاضرة 3"
  },
  {
   "n": 4,
   "status": "ready",
   "titleAr": "نصف طبقة القيمة والـHVL",
   "titleEn": "Half value layer and beam quality",
   "source": "Lect_5_22.10.2025.pptx",
   "rangeAr": "١٢ سلايد",
   "rangeEn": "12 slides",
   "summaryAr": "الـhalf value layer وتعريفها وعلاقتها بمعامل الامتصاص، والعلاقة بين الاختراق والسُمك بالـHVL، ومثال الرصاص، وطريقة قياس الـHVL، وجودة شعاع الأشعة والـeffective energy، والـfiltration، والاختراق مع الـscatter، وجدول قيم الاختراق.",
   "summaryEn": "The half value layer with its definition and its relation to the attenuation coefficient, the relation between penetration and thickness in HVLs, the lead example, how HVL is measured, beam quality and effective energy, filtration, penetration with scatter, and the table of penetration values.",
   "objectivesAr": [
    "يعرّف الـHVL ويكتب علاقته بمعامل الامتصاص.",
    "يحسب الاختراق من عدد الـHVL.",
    "يحسب الـHVL في مثال الرصاص.",
    "يشرح طريقة قياس الـHVL عمليًا.",
    "يفرّق بين الـquality والـeffective energy ويشرح الـfiltration والـscatter."
   ],
   "objectivesEn": [
    "Define HVL and write its relation to the attenuation coefficient.",
    "Calculate penetration from the number of HVLs.",
    "Work the lead example.",
    "Explain how HVL is measured in practice.",
    "Differentiate quality and effective energy and explain filtration and scatter."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/ctp-hvl/page-01.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Basic principles of computed tomography physics",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/ctp-hvl/page-02.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-02-en.mp3",
     "titleEn": "Half value layer",
     "captionAr": "الـhalf value layer (HVL) هو أكتر كمية بنستخدمها لوصف قدرة الإشعاع على الاختراق، ولوصف اختراقه في مادة معينة. تعريفه: السُمك اللي بيخلي نصف الإشعاع يعدّي، وبيتقاس بوحدات مسافة (mm أو cm). وكل ما قدرة الاختراق تزيد، الـHVL يزيد. والعلاقة: HVL = 0.693 × الـaverage range = 0.693/µ، يعني الـHVL بيتناسب عكسيًا مع معامل الامتصاص (attenuation coefficient)، والرقم 0.693 هو الأس اللي بيدي اختراق 0.5 لأن e^−0.693 = 0.5.",
     "captionEn": "The half value layer, HVL, is the most frequently used quantity for describing both the penetrating ability of a specific radiation and its penetration through a specific object. It is the thickness of material penetrated by one half of the radiation and is expressed in units of distance, mm or cm. Increasing the penetrating ability increases the HVL. The relationship is HVL = 0.693 times the average range = 0.693/µ, which shows that HVL is inversely proportional to the attenuation coefficient; 0.693 is the exponent that gives a penetration of 0.5 because e to the power -0.693 equals 0.5.",
     "durAr": 45.6,
     "durEn": 41.9,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/ctp-hvl/page-03.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-03-en.mp3",
     "titleEn": "Attenuation coefficient and HVL for aluminium",
     "captionAr": "الرسم بيورّي العلاقة بين معامل الامتصاص والـHVL للألومنيوم: مع زيادة طاقة الفوتون، معامل الامتصاص (µ) بيقل بسرعة، وبالتالي قدرة الاختراق والـHVL بيزيدوا. يعني الاتنين بيتحركوا في اتجاهين متعاكسين، وده اللي بيخلي الشعاع الأعلى طاقة يعدّي أكتر.",
     "captionEn": "The graph shows the relationship between the attenuation coefficient and HVL for aluminium: as photon energy increases, the attenuation coefficient falls rather rapidly, so the penetrating ability and the HVL increase. The two move in opposite directions, which is why a higher-energy beam penetrates more.",
     "durAr": 18.8,
     "durEn": 18.6,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/ctp-hvl/page-04.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-04-en.mp3",
     "titleEn": "Penetration and thickness in terms of HVL",
     "captionAr": "لو الاختراق خلال سُمك HVL واحد = 0.5 (٥٠٪)، يبقى الاختراق خلال HVLين = 0.5 × 0.5 = 0.25 (٢٥٪). كل طبقة إضافية بسُمك HVL بتقلل عدد الفوتونات بمعامل 0.5، والعلاقة بين الاختراق (P) والسُمك اللي بيساوي n من الـHVL هي P = (0.5)^n.",
     "captionEn": "If penetration through a thickness of one HVL is 0.5, that is 50 percent, then penetration through two HVLs is 0.5 times 0.5, or 25 percent. Each succeeding layer of one HVL reduces the number of photons by a factor of 0.5, and the relationship between penetration P and a thickness of n half value layers is P = (0.5)^n.",
     "durAr": 22.1,
     "durEn": 26.4,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/ctp-hvl/page-05.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-05-en.mp3",
     "titleEn": "Example: penetration through lead",
     "captionAr": "مثال: فوتونات ٦٠ keV ليها HVL في الرصاص = 0.125 mm. عايزين الاختراق خلال shield رصاص سُمكه 0.5 mm. عند الطاقة دي، 0.5 mm = ٤ HVLs لأن n = السُمك ÷ HVL = 0.5 ÷ 0.125 = 4، ويبقى الاختراق P = (0.5)^4 = 0.0625، يعني حوالي ٦٪ بس. ومن ناحية تانية، عند طاقة معينة سُمك الـHVL بيتوقف على خصائص المادة والكثافة والعدد الذري.",
     "captionEn": "An example: 60 keV photons have an HVL in lead of 0.125 mm, and the question is the penetration through a lead shield 0.5 mm thick. At this energy 0.5 mm is four HVLs, since n = thickness divided by HVL = 0.5 divided by 0.125 = 4, so the penetration is P = (0.5)^4 = 0.0625. On the other hand, for a given photon energy the thickness of one HVL depends on the characteristics of the material, its density and atomic number.",
     "durAr": 42.1,
     "durEn": 34.9,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/ctp-hvl/page-06.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-06-en.mp3",
     "titleEn": "Determining HVL values — set-up",
     "captionAr": "الرسم بيورّي طريقة القياس: الـfilter فوق، وتحته الـabsorbers (ألواح الألومنيوم) اللي بتتغير، والـexposure meter تحت في مسار الشعاع. القياس بيبدأ من غير absorber، وبعدها بنضيف ألواح ونقيس تاني، والـHVL هو السُمك اللي بيقلل القراءة للنص.",
     "captionEn": "The diagram shows the measurement set-up: the filter above, the absorbers beneath it in the beam, and the exposure meter below. Measurement starts with no absorber, then aluminium plates are added and the exposure is read again, and the HVL is the thickness that reduces the reading to half.",
     "durAr": 17.7,
     "durEn": 16.8,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/ctp-hvl/page-07.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-07-en.mp3",
     "titleEn": "Determining HVL values — steps",
     "captionAr": "محتاجين حاجتين: جهاز يقيس الـradiation exposure، ومجموعة ألواح ألومنيوم بسُمك 0.5 mm و1 mm. والخطوات: (١) تحط الـexposure meter وتاخد قراءة، (٢) تضيف ألواح ألومنيوم بزيادات 0.5 أو 1 mm وتاخد قراءة كل مرة، (٣) تقسم كل قراءة على قراءة من غير absorber فتحصل على الاختراق لكل سُمك، (٤) ترسم قيم الاختراق مقابل سُمك الألومنيوم، (٥) السُمك اللي عنده اختراق 0.5 هو الـHVL ويسمى الـfirst HVL، والـsecond HVL هو السُمك الإضافي اللي بينزل بالاختراق لـ0.25 وهو عادة أكبر من الأول لأن الألواح الأولى بتشتغل كـfilter فبترفع الطاقة الفعالة والـHVL. وعمليًا الأفضل ترسم على مقياس لوغاريتمي عشان الخط يطلع مستقيم.",
     "captionEn": "Two items are required: something that measures radiation exposure, and a set of aluminium absorbers with thicknesses of 0.5 mm and 1 mm. The steps are: position the exposure meter and take a reading; place aluminium absorbers in 0.5 or 1 mm increments and read the exposure each time; divide each reading by the exposure with no absorber to get the penetration for each thickness; plot penetration against absorber thickness; and take the thickness at a penetration of 0.5 as the HVL, called the first HVL, while the second HVL is the additional thickness needed to reduce penetration to 0.25. The second is generally larger because the first absorbers act as a filter, raising the equivalent energy and the HVL. In practice the values are plotted on a logarithmic scale so the graph is essentially a straight line.",
     "durAr": 48.6,
     "durEn": 47.4,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/ctp-hvl/page-08.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-08-en.mp3",
     "titleEn": "X-ray beam quality and effective energy",
     "captionAr": "الـquality بتشير لقدرة شعاع الأشعة على الاختراق، واللي بتعتمد على طاقة الفوتونات. والـeffective energy لأي spectrum هي طاقة شعاع أحادي الطاقة (mono-energetic) له نفس قدرة الاختراق (نفس الـHVL) بتاعة الـspectrum. والـeffective energy عادة قريبة من ٣٠٪ أو ٤٠٪ من الـpeak energy، والقيمة بالظبط بتعتمد على شكل الـspectrum، وعند نفس الـkV فيه عاملين بيغيروا الـspectrum: كمية الـfiltration في الشعاع، وشكل الـhigh voltage waveform اللي بيولد الأشعة.",
     "captionEn": "Beam quality refers to the penetrating ability of an X-ray beam, which for a given material depends on the photon energy. The effective energy of an X-ray spectrum is the energy of a mono-energetic beam that has the same penetrating ability, the same HVL, as the spectrum. It is generally close to 30 or 40 percent of the peak energy, with the exact value depending on the shape of the spectrum; for a given kV, two factors that alter the spectrum are the amount of filtration and the high voltage waveform used to produce the X-rays.",
     "durAr": 29.6,
     "durEn": 31.1,
     "titleOnly": false
    },
    {
     "n": 9,
     "img": "Assets/ctp-hvl/page-09.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-09.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-09-en.mp3",
     "titleEn": "Filtration",
     "captionAr": "الـfiltration هي إن الشعاع المختلط الطاقات لما يعدّي في مواد، الفوتونات المنخفضة الطاقة بتتمتص أكتر من العالية، فبيحصل selective attenuation حسب الطاقة. الاختراق في العضلة (soft tissue): الفوتونات أقل من 10 keV مفيش لها اختراق تقريبًا وكلها بتتمتص، لأن معامل الامتصاص عالي بسبب الـphotoelectric interactions. وفي المدى 10–25 keV الاختراق بيزيد بسرعة مع الطاقة، وبيستمر يزيد لحد حوالي 40 keV. والرسم بيقارن الاختراق في 1 cm عضلة و1 mm ألومنيوم.",
     "captionEn": "Filtration is the selective attenuation of photons according to their energy as a beam made of different energies passes through material, so low-energy photons are removed more than high ones. For penetration through muscle, photons below 10 keV have virtually no penetration and are all attenuated, because the attenuation coefficient is high owing to photoelectric interactions; in the 10 to 25 keV range penetration increases rapidly with energy and continues to increase up to about 40 keV. The graph compares penetration through 1 cm of muscle and 1 mm of aluminium.",
     "durAr": 36.5,
     "durEn": 35.1,
     "titleOnly": false
    },
    {
     "n": 10,
     "img": "Assets/ctp-hvl/page-10.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-10.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-10-en.mp3",
     "titleEn": "Recommended minimum penetration for kV values",
     "captionAr": "الجدول بيدي الحد الأدنى الموصى به للـHVL في الألومنيوم عند كل kV: عند 30 kV الحد الأدنى 0.3 mm، وعند 50 kV ‏1.2 mm، وعند 70 kV ‏1.5 mm، وعند 90 kV ‏2.5 mm، وعند 110 kV ‏3.0 mm. يعني كل ما الـkV يزيد، الحد الأدنى للـHVL يزيد، لأن الشعاع بيبقى أعلى طاقة وأقدر على الاختراق.",
     "captionEn": "The table gives the recommended minimum HVL in aluminium for each kV: 0.3 mm at 30 kV, 1.2 mm at 50 kV, 1.5 mm at 70 kV, 2.5 mm at 90 kV and 3.0 mm at 110 kV. The minimum HVL rises with kV because a higher kV beam has higher energy and greater penetrating ability.",
     "durAr": 28.3,
     "durEn": 25.2,
     "titleOnly": false
    },
    {
     "n": 11,
     "img": "Assets/ctp-hvl/page-11.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-11.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-11-en.mp3",
     "titleEn": "Penetration with scatter",
     "captionAr": "في الواقع الفوتونات اللي بتعدّي مش بس اللي هربت من الـphotoelectric والـCompton، لأن جزء من الإشعاع اللي الـCompton شاله من الشعاع الأساسي بيتشتت لقدام وبيبان كأنه اختراق زيادة. ده بيحصل بوضوح في أجزاء الجسم الكبيرة، ولما الـforward scatter يتجمع مع الجزء اللي عدّى من الشعاع الأساسي، الاختراق الفعلي Pe = P × S، حيث S هو الـscatter factor.",
     "captionEn": "In reality the photons that penetrate are not only those that escaped photoelectric and Compton interactions, because some of the radiation removed from the primary beam by Compton interactions is scattered forwards and creates the appearance of increased penetration. This is seen clearly through the larger parts of the body, and when forward scatter combines with the penetrated primary beam the effective penetration is Pe = P times S, where S is the scatter factor.",
     "durAr": 21.0,
     "durEn": 26.7,
     "titleOnly": false
    },
    {
     "n": 12,
     "img": "Assets/ctp-hvl/page-12.jpg",
     "audioAr": "Finals/lecture-04/audio/slide-12.mp3",
     "audioEn": "Finals/lecture-04/audio/slide-12-en.mp3",
     "titleEn": "Penetration values",
     "captionAr": "الخلاصة: كمية الإشعاع اللي بتعدّي في سُمك معين بتتحدد بطاقة الفوتونات وخصائص المادة (الكثافة والعدد الذري). والـHVL بيدي معلومة مفيدة عن اختراق إشعاع معين في مادة معينة، ولما تعرف الـHVL تقدر تحسب الاختراق في أي سُمك تاني. والجدول بيدي HVL لعدة مواد: الأنسجة 20.0 mm عند 30 keV و35.0 عند 60 و45.0 عند 120؛ والألومنيوم 2.3 و9.3 و16.6؛ والرصاص 0.02 و0.13 و0.15.",
     "captionEn": "In summary, the amount of radiation penetrating a given thickness is determined by the energy of the individual photons and the characteristics of the material, its density and atomic number. HVL values give useful information about the penetration of a specific radiation in a specific material, and once the HVL is known the penetration through other thicknesses follows. The table gives HVL values for several materials: tissue 20.0 mm at 30 keV, 35.0 at 60 and 45.0 at 120; aluminium 2.3, 9.3 and 16.6; lead 0.02, 0.13 and 0.15.",
     "durAr": 37.5,
     "durEn": 38.6,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "q": "HVL is expressed in units of:",
     "opts": [
      "Distance (mm or cm)",
      "Energy (keV)",
      "Time (s)",
      "Dose (mGy)"
     ],
     "a": 0,
     "ex": "HVL is a thickness, expressed in mm or cm.",
     "tag": "HVL"
    },
    {
     "q": "HVL is related to the attenuation coefficient as:",
     "opts": [
      "HVL = 0.693/µ",
      "HVL = µ/0.693",
      "HVL = 0.5µ",
      "HVL = µ + 0.693"
     ],
     "a": 0,
     "ex": "The slide gives HVL = 0.693/µ.",
     "tag": "HVL"
    },
    {
     "q": "Penetration through 3 HVLs is:",
     "opts": [
      "12.5%",
      "25%",
      "50%",
      "6.25%"
     ],
     "a": 0,
     "ex": "P = (0.5)^3 = 0.125.",
     "tag": "Penetration"
    },
    {
     "q": "In the lead example the penetration was:",
     "opts": [
      "0.0625",
      "0.5",
      "0.25",
      "0.125"
     ],
     "a": 0,
     "ex": "P = (0.5)^4 = 0.0625.",
     "tag": "Penetration"
    },
    {
     "q": "The effective energy is generally close to:",
     "opts": [
      "30% or 40% of peak energy",
      "Peak energy",
      "10% of peak energy",
      "70% of peak energy"
     ],
     "a": 0,
     "ex": "The slide states 30 or 40 percent of peak energy.",
     "tag": "Beam quality"
    },
    {
     "q": "The minimum HVL for aluminium at 110 kV is:",
     "opts": [
      "3.0 mm",
      "2.5 mm",
      "1.5 mm",
      "1.2 mm"
     ],
     "a": 0,
     "ex": "The table gives 3.0 mm at 110 kV.",
     "tag": "HVL"
    },
    {
     "q": "The effective penetration with scatter is:",
     "opts": [
      "Pe = P x S",
      "Pe = P / S",
      "Pe = P + S",
      "Pe = P - S"
     ],
     "a": 0,
     "ex": "Pe = P x S, where S is the scatter factor.",
     "tag": "Scatter"
    },
    {
     "q": "Photons below 10 keV in soft tissue are:",
     "opts": [
      "Virtually all attenuated",
      "Fully transmitted",
      "Only scattered",
      "Absorbed by bone only"
     ],
     "a": 0,
     "ex": "There is virtually no penetration below 10 keV in tissue.",
     "tag": "Filtration"
    }
   ],
   "partLecture": 4,
   "part": null,
   "label": "4",
   "kickerEn": "Lecture 4",
   "kickerAr": "المحاضرة 4"
  },
  {
   "n": 5,
   "status": "ready",
   "titleAr": "المحاضرة ٦ — امتصاص الأشعة السينية",
   "titleEn": "Lecture 5 — Absorption of X-rays",
   "source": "Lect_6_19.11.2025.pptx",
   "rangeAr": "٨ سلايدات",
   "rangeEn": "8 slides",
   "summaryAr": "المحاضرة دي عن امتصاص الأشعة: إن الأنسجة مش شفافة تماماً للأشعة، وإن الامتصاص (attenuation) بمعدلات مختلفة هو اللي بيعمل الصورة والـ contrast. وفيه أربع ميكانيزمات للـ attenuation: اتنين scattering واتنين absorption. الـ Simple (Rayleigh) scattering بيأثر على فوتونات 1-20 keV وبينحرف بدون تغير في الـ momentum وبيدّي مساهمة صغيرة. الـ Compton scattering بين 30 keV و 5 MeV وبيطرد إلكترون وينتج فوتون أقل طاقة وإلكترون حر. الـ Photoelectric effect أقل من 100 keV وبيمتص الفوتون ويطرد إلكترون ويطلع أشعة characteristic. والـ Pair production فوق 1.022 MeV وبينتج electron-positron pair و two 511 keV photons. وفي الآخر جدول بيقارن المدى وعلاقة µ بالطاقة وبالـ Z، وقانون I = I₀ e^(−µx) ووحدة µ هي m⁻¹.",
   "summaryEn": "This lecture covers absorption of x-rays: tissues are not completely transparent, and absorption at different rates is what produces the image and its contrast. There are four mechanisms of attenuation, two scattering and two absorbing. Simple (Rayleigh) scattering affects photons of 1 to 20 keV, deflects them with no change in momentum and makes only a minor contribution. Compton scattering runs between 30 keV and 5 MeV, ejects an electron and produces a lower-energy photon and a free electron. The photoelectric effect is under 100 keV, absorbs the photon, ejects an electron and emits characteristic x-rays. Pair production is above 1.022 MeV and produces an electron-positron pair and two 511 keV photons. The lecture ends with a table comparing energy range and how mu varies with E and Z, and the formula I equals I zero e to the minus mu x, with mu in m to the minus one.",
   "objectivesAr": [
    "يشرح ليه الامتصاص مهم في تكوين الصورة والـ contrast.",
    "يعدّد الأربع ميكانيزمات ومدى الطاقة لكل واحدة.",
    "يفرّق بين الـ scattering والـ absorption في كل ميكانيزم.",
    "يستخدم قانون I = I₀ e^(−µx) ويعرف معنى µ ووحدتها."
   ],
   "objectivesEn": [
    "Explain why absorption matters for image formation and contrast.",
    "List the four mechanisms and the energy range of each.",
    "Distinguish scattering from absorption in each mechanism.",
    "Use I = I0 e−μx and know what μ is and its unit."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/ct-absorption/page-1.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Basic Principles of Computed Tomography Physics",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/ct-absorption/page-2.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-02-en.mp3",
     "titleEn": "Absorption of X-rays",
     "captionAr": "السلايد دي بتشرح إن الـ X-rays رغم إنها بتعدي في أنسجة كتير، إلا إن الأغلبية مش شفافة تماماً ليها. Most tissues are translucent to these wavelengths، وكل نسيج له different degrees of opacity. وزي ما Wilhelm Conrad Röntgen ورّى، الخاصية الأساسية للـ X-rays إنها بتتمتص (أو بتت attenuate) بمعدلات مختلفة وهي بتعدي في مواد مختلفة. وأهمية الامتصاص: هو اللي بيسمح لنا نستخدم الأشعة ونعمل صور، لأن المناطق الغامقة والفاتحة في الـ radiograph بتمثل شدة الأشعة اللي وصلت للـ detector plate، وبتبيّن مستوى الـ attenuation اللي سببته الأنسجة بين المصدر والـ detector. وعشان الأنسجة المختلفة بتمتص بكميات مختلفة، ده اللي بيعمل image contrast ويسمح لنا نفرّق بين التراكيب جوه الجسم.",
     "captionEn": "This slide explains that while x-rays pass through many body tissues, the majority are not completely transparent to them: most tissues are translucent to these wavelengths, with different tissues having different degrees of opacity. As Wilhelm Conrad Röntgen showed, a fundamental property of x-rays is that they are absorbed, or attenuated, at different rates as they pass through different materials. The importance: absorption allows x-rays to produce images, because the dark and light areas on a radiograph represent the intensity of x-rays reaching the detector plate and indicate the level of attenuation caused by the tissues between source and detector. Because different tissues attenuate x-rays by different amounts, this produces image contrast, which lets us distinguish structures inside the body.",
     "durAr": 46.6,
     "durEn": 46.6,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/ct-absorption/page-3.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-03-en.mp3",
     "titleEn": "Different types of X-ray absorptions: simple (Rayleigh) scattering",
     "captionAr": "السلايد دي بتقول إن فيه four main mechanisms of X-ray attenuation، وبتعتمد على طاقة الـ incident photon، والأنواع الأربعة عبارة عن two scattering و two absorbing. وأول واحد: 1- Simple (Rayleigh) scattering، بيأثر على low-energy photons في مدى one to 20 kiloelectronvolts (keV). الفوتونات دي مش عندها طاقة كافية إنها تزيح إلكترون لما تصطدم بالذرات، فالـ oscillating electric field بتاع الفوتون بيتفاعل مع الذرة في النسيج ويعمل force بينهم، والـ force دي بتغيّر مسار الفوتون وتسبب scattering. وعشان كتلة الفوتون أصغر بكتير من الذرة، بينحرف عن مساره ويتشتت with no change in momentum، وغالباً بيكمل في scattered forward direction، لكن فيه احتمال ضعيف إنه يرتد لورا بعد head-on collision مع nucleus. والنوع ده بيدّي minor contribution to the attenuation coefficient لأن الأشعة المستخدمة في التصوير طاقتها عادة أعلى من 20 keV.",
     "captionEn": "This slide states there are four main mechanisms of x-ray attenuation, depending on the energy of the incident photon, made up of two scattering and two absorbing types. The first is simple, or Rayleigh, scattering: it affects low-energy photons in the range of one to 20 keV. These photons do not have enough energy to displace an electron when colliding with atoms; the oscillating electric field of the photon interacts with an atom in the tissue and induces a force between them, and that force alters the photon's trajectory and causes scattering. Because the photon mass is much smaller than the atom, it is deflected and scattered with no change in momentum, typically continuing in a scattered forward direction, with a low chance of being deflected backwards after a head-on collision with a nucleus. This type makes only a minor contribution to the attenuation coefficient, because x-rays used in imaging typically have energy higher than 20 keV.",
     "durAr": 54.3,
     "durEn": 52.2,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/ct-absorption/page-4.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-04-en.mp3",
     "titleEn": "Compton scattering",
     "captionAr": "السلايد دي عن 2- Compton scattering: بيحصل لما X-ray photon طاقته بين 30 keV و five MeV يصطدم بإلكترون في ذرة في النسيج. الفوتونات دي عندها طاقة كافية إنها تطرد الإلكترون من مداره لأنها بتتعدى الـ binding energy بتاعه، وكمان بتنقل جزء من طاقتها للإلكترون في العملية. والفوتون الجديد الأقل طاقة بيتشتت بالتفاعل، فالنتيجة نوع scattering بيدي free electron + scattered lower-energy X-ray photon.",
     "captionEn": "This slide covers Compton scattering: it occurs when an x-ray photon with energy between 30 keV and five MeV collides with an electron of a tissue atom. These photons have enough energy to eject the electron from its atomic orbit by exceeding its binding energy, and they also transfer some of their energy to the electron. The new lower-energy photon is scattered by the interaction, so this type of scattering produces both a free electron and a scattered, lower-energy x-ray photon.",
     "durAr": 32.0,
     "durEn": 29.6,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/ct-absorption/page-5.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-05-en.mp3",
     "titleEn": "Photoelectric effect absorption",
     "captionAr": "السلايد دي عن Absorption mechanisms، وأولها 1- Photoelectric effect absorption: بيسمح للذرة إنها تمتص incident photon وتطرد إلكترون وتطلع X-ray photon جديد. الـ photoelectric effect بيأثر على فوتونات طاقتها أقل من 100 keV، وفي المدى ده طاقة الفوتون ممكن تساوي الـ shell binding energy للذرات في النسيج، فالذرة تمتص الفوتون وطاقته وتنقلها لإلكترون بيتطرد، وده بيعمل ionized atom في higher energy state، وبعدين يرجع لـ ground state بإطلاق X-ray(s) بطول موجي characteristic للذرة. والأشعة اللي بتطلع دي بطاقة مختلفة عن الـ incident photon ومش هتتحرك coherently مع أشعة المصدر.",
     "captionEn": "This slide covers absorption mechanisms, starting with the photoelectric effect: it allows an atom to absorb an incident photon, eject an electron and emit a new x-ray photon. It affects photons with energies less than 100 keV; in that range a photon can have energy equal to the shell binding energy of atoms in the tissue, so the atom absorbs the photon and its energy, which is transferred to an ejected electron. This creates an ionized atom in a higher energy state that returns to its ground state by emitting x-rays with a wavelength characteristic of the atom type. These emitted x-rays are at a different energy from the incident photon and will not travel coherently with x-rays from the source.",
     "durAr": 38.8,
     "durEn": 38.7,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/ct-absorption/page-6.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-06-en.mp3",
     "titleEn": "Pair production absorption",
     "captionAr": "السلايد دي عن 2- Pair production absorption: بيمتص high-energy photon عشان ينتج electron-positron pair وبعدين يطلع two 511keV photons. الميكانيزم ده بيأثر على فوتونات طاقتها عالية جداً over 1.022MeV؛ عند الطاقات دي الفوتون بيتفاعل مع nucleus الذرة وينقل كل طاقته لإنتاج electron و positron. والجزيئات دي ممكن تمشي مسافة قصيرة قبل ما تتفاعل مع بعض (أو مع إلكترونات/بوزيترونات قريبة) وتتلاشى (annihilated) وتتحول لـ pair of 511keV photons، والاتنين بيمشوا من نقطة الـ annihilation في اتجاهين متعاكسين تماماً عشان الـ momentum يتحفظ. وتأثير الـ pair production بيكبر مع زيادة طاقة الفوتون، يعني هو الـ dominant mechanism عند الطاقات العالية.",
     "captionEn": "This slide covers pair production absorption: it absorbs a high-energy photon to produce an electron-positron pair and then emit two 511 keV photons. The mechanism affects very high-energy photons over 1.022 MeV; at these levels a photon interacts with an atom's nucleus and transfers all its energy to produce an electron and a positron. These particles may travel a short distance before interacting with each other or nearby electrons and positrons, where they are annihilated and transformed into a pair of 511 keV photons that travel in diametrically opposite directions so momentum is conserved. The effect grows as photon energy increases, making it the dominant mechanism at high energies.",
     "durAr": 48.3,
     "durEn": 40.1,
     "titleOnly": false
    },
    {
     "n": 7,
     "img": "Assets/ct-absorption/page-7.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-07.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-07-en.mp3",
     "titleEn": "Important notes: the four mechanisms compared",
     "captionAr": "السلايد دي Important Notes وفيها جدول بيقارن الأربع ميكانيزمات. فيه four main mechanisms of X-ray attenuation: اتنين بي scatter الفوتونات واتنين بي absorb، ومساهمة كل واحد بتعتمد على photon energy E وعلى المادة (atomic number Z). والجدول: Simple scatter مداها 1-20keV، والـ µ ∝1/E و ∝Z²؛ Photoelectric effect أقل من 100keV، والـ µ ∝(1/E)³ و ∝ Z³؛ Compton scattering من 0.5-5.0MeV، والـ µ slowly falls as E increases و independent عن الـ Z؛ Pair production أكبر من 1.022MeV، والـ µ rises as E increases و ∝ Z².",
     "captionEn": "This slide gives important notes with a table comparing the four mechanisms. There are four main mechanisms of x-ray attenuation: two that scatter photons and two that absorb them, and each one's contribution depends on photon energy E and the material's atomic number Z. In the table, simple scatter covers 1 to 20 keV with mu proportional to 1 over E and to Z squared; the photoelectric effect covers under 100 keV with mu proportional to 1 over E cubed and to Z cubed; Compton scattering covers 0.5 to 5.0 MeV with mu slowly falling as E increases and independent of Z; and pair production covers above 1.022 MeV with mu rising as E increases and proportional to Z squared.",
     "durAr": 45.3,
     "durEn": 48.0,
     "titleOnly": false
    },
    {
     "n": 8,
     "img": "Assets/ct-absorption/page-8.jpg",
     "audioAr": "Finals/lecture-05/audio/slide-08.mp3",
     "audioEn": "Finals/lecture-05/audio/slide-08-en.mp3",
     "titleEn": "Absorption of X-rays formula: attenuation coefficient",
     "captionAr": "السلايد دي بتجمع القانون: الأربع ميكانيزمات بتوضح إنه لطاقة معينة، المادة (اللي بتأثر على Z) و tissue thickness هما اللي بيتحكموا في كمية الـ attenuation. وشدة الأشعة اللي بتعدي في مادة بالنسبة للشدة الابتدائية بتديها المعادلة: I = I₀ e^(−µx). و I₀ هي الشدة الابتدائية للفوتونات، و x هي tissue thickness (المسافة المقطوعة)، و µ هي الـ linear attenuation coefficient لطاقة الفوتون دي. والقيم الكبيرة من µ معناها attenuation أكبر، يعني العظام عندها coefficient أكبر من الأنسجة الرخوة. والـ SI unit للـ attenuation coefficients هو m⁻¹.",
     "captionEn": "This slide brings the formula together: the four mechanisms show that for photons of a given energy, the material, through Z, and tissue thickness control how much attenuation the beam undergoes. The intensity transmitted through a substance relative to the initial intensity is given by I equals I zero times e to the minus mu x. I zero is the initial intensity of the photons, x is the tissue thickness, the distance travelled, and mu is the linear attenuation coefficient for that photon energy. Larger values of mu mean greater attenuation, so bone has a larger coefficient than soft tissues, and the SI unit of attenuation coefficients is m to the minus one.",
     "durAr": 37.9,
     "durEn": 38.3,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "tag": "Importance",
     "q": "The dark and light areas on a radiograph image represent:",
     "opts": [
      "the intensity of X-Rays that reach the detector plate",
      "the temperature of the tissue",
      "the tube voltage",
      "the detector thickness"
     ],
     "a": 0,
     "ex": "Slide 2."
    },
    {
     "tag": "Mechanisms",
     "q": "The four types consist of:",
     "opts": [
      "two scattering and two absorbing X-ray absorptions",
      "three scattering and one absorbing",
      "one scattering and three absorbing",
      "four absorbing only"
     ],
     "a": 0,
     "ex": "Slide 3."
    },
    {
     "tag": "Rayleigh",
     "q": "Simple (Rayleigh) scattering affects photons of:",
     "opts": [
      "1-20 keV",
      "30 keV to 5 MeV",
      "< 100 keV",
      "> 1.022 MeV"
     ],
     "a": 0,
     "ex": "Slide 3."
    },
    {
     "tag": "Compton",
     "q": "Compton scattering produces:",
     "opts": [
      "a free electron and a scattered, lower-energy X-ray photon",
      "two 511keV photons",
      "characteristic radiation only",
      "no change in momentum"
     ],
     "a": 0,
     "ex": "Slide 4."
    },
    {
     "tag": "Photoelectric",
     "q": "The photoelectric effect affects photons with energies:",
     "opts": [
      "less than 100 keV",
      "1-20 keV",
      "0.5-5.0 MeV",
      "> 1.022 MeV"
     ],
     "a": 0,
     "ex": "Slide 5."
    },
    {
     "tag": "Pair production",
     "q": "Pair production emits two photons of:",
     "opts": [
      "511keV",
      "59.3 keV",
      "67.6 keV",
      "1.022 MeV each"
     ],
     "a": 0,
     "ex": "Slide 6."
    },
    {
     "tag": "Formula",
     "q": "In I = I0 e−μx, the SI unit of attenuation coefficients is:",
     "opts": [
      "m-1",
      "keV",
      "cm",
      "mA"
     ],
     "a": 0,
     "ex": "Slide 8."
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
   "titleAr": "المحاضرة ٧ — أجيال جهاز الـ CT",
   "titleEn": "Lecture 6 — Generations of CT scanner",
   "source": "Lect_7_03_12.2025.pptx",
   "rangeAr": "٦ سلايدات",
   "rangeEn": "6 slides",
   "summaryAr": "المحاضرة دي بتعدّ أجيال الـ CT: الجيل الأول translate-rotate بـ single detector و 5 minutes per slice؛ الجيل التاني translate-rotate بـ row of up to 30 detectors و 5-90 seconds per slice؛ الجيل التالت rotate-rotate بـ row of detectors wide enough للـ whole slice، وهو most commonly used today و 0.3 seconds per slice، وفيه axial scanning و spiral scanning؛ الجيل الرابع rotate-fixed بـ fixed complete ring of detectors ومش مستخدم كتير اليوم؛ والجيل الخامس بالـ electron beam اللي بيتحرف بـ electromagnetic field على tungsten anode target، و 50-250 milliseconds، ومستخدم أساساً في cardiac imaging.",
   "summaryEn": "This lecture lists the CT generations: the first, translate-rotate with a single detector and 5 minutes per slice; the second, translate-rotate with a row of up to 30 detectors and 5 to 90 seconds per slice; the third, rotate-rotate with a row of detectors wide enough for the whole slice, the most commonly used today at 0.3 seconds per slice, with axial and spiral scanning; the fourth, rotate-fixed with a fixed complete ring of detectors, not commonly used today; and the fifth, using an electron beam deflected by an electromagnetic field onto a tungsten anode target, 50 to 250 milliseconds, mainly used for certain cardiac imaging.",
   "objectivesAr": [
    "يفرّق بين الأجيال الخمسة بترتيبها.",
    "يذكر نوع الحركة وعدد الـ detectors لكل جيل.",
    "يقارن زمن المسح لكل جيل.",
    "يعرف الجيل المستخدم اليوم والجيل المستخدم في القلب."
   ],
   "objectivesEn": [
    "Distinguish the five generations in order.",
    "State the motion type and detector arrangement for each.",
    "Compare scan time per generation.",
    "Know which generation is used today and which is used for cardiac imaging."
   ],
   "slides": [
    {
     "n": 1,
     "img": "Assets/ct-generations/page-1.jpg",
     "audioAr": "",
     "audioEn": "",
     "titleEn": "Basic Principles of Computed Tomography Physics",
     "captionAr": "",
     "captionEn": "",
     "durAr": 0,
     "durEn": 0,
     "titleOnly": true
    },
    {
     "n": 2,
     "img": "Assets/ct-generations/page-2.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-02.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-02-en.mp3",
     "titleEn": "First generation: translate-rotate",
     "captionAr": "السلايد دي عن First generation والطريقة translate-rotate: 1. The x-ray beam is picked-up by a single detector؛ 2. The x-ray source and detector then move together (translate)؛ 3. The two then rotate together to image a different angle؛ 4. This is repeated until a single slice is scanned؛ 5. The two then move down the patient to start imaging a different slice. والطريقة دي كانت بتاخد 5 minutes per slice. والصورة جنبها بتوضح شكل الـ 1st generation of CT machine.",
     "captionEn": "This slide covers the first generation and its translate-rotate method: the x-ray beam is picked up by a single detector; the x-ray source and detector then move together, translating; the two then rotate together to image a different angle; this is repeated until a single slice is scanned; and the two then move down the patient to start imaging a different slice. This method took 5 minutes per slice, and the picture beside it shows a first generation CT machine.",
     "durAr": 30.8,
     "durEn": 27.0,
     "titleOnly": false
    },
    {
     "n": 3,
     "img": "Assets/ct-generations/page-3.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-03.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-03-en.mp3",
     "titleEn": "Second generation: translate-rotate",
     "captionAr": "السلايد دي عن Second generation، ونفس الطريقة Translate-Rotate بس بفروق: 1. The x-ray beam is picked-up by a row of up to 30 detectors؛ 2. The x-ray source and detector then move together (translate)؛ 3. The two then rotate together to image a different angle؛ 4. This is repeated until a single slice is scanned؛ 5. The two then move down the patient to start imaging a different slice in the patient. والطريقة دي بقت بتاخد 5-90 seconds per slice. والصورة بتوضح الـ 2nd generation of CT.",
     "captionEn": "This slide covers the second generation, still translate-rotate but with differences: the x-ray beam is picked up by a row of up to 30 detectors; the source and detector move together, translating; the two rotate together to image a different angle; this is repeated until a single slice is scanned; and they then move down the patient to start imaging a different slice. This method took 5 to 90 seconds per slice, and the picture shows a second generation CT.",
     "durAr": 36.2,
     "durEn": 28.4,
     "titleOnly": false
    },
    {
     "n": 4,
     "img": "Assets/ct-generations/page-4.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-04.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-04-en.mp3",
     "titleEn": "Third generation: rotate-rotate",
     "captionAr": "السلايد دي عن Third generation بطريقة Rotate-Rotate: 1. The x-ray beam hits a row of detectors wide enough to image the whole slice؛ 2. The two then rotate together to image a different angle؛ 3. This is repeated until a single slice is scanned then the array is moved to a different slice (axial scanning). Alternatively، الـ detector array بيتحرك باستمرار لأسفل جسم المريض وهو بيلف (spiral scanning). والسلايد بتقول إن ده the most commonly used method today وبياخد about 0.3 seconds to image a single slice. والصورة بتوضح الـ 3rd generation of CT machine.",
     "captionEn": "This slide covers the third generation, rotate-rotate: the x-ray beam hits a row of detectors wide enough to image the whole slice; the two rotate together to image a different angle; this is repeated until a single slice is scanned, then the array is moved to a different slice, which is axial scanning. Alternatively the detector array is continually moved down the patient as it rotates, which is spiral scanning. The slide notes this is the most commonly used method today and takes about 0.3 seconds to image a single slice, and the picture shows a third generation CT machine.",
     "durAr": 33.2,
     "durEn": 30.9,
     "titleOnly": false
    },
    {
     "n": 5,
     "img": "Assets/ct-generations/page-5.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-05.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-05-en.mp3",
     "titleEn": "Fourth generation: rotate-fixed",
     "captionAr": "السلايد دي عن Fourth generation بطريقة Rotate-fixed: 1. There is a fixed complete ring of detectors؛ 2. The x-ray source rotates around to capture a slice؛ 3. Both then move down the patient to begin imaging a different slice. والسلايد بتقول إن ده is not commonly used today، وبتذكر الـ Electron Beam Scanner. والصورة بتوضح الـ 4th generation of CT machine.",
     "captionEn": "This slide covers the fourth generation, rotate-fixed: there is a fixed complete ring of detectors; the x-ray source rotates around to capture a slice; and both then move down the patient to begin imaging a different slice. The slide says this is not commonly used today and mentions the electron beam scanner. The picture shows a fourth generation CT machine.",
     "durAr": 23.0,
     "durEn": 21.2,
     "titleOnly": false
    },
    {
     "n": 6,
     "img": "Assets/ct-generations/page-6.jpg",
     "audioAr": "Finals/lecture-06/audio/slide-06.mp3",
     "audioEn": "Finals/lecture-06/audio/slide-06-en.mp3",
     "titleEn": "Fifth generation of CT machine",
     "captionAr": "السلايد دي عن 5th generation: • An electron beam is deflected by an electromagnetic field onto a fixed array of tungsten anode target underneath the patient؛ • The electromagnetic field sweeps the electron beam across the target creating hundreds of x-ray beams firing through the patient to the detector above the patient؛ • Fast scanning of 50-250 milliseconds؛ • Mainly used for certain cardiac imaging. والصورة بتوضح الـ 5th generation of CT machine.",
     "captionEn": "This slide covers the fifth generation: an electron beam is deflected by an electromagnetic field onto a fixed array of tungsten anode target underneath the patient; the electromagnetic field sweeps the electron beam across the target, creating hundreds of x-ray beams firing through the patient to the detector above the patient; fast scanning of 50 to 250 milliseconds; and it is mainly used for certain cardiac imaging. The picture shows a fifth generation CT machine.",
     "durAr": 24.4,
     "durEn": 29.1,
     "titleOnly": false
    }
   ],
   "quiz": [
    {
     "tag": "1st generation",
     "q": "The first generation took how long per slice?",
     "opts": [
      "5 minutes",
      "5-90 seconds",
      "0.3 seconds",
      "50-250 milliseconds"
     ],
     "a": 0,
     "ex": "Slide 2."
    },
    {
     "tag": "2nd generation",
     "q": "The second generation uses:",
     "opts": [
      "a row of up to 30 detectors",
      "a single detector",
      "a fixed complete ring",
      "an electron beam"
     ],
     "a": 0,
     "ex": "Slide 3."
    },
    {
     "tag": "3rd generation",
     "q": "Which generation is the most commonly used method today?",
     "opts": [
      "Third",
      "First",
      "Fourth",
      "Fifth"
     ],
     "a": 0,
     "ex": "Slide 4: This is the most commonly used method today."
    },
    {
     "tag": "4th generation",
     "q": "The fourth generation is:",
     "opts": [
      "rotate-fixed",
      "translate-rotate",
      "rotate-rotate",
      "electron beam"
     ],
     "a": 0,
     "ex": "Slide 5."
    },
    {
     "tag": "5th generation",
     "q": "The fifth generation scans in:",
     "opts": [
      "50-250 milliseconds",
      "0.3 seconds",
      "5 minutes",
      "5-90 seconds"
     ],
     "a": 0,
     "ex": "Slide 6."
    }
   ],
   "partLecture": 6,
   "part": null,
   "label": "6",
   "kickerEn": "Lecture 6",
   "kickerAr": "المحاضرة 6"
  }
 ]
};
