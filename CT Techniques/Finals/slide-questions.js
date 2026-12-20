/* Per-slide questions for the finals page. Every question and answer is taken from the slide text.
   Slides that are an image only, with no text on them, carry no questions. */
window.SLIDE_QUESTIONS ={
 "1": {
  "2": {
   "essay": [
    {
     "q": "List the four main headings of CT imaging as they appear on this slide.",
     "model": "CT imaging: basic principles; CT scanner system; concepts and protocols; post processing."
    }
   ],
   "short": [
    {
     "q": "What does the fourth heading of the lecture deal with?",
     "model": "Post processing."
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Define CT imaging and explain how the image is formed.",
     "model": "CT is the passage of an x-ray beam with a predefined thickness (collimation) through the patient, rotating around the centre in the scanned level (the image slice). Adjacent small pixels (voxels) arranged inside a matrix of rows and columns give the image, and each pixel carries a grey scale value that corresponds to tissue density, measured in HU."
    }
   ],
   "short": [
    {
     "q": "What is measured in Hounsfield units on a CT image?",
     "model": "Tissue density."
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Explain the relation between matrix size and spatial resolution.",
     "model": "Increasing the matrix size, the number of pixels in the scanned cut, increases spatial resolution, because spatial resolution is the ability to see two adjacent points as separate; a 512x512 matrix is better than 256x256. Limiting the FOV to the scanned organ also increases resolution."
    }
   ],
   "short": [
    {
     "q": "Define spatial resolution.",
     "model": "The ability to see two adjacent points as separate."
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "State the advantages and the disadvantage of thinner slices.",
     "model": "Advantages: better longitudinal resolution (longitudinal spatial resolution) and better reconstruction. Disadvantage: higher exposure."
    }
   ],
   "short": [
    {
     "q": "What do we lose when slices are made thinner?",
     "model": "Higher exposure (more radiation dose)."
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "Differentiate between a pixel and a voxel, and define FOV.",
     "model": "A voxel is the volume element, three dimensional; a pixel is the picture element, two dimensional. The FOV is the diameter of the area being scanned. The voxel equals the pixel size multiplied by the slice thickness."
    }
   ],
   "short": [
    {
     "q": "What does FOV stand for and what does it measure?",
     "model": "Field of view, the diameter of the area being scanned."
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Write the lecture outline shown on the slide.",
     "model": "CT imaging; Basic principles; CT scanner system; Concepts and Protocols; Post Processing"
    }
   ],
   "short": [
    {
     "q": "Which topic comes after CT scanner system in the slide outline?",
     "a": "Concepts and Protocols"
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Describe the components of the CT scanner system and the function of each.",
     "model": "X-ray tube: source of the beam. Detector: radiosensitive component that detects the x-ray emerging from the patient. Gantry: the aperture the patient passes through, containing the tube and detectors. Table: moves in and out of the gantry, the patient lies on it. Console: operator panel with the main processing unit, controls patient exposure and scan parameters. Workstation: separate computer unit, the workhorse of processing."
    }
   ],
   "short": [
    {
     "q": "Which component detects the x-ray emerging from the patient?",
     "model": "The detector."
    }
   ]
  },
  "9": {
   "essay": [
    {
     "q": "How is an oblique image obtained in multi-slice CT, and why?",
     "model": "Not by tilting the gantry: in multi-slice CT there is no gantry tilt, the oblique image is obtained through reconstruction, because the tube and detector array are coupled opposite each other and rotate together."
    }
   ],
   "short": [
    {
     "q": "What is the purpose of gantry tilt?",
     "model": "To obtain oblique images."
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "Write the lecture outline shown on the slide.",
     "model": "CT imaging; Basic principles; CT scanner system; Concepts and Protocols; Post Processing"
    }
   ],
   "short": [
    {
     "q": "Which topic comes after CT scanner system in the slide outline?",
     "a": "Concepts and Protocols"
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "Compare axial sequential and helical (spiral) CT scanning.",
     "model": "Axial sequential (non-helical): one complete rotation, then the table moves a predefined distance (slice interval), and the next scan starts after a pause (tube delay); it is slow and does not allow post imaging processing. Helical: non-stop tube rotation with spontaneous table movement at a speed relevant to rotation (pitch); it is fast, the image is acquired as a volume and processed, it needs a low dose of contrast medium with better concentration, gives higher resolution and less motion artifact, and a shorter scan time with longer coverage and no interval so small lesions are not missed."
    }
   ],
   "short": [
    {
     "q": "What is the pause between sequential scans called?",
     "model": "Tube delay."
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "Explain how multi-detector CT improves scanning.",
     "model": "In MDCT the detectors are arranged in rows perpendicular to the z-axis, so more than one slice is acquired per tube rotation. This increases scan speed without compromising results and allows a thinner slice without prolonged scan time, giving better processing."
    }
   ],
   "short": [
    {
     "q": "In MDCT, how are the detector rows arranged?",
     "model": "In rows perpendicular to the z-axis."
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "What is the adaptive array design of detectors and what does it allow?",
     "model": "The detector rows are not inevitably equal in width; in the adaptive array design the detectors increase in width from the centre to the edge of the detector ring, which allows various combinations of slice thickness and numbers of acquired sections."
    }
   ],
   "short": [
    {
     "q": "In the adaptive array, where are the detectors widest?",
     "model": "At the edge of the detector ring."
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Compare single-slice and multi-slice CT regarding collimation.",
     "model": "Single slice: collimation down to 1 mm (5, 8, 19 mm) with a long scan time. Multi slice: collimation down to less than 1 mm (sub-millimetric, ultra high resolution)."
    }
   ],
   "short": [
    {
     "q": "Which collimation gives ultra high resolution?",
     "model": "Multi-slice collimation below 1 mm."
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "Give the CT number of water, CSF, blood, calcification, bone and air.",
     "model": "Water 0, CSF 15, blood 40 to 70, calcification 140 to 200, bone 1000, air -1000; the full range is 2000 units from -1000 to +1000."
    }
   ],
   "short": [
    {
     "q": "What is the CT number of CSF?",
     "model": "15 HU."
    }
   ]
  },
  "16": {
   "essay": [
    {
     "q": "State the general scanning parameters that affect image quality, with their typical values.",
     "model": "Matrix size: number of pixels in the scanned cut; a larger matrix increases resolution (512x512 better than 256x256) and a smaller FOV limited to the scanned organ increases resolution. Exposure values: kVp 120-140 and mAs 80-250, higher than planar imaging."
    }
   ],
   "short": [
    {
     "q": "What kVp and mAs are used in CT compared with planar imaging?",
     "model": "kVp 120-140 and mAs 80-250."
    }
   ]
  },
  "17": {
   "essay": [
    {
     "q": "What patient data are entered on the console before a CT scan, and why?",
     "model": "Name, registration number, age, sex, date, view and time. Age and sex are needed because the reading doctor has to know whether the patient is a child or an adult, and the protocol and dose depend on it."
    }
   ],
   "short": [
    {
     "q": "Why is the patient's age entered before the scan?",
     "model": "Because it changes the protocol and the dose, and the reader needs to know if the patient is a child or an adult."
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Define slice thickness, scan interval and tube delay in axial CT.",
     "model": "Slice thickness is the width of the x-ray beam (beam collimation). Scan interval is the distance of table movement before acquiring the next cut. Tube delay is the time pause between the sequential images, required for tube cooling. Slice overlap occurs when thickness is less than interval."
    }
   ],
   "short": [
    {
     "q": "Why is a tube delay needed in sequential scanning?",
     "model": "For tube cooling."
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "Define pitch in CT and state its usual range.",
     "model": "Pitch = table travel per rotation divided by the beam collimation. It is usually set between 0.5 and 2; if it is less than 1 there is overlap, and if more than 1 there is a gap."
    }
   ],
   "short": [
    {
     "q": "Beam collimation 2 cm on 4 detector rows gives what slice thickness?",
     "model": "0.5 cm per row."
    }
   ]
  },
  "20": {
   "essay": [
    {
     "q": "Write the lecture outline shown on the slide.",
     "model": "CT imaging; Basic principles; CT scanner system; Concepts and Protocols; Post Processing"
    }
   ],
   "short": [
    {
     "q": "Which topic comes after CT scanner system in the slide outline?",
     "a": "Concepts and Protocols"
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "List the post processing techniques mentioned on this slide.",
     "model": "1 MPR, 2 CPR, 3 MIP, 4 MinIP, 5 CT rendering: SSR (surface shaded rendering) and VR (volume rendering)."
    }
   ],
   "short": [
    {
     "q": "What are the two CT rendering techniques listed?",
     "model": "Surface rendering (SSR) and volume rendering (VR)."
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "What is MPR and what planes can it produce?",
     "model": "Multi-planar reformat: it generates an image in one of the three principle planes or in an oblique plane of preference, from the acquired volume, without rescanning."
    }
   ],
   "short": [
    {
     "q": "Name the three principle planes used in MPR.",
     "model": "Axial, coronal and sagittal."
    }
   ]
  },
  "23": {
   "essay": [
    {
     "q": "Explain CPR and give the example used on the slide.",
     "model": "Curved planar reformat is a variant of MPR: the image is reconstructed by means of a freely drawn plane, for example the ureter viewed along its course, which shows the whole course with its narrowing and dilatation."
    }
   ],
   "short": [
    {
     "q": "CPR is a variant of which technique?",
     "model": "MPR."
    }
   ]
  },
  "24": {
   "essay": [
    {
     "q": "Differentiate between MIP and MinIP with their clinical uses.",
     "model": "MIP (maximum intensity projection): all voxels with CT density above a preset threshold are shown, so bones and high density contrast appear; used for angiography. MinIP (minimum intensity projection): all voxels below a preset threshold are shown, which removes bone and shows air containing structures; used for bronchography and tracheography."
    }
   ],
   "short": [
    {
     "q": "Which projection removes bone and shows air containing structures?",
     "model": "MinIP."
    }
   ]
  },
  "25": {
   "essay": [
    {
     "q": "Compare surface rendering and volume rendering.",
     "model": "Surface rendering: acquire the data volume above a predefined threshold, transform into a 3D grey scale image, apply lighting. Volume rendering: acquire all the data, make a 3D image in which each density has a colour and transparency, then apply lighting effects."
    }
   ],
   "short": [
    {
     "q": "Which rendering assigns a colour and transparency to each density?",
     "model": "Volume rendering."
    }
   ]
  },
  "26": {
   "essay": [
    {
     "q": "Using the diagram on the slide, write the windowing elements and the CT numbers shown for bone, water and air.",
     "model": "WINDOWING: WIDTH, LEVEL. CT NUMBERS: BONE 3095, WATER 0, AIR -1000. IMAGE GRAY SCALE."
    }
   ],
   "short": [
    {
     "q": "Which CT number is printed on the slide for bone?",
     "a": "3095"
    },
    {
     "q": "Which CT number is printed on the slide for air?",
     "a": "-1000"
    }
   ]
  },
  "27": {
   "essay": [
    {
     "q": "Define window width and explain what happens with a wider window.",
     "model": "Window width is the measure of the range of CT numbers displayed in the image. A wider window width, for example 2000 HU, displays a wider range of CT numbers, which lowers contrast; a narrower window increases contrast."
    }
   ],
   "short": [
    {
     "q": "What does window width control in the image?",
     "model": "Contrast."
    }
   ]
  },
  "28": {
   "essay": [
    {
     "q": "Define window level and state what it controls.",
     "model": "Window level, or window centre, is the midpoint of the range of CT numbers displayed. It controls the brightness of the image."
    }
   ],
   "short": [
    {
     "q": "Window level controls which image property?",
     "model": "Brightness."
    }
   ]
  },
  "29": {
   "essay": [
    {
     "q": "How do you calculate the upper and lower grey levels from WW and WL?",
     "model": "Upper grey level = WL + (WW / 2); lower grey level = WL - (WW / 2). Values above the upper level are white and values below the lower level are black."
    }
   ],
   "short": [
    {
     "q": "With WL 40 and WW 80, what is the upper grey level?",
     "model": "80 HU."
    }
   ]
  },
  "30": {
   "essay": [
    {
     "q": "State in one line what window width and window level each control.",
     "model": "Window width controls contrast and window level controls brightness."
    }
   ],
   "short": [
    {
     "q": "If the image looks too dark, which control do you change?",
     "model": "The window level."
    }
   ]
  },
  "31": {
   "essay": [
    {
     "q": "Describe how the displayed grey level relates to the CT number.",
     "model": "Below the lower grey level the display is black, above the upper grey level it is white, and between the two limits the grey scale is graduated; changing the level shifts that range."
    }
   ],
   "short": [
    {
     "q": "Values above the upper grey level are displayed as what?",
     "model": "White."
    }
   ]
  },
  "32": {
   "essay": [
    {
     "q": "On a scale from -1000 to +3000, what do WW and WL together determine?",
     "model": "They determine which part of the CT number scale is displayed, that is which values appear black and which appear white."
    }
   ],
   "short": [
    {
     "q": "What is the CT number range shown on this scale?",
     "model": "-1000 to +3000."
    }
   ]
  },
  "33": {
   "essay": [
    {
     "q": "Give the window width and level for the soft tissue, lung, brain and bone windows.",
     "model": "Soft tissue 350/50 (-125 to +225 HU); lung 2000/-200 (-1200 to +800 HU); brain 80/40; bone 1500/350."
    }
   ],
   "short": [
    {
     "q": "What is the brain window setting?",
     "model": "WW 80 / WL 40."
    }
   ]
  },
  "34": {
   "essay": [
    {
     "q": "List the items of the general scheme that is applied to any imaging technique.",
     "model": "1 Definition and methods, 2 indications, 3 contraindications, 4 patient preparation, 5 contrast medium, 6 technique (preliminary film, films, modifications or post processing), 7 after care, 8 complications, 9 normal findings."
    }
   ],
   "short": [
    {
     "q": "The general scheme is grouped into which three stages?",
     "model": "Before the examination, the examination, and after the examination."
    }
   ]
  },
  "35": {
   "essay": [
    {
     "q": "Classify the causes of contraindications to a contrast CT examination.",
     "model": "Contraindications are relative or absolute and are due to radiation; to the contrast medium (non-fasting, allergy, renal impairment); or to the technique (irritable patient, sepsis at the site of injection, a study that is not diagnostic, as emergency renal colic)."
    }
   ],
   "short": [
    {
     "q": "Give three patient factors that contraindicate contrast medium.",
     "model": "Non-fasting, allergy, and renal impairment."
    }
   ]
  },
  "36": {
   "essay": [
    {
     "q": "State the fasting rules and the laboratory test required before contrast administration.",
     "model": "Fasting 4 hours for children and 6 hours for adults, and serum creatinine before contrast."
    }
   ],
   "short": [
    {
     "q": "From what age is the patient's own consent taken?",
     "model": "16 years."
    }
   ]
  },
  "37": {
   "essay": [
    {
     "q": "What must appear on a preliminary film?",
     "model": "Name, registration number, date, and side marker."
    }
   ],
   "short": [
    {
     "q": "Name two items that must be written on the preliminary film.",
     "model": "The patient's name and the side marker."
    }
   ]
  },
  "38": {
   "essay": [
    {
     "q": "Classify the complications of a CT examination.",
     "model": "Due to anaesthetic (general or local), due to the contrast medium, and due to the technique, and they may be local or distant/generalised."
    }
   ],
   "short": [
    {
     "q": "What must be arranged for a renally impaired patient who needs urgent contrast?",
     "model": "Renal dialysis."
    }
   ]
  },
  "39": {
   "essay": [
    {
     "q": "Give the maximum dose of lignocaine and list its toxic effects.",
     "model": "Maximum dose 200 mg (0.3 mg/kg). Toxic effects: paraesthesia, twitching, convulsions, arrhythmia, respiratory depression and arrest."
    }
   ],
   "short": [
    {
     "q": "What is the maximum dose of chloral hydrate for sedation?",
     "model": "2 g."
    }
   ]
  },
  "40": {
   "essay": [
    {
     "q": "Explain the 10-day rule and give its exceptions.",
     "model": "Justification is important for women in the reproductive age: the 10-day rule means the examination is done in the first 10 days of the cycle. Exceptions are denial of intercourse, presence of menses, use of OCPs or an IUD for at least 3 months, and sterilization."
    }
   ],
   "short": [
    {
     "q": "Which period of gestation is the period of organogenesis?",
     "model": "The 4th to the 8th week."
    }
   ]
  },
  "41": {
   "essay": [
    {
     "q": "List the items of the technique part of the CT general scheme.",
     "model": "Patient position, scout, localizer after the scout, field of view, slice thickness and interval, exposure factors (kV, mA), scan time and delay."
    }
   ],
   "short": [
    {
     "q": "Which step defines the start and end of the scan?",
     "model": "The scout (localizer)."
    }
   ]
  },
  "42": {
   "essay": [
    {
     "q": "List the advantages of CT over plain radiography.",
     "model": "It completely eliminates superimposition of structures outside the area of interest; it differentiates bone, haemorrhage and soft tissue due to high contrast resolution, distinguishing tissues differing in density by less than 1%; it has excellent spatial resolution of 0.3-1 mm, better than MRI; and it provides multiplanar reformatted imaging."
    }
   ],
   "short": [
    {
     "q": "What is the spatial resolution of CT according to the slide?",
     "model": "0.3 to 1 mm."
    }
   ]
  },
  "43": {
   "essay": [
    {
     "q": "State when IV contrast is mandatory, optional and not used in CT, as given on this slide.",
     "model": "Not mandatory (only in suspected tumour or inflammation) in spine and PNS. Mandatory in orbit, sella and temporal bone, and in brain for AVM. Not used in the brain in the clinical setting of stroke or posterior circulation disease. A stone protocol is also mentioned."
    }
   ],
   "short": [
    {
     "q": "In a pelvic CT study, when is the oral ampoule taken?",
     "model": "Half an hour before the examination."
    }
   ]
  }
 },
 "2": {
  "2": {
   "essay": [
    {
     "q": "List six indications for CT brain as given on the slide.",
     "model": "Acute head trauma/suspected acute intracranial haemorrhage; immediate postoperative evaluation following brain surgery; suspected shunt malfunction; mental status change; headache; suspected hydrocephalus; drug toxicity; suspected mass or tumour; seizures."
    }
   ],
   "short": [
    {
     "q": "Which indication on the slide is a follow-up of a device?",
     "model": "Suspected shunt malfunction."
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Why is the head rest and immobilization explained to the patient before a CT brain?",
     "model": "Because the head rest, straps and pads keep the head still; explaining their need makes the patient comfortable and reduces movement and anxiety, and pillows and knee supports are added if needed."
    }
   ],
   "short": [
    {
     "q": "What is recommended for an apprehensive patient or a child before scanning?",
     "model": "Show them around the scanner when they come for the appointment."
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "State the preparation points required before a contrast CT brain.",
     "model": "Women in child-bearing period must be asked about pregnancy; explanation and consent from 16 years up or the parents; previous films and notes; coagulation profile if there is a risk of bleeding; premedication for a non-cooperative patient; fasting 4 hours in children and 6 hours in adults; and serum creatinine."
    }
   ],
   "short": [
    {
     "q": "How long should an adult fast before contrast?",
     "model": "6 hours."
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "Write the routine CT brain technique: position, scanogram, start and end of scan.",
     "model": "Patient position: supine, head in head rest, scanner gantry parallel to the radiographic baseline (RBL), head in the centre of the scan field. Scanogram: lateral scan projection radiograph (frontal on some machines). Scan starts 1 cm inferior to the skull base and ends at the end of the skull vault (vertex)."
    }
   ],
   "short": [
    {
     "q": "Where does a routine brain scan start?",
     "model": "1 cm inferior to the skull base."
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "What do the laser lines on the patient's face define?",
     "model": "They mark the radiographic baseline (RBL) and the level at which the scan is prescribed, keeping the head centred and straight in the gantry."
    }
   ],
   "short": [
    {
     "q": "What holds the head during a CT brain?",
     "model": "The head rest."
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "What is the value of the scanogram in a CT brain?",
     "model": "It is the lateral (or frontal) scan projection radiograph on which the scan range is prescribed, defining the start and end of the scan."
    }
   ],
   "short": [
    {
     "q": "Another name for the scanogram is?",
     "model": "Topogram (localizer/scout)."
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Give the routine CT brain protocol numbers for slice thickness, kV, mAs, FOV and window.",
     "model": "Slice thickness 10 mm, table increment 10 mm, kilovoltage 120 kV, mAs per slice 300, standard algorithm, scan FOV 25 cm, display FOV 25 cm, window width 80, window level 40."
    }
   ],
   "short": [
    {
     "q": "What is the routine slice thickness for a brain scan?",
     "model": "10 mm."
    }
   ]
  },
  "9": {
   "essay": [
    {
     "q": "What does a complete axial brain series have to cover?",
     "model": "From the skull base, starting 1 cm inferior to it, up to the end of the skull vault (vertex), with contiguous 10 mm slices."
    }
   ],
   "short": [
    {
     "q": "How many mm does each routine axial slice represent?",
     "model": "10 mm."
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "How is a routine brain protocol modified for suspected posterior fossa pathology?",
     "model": "Slice width and table increment are adjusted to 5 mm, or 3 mm in some cases, to better demonstrate the area; the mAs per slice may be adjusted to 320 to obtain comparable image quality; and the scan begins 1 cm below and parallel to the RBL."
    }
   ],
   "short": [
    {
     "q": "To what value may mAs be raised for the posterior fossa?",
     "model": "320 mAs."
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "State the basic paediatric (neonate) positioning for CT brain.",
     "model": "Supine, head in head rest, scanner gantry parallel to the RBL, head in the centre of the scan field, with reduced exposure according to weight."
    }
   ],
   "short": [
    {
     "q": "In a neonate, which parameter is reduced compared with an adult?",
     "model": "The exposure (mAs/kV) according to body weight."
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "What differs between the paediatric protocol tables for different age groups?",
     "model": "The exposure parameters (kV and mAs) change with age and weight, while positioning stays supine with the head in the head rest and the gantry parallel to the RBL."
    }
   ],
   "short": [
    {
     "q": "Position for a 2-7 year old CT brain?",
     "model": "Supine, head in head rest, gantry parallel to the RBL."
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Why are the cervical spine and facial skeleton added in trauma, and with what exposure?",
     "model": "In multiple trauma a lateral scan projection radiograph of the cervical spine is added to assess the C7/T1 area, and if there is facial injury the facial skeleton is scanned at the same time to help the maxillofacial surgeon; high kV and mA values are used so the information can be manipulated for optimal visualisation."
    }
   ],
   "short": [
    {
     "q": "Which level of the cervical spine is difficult and needs a lateral projection?",
     "model": "C7/T1."
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Why must bone settings be viewed in every head injury?",
     "model": "To demonstrate any bony injury; both bone settings and standard brain settings are always viewed and imaged."
    }
   ],
   "short": [
    {
     "q": "Which two windows are always reviewed in head injury?",
     "model": "Brain and bone windows."
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "State the scan range and slice thickness for head injury with facial trauma.",
     "model": "From the frontal sinus through the hyoid bone, to include both the mandible and the facial bones; scanning is acquired at sub-millimetre thickness to generate high quality multiplanar reformations and 3D reconstructions."
    }
   ],
   "short": [
    {
     "q": "From which sinus does a facial trauma scan start?",
     "model": "The frontal sinus."
    }
   ]
  },
  "16": {
   "essay": [
    {
     "q": "Describe the reformations used to review facial trauma CT.",
     "model": "2 mm thick reformations oriented parallel and perpendicular to the hard palate, giving symmetry in transverse and coronal planes; sagittal images are also generated; all processed with bone and soft tissue algorithms; oblique or curved reformations and 3D reconstructions are added according to the area of interest."
    }
   ],
   "short": [
    {
     "q": "Reformations in facial trauma are oriented relative to which structure?",
     "model": "The hard palate."
    }
   ]
  },
  "17": {
   "essay": [
    {
     "q": "Why are 3D reconstructions requested in facial trauma?",
     "model": "Because they show the whole bony surface and the fracture pattern as the surgeon will operate on it, instead of reconstructing it mentally from the axial cuts."
    }
   ],
   "short": [
    {
     "q": "Which window demonstrates the fractures on this slide?",
     "model": "The bone window."
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Name the views shown in this figure from A to F.",
     "model": "A lateral scout with the scan line; B and C axial bone window cuts; D coronal; E sagittal; F 3D reconstruction of the skull."
    }
   ],
   "short": [
    {
     "q": "Which panel shows the scout?",
     "model": "Panel A."
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "Why is no contrast given in acute haemorrhage, and what follows the CT?",
     "model": "Because this is the acute phase, where contrast should not be administered; the routine brain protocol is used. Most subarachnoid and some intracerebral haemorrhage patients then undergo diagnostic cerebral angiography to clarify the CT findings and before possible surgery or endovascular embolization."
    }
   ],
   "short": [
    {
     "q": "Which protocol is used in acute haemorrhage?",
     "model": "The routine brain scanning protocol, without contrast."
    }
   ]
  },
  "20": {
   "essay": [
    {
     "q": "Give the window width and level of the brain, bone and subdural windows as shown.",
     "model": "Brain W 80 / L 40; bone W 2500 / L 480; subdural W 350 / L 90."
    }
   ],
   "short": [
    {
     "q": "What is the subdural window setting?",
     "model": "WW 350 / WL 90."
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "When is contrast added to the routine brain protocol, and why?",
     "model": "In brain tumours and infection: a routine brain protocol is employed before and after IV contrast medium, because these lesions enhance and become clearer."
    }
   ],
   "short": [
    {
     "q": "Is contrast used in brain infarction?",
     "model": "No, the study is routine."
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "Where does a posterior fossa scan start, and what windows are used?",
     "model": "It starts at the foramen magnum on the lateral scan projection radiograph; soft tissue window width 200/150/120 with level 40, and bone window 4000/1500."
    }
   ],
   "short": [
    {
     "q": "At which level does the posterior fossa scan begin?",
     "model": "The foramen magnum."
    }
   ]
  },
  "23": {
   "essay": [
    {
     "q": "What is the role of CT at the skull base, and how is it adjusted if MRI was not done?",
     "model": "CT demonstrates bone erosion or destruction of skull base tumours as an adjunct to MRI; if MRI was not performed, the scan is done with contrast and a higher mAs setting so it can be post processed into a soft tissue or standard algorithm to assess the soft tissue component."
    }
   ],
   "short": [
    {
     "q": "If MRI was not done, what two changes are made for a skull base CT?",
     "model": "Contrast and a higher mAs setting."
    }
   ]
  },
  "24": {
   "essay": [
    {
     "q": "Why is the bone window the informative display at the skull base?",
     "model": "Because the skull base is dominated by bone and air, and the wide bone window shows the cortical detail, the air cells and the sinuses."
    }
   ],
   "short": [
    {
     "q": "Which structures are visible on this skull base cut?",
     "model": "The mastoid air cells, sphenoid sinus and petrous bone."
    }
   ]
  },
  "25": {
   "essay": [
    {
     "q": "List the window settings recommended for brain, subdural, stroke, bone, temporal bone and soft tissue review.",
     "model": "Brain 80/40; subdural 130-300 / 50-100 (150/75); stroke 8/32 or 40/40 (32/8); bone 1500/500; temporal bones 2800/600 (3000/600); soft tissues 350-400 / 20-60 (350/35)."
    }
   ],
   "short": [
    {
     "q": "Which window setting is used for stroke?",
     "model": "32/8 (W 8 / L 32 or 40/40)."
    }
   ]
  },
  "26": {
   "essay": [
    {
     "q": "Why are both brain and bone algorithms reconstructed?",
     "model": "Because the brain algorithm shows soft tissue detail while the bone algorithm shows bony detail, and both are needed in trauma so that no injury is missed."
    }
   ],
   "short": [
    {
     "q": "Which algorithm shows bony detail?",
     "model": "The bone algorithm."
    }
   ]
  },
  "27": {
   "essay": [
    {
     "q": "List the post processing techniques and their use in brain CT.",
     "model": "MPR (multi-planar reconstruction), CPR (curved planar reconstruction), MIP (maximum intensity projection), MinIP (minimum intensity projection), and CT rendering: surface rendering and volume rendering. MPR gives coronal and sagittal planes and volume rendering gives 3D views of the skull."
    }
   ],
   "short": [
    {
     "q": "Which post processing gives coronal and sagittal planes?",
     "model": "MPR."
    }
   ]
  },
  "28": {
   "essay": [
    {
     "q": "What are the four panes on a multiplanar display used for?",
     "model": "Axial, coronal, sagittal and 3D volume rendering, linked to the same point, to localise a lesion in three dimensions."
    }
   ],
   "short": [
    {
     "q": "Which pane gives the 3D surface view?",
     "model": "The volume rendering pane."
    }
   ]
  },
  "29": {
   "essay": [
    {
     "q": "What is a 3D volume rendered skull used for?",
     "model": "To show the whole bony surface from any angle, which is used in trauma and in maxillofacial surgical planning."
    }
   ],
   "short": [
    {
     "q": "Which rendering technique produced these skull images?",
     "model": "Volume rendering."
    }
   ]
  }
 },
 "3": {
  "2": {
   "essay": [
    {
     "q": "List the main indications for abdominal and pelvic CT.",
     "model": "Evaluation of the abdomen, flank or pelvis; known or suspected abdominal masses or fluid collections; primary or metastatic malignancies; abdominal or pelvic inflammatory processes; abnormalities of abdominal or pelvic vascular structures; abdominal or pelvic trauma; congenital abnormalities; guidance for interventional procedures; radiotherapy planning; and non-invasive angiography of the aorta and its branches."
    }
   ],
   "short": [
    {
     "q": "Which indication covers a suspected collection after surgery?",
     "model": "Evaluation of known or suspected abdominal masses or fluid collections."
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Mention two indications from this slide that are not diagnostic studies.",
     "model": "Guidance for interventional or therapeutic procedures, and treatment planning for radiation therapy."
    }
   ],
   "short": [
    {
     "q": "Which vascular study is listed as an indication?",
     "model": "Non-invasive angiography of the aorta and its branches."
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Write the oral contrast preparation for a CT abdomen and pelvis.",
     "model": "A dilute contrast medium, 2% gastrographin, is drunk over three hours, 200 mL every half hour, to opacify the bowel and distinguish it from structures with similar attenuation; it may also be given rectally for pelvic viscera. Alternatively oral negative contrast (water) can be used to delineate the bowel loops and stomach."
    }
   ],
   "short": [
    {
     "q": "How much oral contrast is given every half hour?",
     "model": "200 mL."
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "What preparation is required for a gynaecological CT indication?",
     "model": "A full bladder, plus the general preparation and an explanation of the duration, the contrast and its possible adverse reactions."
    }
   ],
   "short": [
    {
     "q": "Which preparation is specific to gynaecological indications?",
     "model": "A full bladder."
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "How should the patient's arms be positioned for a CT abdomen and why?",
     "model": "Upward or by the sides, never over the abdomen, so the arms do not produce artifact over the abdomen and the dose is not increased by scanning through them."
    }
   ],
   "short": [
    {
     "q": "Name three metal objects that must be removed before an abdominal CT.",
     "model": "Keys, coins and metal belts."
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Why must a barium study be deferred if CT is required?",
     "model": "Because barium retained in the colon from a previous gastrointestinal study produces artifacts on CT."
    }
   ],
   "short": [
    {
     "q": "Which implant is given as an example of a large metal prosthesis causing artifacts?",
     "model": "Hip transplant."
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Which patients and which organs are at greatest risk from radiation, and by how much are children more sensitive?",
     "model": "Children are 10 times more sensitive to radiation induced cancers than adults, girls more than boys; bone marrow, thyroid, breast and lung are at greatest risk."
    }
   ],
   "short": [
    {
     "q": "How many times more sensitive are children to radiation induced cancer?",
     "model": "10 times."
    }
   ]
  },
  "9": {
   "essay": [
    {
     "q": "What must be done before scanning a patient weighing more than 200 kg?",
     "model": "Contact the scanner operator before the examination, because CT scanners have a weight limit and too much weight can damage the scanner's working parts."
    }
   ],
   "short": [
    {
     "q": "Above what weight must the scanner operator be contacted?",
     "model": "200 kg."
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "When is premedication and when is general anaesthesia needed for CT?",
     "model": "Premedication is useful for patients in pain so they can lie still; general anaesthesia is required if involuntary or uncontrollable movement is a problem, particularly in children, though many infants can be examined after a feed or under sedation."
    }
   ],
   "short": [
    {
     "q": "What may allow a small infant to be scanned without anaesthesia?",
     "model": "A feed, or sedation."
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "State the routine position and breathing instruction for a CT abdomen.",
     "model": "Supine, head first, with suspended respiration (breath hold in inspiration) because respiratory movement causes artifact."
    }
   ],
   "short": [
    {
     "q": "Why is suspended respiration required?",
     "model": "Because respiratory movement causes artifact."
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "Compare ionic and non-ionic contrast, and give the injection rate and dose.",
     "model": "Ionic contrast is cheaper but may cause adverse allergic reactions; non ionic is preferred, and if the patient has allergic disease either non ionic contrast is injected or anti-allergic premedication is given. It is injected manually or by an automatic injector at 2 mL/sec, with a dose around 1 mL/kg body weight."
    }
   ],
   "short": [
    {
     "q": "At what rate does an automatic injector deliver contrast?",
     "model": "2 mL per second."
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "How does intravenous contrast help distinguish an abscess or cyst from solid tissue?",
     "model": "Contrast increases the attenuation of areas with a circulation, so vascularised tissue enhances while avascular structures such as abscesses, cysts and devascularised tissue do not."
    }
   ],
   "short": [
    {
     "q": "Which organs is contrast described as routine for on this slide?",
     "model": "The liver and the kidney."
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Give the window settings for the liver and the abdomen as stated on the slide.",
     "model": "Liver window 250/40; abdomen window 400/20."
    }
   ],
   "short": [
    {
     "q": "What is the abdomen window setting on this slide?",
     "model": "WW 400 / WL 20."
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "State the start and end of a CT abdomen and pelvis, and the rule for extending the range.",
     "model": "Start 1 cm superior to the diaphragm and end at the lesser trochanters (ischial tuberosity). If a finding appears above or below the planned range, the scan is extended so the patient does not leave with an incomplete study."
    }
   ],
   "short": [
    {
     "q": "Where does a CT abdomen and pelvis start?",
     "model": "1 cm superior to the diaphragm."
    }
   ]
  },
  "16": {
   "essay": [
    {
     "q": "Write the CT abdomen and pelvis protocol numbers as given on the slide.",
     "model": "Scout AP; scan type helical; range from the dome of the diaphragm to the ischial tuberosity/lesser trochanter; no gantry tilt; kV 120; mAs auto (minimum 50, maximum 420); SFOV and DFOV adjusted to the patient's size; slice thickness 3 mm with reconstruction as thin as possible; interval 3 mm; respiration inspiration."
    }
   ],
   "short": [
    {
     "q": "What is the kV used in abdominal CT?",
     "model": "120 kV."
    }
   ]
  },
  "17": {
   "essay": [
    {
     "q": "List the four main post-processing techniques in CT.",
     "model": "Multiplanar reformation (MPR), maximum intensity projection (MIP), shaded surface display (SSD), and volume rendering (VR)."
    }
   ],
   "short": [
    {
     "q": "Which technique gives a shaded three dimensional surface?",
     "model": "Shaded surface display (SSD)."
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "What is the limitation of shaded surface display?",
     "model": "It depends on a threshold and shows only the surface, so information inside or below the threshold is lost."
    }
   ],
   "short": [
    {
     "q": "SSD is most useful for which structures?",
     "model": "Bone and large vessels."
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "Why does volume rendering show more detail than surface rendering?",
     "model": "Because volume rendering uses all the acquired data and gives each density a colour and transparency, whereas surface rendering shows only a thresholded surface."
    }
   ],
   "short": [
    {
     "q": "Which example is rendered on this slide?",
     "model": "A shoulder CT."
    }
   ]
  },
  "20": {
   "essay": [
    {
     "q": "What is volume rendering of abdominal vessels used for?",
     "model": "To display the aorta and its branches in three dimensions, which is used in CT angiography and in surgical planning."
    }
   ],
   "short": [
    {
     "q": "Which vessels are demonstrated in this rendering?",
     "model": "The aorta and its branches."
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "Differentiate coronal reformat and curved planar reformat.",
     "model": "Coronal reformat produces an image in the coronal plane; curved planar reformat is a variant of MPR in which the plane is freely drawn along the course of a structure such as a vessel or the ureter, so its whole course is seen in one image."
    }
   ],
   "short": [
    {
     "q": "Which reformat follows the course of a vessel?",
     "model": "Curved planar reformat (CPR)."
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "Compare MIP and SSD for vascular imaging.",
     "model": "MIP takes the maximum intensity along each ray, so contrast-filled vessels and bone are displayed through the surrounding tissue, which is why it is used in CT angiography; SSD shows only a thresholded shaded surface and loses the internal information."
    }
   ],
   "short": [
    {
     "q": "Which of the two is used for CT angiography?",
     "model": "MIP."
    }
   ]
  }
 },
 "4": {
  "2": {
   "essay": [
    {
     "q": "Define CT of the sinuses and state how the images can be displayed.",
     "model": "CT of the sinuses is a diagnostic test using special x-ray equipment that produces multiple cross-sectional images of the paranasal sinus cavities; the images can be reformatted in multiple planes, can generate 3D images, and can be viewed on a monitor, printed on film, or transferred to a CD or DVD."
    }
   ],
   "short": [
    {
     "q": "Name the two reformatting capabilities of CT images mentioned here.",
     "model": "Multiple planes and three-dimensional images."
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Define the paranasal sinuses as given on this slide.",
     "model": "Hollow, air-filled spaces within the bones of the face surrounding the nasal cavity."
    }
   ],
   "short": [
    {
     "q": "Where are the paranasal sinuses located?",
     "model": "Within the bones of the face around the nasal cavity."
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Compare the duration of a sinus CT with MRI.",
     "model": "CT of the sinuses is performed in a relatively short time, especially when compared with MRI."
    }
   ],
   "short": [
    {
     "q": "Who operates the console during the scan?",
     "model": "The technologist (radiographer)."
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "Name the two clinical groups of paranasal sinuses, the sinuses in each, and where they drain.",
     "model": "Anterior group: maxillary, frontal, and anterior and middle ethmoidal air cells, all opening into the middle meatus. Posterior group: posterior ethmoidal air cells and sphenoid sinus, opening into the superior meatus."
    }
   ],
   "short": [
    {
     "q": "Into which meatus does the anterior group open?",
     "model": "The middle meatus."
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "State the four common uses of CT of the sinuses.",
     "model": "Help diagnose sinusitis; detect the presence of other inflammatory diseases; provide additional information about tumours of the nasal cavity and sinuses; plan for surgery by defining the anatomy."
    }
   ],
   "short": [
    {
     "q": "Which use helps the surgeon before an operation?",
     "model": "Planning for surgery by defining the anatomy."
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "List the metal objects that must be removed before a CT of the sinuses.",
     "model": "Jewellery, eyeglasses, dentures, hairpins, hearing aids and removable dental work."
    }
   ],
   "short": [
    {
     "q": "Why are dentures removed before a sinus CT?",
     "model": "Because metal and dental material may affect the CT images."
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Why is fasting required before a sinus CT, and what must be asked?",
     "model": "Fasting for a few hours is required if contrast material is to be used; the patient must be asked about all medications and about allergies."
    }
   ],
   "short": [
    {
     "q": "When is fasting needed for a sinus CT?",
     "model": "Only if contrast material is to be used."
    }
   ]
  },
  "9": {
   "essay": [
    {
     "q": "Name the three types of cuts used in CT of the PNS and say which is primary.",
     "model": "Coronal, axial and sagittal; the coronal plane is the primary orientation for sinus disease."
    }
   ],
   "short": [
    {
     "q": "Which plane is the primary one for sinus assessment?",
     "model": "The coronal plane."
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "Describe the position for direct coronal sinus scanning.",
     "model": "Prone, head first, arms beside the trunk, with the neck hyperextended or hanging over the edge of the table (hanging head technique), and the gantry angled perpendicular to the hard palate."
    }
   ],
   "short": [
    {
     "q": "What is the alternative for a patient who cannot lie prone?",
     "model": "Coronal reconstruction from thin axial sections."
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "How is the head aligned for axial and for coronal sinus CT, and what happens if it is wrong?",
     "model": "Axial: hard palate perpendicular to the table, with the external auditory canal in line with the inferior orbital rim. Coronal: gantry perpendicular to the hard palate. Misalignment or rotation distorts the true anatomy on the films."
    }
   ],
   "short": [
    {
     "q": "Which two landmarks are aligned in the axial view?",
     "model": "The external auditory canal and the inferior orbital rim."
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "State the basic concepts of a sinus CT protocol.",
     "model": "Coronal and axial 3 mm cross sections; soft tissue and bony windows; and intravenous contrast when indicated."
    }
   ],
   "short": [
    {
     "q": "What slice thickness is used for sinus CT?",
     "model": "3 mm."
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Why is CT the modality of choice for the paranasal sinuses?",
     "model": "Because it displays bone, soft tissue and air optimally, giving an accurate depiction of the anatomy and the extent of disease in and around the sinuses."
    }
   ],
   "short": [
    {
     "q": "Which three tissues does CT display well in the sinuses?",
     "model": "Bone, soft tissue and air."
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Why should the coronal plane be the primary orientation in inflammatory sinus disease?",
     "model": "Because it best shows the ostiomeatal unit and the relationship of the brain to the ethmoid roof, which is what the endoscopic surgeon needs."
    }
   ],
   "short": [
    {
     "q": "Which structure is best shown on the coronal plane?",
     "model": "The ostiomeatal unit (OMU)."
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "Give the parameters for a coronal sinus scan.",
     "model": "Patient prone; gantry angulation perpendicular to the hard palate; field of view 14 cm; thickness 3 mm contiguous; exposure 125 kVp and 80-160 mAs; obtained by hyperextension of the head with gantry angulation."
    }
   ],
   "short": [
    {
     "q": "What is the field of view used in sinus CT?",
     "model": "14 cm."
    }
   ]
  },
  "16": {
   "essay": [
    {
     "q": "State the ideal slice thickness and the scan limits for a sinus CT.",
     "model": "The ideal thickness is 3-5 mm, covering from the anterior margin of the frontal sinus to the posterior margin of the sphenoid sinus, with low mA and a peak kV of 120, and a window width of 2000-2500 HU with a level around 200."
    }
   ],
   "short": [
    {
     "q": "What peak kV is used to keep the sinus dose low?",
     "model": "120 kV."
    }
   ]
  },
  "17": {
   "essay": [
    {
     "q": "Write the steps of the coronal sinus scan by the hanging head technique.",
     "model": "Prone with the chin hyperextended; gantry angulation perpendicular to the hard palate; section thickness 3 mm contiguous; table increment 3-4 mm per step; kVp 125; mAs 80."
    }
   ],
   "short": [
    {
     "q": "What table increment is used per step?",
     "model": "3-4 mm."
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Describe the supine technique for coronal images and its limitation.",
     "model": "The patient is supine with the neck maximally extended, a pillow under the shoulders facilitates positioning, and the gantry is angled perpendicular to the hard palate; a true direct coronal study is not always possible."
    }
   ],
   "short": [
    {
     "q": "What is placed under the shoulders in the supine technique?",
     "model": "A pillow."
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "Summarise the parameters for sinus CT in one answer.",
     "model": "Patient prone; angulation perpendicular to the hard palate; FOV 14 cm; thickness 3 mm contiguous; exposure 125 kVp and 80-160 mAs."
    }
   ],
   "short": [
    {
     "q": "Which patient position is used for the standard sinus protocol?",
     "model": "Prone."
    }
   ]
  },
  "20": {
   "essay": [
    {
     "q": "State the scan limits for CT of the PNS.",
     "model": "From the anterior margin of the frontal sinus to the posterior margin of the sphenoid sinus."
    }
   ],
   "short": [
    {
     "q": "Which sinus must be included at the end of the scan?",
     "model": "The sphenoid sinus."
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "Why must the scout film be studied before prescribing sinus cuts?",
     "model": "Because it defines the scan range and the level of the hard palate; the scout itself is taken at 1 mm slice thickness."
    }
   ],
   "short": [
    {
     "q": "What slice thickness is used for the scout film?",
     "model": "1 mm."
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "How should the coronal series be read, and what do the most anterior cuts show?",
     "model": "From anterior to posterior; the most anterior cuts show the frontal sinus and the nasal bone."
    }
   ],
   "short": [
    {
     "q": "Which structures appear on the most anterior coronal cut?",
     "model": "The frontal sinus and the nasal bone."
    }
   ]
  },
  "23": {
   "essay": [
    {
     "q": "Name the structures labelled on this coronal section.",
     "model": "Anterior cranial fossa, cribriform plate, ethmoid cells, superior oblique muscle, superior rectus muscle, opening of the maxillary sinus, middle nasal meatus, and lateral rectus."
    }
   ],
   "short": [
    {
     "q": "Which plate separates the ethmoid cells from the anterior cranial fossa?",
     "model": "The cribriform plate."
    }
   ]
  },
  "24": {
   "essay": [
    {
     "q": "Name the structures forming the ostiomeatal unit shown here.",
     "model": "The lamina papyracea, the ethmoid bulla and the uncinate process."
    }
   ],
   "short": [
    {
     "q": "Which thin bone separates the ethmoid cells from the orbit?",
     "model": "The lamina papyracea."
    }
   ]
  },
  "25": {
   "essay": [
    {
     "q": "What do you do when the patient cannot tolerate the prone position?",
     "model": "Reconstruct coronal views from thin axial sections; if the axial sections are 1-2 mm, sagittal reconstructions can also be generated."
    }
   ],
   "short": [
    {
     "q": "What axial thickness allows good sagittal reconstruction?",
     "model": "1-2 mm."
    }
   ]
  },
  "26": {
   "essay": [
    {
     "q": "Why are axial images needed in addition to coronal ones?",
     "model": "Because they complement the coronal study, particularly with severe disease or total opacification when surgery is planned, and they give the best evaluation of the anterior and posterior sinus walls."
    }
   ],
   "short": [
    {
     "q": "Which sinus walls are best assessed on axial images?",
     "model": "The anterior and posterior walls."
    }
   ]
  },
  "27": {
   "essay": [
    {
     "q": "What does comparing a diagram with the axial image help you identify?",
     "model": "The maxillary sinuses laterally, the ethmoid air cells centrally and the nasal septum in the midline, at the same level."
    }
   ],
   "short": [
    {
     "q": "Which sinus lies lateral to the nasal cavity on this axial cut?",
     "model": "The maxillary sinus."
    }
   ]
  },
  "28": {
   "essay": [
    {
     "q": "Name six structures labelled on this axial cut.",
     "model": "Anterior process of the maxilla, infraorbital foramen, nasolacrimal duct, inferior turbinate, anterior wall of the maxillary sinus, posterior wall of the maxillary sinus, pterygopalatine fossa, pterygomaxillary fissure, pterygoid plates, pterygoid canal, vidian canal, zygoma, posterior ethmoid air cells, sphenoid sinus."
    }
   ],
   "short": [
    {
     "q": "Which fossa lies behind the posterior wall of the maxillary sinus?",
     "model": "The pterygopalatine fossa."
    }
   ]
  },
  "29": {
   "essay": [
    {
     "q": "When is a complete axial and coronal study mandatory?",
     "model": "Whenever there is total opacification of the frontal, maxillary or sphenoid sinuses, and whenever a neoplasm is suspected, to give the most detailed analysis."
    }
   ],
   "short": [
    {
     "q": "Total opacification of which sinuses mandates a complete study?",
     "model": "Frontal, maxillary or sphenoid."
    }
   ]
  },
  "30": {
   "essay": [
    {
     "q": "What is the value of sagittal scans in PNS imaging?",
     "model": "They are best for studying the details of the lateral nasal wall anatomy, reconstructed from thin axial sections."
    }
   ],
   "short": [
    {
     "q": "Which anatomy is best studied on sagittal scans?",
     "model": "The lateral nasal wall."
    }
   ]
  },
  "31": {
   "essay": [
    {
     "q": "Name the structures labelled on this sagittal image.",
     "model": "Frontal bone, frontal sinus, ethmoid air cells, sphenoid sinus, sella, clivus, hard palate, maxillary sinus, pterygoid plates."
    }
   ],
   "short": [
    {
     "q": "Which sinus lies directly below the sella on this image?",
     "model": "The sphenoid sinus."
    }
   ]
  },
  "32": {
   "essay": [
    {
     "q": "List the situations in which contrast is used in CT of the paranasal sinuses.",
     "model": "Vascular lesion, malignancy, mass extending intracranially, and acute infections."
    }
   ],
   "short": [
    {
     "q": "Is contrast routine in sinus CT?",
     "model": "No, it is not required for all cases."
    }
   ]
  },
  "33": {
   "essay": [
    {
     "q": "Name the four paranasal sinuses shown in this diagram.",
     "model": "Frontal, ethmoid, sphenoid and maxillary."
    }
   ],
   "short": [
    {
     "q": "Which of the four sinuses lies deepest in the skull?",
     "model": "The sphenoid sinus."
    }
   ]
  },
  "34": {
   "essay": [
    {
     "q": "What does the asterisk and what does the arrow mark on this coronal image?",
     "model": "The asterisk marks the posterior ethmoidal cells and the arrow marks the inferior orbital fissure."
    }
   ],
   "short": [
    {
     "q": "Which fissure is marked with the arrow?",
     "model": "The inferior orbital fissure."
    }
   ]
  },
  "35": {
   "essay": [
    {
     "q": "List the main benefits of CT of the sinuses.",
     "model": "One of the safest means of studying the sinuses; the most reliable technique for sinusitis; widely available; quick, especially compared with MRI; painless, non-invasive and accurate; it images bone, soft tissue and blood vessels at the same time; and it is fast in emergencies."
    }
   ],
   "short": [
    {
     "q": "Which imaging technique is described as the most reliable for sinusitis?",
     "model": "CT."
    }
   ]
  },
  "36": {
   "essay": [
    {
     "q": "Give three advantages of CT over MRI as listed on this slide.",
     "model": "CT is less sensitive to patient movement than MRI; it can be performed with an implanted medical device of any kind, unlike MRI; and it provides real-time imaging for guiding needle biopsies and aspirations."
    }
   ],
   "short": [
    {
     "q": "Why can a patient with an implanted device have CT but not MRI?",
     "model": "Because CT does not use a magnet, so an implanted medical device is not a contraindication."
    }
   ]
  },
  "37": {
   "essay": [
    {
     "q": "State the radiation risk and the advice about breastfeeding after contrast.",
     "model": "There is a slight chance of cancer from excessive radiation exposure, but the benefit of an accurate diagnosis far outweighs the risk. Manufacturers advise not breastfeeding for 24-48 hours after contrast, though the ACR and ESUR note that available data suggest it is safe to continue."
    }
   ],
   "short": [
    {
     "q": "What must a woman of child-bearing age always report?",
     "model": "Any possibility of pregnancy."
    }
   ]
  },
  "38": {
   "essay": [
    {
     "q": "What are the rules for CT in children?",
     "model": "Because children are more sensitive to radiation, a CT is done only if essential for the diagnosis, repeated scans are avoided unless absolutely necessary, and a low-dose technique is always used."
    }
   ],
   "short": [
    {
     "q": "Which technique must always be used for children?",
     "model": "Low-dose technique."
    }
   ]
  },
  "39": {
   "essay": [
    {
     "q": "State the limitations of CT of the sinuses.",
     "model": "CT is usually the first test when a sinus tumour is suspected, but MRI may be needed for the soft tissue extent; and a very large patient may not fit into the scanner or may exceed its weight limit."
    }
   ],
   "short": [
    {
     "q": "Which modality adds information about soft tissue extent of a tumour?",
     "model": "MRI."
    }
   ]
  }
 },
 "5": {
  "2": {
   "essay": [
    {
     "q": "Describe the position, length and internal structure of the kidney.",
     "model": "A pair of bean-shaped organs about 12 cm long, extending from T12 to L3 in the erect position; the right kidney is slightly lower than the left because of the liver. Within the renal capsule the substance is divided into an outer cortex and an inner medulla."
    }
   ],
   "short": [
    {
     "q": "At which vertebral levels do the kidneys lie?",
     "model": "T12 to L3."
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Name the structures labelled on this renal diagram.",
     "model": "Renal artery, renal vein, cortex, medulla, renal pelvis, calyces and ureter."
    }
   ],
   "short": [
    {
     "q": "Which structure collects urine from the calyces?",
     "model": "The renal pelvis."
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "List the clinical applications of CT in renal disease.",
     "model": "Assessment of renal masses and differentiation of solid and cystic lesions; tumour staging and surgical planning; renal trauma; non-invasive diagnosis of renal artery stenosis; and renal colic."
    }
   ],
   "short": [
    {
     "q": "Which application covers a patient with loin pain and haematuria?",
     "model": "Renal colic."
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "Write the full CT renal protocol in order with the delays.",
     "model": "1 Unenhanced scans through the kidneys to identify calcification and get precontrast attenuation of masses. 2 Contrast 100 mL IV at 3 mL/sec. 3 Post contrast 3 mm scans. 4 Incremental dynamic scanning with a 30-40 second delay (corticomedullary phase). 5 Spiral scanning with a 100-180 second delay (nephrographic phase). 6 Delayed scans after 5 minutes."
    }
   ],
   "short": [
    {
     "q": "At what rate is renal contrast injected?",
     "model": "3 mL per second."
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Compare CT urography with the traditional IVU.",
     "model": "CT urography illustrates the collecting systems, ureters and bladder with intravenous contrast in a single acquisition, instead of the multiple and more dynamic traditional IVU, and it visualises the other abdominal structures better."
    }
   ],
   "short": [
    {
     "q": "Which study is done without contrast for stones?",
     "model": "CT KUB."
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Why is CT KUB done without contrast?",
     "model": "Because contrast would obscure the stone; without contrast a stone appears hyperdense, close to bone density, and can be detected down to 1 mm."
    }
   ],
   "short": [
    {
     "q": "How dense does a stone appear on non-contrast CT?",
     "model": "Hyperdense, close to bone density."
    }
   ]
  },
  "9": {
   "essay": [
    {
     "q": "Which phase is used for CT urography and why?",
     "model": "The excretory (delayed) phase, because by then the contrast has reached the calyces, ureters and bladder, so the whole collecting system is opacified."
    }
   ],
   "short": [
    {
     "q": "Which structures are opacified in CT urography?",
     "model": "The collecting systems, ureters and bladder."
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "Give the usual spiral parameters for a renal CT and when a thinner slice is used.",
     "model": "Usually a 5 mm slice with a pitch of 1 (table speed 10 mm/sec) and reconstruction every 3 mm; a thinner 3 mm slice with a pitch of 1.5-2 is advantageous when very small lesions are to be assessed."
    }
   ],
   "short": [
    {
     "q": "What pitch is usually used in spiral renal scanning?",
     "model": "A pitch of 1."
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "State the delays and the value of the corticomedullary, nephrographic and delayed phases.",
     "model": "Corticomedullary 30-40 seconds, best for renal perfusion; nephrographic 100-180 seconds, best for small renal lesions; delayed at 5 minutes for calyceal detail."
    }
   ],
   "short": [
    {
     "q": "Which phase best shows small renal lesions?",
     "model": "The nephrographic phase."
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "Why is the unenhanced phase essential before contrast?",
     "model": "Because it identifies calcification and gives the precontrast attenuation of any mass, which is needed to decide whether the mass enhances."
    }
   ],
   "short": [
    {
     "q": "What is measured on the unenhanced phase?",
     "model": "The precontrast attenuation of the mass, plus calcification."
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Describe the corticomedullary phase and its best use.",
     "model": "At 30-40 seconds the contrast is in the cortex, which appears brighter than the medulla; it is the best phase for renal perfusion and cortical assessment, and for detecting lacerations in trauma."
    }
   ],
   "short": [
    {
     "q": "Why does the cortex look brighter than the medulla in this phase?",
     "model": "Because the contrast is still in the cortical capillaries."
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Why is the nephrographic phase the best for renal masses?",
     "model": "Because by 100-180 seconds the contrast has distributed evenly through cortex and medulla, so the whole parenchyma enhances uniformly and a lesion stands out against it."
    }
   ],
   "short": [
    {
     "q": "At what delay does the nephrographic phase occur?",
     "model": "100-180 seconds."
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "What does the delayed phase show and when is it essential?",
     "model": "At 5 minutes and beyond the contrast is in the calyces, pelvis and ureter, showing the collecting system and any leak; it is essential for CT urography and for assessing collecting system injury in trauma."
    }
   ],
   "short": [
    {
     "q": "After how long is the delayed phase obtained?",
     "model": "5 minutes."
    }
   ]
  },
  "16": {
   "essay": [
    {
     "q": "What must a renal series cover?",
     "model": "Both kidneys completely, from the upper pole to the lower pole, in thin contiguous sections."
    }
   ],
   "short": [
    {
     "q": "How many kidneys are visible in each axial cut?",
     "model": "Two."
    }
   ]
  },
  "17": {
   "essay": [
    {
     "q": "Why is the same lesion easier to see on the nephrographic image?",
     "model": "Because the whole renal parenchyma enhances uniformly, so the lesion is no longer masked by the corticomedullary gradient."
    }
   ],
   "short": [
    {
     "q": "Which phase shows a bright cortex and dark medulla?",
     "model": "The corticomedullary phase."
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Describe the enhancement progression shown in the three images.",
     "model": "Unenhanced: uniform soft tissue density. Corticomedullary: cortex enhances, medulla dark. Nephrographic: the whole parenchyma enhances uniformly."
    }
   ],
   "short": [
    {
     "q": "Which of the three images shows uniform parenchymal enhancement?",
     "model": "The nephrographic image."
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "List the CT criteria of a simple benign renal cyst.",
     "model": "Homogeneous, water density with CT number 0-20 HU; no enhancement after contrast; no detectable wall where it projects outside the renal outline; and a smooth interface with the parenchyma."
    }
   ],
   "short": [
    {
     "q": "What CT number range indicates a simple cyst?",
     "model": "0-20 HU."
    }
   ]
  },
  "20": {
   "essay": [
    {
     "q": "A renal lesion measures 15 HU with no enhancement. What is the diagnosis and what do you do next?",
     "model": "A simple benign renal cyst; no further investigation is required."
    }
   ],
   "short": [
    {
     "q": "What is the CT number of the cyst shown?",
     "model": "15 HU."
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "How is a complicated cyst defined on CT, and what do you do with it?",
     "model": "A complicated cyst has higher attenuation than a simple cyst, usually above 40 HU; cysts with thick walls or calcification are indeterminate masses and need further assessment, by ultrasound or percutaneous aspiration."
    }
   ],
   "short": [
    {
     "q": "Above what attenuation is a cyst considered complicated?",
     "model": "Above 40 HU."
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "A cyst measures 45 HU. What does that mean and what is the next step?",
     "model": "It is a complicated cyst, above the 40 HU threshold for a simple cyst; it needs further assessment, such as ultrasound or percutaneous aspiration, and surgical opinion if it is an indeterminate mass."
    }
   ],
   "short": [
    {
     "q": "What is the CT number of the complicated cyst shown?",
     "model": "45 HU."
    }
   ]
  },
  "23": {
   "essay": [
    {
     "q": "List the CT features of renal cell carcinoma.",
     "model": "A heterogeneous mass with attenuation less than normal kidney; enhancement after contrast, usually less than the surrounding renal tissue on delayed scans, with vascular staining on early arterial phase; irregular interface with the parenchyma; and a thick irregular wall if present."
    }
   ],
   "short": [
    {
     "q": "What may be seen in the early arterial phase in renal cell carcinoma?",
     "model": "Vascular staining."
    }
   ]
  },
  "24": {
   "essay": [
    {
     "q": "How does a renal cell carcinoma look different from a simple cyst on CT?",
     "model": "It is a heterogeneous solid mass with attenuation less than normal kidney, it enhances after contrast and has an irregular interface, unlike a homogeneous water density cyst with no enhancement and a smooth interface."
    }
   ],
   "short": [
    {
     "q": "Is the mass homogeneous or heterogeneous?",
     "model": "Heterogeneous."
    }
   ]
  },
  "25": {
   "essay": [
    {
     "q": "Write the renal trauma protocol and explain why there is no pre-contrast phase.",
     "model": "Spiral scanning with no precontrast scan; a 45-60 second delay for parenchymal perfusion defects and arterial extravasation, and delayed scans at 10 minutes for the integrity of the calyceal system and contrast extravasation. Precontrast is omitted because the priority is rapid assessment of perfusion and bleeding in a critically ill patient."
    }
   ],
   "short": [
    {
     "q": "What delay is used for the first phase in renal trauma?",
     "model": "45-60 seconds."
    }
   ]
  },
  "26": {
   "essay": [
    {
     "q": "How do you decide on CT whether a renal laceration reaches the collecting system?",
     "model": "By the delayed phase: if contrast from the collecting system is seen outside it, the laceration reaches the system; if not, the system is intact."
    }
   ],
   "short": [
    {
     "q": "Which phase best shows a perirenal haematoma?",
     "model": "The corticomedullary phase."
    }
   ]
  },
  "27": {
   "essay": [
    {
     "q": "Why are delayed scans needed in renal trauma?",
     "model": "To assess the integrity of the calyceal system and to detect contrast extravasation, which tells you whether the collecting system is injured."
    }
   ],
   "short": [
    {
     "q": "What does contrast outside the collecting system on a delayed scan mean?",
     "model": "A tear of the collecting system (urine/contrast leak)."
    }
   ]
  }
 },
 "6": {
  "2": {
   "essay": [
    {
     "q": "Mention why CT might still be used for spinal imaging although MR is the modality of choice.",
     "model": "Because there are many reasons why CT might still be used, not least for those patients who cannot tolerate the narrow tunnel of the magnet."
    }
   ],
   "short": [
    {
     "q": "Define the imaging modality of choice for the majority of spinal conditions.",
     "a": "Magnetic resonance (MR)"
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Mention the two requirements for which CT is essential in the spine.",
     "model": "Bone imaging of fractures in spinal trauma, and visualisation of foraminal stenosis, particularly in the cervical region."
    }
   ],
   "short": [
    {
     "q": "Complete: CT is essential for visualisation of ______ stenosis, particularly in the cervical region.",
     "a": "foraminal"
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Mention the commonest reasons for imaging the lumbar spine.",
     "model": "Lumbar disc disease, spinal stenosis and trauma."
    }
   ],
   "short": [
    {
     "q": "Complete: the three commonest reasons are lumbar disc disease, spinal stenosis and ______.",
     "a": "trauma"
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "Mention the preparation of the patient for a lumbar spine CT.",
     "model": "Allow the patient with back pain to move onto the couch in whatever way is most comfortable; assure the MRI-incompatible patient that the CT scanner has a wide aperture and is not tunnel-like; position the claustrophobic patient comfortably."
    }
   ],
   "short": [
    {
     "q": "Define the position in which a patient with back pain should get onto the scanner couch.",
     "a": "In whatever way is most comfortable for them"
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "Mention the positioning of the patient for a lumbar spine CT.",
     "model": "Supine with the knees flexed over an appropriately angled wedge positioning pad or pillows; arms lifted above the head and rested backwards onto a pillow, or kept comfortably by the side if that is not possible."
    }
   ],
   "short": [
    {
     "q": "Complete: the patient lies ______ with the knees flexed.",
     "a": "supine"
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Mention the scanning protocol for lumbar disc disease.",
     "model": "Scan L3/4, L4/5 and L5/S1; use the lateral scan projection radiograph to plan gantry angles and positions parallel to each disc space, covering the whole intervertebral foramen; take one cut at each level."
    }
   ],
   "short": [
    {
     "q": "Complete: the levels scanned for lumbar disc disease are ______.",
     "a": "L3/4, L4/5 and L5/S1"
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Mention the scan parameters for the lumbar disc protocol.",
     "model": "AP and lateral scan projection radiographs, length 35 cm, zero to symphysis pubis with the scan commencing 35 cm superior, 120 kV, and the mAs given in the table."
    }
   ],
   "short": [
    {
     "q": "Complete: the length of the scan projection radiograph is ______ cm.",
     "a": "35"
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "Mention what is done if the clinical information indicates disc lesions at a higher level.",
     "model": "Those levels should be scanned in detail; the scan projection radiographs can be imaged on a large format as a substitute for additional plain radiographs."
    }
   ],
   "short": [
    {
     "q": "Complete: higher levels indicated clinically should be scanned in ______.",
     "a": "detail"
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "Mention why CT is used in cervical disc disease despite MRI.",
     "model": "Because of the lack of signal from bone on MRI, it is often very difficult to assess the degree of encroachment on cervical nerve roots from osteophyte formation within the intervertebral foramen."
    }
   ],
   "short": [
    {
     "q": "Complete: the encroachment is caused by ______ formation within the intervertebral foramen.",
     "a": "osteophyte"
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "Mention the preparation for a cervical spine CT.",
     "model": "Explain the procedure and emphasise the need to keep completely still; breath holding is not necessary but very gentle breathing is required; fasting for 6 h if contrast is to be given."
    }
   ],
   "short": [
    {
     "q": "Complete: fasting for ______ hours is required if contrast is to be given.",
     "a": "6"
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Mention the positioning for a cervical spine CT.",
     "model": "The head is positioned in a radiolucent anatomical pad on the couch top with the arms relaxed by the sides; traction straps can keep the shoulders lowered and relaxed for the lower cervical spine."
    }
   ],
   "short": [
    {
     "q": "Complete: traction straps are used to keep the ______ lowered and relaxed.",
     "a": "shoulders"
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Mention the choice of axial scan thickness and gantry angle in the cervical spine.",
     "model": "A 3 mm thickness is usual if more than three vertebrae are to be studied; the gantry angle is selected to suit the angle of the disc spaces."
    }
   ],
   "short": [
    {
     "q": "Complete: a 3 mm thickness is usual if more than ______ vertebrae are to be studied.",
     "a": "three"
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "Mention the scanning protocol parameters for the cervical spine.",
     "model": "Lateral scan projection radiograph, length 25 cm, zero 5 cm above the orbitomeatal baseline, 120 kV, 40-80 mA, helical axial scans with 1-3 mm slice thickness, table pitch and standard algorithm."
    }
   ],
   "short": [
    {
     "q": "Complete: zero is set 5 cm above the ______ baseline.",
     "a": "orbitomeatal"
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Mention the axial technique used for spine trauma.",
     "model": "Continuous volume acquisition (helical or spiral) scanning with low mAs, as only bone detail is required, and a standard algorithm to acquire the data as it produces better 3D reconstructions."
    }
   ],
   "short": [
    {
     "q": "Complete: low ______ are used because only bone detail is required.",
     "a": "mAs"
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "Mention the parameters for the thoracic and lumbar spine on the slide.",
     "model": "5 mm slice thickness, table pitch 1 up to 1.5, standard algorithm, 120 kV, 160-320 mAs, scan field of view 35-48 cm, display field of view 18 cm, window width 1000-1500 and window level 150-300, with post processing."
    }
   ],
   "short": [
    {
     "q": "Complete: the display field of view is ______ cm.",
     "a": "18"
    }
   ]
  },
  "20": {
   "essay": [
    {
     "q": "Mention the three technique elements listed for spinal trauma.",
     "model": "Rapid helical scanning, multiplanar reconstructions and 3D post processing."
    }
   ],
   "short": [
    {
     "q": "Complete: spinal trauma uses rapid ______ scanning.",
     "a": "helical"
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "Mention when CT myelography is performed.",
     "model": "Its performance is extremely rare where there is an MR unit."
    }
   ],
   "short": [
    {
     "q": "Define the current place of CT myelography where an MR unit exists.",
     "a": "Extremely rare"
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "Mention the technique of cervical CT myelography.",
     "model": "Contrast is introduced to the cervical region via a lumbar puncture with the use of table tilt, then very narrow section CT axial images are needed to demonstrate the cervical nerve root pockets; the patient is transferred afterwards."
    }
   ],
   "short": [
    {
     "q": "Complete: contrast is introduced to the cervical region via a ______ puncture.",
     "a": "lumbar"
    }
   ]
  },
  "23": {
   "essay": [
    {
     "q": "Mention the parameters for cervical CT myelography.",
     "model": "Lateral scan projection radiograph, length 25 cm, zero 5 cm above the orbitomeatal baseline, 120 kV, 40-80 mAs, helical axial scans with 1-3 mm slice thickness, table pitch 1-1.5, standard algorithm and 200 mAs per slice."
    }
   ],
   "short": [
    {
     "q": "Complete: the mAs per slice in cervical CT myelography is ______.",
     "a": "200"
    }
   ]
  }
 },
 "7": {
  "2": {
   "essay": [
    {
     "q": "Mention the gross morphology of the liver.",
     "model": "The largest organ in the abdomen, occupying most of the right upper quadrant; it varies considerably among individuals in size and configuration; superiorly, laterally and anteriorly it is bordered by and conforms to the undersurface of the diaphragm."
    }
   ],
   "short": [
    {
     "q": "Define the position of the liver in the abdomen.",
     "a": "The diaphragm"
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Mention the borders of the liver.",
     "model": "Medially the stomach, duodenum and transverse colon; inferiorly the hepatic flexure of the colon; posteriorly the right kidney; the superior portion of the right adrenal gland borders the medial aspect of the posterosuperior right part."
    }
   ],
   "short": [
    {
     "q": "Complete: the liver is bordered posteriorly by the ______.",
     "a": "The right kidney"
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Describe how the right and left lobes of the liver are divided.",
     "model": "By a vertical plane passing from the gallbladder fossa inferiorly to the middle hepatic vein superiorly."
    }
   ],
   "short": [
    {
     "q": "Complete: the dividing plane runs from the gallbladder fossa to the ______.",
     "a": "The middle hepatic vein"
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "Mention the four segments of the right lobe with their positions.",
     "model": "Anterior segments: superior segment VIII and inferior segment V. Posterior segments: superior segment VII and inferior segment VI."
    }
   ],
   "short": [
    {
     "q": "Complete: the inferior anterior segment of the right lobe is segment ______.",
     "a": "Segment V"
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Define the afferent vessels of the liver and mention where they enter.",
     "model": "The hepatic arteries and portal veins; they enter at the hilum (porta hepatis) and branch in a recognisable pattern in the parenchyma, accompanied by bile duct branches to form the portal triad."
    }
   ],
   "short": [
    {
     "q": "Complete: the afferent vessels and bile ducts form the ______.",
     "a": "The portal triad"
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Mention the course of the portal vein at the porta hepatis and the drainage of the hepatic veins.",
     "model": "At the porta hepatis the portal vein divides into right and left branches running alongside the right and left hepatic arteries and bile ducts. The hepatic veins are the efferent vessels; they run separately and drain directly into the IVC."
    }
   ],
   "short": [
    {
     "q": "Complete: the hepatic veins drain directly into the ______.",
     "a": "The IVC"
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "Mention the technique options for CT of the liver.",
     "model": "Monophasic and biphasic."
    }
   ],
   "short": [
    {
     "q": "Complete: the two technique options are ______ and ______.",
     "a": "Monophasic and biphasic"
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "Mention the indications for CT of the liver without contrast.",
     "model": "It is not routinely obtained but may be useful in selected cases: calcifications, haemorrhage and iron."
    }
   ],
   "short": [
    {
     "q": "Define: is non-contrast CT of the liver routinely obtained?",
     "a": "No"
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "Mention the difference between single-phase and multiphase hepatic CT.",
     "model": "Single-phase is the portovenous phase, where the parenchyma is hyperattenuated and lesions are detected. Multiphase imaging is useful for indications such as detection of hypervascular liver lesions."
    }
   ],
   "short": [
    {
     "q": "Complete: the single-phase liver CT is the ______ phase.",
     "a": "The portovenous phase"
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Mention the main objective of the triphasic liver CT and the parameters used.",
     "model": "To obtain a timed hepatic arterial phase and portal venous phase accurately, each in a single breath-hold; 0.75 mm collimation and table speed of 12 mm give adequate coverage in a single breath-hold."
    }
   ],
   "short": [
    {
     "q": "Complete: the collimation used for triphasic liver CT is ______ mm.",
     "a": "0.75 mm"
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Mention the contrast volume, injection rate and scan delays for triphasic liver CT.",
     "model": "120 to 150 mL (2 mL/kg) of nonionic contrast injected intravenously with a power injector at 3 mL per second; scan delay about 35 seconds for HAP and 70 seconds for PVP; delay can instead be timed by test dose or bolus tracking."
    }
   ],
   "short": [
    {
     "q": "Complete: the scan delay for the portal venous phase is about ______ seconds.",
     "a": "About 70 seconds"
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "Mention when dual-phase and triple-phase liver scans are indicated.",
     "model": "Routine liver imaging is in the PVP; dual-phase (HAP and PVP) is indicated in cirrhosis and hypervascular metastases; triple-phase (arterial, portal vein inflow and PVP) has recently been suggested."
    }
   ],
   "short": [
    {
     "q": "Complete: routine liver imaging is performed in the ______ phase.",
     "a": "The portal venous phase (PVP)"
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Mention the practical protocol for liver lesion characterisation.",
     "model": "150 mL contrast at 5 mL per second with liver delays of 35 seconds, 70 seconds and 10 minutes; if the whole abdomen is also wanted, scan it during the same study."
    }
   ],
   "short": [
    {
     "q": "Complete: the three liver delays are ______, ______ and ______.",
     "a": "35 seconds, 70 seconds and 10 minutes"
    }
   ]
  }
 },
 "8": {
  "3": {
   "essay": [
    {
     "q": "Mention the main components of a CT scanner shown on the slide.",
     "model": "Gantry, patient table, data acquisition system and operating console."
    }
   ],
   "short": [
    {
     "q": "Complete: the four main components are the gantry, the patient table, the data acquisition system and the ______ console.",
     "a": "operating"
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Mention what the gantry assembly is made up of and what it contains.",
     "model": "It is made up of all the equipment related to the patient, including the patient support, the positioning couch, the mechanical supports and the scanner housing; it also contains the x-ray tube and the detectors."
    }
   ],
   "short": [
    {
     "q": "Define the largest of the CT scanner systems.",
     "a": "The gantry assembly"
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "Mention the parts of the data acquisition system and what happens to the signal.",
     "model": "The detector detects the intensity as current; the current is converted into voltage; the analog integrator removes spikes; the analog signal is converted into digital form; the signal can then be processed and reconstructed in the computer."
    }
   ],
   "short": [
    {
     "q": "Complete: the current is converted into ______.",
     "a": "voltage"
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "Mention what the operating console allows the technologist to control and what radiation quantity means.",
     "model": "It allows control of the x-ray tube current and voltage so that the useful x-ray beam is of proper quantity and quality; radiation quantity refers to the number of x-rays or the intensity of the x-ray beam, expressed in milliroentgens or milliroentgens/milliampere-second; it provides control of line compensation, kVp, mA and exposure time, with meters for monitoring them."
    }
   ],
   "short": [
    {
     "q": "Define radiation quantity as stated on the slide.",
     "a": "The number of x-rays or the intensity of the x-ray beam"
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Mention the gantry parts numbered on the slide.",
     "model": "1 gantry aperture 720 mm diameter, 2 microphone, 3 sagittal laser alignment light, 4 patient guide lights, 5 x-ray exposure indicator light, 6 emergency stop buttons, 7 gantry control panels, 8 external laser alignment lights, 9 patient couch, 10 ECG gating monitor."
    }
   ],
   "short": [
    {
     "q": "Complete: the gantry aperture diameter is ______ mm.",
     "a": "720"
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "Mention the types of CT chest listed on the slide.",
     "model": "Routine CT chest without or with contrast; high resolution CT chest without or with contrast; special forms of CT chest, inspiratory or expiratory; pulmonary angiography."
    }
   ],
   "short": [
    {
     "q": "Complete: a special form of CT chest is performed in inspiration or ______.",
     "a": "expiration"
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "Mention the common uses of routine CT chest on the slide.",
     "model": "Examine abnormalities found on conventional chest x-rays; help diagnose causes of cough, shortness of breath, chest pain or fever; detect and evaluate the extent of chest tumours or metastases; assess tumour response to treatment; help plan radiation therapy; evaluate injury to the chest including heart, vessels, lungs, ribs and spine; evaluate abnormalities found on fetal ultrasound."
    }
   ],
   "short": [
    {
     "q": "Complete: chest CT helps plan ______ therapy.",
     "a": "radiation"
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "Mention the patient preparation points on the slide.",
     "model": "The patient should wear comfortable loose-fitting clothing, may be given a gown, and metal objects including jewellery, eyeglasses, dentures and hairpins should be removed before the exam."
    }
   ],
   "short": [
    {
     "q": "Define the clothing the patient should wear to the exam.",
     "a": "Comfortable, loose-fitting clothing"
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Mention the further preparation points on the slide.",
     "model": "Remove dentures and removable dental work; women should remove clothing containing metal; the patient should not eat or drink for a few hours beforehand if contrast will be used; ask about all medications and allergies; a known contrast allergy is referred to the doctor who may prescribe medication, usually a steroid."
    }
   ],
   "short": [
    {
     "q": "Complete: a known allergy to contrast is referred to the doctor who may prescribe a ______ to reduce the risk of reaction.",
     "a": "steroid"
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Mention the history questions and the pregnancy point on the slide.",
     "model": "Ask about recent illnesses or other medical conditions and a history of heart disease, asthma, diabetes, kidney disease or thyroid problems, since these may increase the risk of an unusual adverse effect; women should always inform the physician and the technologist if there is any possibility of pregnancy."
    }
   ],
   "short": [
    {
     "q": "Complete: women should always inform their physician and the CT technologist if there is any possibility that they may be ______.",
     "a": "pregnant"
    }
   ]
  },
  "15": {
   "essay": [
    {
     "q": "Mention the most important requirement before CT chest with contrast.",
     "model": "A recent laboratory investigation of renal function tests."
    }
   ],
   "short": [
    {
     "q": "Complete: the most important point in CT chest with contrast is a recent lab investigation for ______ function tests.",
     "a": "renal"
    }
   ]
  },
  "16": {
   "essay": [
    {
     "q": "Mention how the procedure is performed and the point about motion.",
     "model": "The technologist positions the patient on the examination table, usually lying flat on the back; straps and pillows maintain position and stillness; many scanners are fast enough that children need no sedation, though sedation may be needed for those who cannot hold still; motion causes blurring and degrades the examination."
    }
   ],
   "short": [
    {
     "q": "Complete: motion will cause ______ of the images.",
     "a": "blurring"
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Mention when feet first is preferred in CT chest.",
     "model": "In the case of CT chest and abdomen with contrast when an arterial phase is needed for the abdominal examination."
    }
   ],
   "short": [
    {
     "q": "Complete: in most cases the patient is scanned ______ first.",
     "a": "head"
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "Mention the patient positioning for CT chest.",
     "model": "Supine, head first, arms raised and placed behind the head out of the scan plane; positioning aided by transaxial, coronal and sagittal alignment lights; the median sagittal plane is perpendicular and the coronal plane parallel to the table top; the scan plane is perpendicular to the long axis of the body so the coronal alignment light is at the mid-axillary line; the patient is moved in until the reference point is about 1 inch below the chin."
    }
   ],
   "short": [
    {
     "q": "Define where the scan reference point is placed.",
     "a": "About 1 inch below the level of the chin"
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "Mention the imaging procedure described on the slide.",
     "model": "An AP scan projection radiograph covering at least C7 to the level of the adrenals; from it, 10 mm contiguous sections through the lung fields and upper abdomen from the lung apices to just below the costophrenic angles; scans acquired during arrested respiration; in suspected bronchial carcinoma scanning continues through the adrenal glands to check for metastases."
    }
   ],
   "short": [
    {
     "q": "Complete: scans are acquired during ______ respiration.",
     "a": "arrested"
    }
   ]
  },
  "25": {
   "essay": [
    {
     "q": "Mention the scan parameters listed on the slide.",
     "model": "Position supine, head or feet first, from the level of the chin; scout AP from top of chest through kidneys; helical with single breath hold, craniocaudal; pitch 1.5, 10 mm per rotation, 0.6 s per rotation; 120 kVp with AUTO mA 100-150 kV; slice thickness and spacing 5 mm x 5 mm."
    }
   ],
   "short": [
    {
     "q": "Complete: the scan type and direction is ______ with single breath hold.",
     "a": "helical"
    }
   ]
  },
  "26": {
   "essay": [
    {
     "q": "Mention the contrast amount, injection rate and scan delay on the slide.",
     "model": "100 ml non-ionic monomer 300 mgI at 2-3 ml/sec; scan delay starts when both the ascending and descending aorta are lit up, using bolus tracking or a fixed delay; the scanned phase is the venous phase with the entire mediastinum bright."
    }
   ],
   "short": [
    {
     "q": "Complete: the scanned phase is the ______ phase.",
     "a": "venous"
    }
   ]
  },
  "28": {
   "essay": [
    {
     "q": "Mention the reconstruction settings on the slide.",
     "model": "Standard 5x5 at w400 L40; lung 5x5 or 5x10 at w1700 L-500; soft 5x7.5 for 3D, MPR and MIP; post processing with average coronals and sagittals."
    }
   ],
   "short": [
    {
     "q": "Complete: the lung reconstruction uses window width 1700 and level ______.",
     "a": "-500"
    }
   ]
  },
  "29": {
   "essay": [
    {
     "q": "Mention the filming steps described on the slide.",
     "model": "A 5x6 layout is chosen; the scanogram, the scanogram with dotted scan lines and the non-contrast standard images are sent to the filming window; information-less images are cut according to the pathology; images are maximally zoomed to the edges of each box and centred; contrast enhanced images and then lung window images are loaded the same way."
    }
   ],
   "short": [
    {
     "q": "Complete: a ______ layout is chosen for filming.",
     "a": "5x6"
    }
   ]
  },
  "30": {
   "essay": [
    {
     "q": "Mention how the MPR coronal and sagittal images are obtained and filmed.",
     "model": "Thin slice contrast enhanced images are loaded in the MPR window; coronal images are obtained by prescribing scan lines from anterior to posterior lung and about 12 are sent to the filming window; scan lines are rotated and sagittal images obtained from right to left with about 12 sent; then 24 MPR images are printed in 4x6 format."
    }
   ],
   "short": [
    {
     "q": "Complete: about ______ coronal images are sent to the filming window.",
     "a": "12"
    }
   ]
  },
  "37": {
   "essay": [
    {
     "q": "Mention the limitations of CT scanning of the chest on the slide.",
     "model": "A very large person may not fit into the opening of a conventional scanner or may be over the weight limit, usually 450 pounds, for the moving table; MRI may be better than CT for some soft-tissue abnormalities; motion from breathing or body movement may blur the images."
    }
   ],
   "short": [
    {
     "q": "Complete: the weight limit for the moving table is usually ______ pounds.",
     "a": "450"
    }
   ]
  }
 },
 "9": {
  "2": {
   "essay": [
    {
     "q": "Mention the indications of CT neck on the slide.",
     "model": "Dysphagia; salivary glands pathology; sore throat and other inflammatory conditions; upper neck swelling; change of voice; baseline and follow up; foreign body in the neck or upper airway; trauma."
    }
   ],
   "short": [
    {
     "q": "Complete: change of ______ is one of the indications.",
     "a": "voice"
    }
   ]
  },
  "3": {
   "essay": [
    {
     "q": "Mention the advantages and the main drawbacks of CT on the slide.",
     "model": "Advantages: better contrast resolution, multi-planar imaging, no bone artifact, vascular imaging, calcifications and bone erosions. The main drawbacks are the contrast material with its side effects, and nephrotoxicity."
    }
   ],
   "short": [
    {
     "q": "Define the main drawbacks of CT stated on the slide.",
     "a": "The contrast material with its associated side effects, and nephrotoxicity"
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Mention the procedure and patient preparation points on the slide.",
     "model": "Discuss the procedure with the patient; loose clothes or a gown; remove objects in the way of the scan such as hairpins and collars; ask about allergic history; supine for axial cuts then prone in the coronal series; insert the IV set carefully; calculate and prepare the contrast dose; infection control parameters; data entry; image processing; image printing."
    }
   ],
   "short": [
    {
     "q": "Complete: the patient lies supine in axial cuts, then ______ in the coronal series.",
     "a": "prone"
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "Mention the routine neck positioning and scan orientation on the slide.",
     "model": "Head first, supine with arms by the sides of the trunk and hands tucked under the hips; a head rest can restrict neck movement; topogram lateral at the level of the forehead; helical with single breath-hold; cranio-caudal from the base of the skull to the arch of the aorta; the cranio-caudal orientation reduces artifacts at the thoracic inlet from beam hardening by contrast."
    }
   ],
   "short": [
    {
     "q": "Complete: the starting location is the base of the skull and the end location is the arch of the ______.",
     "a": "aorta"
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "Mention the FOV, gantry tilt and contrast parameters on the slide.",
     "model": "FOV just fitting the ROI; gantry tilt to make the scanning plane parallel to the hard palate or perpendicular to the plane of the larynx; intravenous monophasic contrast 80-100 ml at 2-3 ml/sec with a scan delay of 30-40 seconds."
    }
   ],
   "short": [
    {
     "q": "Complete: the scan delay is ______ seconds.",
     "a": "30-40"
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Mention the reconstruction parameters on the slide.",
     "model": "Slice thickness 3-5 mm and slice interval 1.5-2.5 mm; medium smooth algorithm for soft tissue and sharp for cartilage, bone and lung parenchyma; 3D reconstructions, MPR and MIP."
    }
   ],
   "short": [
    {
     "q": "Complete: the reconstruction algorithm for soft tissue is medium ______.",
     "a": "smooth"
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Mention the upper neck scanning technique on the slide.",
     "model": "3-5 mm slice thickness, axial and coronal cuts and contrast injection; axial cuts from the inferior border of the mandible to the skull base with the angle parallel to the mandible; coronal cuts angled perpendicular to the hard palate."
    }
   ],
   "short": [
    {
     "q": "Complete: the coronal cuts are angled perpendicular to the ______ palate.",
     "a": "hard"
    }
   ]
  },
  "9": {
   "essay": [
    {
     "q": "Mention the scan coverage and scan plane on the slide.",
     "model": "Coverage from the floor of the sella to the thoracic inlet; the scan plane is axial at 0 degrees, with coronal images as well."
    }
   ],
   "short": [
    {
     "q": "Complete: the scan coverage is from the floor of the sella to the ______ inlet.",
     "a": "thoracic"
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "Mention why CT is the imaging modality of choice for neck scanning.",
     "model": "Faster image acquisition; multiplanar reconstruction; three-dimensional image reconstruction; rapid scanning helps avoid respiratory artifacts; improved overall image quality and resolution."
    }
   ],
   "short": [
    {
     "q": "Complete: rapid scanning helps to avoid ______ artifacts.",
     "a": "respiratory"
    }
   ]
  },
  "12": {
   "essay": [
    {
     "q": "Mention the standard examination technique described on the slide.",
     "model": "Supine position with the neck hyperextended; instruct the patient to resist swallowing or coughing; after a lateral scout view, axial slices from the base of the tongue to the upper chest; intravenous contrast with an automated power injector; images during quiet breathing; a complete data set in less than 20 seconds with overlapping slices; overlapping reconstruction intervals of 2 mm preferred for the larynx, with coronal or sagittal reconstructions and 3D volume reconstructions or virtual endoscopy depending on software."
    }
   ],
   "short": [
    {
     "q": "Complete: overlapping reconstruction intervals of ______ mm are preferred to evaluate the larynx in high detail.",
     "a": "2"
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Mention the parts of the pharynx and their boundaries on the slide.",
     "model": "The pharynx is about 12.5 cm long, posterior to the nasal cavity, mouth and larynx; the nasopharynx is posterior to the bony nasal septum, nasal cavities and soft palate; the oropharynx extends from the soft palate to the epiglottis; the laryngopharynx or hypopharynx extends from the epiglottis to the lower border of the larynx at C6 and continues as the esophagus, with the trachea anterior to it."
    }
   ],
   "short": [
    {
     "q": "Complete: the pharynx is about ______ cm long.",
     "a": "12.5"
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Mention the anatomy and levels of the larynx on the slide.",
     "model": "The larynx is a cage-like cartilaginous structure in the anterior neck below the hyoid bone; it is the organ of voice, with sounds made as air passes between the vocal cords; the upper margin is at about C3 and the lower margin at C6 where it junctions with the trachea; its framework is cartilages connected by ligaments and moved by numerous muscles."
    }
   ],
   "short": [
    {
     "q": "Complete: the lower margin of the larynx is at the level of ______.",
     "a": "C6"
    }
   ]
  },
  "17": {
   "essay": [
    {
     "q": "Mention the indications for CT sella and for CT petrous temporal bones.",
     "model": "CT sella: suspected pituitary adenoma in a patient who cannot undergo MRI. CT petrous temporal bones: conductive hearing loss, chronic otitis media, mastoiditis, cholesteatoma, congenital hearing loss and cochlear implants."
    }
   ],
   "short": [
    {
     "q": "Complete: CT sella is indicated for suspected pituitary adenoma in a patient who cannot undergo ______.",
     "a": "MRI"
    }
   ]
  },
  "18": {
   "essay": [
    {
     "q": "Mention the patient preparation points on the slide.",
     "model": "Explain the procedure for the individual scan on entering the scan room; explain the need for the head rest and any immobilising straps and pads; ensure the patient is comfortable, using knee supports and pillows if necessary; show apprehensive patients around the scanner, which helps particularly with children."
    }
   ],
   "short": [
    {
     "q": "Complete: knee supports and pillows are used if necessary to ensure the patient is ______.",
     "a": "comfortable"
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "Mention the further preparation and safety checks on the slide.",
     "model": "Women in the child-bearing period are asked about pregnancy; explain and consent from 16 years up or their parents; previous films and notes; premedication for a non-cooperative patient with a painful procedure; if contrast is used, fasting 4 hours for children and 6 hours for adults, and serum creatinine."
    }
   ],
   "short": [
    {
     "q": "Complete: fasting is ______ hours for adults when contrast is used.",
     "a": "6"
    }
   ]
  },
  "20": {
   "essay": [
    {
     "q": "Mention the pituitary fossa scan positioning on the slide.",
     "model": "Patient supine with the head in a head rest, scanner gantry parallel to the radiographic baseline, head in the centre of the scan field; scanogram is a lateral scan projection radiograph, and a frontal scan projection radiograph on some machines."
    }
   ],
   "short": [
    {
     "q": "Define the gantry position for the pituitary fossa scan.",
     "a": "Parallel to the radiographic baseline (RBL)"
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "Mention how pituitary fossa lesions should be imaged on the slide.",
     "model": "Best examined by MR imaging; if CT is used, coronal images are essential; direct coronal imaging is the best method, but thin slice axial images with post processing to the coronal plane can be satisfactory; thin slices allow a sagittal reformat; contrast medium is used."
    }
   ],
   "short": [
    {
     "q": "Complete: if CT is to be used for pituitary fossa lesions, ______ images are essential.",
     "a": "coronal"
    }
   ]
  },
  "23": {
   "essay": [
    {
     "q": "Mention the pituitary fossa scan parameters on the slide.",
     "model": "Prone with the head in a head rest, chin extended and elevated on small positioning pads; lateral scan projection radiograph; start at the anterior clinoid processes/planum sphenoidale; end at the posterior clinoid process/dorsum sellae; gantry angle 90 degrees to the floor of the pituitary fossa; 1 mm slice thickness; 1 mm table increment; 120 kV; 320 mAs; detail algorithm; 25 cm scan field of view; 17 cm display field of view; window width 400."
    }
   ],
   "short": [
    {
     "q": "Complete: the slice thickness for the pituitary fossa scan is ______ mm.",
     "a": "1"
    }
   ]
  },
  "24": {
   "essay": [
    {
     "q": "Mention the axial petrous temporal bones scan parameters on the slide.",
     "model": "Supine in a head rest; start at the skull base; end at the superior margin of the petrous temporal bone; gantry angle 30 degrees cranial to the infraorbital meatal line; 1 mm slice thickness; 1 mm table increment; 140 kV; 300 mAs (150 mA, 2 sec scan time); bone algorithm; 25 cm scan field of view."
    }
   ],
   "short": [
    {
     "q": "Complete: the gantry angle is 30 degrees cranial to the ______ line.",
     "a": "infraorbital meatal"
    }
   ]
  },
  "25": {
   "essay": [
    {
     "q": "Mention the coronal petrous temporal bones scan parameters on the slide.",
     "model": "Prone with the head extended; start at the anterior margin of the petrous temporal bone; end at the posterior margin; gantry angle 90 degrees to the skull base of the middle cranial fossa; 1 mm slice thickness; 1 mm table increment; 140 kV; 300 mAs; bone algorithm; 25 cm scan field of view."
    }
   ],
   "short": [
    {
     "q": "Complete: for the coronal petrous scan the patient is ______ with the head extended.",
     "a": "prone"
    }
   ]
  },
  "27": {
   "essay": [
    {
     "q": "Mention the post processing techniques listed on the slide.",
     "model": "Acquired data are gathered into a single volume set and reconstructed; then MPR (multi-planar reconstruction), CPR (curved-planar reconstruction), MIP (maximum intensity projection), MinIP (minimum intensity projection) and CT rendering with surface rendering (SR) and volume rendering (VR)."
    }
   ],
   "short": [
    {
     "q": "Complete: MIP stands for maximum ______ projection.",
     "a": "intensity"
    }
   ]
  }
 },
 "10": {
  "3": {
   "essay": [
    {
     "q": "Mention the types of chest CT shown on the slide.",
     "model": "Standard, high resolution, low dose and CT angio."
    }
   ],
   "short": [
    {
     "q": "Complete: the four types are standard, high resolution, low dose and CT ______.",
     "a": "angio"
    }
   ]
  },
  "4": {
   "essay": [
    {
     "q": "Define HRCT and mention its goal as stated on the slide.",
     "model": "HRCT is the use of thin section CT images, 0.625 to 2 mm slice thickness, often with a high-spatial-frequency reconstruction algorithm; the goal is to detect, characterize and determine the extent of diseases that involve the lung parenchyma and airways."
    }
   ],
   "short": [
    {
     "q": "Complete: HRCT slice thickness ranges from 0.625 to ______ mm.",
     "a": "2"
    }
   ]
  },
  "5": {
   "essay": [
    {
     "q": "Mention the differences between HRCT and standard CT on the slide.",
     "model": "Narrow x-ray beam collimation of 1-1.3 mm versus conventional 3-10 mm; cross sections further apart at 10 mm; high definition images of lung parenchyma including vessels, airspaces and airway; no contrast, unlike standard CT."
    }
   ],
   "short": [
    {
     "q": "Complete: HRCT uses no ______.",
     "a": "contrast"
    }
   ]
  },
  "6": {
   "essay": [
    {
     "q": "Mention the indications of HRCT on the slide.",
     "model": "Hemoptysis; diffusely abnormal CXR; normal CXR with abnormal PFTs; baseline for patients with diffuse lung disease; solitary pulmonary nodules; reversible versus non-reversible fibrotic lung disease; lung biopsy guide; follow up of known lung disease; assess treatment response."
    }
   ],
   "short": [
    {
     "q": "Complete: HRCT can act as a guide for lung ______.",
     "a": "biopsy"
    }
   ]
  },
  "7": {
   "essay": [
    {
     "q": "Mention the parameters listed for HRCT on the slide.",
     "model": "Slice thickness, kV, mAs, scan time, FOV, interslice gap and filming."
    }
   ],
   "short": [
    {
     "q": "Complete: the interslice ______ is one of the HRCT parameters.",
     "a": "gap"
    }
   ]
  },
  "8": {
   "essay": [
    {
     "q": "Mention the effect of slice thickness on resolution on the slide.",
     "model": "Thicker slices are prone to volume averaging and reduce the ability to resolve smaller structures; thin slices are better for delineation of bronchi, wall thickness and diameter."
    }
   ],
   "short": [
    {
     "q": "Complete: thicker slices are prone to volume ______.",
     "a": "averaging"
    }
   ]
  },
  "10": {
   "essay": [
    {
     "q": "Mention the kV used in HRCT on the slide.",
     "model": "Standard 110-133 depending on the scanner, as low as possible; a higher possible kV is used in obese patients."
    }
   ],
   "short": [
    {
     "q": "Complete: in obese patients a higher possible ______ is used.",
     "a": "kV"
    }
   ]
  },
  "11": {
   "essay": [
    {
     "q": "Mention the mAs range used in HRCT on the slide.",
     "model": "150-350, with doses as low as 40 having been used to give reasonable images."
    }
   ],
   "short": [
    {
     "q": "Complete: doses as low as ______ have been used to give reasonable images.",
     "a": "40"
    }
   ]
  },
  "13": {
   "essay": [
    {
     "q": "Mention the scan time used in HRCT and why.",
     "model": "As low as possible, 1-2 seconds, to minimise respiration."
    }
   ],
   "short": [
    {
     "q": "Complete: scan time is 1-2 seconds to minimise ______.",
     "a": "respiration"
    }
   ]
  },
  "14": {
   "essay": [
    {
     "q": "Mention the field of view used in HRCT and its purpose.",
     "model": "The field of view is minimized so as to minimize the size of each pixel."
    }
   ],
   "short": [
    {
     "q": "Complete: minimizing the FOV minimizes the size of each ______.",
     "a": "pixel"
    }
   ]
  },
  "16": {
   "essay": [
    {
     "q": "Mention the filming settings for HRCT on the slide.",
     "model": "Filming should be at wide window levels, with standard widths of 1600 and levels of -600; wider windows reduce contrast and narrower windows obscure details."
    }
   ],
   "short": [
    {
     "q": "Complete: the standard window width is ______.",
     "a": "1600"
    }
   ]
  },
  "19": {
   "essay": [
    {
     "q": "Mention the inspiratory and expiratory scans on the slide.",
     "model": "Routine HRCT is obtained in suspended full inspiration, which optimizes contrast between normal structures, abnormalities and normal aerated lung parenchyma and reduces transient atelectasis that may mimic or obscure significant abnormalities; the expiratory scan is valuable in obstructive lung disease or airway abnormality."
    }
   ],
   "short": [
    {
     "q": "Complete: routine HRCT is obtained in suspended full ______.",
     "a": "inspiration"
    }
   ]
  },
  "21": {
   "essay": [
    {
     "q": "Mention the technique of spaced axial scans and its dose effect.",
     "model": "Obtained at 1 cm intervals from lung apices to bases, sampling lung anatomy; the findings at the scanned levels are assumed representative of the whole lungs; results in a low radiation dose because the individual scans are widely placed."
    }
   ],
   "short": [
    {
     "q": "Complete: spaced axial scans are obtained at ______ cm intervals from lung apices to bases.",
     "a": "1"
    }
   ]
  },
  "22": {
   "essay": [
    {
     "q": "Mention multidetector helical HRCT and its advantages on the slide.",
     "model": "Multiple images are acquired due to the multiple detector arrays; advantages are shorter acquisition times and retrospective creation of thinner and thicker sections from the same raw data; acquisition is so short that whole-lung HRCT can be performed in one breath-hold."
    }
   ],
   "short": [
    {
     "q": "Complete: whole-lung HRCT can be performed in one ______-hold.",
     "a": "breath"
    }
   ]
  },
  "23": {
   "essay": [
    {
     "q": "Mention the comparison between HRCT and MD-HRCT on the slide.",
     "model": "Studies show the image quality of axial HRCT with multidetector CT equals conventional single-detector CT; spaced axial HRCT gives a lower radiation dose than MD-HRCT; increased table speed may increase volume-averaging artifact and indistinctness of subtle abnormalities; MDCT provides better reconstruction in the Z axis."
    }
   ],
   "short": [
    {
     "q": "Complete: MDCT provides better reconstruction in the ______ axis.",
     "a": "Z"
    }
   ]
  },
  "24": {
   "essay": [
    {
     "q": "Mention the radiation doses listed on the slide.",
     "model": "Annual background radiation about 2.5 mSv; chest radiograph 0.05 mSv; spaced axial HRCT at 10 mm space 0.7 mSv, 14 times an x-ray; at 20 mm space 0.35 mSv, 7 times; low dose spaced axial HRCT 0.02 mSv; MD-HRCT 4-7 mSv, 60-80 times; combining HRCT at 20 mm intervals with a low mAs scan of 40 mAs gives radiation comparable to a conventional x-ray."
    }
   ],
   "short": [
    {
     "q": "Complete: the annual background radiation is about ______ mSv.",
     "a": "2.5"
    }
   ]
  },
  "25": {
   "essay": [
    {
     "q": "Mention the artifacts described on the slide.",
     "model": "Streak artifacts radiate from the edges of sharply marginated high contrast structures such as bronchial walls, ribs or vertebral bodies; motion artifacts include respiratory motion, which can mask disease and simulate bronchiectasis, and cardiac motion especially in relation to the lingula, which can mask or simulate disease."
    }
   ],
   "short": [
    {
     "q": "Complete: respiratory motion can mask disease and simulate ______.",
     "a": "bronchiectasis"
    }
   ]
  },
  "27": {
   "essay": [
    {
     "q": "Mention the advantages and disadvantage of MDCT on the slide.",
     "model": "Advantages: viewing of contiguous slices for better delineation of lung abnormality, complete imaging of the lung and thorax, reconstruction of scan data in any plane using MIPs, and diagnosis of other lung abnormalities. Disadvantage: greater radiation dose, delivering 3-5 times greater radiation."
    }
   ],
   "short": [
    {
     "q": "Complete: MDCT delivers 3-5 times greater ______ dose.",
     "a": "radiation"
    }
   ]
  },
  "28": {
   "essay": [
    {
     "q": "Mention the visualisation techniques for 3D images listed on the slide.",
     "model": "Multi-planar reconstruction, sliding-thin-slab maximum intensity projection, volume or surface rendering, projection imaging, virtual endoscopic rendering and curved-section reformatting."
    }
   ],
   "short": [
    {
     "q": "Complete: virtual ______ rendering is one of the visualisation techniques.",
     "a": "endoscopic"
    }
   ]
  }
 }
};
