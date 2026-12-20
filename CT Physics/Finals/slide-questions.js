/* Per-slide questions for the finals page.
   RULE: every question and every answer is taken verbatim from the text on the slide itself.
   Nothing here is paraphrased and nothing comes from outside the slide.
   Shape: SLIDE_QUESTIONS[lecture][slide] = {mcq:[{q,opts,a,why}], fill:[{q,a:[...],sent,why}], essay:[{q,model}]}
   MCQ answers gate forward navigation; fill and short answers show the answer without blocking. */
window.SLIDE_QUESTIONS = {
 "1": {
  "2": {
   "mcq": [
    {
     "q": "Conventional radiography produces:",
     "opts": [
      "an image in 2D",
      "a 3D model assembled by a computer",
      "a series of X-rays taken from different angles",
      "a functional nuclear image"
     ],
     "a": 0,
     "why": "an x-ray beam is generated and passed through a patient to a piece of film or a radiation detector producing an image in 2D"
    }
   ],
   "fill": [
    {
     "q": "A computed tomography (CT) • a series of X-rays taken from different angles • assembled into a 3D model by a ______",
     "a": [
      "computer"
     ],
     "sent": "A computed tomography (CT) • a series of X-rays taken from different angles • assembled into a 3D model by a computer",
     "why": "The second bullet under CT on the slide."
    }
   ],
   "essay": [
    {
     "q": "State how the slide describes conventional radiography and how it describes CT.",
     "model": "Conventional radiography: an x-ray beam is generated and passed through a patient to a piece of film or a radiation detector, producing an image in 2D. CT: a series of X-rays taken from different angles; assembled into a 3D model by a computer; useful for understanding blood vessels and soft tissue."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "In the slide, Tomography = Tomo + Graphy, where Tomo means:",
     "opts": [
      "Picture",
      "To write",
      "Computer",
      "Tomoscan"
     ],
     "a": 0,
     "why": "Tomo + Graphy — Picture — To write"
    }
   ],
   "fill": [
    {
     "q": "CT     Computed ______",
     "a": [
      "Tomography"
     ],
     "sent": "CT     Computed Tomography",
     "why": "The expansion of CT on the slide."
    }
   ],
   "essay": [
    {
     "q": "Expand CT and explain what Tomo and Graphy mean according to the slide.",
     "model": "CT = Computed Tomography; Tomography = Tomo + Graphy; Tomo = Picture; Graphy = To write"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Which of these is listed as a CT acquisition system component?",
     "opts": [
      "Photon detectors",
      "Ultrasound probe",
      "Gamma camera",
      "Film cassette"
     ],
     "a": 0,
     "why": "The list includes Photon detectors."
    }
   ],
   "fill": [
    {
     "q": "The scanning unit (gantry), which includes one or more X-ray ______",
     "a": [
      "tubes"
     ],
     "sent": "The scanning unit (gantry), which includes one or more X-ray tubes",
     "why": "The gantry line on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the CT acquisition system components on the slide.",
     "model": "The generator; The scanning unit (gantry), which includes one or more X-ray tubes; Photon detectors; Shielding elements; The patient table; The image processor; The console (control unit)"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "In the image, number 8 labels the:",
     "opts": [
      "Data Acquisition System (DAS)",
      "Detectors",
      "Slip Rings",
      "X-Ray Tube"
     ],
     "a": 0,
     "why": "8. Data Acquisition System (DAS)."
    }
   ],
   "fill": [
    {
     "q": "10. Slip ______",
     "a": [
      "Rings"
     ],
     "sent": "10. Slip Rings",
     "why": "Item 10 in the list on the slide."
    }
   ],
   "essay": [
    {
     "q": "Name five of the numbered parts of the gantry shown on the slide.",
     "model": "1. X-Ray Tube; 2. Filters, Collimator; 4. X-Ray tube heat exchanger (Oil Cooler); 5. High Voltage Generator (0-75 kV); 6. Direct Drive Gantry Motor; 7. Rotation Control Unit; 8. Data Acquisition System (DAS); 9. Detectors; 10. Slip Rings; 11. Detector Temperature Controller; 12. High Voltage Generator (75-150 kV); 13. Power Unit (AC to DC)."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Where are the special digital x-ray detectors located?",
     "opts": [
      "directly opposite the x-ray source",
      "inside the patient table",
      "in the control console",
      "behind the generator"
     ],
     "a": 0,
     "why": "CT scanners use special digital x-ray detectors, which are located directly opposite the x-ray source"
    }
   ],
   "fill": [
    {
     "q": "CT scanner uses a motorized x-ray source that rotates around the circular opening of a donut-shaped structure called a ______",
     "a": [
      "gantry"
     ],
     "sent": "CT scanner uses a motorized x-ray source that rotates around the circular opening of a donut-shaped structure called a gantry",
     "why": "The gantry sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe how a CT scanner works, using the points on the slide.",
     "model": "For medical imaging, x-rays are generated by an x-ray tube; CT scanner uses a motorized x-ray source that rotates around the circular opening of a donut-shaped structure called a gantry; During a CT scan, the patient lies on a bed that slowly moves through the gantry while the x-ray tube rotates around the patient, shooting narrow beams of x-rays through the body; CT scanners use special digital x-ray detectors, which are located directly opposite the x-ray source; x-rays leave the patient, they are picked up by the detectors and transmitted to a computer"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "An x-ray tube converts electrical energy into x-radiation and heat in what proportion?",
     "opts": [
      "x-radiation (1%) and heat (99%)",
      "x-radiation (99%) and heat (1%)",
      "x-radiation (50%) and heat (50%)",
      "x-radiation (10%) and heat (90%)"
     ],
     "a": 0,
     "why": "receiving electrical energy and converting it into two other forms of energy: x-radiation (1%) and heat (99%)"
    }
   ],
   "fill": [
    {
     "q": "tube window: usually made from ______, not glass",
     "a": [
      "beryllium"
     ],
     "sent": "tube window: usually made from beryllium, not glass",
     "why": "The last additional component on the slide."
    }
   ],
   "essay": [
    {
     "q": "Name the two principal elements of the x-ray tube and three additional components.",
     "model": "1.filament (also acts as cathode): boils off electrons by thermionic emission 2. target (also acts as anode): electrons strike to produce x-rays; expansion bellows, tube envelope (evacuated), tube housing, cooling dielectric oil, rotor, induction stator, tube window"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "Why must the tube window be made of low atomic number materials?",
     "opts": [
      "because of the highly Z-dependent absorption of X-rays, especially at low energies",
      "because low-Z materials are cheaper",
      "because high-Z materials melt at low temperature",
      "because beryllium is radioactive"
     ],
     "a": 0,
     "why": "Because of the highly Z-dependent absorption of X-rays, especially at low energies, it is necessary that the window is made of low atomic number materials and low thicknesses."
    }
   ],
   "fill": [
    {
     "q": "Thus, it is possible to manufacture Be-windows with thicknesses of 100-8 ______",
     "a": [
      "microns"
     ],
     "sent": "Thus, it is possible to manufacture Be-windows with thicknesses of 100-8 microns",
     "why": "The last sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the reasons the slide gives for using beryllium for the tube window.",
     "model": "radiolucent windows are needed in many cases; These windows can work as a transparent gas barrier for X-ray tubes and detectors; Because of the highly Z-dependent absorption of X-rays, especially at low energies, it is necessary that the window is made of low atomic number materials and low thicknesses; At this beryllium has a special position in the periodic table. It is one of the light metals and nevertheless it has a remarkably high melting point and a significantly higher young´s modulus than steel."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "What is the usual anode angle used to direct the x-ray photon beam towards the patient?",
     "opts": [
      "5º – 15º",
      "15º – 30º",
      "1º – 3º",
      "45º"
     ],
     "a": 0,
     "why": "Set at angle to direct x-ray photon beam down towards patient. Usual angle is 5º – 15º"
    }
   ],
   "fill": [
    {
     "q": "Filament: Made of thin (0.2 mm) tungsten wire because tungsten: has a very high melting temperature (______°c)",
     "a": [
      "3422"
     ],
     "sent": "Filament: Made of thin (0.2 mm) tungsten wire because tungsten: has a very high melting temperature (3422°c)",
     "why": "The melting temperature given on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the reasons the slide lists for using tungsten for the filament, and the properties it lists for the anode.",
     "model": "tungsten: has a high atomic number (A 184, Z 74); is a good thermionic emitter; can be manufactured into a thin wire; has a very high melting temperature (3422°c); The size of the filament relates to the size of the focal spot; some cathodes have two filaments for broad and fine focusing; Anode: Target made of tungsten for same reasons as for filament; Rhenium added to tungsten to prevent cracking of anode at high temperatures and usage; Set into an anode disk of molybdenum with stem; Positively charged to attract electrons; Set at angle to direct x-ray photon beam down towards patient. Usual angle is 5º – 15º"
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "The total amount of energy acquired by the electron in the accelerating electric field is equal to the product of:",
     "opts": [
      "the potential (peak kilovoltage, kVp) times the unit of electrical charge",
      "current times exposure time",
      "tube voltage times filament length",
      "focal spot size times mA"
     ],
     "a": 0,
     "why": "The total amount of energy acquired by the electron in the accelerating electric field is equal to the product of the potential (peak kilovoltage, kVp) times the unit of electrical charge"
    }
   ],
   "fill": [
    {
     "q": "Typically, this focal spot has dimensions of about ______ mm.",
     "a": [
      "1"
     ],
     "sent": "Typically, this focal spot has dimensions of about 1 mm.",
     "why": "The focal spot size on the slide."
    }
   ],
   "essay": [
    {
     "q": "Explain how x-rays are produced in the x-ray tube, using the points on the slide.",
     "model": "a metal filament is heated until energetic electrons escape from the cathode surface into a vacuum; accelerated by an electric field; the product of the potential (kVp) times the unit of electrical charge, keV; mA is the amount of charge per unit time; the product of voltage and current is the amount of power (watts); focal spot about 1 mm; most of their energy dissipated into heat but a small fraction (<1%) is converted into several forms of electromagnetic radiation; potential gap of 20-150kV; Bremsstrahlung process and characteristic x-ray production are the two ways"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "An elastic interaction at the anode is described on the slide as:",
     "opts": [
      "rare, only happens if kVp < 10 eV; electrons interact but conserve all their energy",
      "common, and releases all energy as a photon",
      "the source of characteristic radiation",
      "the main cause of tube heating"
     ],
     "a": 0,
     "why": "Elastic interaction: rare, only happens if kVp < 10 eV. Electrons interact but conserve all their energy"
    }
   ],
   "fill": [
    {
     "q": "Inelastic interaction: causes excitation / ionization in atoms and releases energy via electromagnetic (EM) radiation and thermal ______",
     "a": [
      "energy"
     ],
     "sent": "Inelastic interaction: causes excitation / ionization in atoms and releases energy via electromagnetic (EM) radiation and thermal energy",
     "why": "The inelastic interaction line on the slide."
    }
   ],
   "essay": [
    {
     "q": "Explain elastic and inelastic interactions at the anode as the slide describes them.",
     "model": "Elastic interaction: rare, only happens if kVp < 10 eV. Electrons interact but conserve all their energy; Inelastic interaction: causes excitation / ionization in atoms and releases energy via electromagnetic (EM) radiation and thermal energy"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "Which interaction produces characteristic radiation?",
     "opts": [
      "Inner shell interaction",
      "Outer shell interaction",
      "Nucleus field interaction",
      "Elastic interaction"
     ],
     "a": 0,
     "why": "2. Inner shell interaction: produces characteristic radiation"
    }
   ],
   "fill": [
    {
     "q": "For tungsten: Ek – El (aka Kα) = ______ keV",
     "a": [
      "59.3"
     ],
     "sent": "For tungsten: Ek – El (aka Kα) = 59.3 keV",
     "why": "The K alpha value given for tungsten."
    }
   ],
   "essay": [
    {
     "q": "List the four steps of characteristic radiation on the slide, and why it is called characteristic.",
     "model": "1. A bombarding electron knocks a k-shell or l-shell electron out. 2. A higher shell electron moves into the empty space. 3. This movement to a lower energy state releases energy in the form of an x-ray photon. 4. The bombarding electron continues on its path but is diverted.; It is called “characteristic” as energy of emitted electrons is dependent upon the anode material, not on the tube voltage."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "What percentage of x-rays are emitted via Bremsstrahlung?",
     "opts": [
      "80%",
      "20%",
      "50%",
      "1%"
     ],
     "a": 0,
     "why": "80% of x-rays are emitted via Bremsstrahlung."
    }
   ],
   "fill": [
    {
     "q": "A focusing cup have a tungsten filament coil wire with 2- 5cm in diameter and 10-20mm in ______",
     "a": [
      "length"
     ],
     "sent": "A focusing cup have a tungsten filament coil wire with 2- 5cm in diameter and 10-20mm in length.",
     "why": "The focusing cup description on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the three steps of Bremsstrahlung and what the cathode assembly consists of.",
     "model": "1. Bombarding electron approaches the nucleus. 2. Electron is diverted by the electric field of the nucleus. 3. The energy loss from this diversion is released as a photon (Bremsstrahlung radiation).; Cathode assembly is composed of the filament of a tungsten wire inside a focus point cup."
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "How many filaments does a cathode unit typically consist of, according to the slide?",
     "opts": [
      "two",
      "one",
      "three",
      "four"
     ],
     "a": 0,
     "why": "A cathode unit typically consists of two filaments"
    }
   ],
   "fill": [
    {
     "q": "There are usually two types of anode: fixed and ______.",
     "a": [
      "rotating"
     ],
     "sent": "There are usually two types of anode: fixed and rotating.",
     "why": "The anode types on the slide."
    }
   ],
   "essay": [
    {
     "q": "Why did the rotating anode allow a significant input in x-ray intensity?",
     "model": "The instantaneous heat loaded in the middle of accelerated electrons is dispersed with a rotating anode across a much broader region."
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "According to the slide, X-rays in an electronic, gravitational or hybrid field are:",
     "opts": [
      "electrically neutral; they have no interference or variation",
      "strongly deflected",
      "positively charged",
      "absorbed completely"
     ],
     "a": 0,
     "why": "In an electronic, gravitational, or hybrid field, X-rays are electrically neutral; they have no interference or variation."
    }
   ],
   "fill": [
    {
     "q": "X-rays travels straight at light ______",
     "a": [
      "speed"
     ],
     "sent": "X-rays travels straight at light speed",
     "why": "The second property on the slide."
    }
   ],
   "essay": [
    {
     "q": "List four of the properties of X-rays given on the slide.",
     "model": "1. In an electronic, gravitational, or hybrid field, X-rays are electrically neutral; 2. X-rays travels straight at light speed; 3. X-rays cause biological and chemical effects; 4. X-rays occupy a part of the continuum and not only have one but many wavelengths; 5. The human eye or body cannot detect X-rays; 6. Radiographic images on photographic films, fluorescence on certain crystal types are produced by X-rays; 7. X-rays emits secondary radiation and dispersed radiation"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "What does the slide heading name?",
     "opts": [
      "Basic Principles of Computed Tomography Physics",
      "Advanced CT protocols",
      "CT artifacts only",
      "Radiation protection"
     ],
     "a": 0,
     "why": "Slide heading: Basic Principles of Computed Tomography Physics."
    }
   ],
   "fill": [
    {
     "q": "Basic Principles of Computed Tomography ______",
     "a": [
      "Physics",
      "physics"
     ],
     "sent": "Basic Principles of Computed Tomography Physics",
     "why": "From the slide text."
    }
   ],
   "essay": [
    {
     "q": "What does the slide heading name?",
     "model": "Basic Principles of Computed Tomography Physics"
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "In the down-conversion described on the slide, how many secondary quanta are generated?",
     "opts": [
      "typically thousands per primary quanta",
      "one per primary quanta",
      "a few dozen per primary quanta",
      "none"
     ],
     "a": 0,
     "why": "In this down-conversion, many secondary quanta are generated, typically thousands per primary quanta."
    }
   ],
   "fill": [
    {
     "q": "Electronic amplifiers condition this signal, and an analog-to-digital converter converts it into a digital ______.",
     "a": [
      "number"
     ],
     "sent": "Electronic amplifiers condition this signal, and an analog-to-digital converter converts it into a digital number.",
     "why": "Point 4 on the slide."
    }
   ],
   "essay": [
    {
     "q": "Name three detector materials the slide gives, and the range of signals produced in tomography.",
     "model": "phosphors, scintillating ceramics, or pressurized xenon gas; varying from a scan of air (no attenuation, or 100% transmission) to that of a large patient with metal implants"
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "According to the slide, penetration is:",
     "opts": [
      "the inverse of attenuation",
      "the same as attenuation",
      "independent of attenuation",
      "always 100%"
     ],
     "a": 0,
     "why": "Penetration is the inverse of attenuation."
    }
   ],
   "fill": [
    {
     "q": "The amount of penetration depends on: 1- The energy of the individual photons 2-The atomic number, density, and ______ of the object",
     "a": [
      "thickness"
     ],
     "sent": "The amount of penetration depends on: 1- The energy of the individual photons 2-The atomic number, density, and thickness of the object",
     "why": "The two factors listed on the slide."
    }
   ],
   "essay": [
    {
     "q": "Why are X- and gamma radiations useful for medical imaging, and what does the amount of penetration depend on?",
     "model": "The main reason is their penetrating ability.; The amount of penetration depends on: 1- The energy of the individual photons 2-The atomic number, density, and thickness of the object"
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "Which three object properties are labelled under the object in the diagram?",
     "opts": [
      "Thickness, Density, Atomic Number (Z)",
      "Temperature, Colour, Mass",
      "Voltage, Current, Time",
      "Energy, Frequency, Wavelength"
     ],
     "a": 0,
     "why": "Thickness Density Atomic Number (Z) are the labels under the object."
    }
   ],
   "fill": [
    {
     "q": "Factors that affect the penetration of radiation through a specific ______",
     "a": [
      "object"
     ],
     "sent": "Factors that affect the penetration of radiation through a specific object",
     "why": "The caption of the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe the two arrows and the three object properties shown in the diagram.",
     "model": "Photon Energy arrow from the X-ray photons side; Thickness, Density, Atomic Number (Z) under the object; ATTENUATION is the part stopped inside the object and PENETRATION is the part that passes through."
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "Increasing photon energy generally:",
     "opts": [
      "decreases the probability of interactions (attenuation) and therefore increases penetration",
      "increases attenuation and decreases penetration",
      "has no effect on attenuation",
      "increases the object's atomic number"
     ],
     "a": 0,
     "why": "Increasing photon energy generally decreases the probability of interactions (attenuation) and, therefore, increases penetration."
    }
   ],
   "fill": [
    {
     "q": "As a rule, high-energy photons are more penetrating than ______-energy photons.",
     "a": [
      "low"
     ],
     "sent": "As a rule, high-energy photons are more penetrating than low-energy photons.",
     "why": "The third note on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the three important notes on the slide.",
     "model": "1- The probability of photons interacting, especially with the photoelectric effect, is related to their energy. 2- Increasing photon energy generally decreases the probability of interactions (attenuation) and, therefore, increases penetration. 3- As a rule, high-energy photons are more penetrating than low-energy photons."
    }
   ]
  },
  "21": {
   "mcq": [
    {
     "q": "Photon range is:",
     "opts": [
      "the range, or distance, traveled by the individual photons before they are absorbed or scattered",
      "the thickness of the detector",
      "the distance between the tube and the detector",
      "the wavelength of the photon"
     ],
     "a": 0,
     "why": "Photon range is the range, or distance, traveled by the individual photons before they are absorbed or scattered."
    }
   ],
   "fill": [
    {
     "q": "A characteristic of radiation is that all photons do not have the same range, even when they have the same ______.",
     "a": [
      "energy"
     ],
     "sent": "A characteristic of radiation is that all photons do not have the same range, even when they have the same energy.",
     "why": "The note on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define photon range and state the note the slide adds about it.",
     "model": "Photon range is the range, or distance, traveled by the individual photons before they are absorbed or scattered.; all photons do not have the same range, even when they have the same energy. In fact, there is no way to predict the range of a specific photon."
    }
   ]
  },
  "22": {
   "mcq": [
    {
     "q": "The relationship between the number of photons reaching a specific point and the thickness of the material to that point is:",
     "opts": [
      "exponential",
      "linear",
      "constant",
      "inverse square"
     ],
     "a": 0,
     "why": "The relationship between the number of photons reaching a specific point and the thickness of the material to that point is exponential."
    }
   ],
   "fill": [
    {
     "q": "Let us consider a group of mono-energetic photons entering an object, as shown ______.",
     "a": [
      "below"
     ],
     "sent": "Let us consider a group of mono-energetic photons entering an object, as shown below.",
     "why": "The first sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "What happens to mono-energetic photons entering an object, and what is the shape of the relationship with thickness?",
     "model": "Some of the photons travel a relatively short distance before interacting, whereas others pass through or penetrate the object.; The relationship between the number of photons reaching a specific point and the thickness of the material to that point is exponential."
    }
   ]
  },
  "23": {
   "mcq": [
    {
     "q": "The average range of a group of photons is:",
     "opts": [
      "inversely related to the attenuation rate",
      "directly proportional to the attenuation rate",
      "independent of the attenuation rate",
      "equal to the attenuation coefficient"
     ],
     "a": 0,
     "why": "The average range of a group of photons is inversely related to the attenuation rate."
    }
   ],
   "fill": [
    {
     "q": "Average Range (cm) =1/Attenuation Coefficient (cm-1)",
     "a": [
      "1"
     ],
     "sent": "Average Range (cm) =1/Attenuation Coefficient (cm-1)",
     "why": "The formula on the slide: average range equals 1 over the attenuation coefficient."
    }
   ],
   "essay": [
    {
     "q": "Define the average range and give the formula on the slide.",
     "model": "The average range is the average distance traveled by the photons before they interact.; Average Range (cm) =1/Attenuation Coefficient (cm-1)"
    }
   ]
  }
 },
 "2": {
  "1": {
   "mcq": [
    {
     "q": "The total energy acquired by an electron in the accelerating field equals:",
     "opts": [
      "kVp times the unit of charge",
      "mA times time",
      "kVp divided by mA",
      "The focal spot size"
     ],
     "a": 0,
     "why": "The slide states the energy equals the product of kVp and the unit of charge, in keV."
    }
   ],
   "fill": [
    {
     "q": "Typically, this focal spot has dimensions of about ______ mm.",
     "a": [
      "1"
     ],
     "sent": "Typically, this focal spot has dimensions of about ______ mm.",
     "why": "The focal spot is about 1 mm across."
    }
   ],
   "essay": [
    {
     "q": "Describe how X-rays are produced in the tube, with the quantities involved.",
     "model": "A heated filament releases electrons by thermionic emission, an electric field accelerates them to the anode, the energy gained is kVp times the unit of charge in keV, charge per unit time is mA, voltage times current is power, the focal spot is about 1 mm, most energy becomes heat and less than 1 percent becomes X-rays by Bremsstrahlung and characteristic production."
    }
   ]
  },
  "2": {
   "mcq": [
    {
     "q": "The tube window is usually made from:",
     "opts": [
      "Beryllium",
      "Lead",
      "Copper",
      "Tungsten"
     ],
     "a": 0,
     "why": "The slide states the tube window is usually made from beryllium, not glass."
    }
   ],
   "fill": [
    {
     "q": "The filament (also acts as cathode) boils off electrons by ______ emission.",
     "a": [
      "thermionic"
     ],
     "sent": "The filament (also acts as cathode) boils off electrons by ______ emission.",
     "why": "Thermionic emission releases the electrons."
    }
   ],
   "essay": [
    {
     "q": "Name the two principal elements of the X-ray tube and the additional components.",
     "model": "Filament as cathode and target as anode; plus expansion bellows, tube envelope, tube housing, cooling dielectric oil, rotor, induction stator and a beryllium tube window."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Characteristic radiation energy depends on:",
     "opts": [
      "The anode material",
      "The tube voltage only",
      "The filament current",
      "The exposure time"
     ],
     "a": 0,
     "why": "The slide states the energy depends on the anode material, not the tube voltage."
    }
   ],
   "fill": [
    {
     "q": "For tungsten: Ek – El (aka Kα) = ______ keV",
     "a": [
      "59.3"
     ],
     "sent": "For tungsten: Ek – El (aka Kα) = ______ keV",
     "why": "Tungsten K alpha is 59.3 keV."
    }
   ],
   "essay": [
    {
     "q": "Describe the steps of characteristic radiation production and the tungsten values.",
     "model": "An incoming electron knocks out a K or L shell electron, a higher shell electron drops into the vacancy, and the energy difference is emitted as an X-ray photon; for tungsten K alpha is 59.3 keV and K beta 67.6 keV."
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "What percentage of X-rays is emitted via Bremsstrahlung?",
     "opts": [
      "80%",
      "20%",
      "50%",
      "99%"
     ],
     "a": 0,
     "why": "The slide states 80 percent of X-rays are emitted via Bremsstrahlung."
    }
   ],
   "fill": [
    {
     "q": "______% of x-rays are emitted via Bremsstrahlung.",
     "a": [
      "80"
     ],
     "sent": "______% of x-rays are emitted via Bremsstrahlung.",
     "why": "Eighty percent come from Bremsstrahlung."
    }
   ],
   "essay": [
    {
     "q": "Explain the Bremsstrahlung process.",
     "model": "An electron approaches the nucleus, is diverted by its electric field, and the energy lost is emitted as a photon; this gives a spectrum of energies and accounts for 80 percent of X-rays, with the electron usually losing energy in several steps."
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "The large filament is used when:",
     "opts": [
      "Short high intensity exposures are needed",
      "Fine resolution is needed",
      "Movement is a problem",
      "Low dose is needed"
     ],
     "a": 0,
     "why": "The slide states the big filament is used for short high intensity presentations."
    }
   ],
   "fill": [
    {
     "q": "There are usually two types of anode: fixed and ______.",
     "a": [
      "rotating"
     ],
     "sent": "There are usually two types of anode: fixed and ______.",
     "why": "Rotating anodes spread the heat over a larger area."
    }
   ],
   "essay": [
    {
     "q": "Compare the two filaments and the two anode types.",
     "model": "The large filament suits short high-intensity exposures and the small one fine resolution or longer exposures; a fixed anode is tungsten in copper with low heat capacity, while a rotating anode spreads heat over a wider area and allows higher intensity."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "X-rays travel:",
     "opts": [
      "Straight at the speed of light",
      "In curves around objects",
      "Only in a vacuum",
      "At the speed of sound"
     ],
     "a": 0,
     "why": "The slide states X-rays travel straight at light speed."
    }
   ],
   "fill": [
    {
     "q": "X-rays are electrically ______; they have no interference or variation.",
     "a": [
      "neutral"
     ],
     "sent": "X-rays are electrically ______; they have no interference or variation.",
     "why": "X-rays carry no charge."
    }
   ],
   "essay": [
    {
     "q": "List the properties of X-rays given on the slide.",
     "model": "Electrically neutral, travel straight at light speed, cause biological and chemical effects through ionisation, occupy many wavelengths, cannot be detected by the human body, produce images on film and fluorescence in crystals, and emit secondary and scattered radiation."
    }
   ]
  }
 },
 "3": {
  "2": {
   "mcq": [
    {
     "q": "In X-ray detection, the high energy of the quantum is converted into:",
     "opts": [
      "Lower energy forms such as optical photons or electron-hole pairs",
      "Higher energy gamma rays",
      "Heat only",
      "Magnetic fields"
     ],
     "a": 0,
     "why": "The slide describes down-conversion into optical photons or electron-hole pairs."
    }
   ],
   "fill": [
    {
     "q": "In this down-conversion, many secondary quanta are generated, typically ______ per primary quanta.",
     "a": [
      "thousands"
     ],
     "sent": "In this down-conversion, many secondary quanta are generated, typically ______ per primary quanta.",
     "why": "Thousands of secondary quanta per primary quantum."
    }
   ],
   "essay": [
    {
     "q": "Describe the chain of X-ray detection from the quantum to the digital number.",
     "model": "The quantum energy is down-converted in phosphors, scintillating ceramics or pressurised xenon into optical photons or electron-hole pairs, the detector produces a current or voltage, amplifiers condition it, and an analogue-to-digital converter produces a digital number."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Penetration is the inverse of:",
     "opts": [
      "Attenuation",
      "Scatter",
      "Detector gain",
      "Filtration"
     ],
     "a": 0,
     "why": "The slide states penetration is the inverse of attenuation."
    }
   ],
   "fill": [
    {
     "q": "The amount of penetration depends on the energy of the individual photons and the atomic number, density, and ______ of the object.",
     "a": [
      "thickness"
     ],
     "sent": "The amount of penetration depends on the energy of the individual photons and the atomic number, density, and ______ of the object.",
     "why": "Thickness is the third property of the object."
    }
   ],
   "essay": [
    {
     "q": "Why are X- and gamma rays useful in medical imaging and what determines penetration?",
     "model": "Because of their penetrating ability, with penetration the fraction passing through the object and the inverse of attenuation; it depends on photon energy and on the atomic number, density and thickness of the object."
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "In the diagram, the part of the beam removed from the primary beam is the:",
     "opts": [
      "Attenuated part",
      "Penetrated part",
      "Transmitted part",
      "Detected part"
     ],
     "a": 0,
     "why": "The diagram labels attenuation as the part removed from the beam."
    }
   ],
   "fill": [],
   "essay": [
    {
     "q": "Using the diagram, explain what determines how much of the beam penetrates an object.",
     "model": "Part of the beam is attenuated and part penetrates, and the proportion depends on the thickness, density and atomic number of the object for the given photon energy."
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Increasing photon energy generally:",
     "opts": [
      "Decreases attenuation and increases penetration",
      "Increases attenuation and decreases penetration",
      "Has no effect on attenuation",
      "Only affects scatter"
     ],
     "a": 0,
     "why": "The slide states increasing energy decreases the probability of interactions and increases penetration."
    }
   ],
   "fill": [
    {
     "q": "As a rule, high-energy photons are more ______ than low-energy photons.",
     "a": [
      "penetrating"
     ],
     "sent": "As a rule, high-energy photons are more ______ than low-energy photons.",
     "why": "Higher energy means more penetration."
    }
   ],
   "essay": [
    {
     "q": "Summarise the three notes on photon interactions.",
     "model": "Interaction probability, especially photoelectric, depends on energy; higher energy lowers attenuation and raises penetration; high-energy photons are more penetrating than low-energy ones."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Photon range is the distance travelled before the photon is:",
     "opts": [
      "Absorbed or scattered",
      "Detected",
      "Reflected",
      "Accelerated"
     ],
     "a": 0,
     "why": "The slide defines range as the distance before absorption or scattering."
    }
   ],
   "fill": [
    {
     "q": "In fact, there is no way to predict the range of a specific ______.",
     "a": [
      "photon"
     ],
     "sent": "In fact, there is no way to predict the range of a specific ______.",
     "why": "Individual photon ranges cannot be predicted."
    }
   ],
   "essay": [
    {
     "q": "Define photon range and state what cannot be predicted.",
     "model": "It is the distance an individual photon travels before being absorbed or scattered; photons of the same energy still have different ranges, and the range of a specific photon cannot be predicted."
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "The relationship between the number of photons reaching a point and the thickness is:",
     "opts": [
      "Exponential",
      "Linear",
      "Constant",
      "Quadratic"
     ],
     "a": 0,
     "why": "The slide states the relationship is exponential."
    }
   ],
   "fill": [
    {
     "q": "The relationship between the number of photons reaching a specific point and the thickness of the material to that point is ______.",
     "a": [
      "exponential"
     ],
     "sent": "The relationship between the number of photons reaching a specific point and the thickness of the material to that point is ______.",
     "why": "Photon numbers fall exponentially with thickness."
    }
   ],
   "essay": [
    {
     "q": "Describe the exponential relationship shown on the slide.",
     "model": "As thickness increases the number of photons penetrating falls exponentially, as illustrated by the graph of 1000 photons with an attenuation coefficient of 0.1 per cm."
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "The average photon range equals:",
     "opts": [
      "The reciprocal of the attenuation coefficient",
      "The attenuation coefficient",
      "Twice the HVL",
      "The thickness of the object"
     ],
     "a": 0,
     "why": "The slide states average range = 1/attenuation coefficient."
    }
   ],
   "fill": [
    {
     "q": "Very few photons travel a distance exactly equal to the ______ range.",
     "a": [
      "average"
     ],
     "sent": "Very few photons travel a distance exactly equal to the ______ range.",
     "why": "Few photons travel exactly the average range."
    }
   ],
   "essay": [
    {
     "q": "Define average range and give its relation to the attenuation coefficient.",
     "model": "The average distance travelled by the photons before interacting; it is inversely related to the attenuation rate and equals the reciprocal of the attenuation coefficient, 1/µ."
    }
   ]
  }
 },
 "4": {
  "2": {
   "mcq": [
    {
     "q": "HVL is the thickness of material penetrated by:",
     "opts": [
      "One half of the radiation",
      "All of the radiation",
      "One tenth of the radiation",
      "One quarter of the radiation"
     ],
     "a": 0,
     "why": "The slide defines HVL as the thickness penetrated by one half of the radiation."
    }
   ],
   "fill": [
    {
     "q": "HVL = 0.693 X Average Range = ______/µ.",
     "a": [
      "0.693"
     ],
     "sent": "HVL = 0.693 X Average Range = ______/µ.",
     "why": "The constant in the relation is 0.693."
    }
   ],
   "essay": [
    {
     "q": "Define HVL and give its relationship to the attenuation coefficient.",
     "model": "HVL is the thickness of material penetrated by one half of the radiation, expressed in mm or cm; HVL = 0.693/µ, so it is inversely proportional to the attenuation coefficient."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "As photon energy increases, the attenuation coefficient:",
     "opts": [
      "Decreases rapidly",
      "Increases rapidly",
      "Stays constant",
      "Becomes zero"
     ],
     "a": 0,
     "why": "The slide states the attenuation coefficient decreases rather rapidly with increased photon energy."
    }
   ],
   "fill": [
    {
     "q": "The value of the attenuation coefficient decreases rather rapidly with increased photon ______.",
     "a": [
      "energy"
     ],
     "sent": "The value of the attenuation coefficient decreases rather rapidly with increased photon ______.",
     "why": "Attenuation falls as photon energy rises."
    }
   ],
   "essay": [
    {
     "q": "Describe the relationship shown in the graph between attenuation coefficient and HVL.",
     "model": "They move in opposite directions: as photon energy rises the attenuation coefficient falls rapidly and the HVL, and therefore the penetrating ability, increases."
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "The penetration through two HVLs is:",
     "opts": [
      "25%",
      "50%",
      "75%",
      "12.5%"
     ],
     "a": 0,
     "why": "Penetration through two HVLs is 0.5 x 0.5 = 0.25, or 25 percent."
    }
   ],
   "fill": [
    {
     "q": "The relationship between penetration (P) and thickness of material that is n half value layers thick is P = ______.",
     "a": [
      "(0.5)n"
     ],
     "sent": "The relationship between penetration (P) and thickness of material that is n half value layers thick is P = ______.",
     "why": "Penetration falls by half for each HVL."
    }
   ],
   "essay": [
    {
     "q": "State the relationship between penetration and thickness in HVLs, with an example.",
     "model": "P = (0.5)^n, so one HVL leaves 50 percent, two HVLs leave 25 percent, and each additional HVL halves the photons again."
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "In the example, 0.5 mm of lead at 60 keV equals how many HVLs?",
     "opts": [
      "4",
      "2",
      "8",
      "0.5"
     ],
     "a": 0,
     "why": "n = 0.5 / 0.125 = 4 HVLs."
    }
   ],
   "fill": [
    {
     "q": "n = thickness / HVL = 0.5 / 0.125 = ______",
     "a": [
      "4"
     ],
     "sent": "n = thickness / HVL = 0.5 / 0.125 = ______",
     "why": "Dividing 0.5 by 0.125 gives 4."
    }
   ],
   "essay": [
    {
     "q": "Work through the lead example on the slide.",
     "model": "HVL in lead at 60 keV is 0.125 mm; 0.5 mm is n = 0.5/0.125 = 4 HVLs, so penetration is P = (0.5)^4 = 0.0625."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "In the set-up shown, the exposure meter is placed:",
     "opts": [
      "Below the absorbers in the beam",
      "Above the filter",
      "Beside the tube",
      "Behind the detector"
     ],
     "a": 0,
     "why": "The diagram places the exposure meter in the beam below the absorbers."
    }
   ],
   "fill": [],
   "essay": [
    {
     "q": "Describe the set-up used to measure HVL.",
     "model": "A beam passes through a filter and a set of aluminium absorbers of varying thickness, with an exposure meter in the beam below them to record the exposure for each thickness."
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "The second HVL is the additional thickness required to reduce penetration to:",
     "opts": [
      "0.25",
      "0.5",
      "0.75",
      "0.1"
     ],
     "a": 0,
     "why": "The slide states the second HVL reduces penetration to 0.25."
    }
   ],
   "fill": [
    {
     "q": "The absorber thickness corresponding to a penetration value of ______ (50%) is the HVL.",
     "a": [
      "0.5"
     ],
     "sent": "The absorber thickness corresponding to a penetration value of ______ (50%) is the HVL.",
     "why": "A penetration of 0.5 defines the first HVL."
    }
   ],
   "essay": [
    {
     "q": "List the steps used to determine HVL values.",
     "model": "Measure exposure with no absorber, add aluminium absorbers in 0.5 or 1 mm increments with a reading each time, divide each reading by the unattenuated reading to get penetration, plot penetration against thickness, and read the thickness at 50 percent penetration as the first HVL."
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "The effective energy of an X-ray spectrum is generally close to:",
     "opts": [
      "30% or 40% of peak energy",
      "100% of peak energy",
      "10% of peak energy",
      "60% of peak energy"
     ],
     "a": 0,
     "why": "The slide states the effective energy is generally close to 30 or 40 percent of peak energy."
    }
   ],
   "fill": [
    {
     "q": "The effective energy of an x-ray spectrum is the energy of a mono-energetic beam of photons that has the same penetrating ability (______) as the spectrum of photons.",
     "a": [
      "HVL"
     ],
     "sent": "The effective energy of an x-ray spectrum is the energy of a mono-energetic beam of photons that has the same penetrating ability (______) as the spectrum of photons.",
     "why": "Effective energy matches the HVL of the spectrum."
    }
   ],
   "essay": [
    {
     "q": "Define beam quality and effective energy.",
     "model": "Quality is the penetrating ability of the beam, which depends on photon energy; effective energy is the energy of a mono-energetic beam with the same HVL as the spectrum, usually 30 to 40 percent of peak energy."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "Photons with energies less than 10 keV in soft tissue:",
     "opts": [
      "Are virtually all attenuated",
      "Penetrate completely",
      "Are scattered only",
      "Do not exist"
     ],
     "a": 0,
     "why": "The slide states there is virtually no penetration below 10 keV, all photons being attenuated."
    }
   ],
   "fill": [
    {
     "q": "The low penetration in tissue by photons of this energy is because of the high value for the ______ coefficient.",
     "a": [
      "attenuation"
     ],
     "sent": "The low penetration in tissue by photons of this energy is because of the high value for the ______ coefficient.",
     "why": "A high attenuation coefficient explains the low penetration."
    }
   ],
   "essay": [
    {
     "q": "Explain filtration and the penetration of low-energy photons in tissue.",
     "model": "Filtration is selective attenuation of photons by energy; below 10 keV photons are almost entirely attenuated in tissue because of the high attenuation coefficient from photoelectric interactions, and penetration rises rapidly between 10 and 25 keV."
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "The recommended minimum HVL in aluminium at 90 kV is:",
     "opts": [
      "2.5 mm",
      "1.5 mm",
      "3.0 mm",
      "1.2 mm"
     ],
     "a": 0,
     "why": "The table gives 2.5 mm at 90 kV."
    }
   ],
   "fill": [
    {
     "q": "At 70 KV the minimum penetration (HVL) for aluminum is ______ mm.",
     "a": [
      "1.5"
     ],
     "sent": "At 70 KV the minimum penetration (HVL) for aluminum is ______ mm.",
     "why": "The table lists 1.5 mm at 70 kV."
    }
   ],
   "essay": [
    {
     "q": "State the recommended minimum HVL values for the kV settings in the table.",
     "model": "0.3 mm at 30 kV, 1.2 mm at 50 kV, 1.5 mm at 70 kV, 2.5 mm at 90 kV and 3.0 mm at 110 kV."
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "The effective penetration with scatter is given by:",
     "opts": [
      "Pe = P x S",
      "Pe = P / S",
      "Pe = P + HVL",
      "Pe = (0.5)n"
     ],
     "a": 0,
     "why": "The slide gives Pe = P x S with S the scatter factor."
    }
   ],
   "fill": [
    {
     "q": "When significant forward-scattered radiation combines with the penetrated portion of the primary beam, the effective penetration, Pe, is given by: Pe=P x ______",
     "a": [
      "S"
     ],
     "sent": "Pe=P x ______",
     "why": "S is the scatter factor."
    }
   ],
   "essay": [
    {
     "q": "Why does scatter change the measured penetration?",
     "model": "Because forward-scattered radiation from Compton interactions adds to the penetrated primary beam and appears as increased penetration, so the effective penetration is Pe = P x S."
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "The HVL of lead at 60 keV is:",
     "opts": [
      "0.13 mm",
      "0.02 mm",
      "0.15 mm",
      "9.3 mm"
     ],
     "a": 0,
     "why": "The table gives 0.13 mm for lead at 60 keV."
    }
   ],
   "fill": [
    {
     "q": "HVL Values for Certain Materials: Tissue at 30 keV is ______ mm.",
     "a": [
      "20.0"
     ],
     "sent": "HVL Values for Certain Materials: Tissue at 30 keV is ______ mm.",
     "why": "The table lists 20.0 mm for tissue at 30 keV."
    }
   ],
   "essay": [
    {
     "q": "What determines penetration, and what does an HVL value let you calculate?",
     "model": "Penetration depends on photon energy and the density and atomic number of the material; knowing the HVL allows the penetration through other thicknesses to be calculated, as in the table for tissue, aluminium and lead."
    }
   ]
  }
 },
 "5": {
  "2": {
   "mcq": [
    {
     "q": "The dark and light areas on a radiograph image represent:",
     "opts": [
      "the intensity of X-Rays that reach the detector plate",
      "the temperature of the tissue",
      "the thickness of the detector",
      "the tube voltage only"
     ],
     "a": 0,
     "why": "The dark and light areas on a radiograph image represent the intensity of X-Rays that reach the detector plate."
    }
   ],
   "fill": [
    {
     "q": "Because different tissues attenuate X-rays by different amounts, this is what produces image ______, which enables us to distinguish structures inside the body.",
     "a": [
      "contrast"
     ],
     "sent": "Because different tissues attenuate X-rays by different amounts, this is what produces image contrast, which enables us to distinguish structures inside the body.",
     "why": "The last sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "Why is X-ray absorption important, according to the slide?",
     "model": "X-ray absorption (or attenuation) allows us to use X-Rays to produce images. The dark and light areas on a radiograph image represent the intensity of X-Rays that reach the detector plate. They indicate the level of attenuation caused by the tissues between the source and detector. Because different tissues attenuate X-rays by different amounts, this is what produces image contrast, which enables us to distinguish structures inside the body."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Simple (Rayleigh) scattering affects photons in the range of:",
     "opts": [
      "one to 20 keV",
      "30 keV to 5 MeV",
      "less than 100 keV",
      "over 1.022 MeV"
     ],
     "a": 0,
     "why": "Simple scattering affects low-energy photons in the range of one to 20 kiloelectronvolts (keV)."
    }
   ],
   "fill": [
    {
     "q": "The four types consist of two scattering and two ______ X-ray absorptions.",
     "a": [
      "absorbing"
     ],
     "sent": "The four types consist of two scattering and two absorbing X-ray absorptions.",
     "why": "The second sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe simple (Rayleigh) scattering as the slide presents it.",
     "model": "Simple scattering affects low-energy photons in the range of one to 20 keV. These photons do not have sufficient energy to displace an electron when colliding with atoms. The oscillating electric field of an X-ray photon interacts with an atom in the tissue, which induces a force between them. This force alters the trajectory of the photon and causes scattering. it is deflected from its path and scattered with no change in momentum; minor contribution to the attenuation coefficient"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Compton scattering occurs with photons of energy between:",
     "opts": [
      "30 keV and five MeV",
      "1 and 20 keV",
      "less than 100 keV",
      "over 1.022 MeV"
     ],
     "a": 0,
     "why": "Compton scattering occurs when an X-ray photon with energy between 30 keV and five MeV (megaelectronvolts) collides with an electron of a tissue atom."
    }
   ],
   "fill": [
    {
     "q": "This mechanism produces both a free electron and a scattered, lower-energy X-ray ______.",
     "a": [
      "photon"
     ],
     "sent": "This mechanism produces both a free electron and a scattered, lower-energy X-ray photon.",
     "why": "The last sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does Compton scattering produce, and over what energy range?",
     "model": "30 keV and five MeV; produces both a free electron and a scattered, lower-energy X-ray photon"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "The photoelectric effect affects photons with energies:",
     "opts": [
      "less than 100 keV",
      "between 1 and 20 keV",
      "over 1.022 MeV",
      "between 30 keV and 5 MeV"
     ],
     "a": 0,
     "why": "The photoelectric effect affects photons with energies less than 100 keV."
    }
   ],
   "fill": [
    {
     "q": "This creates an ionized atom in a higher energy state, which returns to its ground state by emitting X-ray(s) with a wavelength characteristic of the atom ______.",
     "a": [
      "type"
     ],
     "sent": "This creates an ionized atom in a higher energy state, which returns to its ground state by emitting X-ray(s) with a wavelength characteristic of the atom type.",
     "why": "The sentence about the ionized atom on the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe the photoelectric effect absorption as the slide explains it.",
     "model": "The photoelectric effect allows an atom to absorb an incident photon to eject an electron and emit a new X-ray photon. The photoelectric effect affects photons with energies less than 100 keV. energy is transferred to an electron that is ejected from the atom. This creates an ionized atom in a higher energy state, which returns to its ground state by emitting X-ray(s) with a wavelength characteristic of the atom type."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Pair production produces two photons of:",
     "opts": [
      "511 keV",
      "59.3 keV",
      "1.022 MeV each",
      "100 keV"
     ],
     "a": 0,
     "why": "emit two 511keV photons"
    }
   ],
   "fill": [
    {
     "q": "This mechanism affects very high-energy photons over ______.",
     "a": [
      "1.022MeV",
      "1.022 MeV"
     ],
     "sent": "This mechanism affects very high-energy photons over 1.022MeV.",
     "why": "The energy threshold on the slide."
    }
   ],
   "essay": [
    {
     "q": "Explain pair production and why it is the dominant mechanism at high energies.",
     "model": "Pair production absorbs a high-energy photon to produce an electron-positron pair and subsequently emit two 511keV photons; affects very high-energy photons over 1.022MeV; The effect of pair production absorption grows as the photon energy increases, meaning it is the dominant mechanism at high energies."
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "For which mechanism does mu vary as Z cubed?",
     "opts": [
      "Photoelectric effect",
      "Simple scatter",
      "Compton scattering",
      "Pair production"
     ],
     "a": 0,
     "why": "The table gives Photoelectric effect ∝ Z3."
    }
   ],
   "fill": [
    {
     "q": "Compton scattering 0.5-5.0MeV — Slowly falls as E increases — ______",
     "a": [
      "Independent"
     ],
     "sent": "Compton scattering 0.5-5.0MeV Slowly falls as E increases Independent",
     "why": "The last column of the Compton row on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the photon energy range for each of the four attenuation mechanisms, from the table.",
     "model": "Simple scatter 1-20keV; Photoelectric effect < 100keV; Compton scattering 0.5-5.0MeV; Pair production > 1.022MeV"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "In the formula I = I0 e^(−μx), μ is:",
     "opts": [
      "the linear attenuation coefficient for the photon energy",
      "the tissue thickness",
      "the initial intensity of the photons",
      "the transmitted intensity"
     ],
     "a": 0,
     "why": "μ is the linear attenuation coefficient for the photon energy."
    }
   ],
   "fill": [
    {
     "q": "The SI unit of attenuation coefficients is ______.",
     "a": [
      "m-1",
      "m⁻¹"
     ],
     "sent": "The SI unit of attenuation coefficients is m-1.",
     "why": "The unit given on the slide."
    }
   ],
   "essay": [
    {
     "q": "Write the formula on the slide and define each term.",
     "model": "I = I0 e−μx; I0 is the initial intensity of the photons, x is the tissue thickness (distance travelled), and μ is the linear attenuation coefficient for the photon energy."
    }
   ]
  }
 },
 "6": {
  "2": {
   "mcq": [
    {
     "q": "How long did the first generation method take to scan a slice?",
     "opts": [
      "5 minutes per slice",
      "5-90 seconds per slice",
      "0.3 seconds per slice",
      "50-250 milliseconds"
     ],
     "a": 0,
     "why": "This method took 5 minutes per slice to scan"
    }
   ],
   "fill": [
    {
     "q": "First generation — Translate-Rotate — 1.The x-ray beam is picked-up by a single ______.",
     "a": [
      "detector"
     ],
     "sent": "1.The x-ray beam is picked-up by a single detector.",
     "why": "Step 1 of the first generation on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the five steps of the first generation scanner and its scan time.",
     "model": "1.The x-ray beam is picked-up by a single detector. 2.The x-ray source and detector then move together (translate) 3.The two then rotate together to image a different angle 4.This is repeated until a single slice is scanned 5.The two then move down the patient to start imaging a different slice; 5 minutes per slice"
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "How many detectors does the second generation use in a row?",
     "opts": [
      "up to 30 detectors",
      "a single detector",
      "a complete fixed ring",
      "two detectors"
     ],
     "a": 0,
     "why": "1.The x-ray beam is picked-up by a row of up to 30 detectors."
    }
   ],
   "fill": [
    {
     "q": "Second generation — This method took 5-90 seconds per ______",
     "a": [
      "slice"
     ],
     "sent": "This method took 5-90 seconds per slice",
     "why": "The scan time line for the second generation."
    }
   ],
   "essay": [
    {
     "q": "What is the difference between the first and second generation on these two slides?",
     "model": "First generation: a single detector and 5 minutes per slice; Second generation: a row of up to 30 detectors and 5-90 seconds per slice"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "How long does the third generation take to image a single slice?",
     "opts": [
      "about 0.3 seconds",
      "5 minutes",
      "5-90 seconds",
      "50-250 milliseconds"
     ],
     "a": 0,
     "why": "This is the most commonly used method today and takes about 0.3 seconds to image a single slice"
    }
   ],
   "fill": [
    {
     "q": "Alternatively, the detector array is continually moved down the patient as it rotates (______ scanning)",
     "a": [
      "spiral"
     ],
     "sent": "Alternatively, the detector array is continually moved down the patient as it rotates (spiral scanning)",
     "why": "The alternative scanning mode on the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe the third generation and the two scanning modes it names.",
     "model": "Rotate-Rotate: 1. The x-ray beam hits a row of detectors wide enough to image the whole slice 2. The two then rotate together to image a different angle 3. This is repeated until a single slice is scanned then the array is moved to a different slice (axial scanning). Alternatively, the detector array is continually moved down the patient as it rotates (spiral scanning)"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "In the fourth generation, the detectors are:",
     "opts": [
      "a fixed complete ring",
      "a single detector",
      "a row of up to 30 detectors",
      "underneath the patient only"
     ],
     "a": 0,
     "why": "1.There is a fixed complete ring of detectors"
    }
   ],
   "fill": [
    {
     "q": "Fourth generation — Rotate-fixed — This is not commonly used ______.",
     "a": [
      "today"
     ],
     "sent": "This is not commonly used today.",
     "why": "The note about the fourth generation on the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe the fourth generation and whether it is used today.",
     "model": "Rotate-fixed: 1.There is a fixed complete ring of detectors 2.The x-ray source rotates around to capture a slice 3.Both then move down the patient to begin imaging a different slice; This is not commonly used today."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "What is the scanning speed of the fifth generation?",
     "opts": [
      "50-250 milliseconds",
      "0.3 seconds",
      "5-90 seconds",
      "5 minutes"
     ],
     "a": 0,
     "why": "Fast scanning of 50-250 milliseconds."
    }
   ],
   "fill": [
    {
     "q": "Mainly used for certain ______ imaging.",
     "a": [
      "cardiac"
     ],
     "sent": "Mainly used for certain cardiac imaging.",
     "why": "The last bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe the fifth generation scanner and what it is mainly used for.",
     "model": "An electron beam is deflected by an electromagnetic field onto a fixed array of tungsten anode target underneath the patient.; The electromagnetic field sweeps the electron beam across the target creating hundreds of x-ray beams firing through the patient to the detector above the patient.; Fast scanning of 50-250 milliseconds.; Mainly used for certain cardiac imaging."
    }
   ]
  }
 }
};
