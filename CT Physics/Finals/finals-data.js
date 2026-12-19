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
   "source": "CT 1st lecture.pptx · Lect_3_08.10.2025.pdf · Lect_4_15.10.2025.pdf",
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
     "img": "Assets/ct-physics/page-01.png",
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
     "img": "Assets/ct-physics/page-02.png",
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
     "img": "Assets/ct-physics/page-03.png",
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
     "img": "Assets/ct-physics/page-04.png",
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
     "img": "Assets/ct-physics/page-05.png",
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
     "img": "Assets/ct-physics/page-06.png",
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
     "img": "Assets/ct-physics/page-07.png",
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
     "img": "Assets/ct-physics/page-08.png",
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
     "img": "Assets/ct-physics/page-09.png",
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
     "img": "Assets/ct-physics/page-10.png",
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
     "img": "Assets/ct-physics/page-11.png",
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
     "img": "Assets/ct-physics/page-12.png",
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
     "img": "Assets/ct-physics/page-13.png",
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
     "img": "Assets/ct-physics/page-14.png",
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
     "img": "Assets/ct-physics/page-15.png",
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
     "img": "Assets/ct-physics/page-16.png",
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
     "img": "Assets/ct-physics/page-17.png",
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
     "img": "Assets/ct-physics/page-18.png",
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
     "img": "Assets/ct-physics/page-19.png",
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
     "img": "Assets/ct-physics/page-20.png",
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
     "img": "Assets/ct-physics/page-21.png",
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
     "img": "Assets/ct-physics/page-22.png",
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
     "img": "Assets/ct-physics/page-23.png",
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
  }
 ]
};
