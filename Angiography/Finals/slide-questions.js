/* Per-slide questions for the finals page.
   RULE: every question and every answer is taken verbatim from the text on the slide itself.
   Nothing here is paraphrased and nothing comes from outside the slide.
   Shape: SLIDE_QUESTIONS[lecture][slide] = {mcq:[{q,opts,a,why}], fill:[{q,a:[...],sent,why}], essay:[{q,model}]}
   - mcq.a is the index of the option written on the slide; the other options are clearly wrong.
   - fill.sent is the complete slide sentence; the correct word is highlighted inside it.
   - essay.model is the slide sentence (or the slide's list, items separated by ';').
   MCQ answers gate forward navigation; fill and short answers show the answer without blocking. */
window.SLIDE_QUESTIONS = {
 "1": {
  "1": {
   "mcq": [
    {
     "q": "What is angiography?",
     "opts": [
      "An X-ray imaging technique used to visualize blood vessels after administration of a radiopaque contrast medium",
      "An ultrasound technique used to measure blood flow velocity",
      "A CT technique used to measure bone mineral density",
      "A nuclear technique used to measure organ function"
     ],
     "a": 0,
     "why": "Angiography is an X-ray imaging technique used to visualize blood vessels after administration of a radiopaque contrast medium."
    }
   ],
   "fill": [
    {
     "q": "Angiography is an X-ray imaging technique used to visualize blood vessels after administration of a ______ contrast medium.",
     "a": [
      "radiopaque"
     ],
     "sent": "Angiography is an X-ray imaging technique used to visualize blood vessels after administration of a radiopaque contrast medium.",
     "why": "The definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define angiography.",
     "model": "Angiography is an X-ray imaging technique used to visualize blood vessels after administration of a radiopaque contrast medium."
    }
   ]
  },
  "2": {
   "mcq": [
    {
     "q": "Which of these is listed under interventional purposes?",
     "opts": [
      "Stent placement",
      "Locate arterial stenosis or occlusion",
      "Assess aneurysms",
      "Identify vascular malformations"
     ],
     "a": 0,
     "why": "Interventional purposes: Angioplasty; Stent placement; Embolization; Thrombectomy"
    }
   ],
   "fill": [
    {
     "q": "Angiography may also provide imaging guidance during procedures such as angioplasty, stent placement, embolization and ______.",
     "a": [
      "thrombectomy"
     ],
     "sent": "Angiography may also provide imaging guidance during procedures such as: Angioplasty, Stent placement, Embolization, Thrombectomy",
     "why": "The interventional purposes list on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the diagnostic purposes of angiography.",
     "model": "Evaluate suspected vascular disease; Locate arterial stenosis or occlusion; Assess aneurysms; Identify vascular malformations; Locate active bleeding; Evaluate vascular anatomy before treatment"
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "What does catheter angiography use while X-ray fluoroscopy provides real-time guidance?",
     "opts": [
      "A catheter and contrast agent",
      "A needle and air",
      "An endoscope and dye",
      "A guidewire and saline"
     ],
     "a": 0,
     "why": "Catheter angiography uses a catheter and contrast agent while X-ray fluoroscopy provides real-time guidance."
    }
   ],
   "fill": [
    {
     "q": "Catheter angiography uses a catheter and contrast agent while X-ray ______ provides real-time guidance.",
     "a": [
      "fluoroscopy"
     ],
     "sent": "Catheter angiography uses a catheter and contrast agent while X-ray fluoroscopy provides real-time guidance.",
     "why": "The sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "List what angiography can demonstrate.",
     "model": "Arteries; Veins; Stenosis; Occlusion; Aneurysm; Vascular malformations; Active bleeding"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Why does contrast make the blood vessels visible?",
     "opts": [
      "Because the contrast material attenuates X-rays differently from surrounding tissues",
      "Because it increases the blood flow inside the vessel",
      "Because it dilates the vessel wall",
      "Because it changes the temperature of the vessel"
     ],
     "a": 0,
     "why": "Contrast makes the blood vessels visible because the contrast material attenuates X-rays differently from surrounding tissues."
    }
   ],
   "fill": [
    {
     "q": "Contrast makes the blood vessels visible because the contrast material ______ X-rays differently from surrounding tissues.",
     "a": [
      "attenuates"
     ],
     "sent": "Contrast makes the blood vessels visible because the contrast material attenuates X-rays differently from surrounding tissues.",
     "why": "The sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "In the comparison table, what is the imaging type for routine X-ray and for conventional angiography?",
     "model": "Usually static imaging; Dynamic vascular imaging"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Which is the first step of the basic principle of image formation?",
     "opts": [
      "X-ray tube produces X-rays",
      "The detector receives transmitted radiation",
      "Contrast medium is injected into the vessel",
      "Images are displayed on the monitor"
     ],
     "a": 0,
     "why": "The steps are listed in order, starting with: X-ray tube produces X-rays."
    }
   ],
   "fill": [
    {
     "q": "Images are acquired during contrast ______.",
     "a": [
      "passage"
     ],
     "sent": "Images are acquired during contrast passage.",
     "why": "One of the steps on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the basic principle of image formation.",
     "model": "X-ray tube produces X-rays; X-rays pass through the patient; The detector receives transmitted radiation; Contrast medium is injected into the vessel; Contrast increases vessel visibility; Images are acquired during contrast passage; Images are displayed on the monitor"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Which of these is part of the angiography room equipment?",
     "opts": [
      "Flat-panel detector/image receptor",
      "Spirometer",
      "Ultrasound probe",
      "Laboratory centrifuge"
     ],
     "a": 0,
     "why": "Angiography Room: x-ray tube; Flat-panel detector/image receptor; C-arm or ceiling-mounted gantry; Patient table; High-voltage generator; Control console; Image-processing system; Monitors; Contrast injector; Physiological monitoring equipment; Radiation-protection equipment"
    }
   ],
   "essay": [
    {
     "q": "List the angiography room equipment.",
     "model": "x-ray tube; Flat-panel detector/image receptor; C-arm or ceiling-mounted gantry; Patient table; High-voltage generator; Control console; Image-processing system; Monitors; Contrast injector; Physiological monitoring equipment; Radiation-protection equipment"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "What do modern angiography systems commonly combine?",
     "opts": [
      "Fluoroscopy, image acquisition, processing and display",
      "Fluoroscopy, CT reconstruction, printing and archiving",
      "Ultrasound, elastography, processing and display",
      "MRI, spectroscopy, acquisition and display"
     ],
     "a": 0,
     "why": "Modern angiography systems commonly combine fluoroscopy, image acquisition, processing and display"
    }
   ],
   "fill": [
    {
     "q": "Modern angiography systems commonly combine fluoroscopy, image acquisition, processing and ______.",
     "a": [
      "display"
     ],
     "sent": "Modern angiography systems commonly combine fluoroscopy, image acquisition, processing and display",
     "why": "The sentence on the slide."
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "What does the C-arm allow?",
     "opts": [
      "Different projection angles",
      "Cooling of the X-ray tube",
      "Measurement of the radiation dose",
      "Storage of the images"
     ],
     "a": 0,
     "why": "C-arm: Allows different projection angles; Can rotate around the patient."
    }
   ],
   "fill": [
    {
     "q": "The X-ray tube produces X-rays and is usually positioned below the patient ______ in many systems.",
     "a": [
      "table"
     ],
     "sent": "Usually positioned below the patient table in many systems.",
     "why": "The X-ray tube line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What are the three parts listed under C-Arm / Angiographic Gantry?",
     "model": "X-ray tube; Detector; C-arm"
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "Which of these is listed as a technologist consideration?",
     "opts": [
      "Collision avoidance",
      "Patient blood pressure",
      "Contrast osmolality",
      "Room temperature"
     ],
     "a": 0,
     "why": "Technologist considerations: Correct positioning; Tube/detector geometry; Collision avoidance; Field-size selection; Maintaining appropriate source-to-image distance"
    }
   ],
   "essay": [
    {
     "q": "List the technologist considerations.",
     "model": "Correct positioning; Tube/detector geometry; Collision avoidance; Field-size selection; Maintaining appropriate source-to-image distance"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "Which of these is a requirement of the patient table?",
     "opts": [
      "Radiolucent tabletop",
      "Lead-lined tabletop",
      "Fixed tabletop with no movement",
      "Tabletop incompatible with the angiography system"
     ],
     "a": 0,
     "why": "Requirements: Radiolucent tabletop; Easy longitudinal movement; Appropriate weight capacity; Ability to position the patient accurately; Compatibility with the angiography system"
    }
   ],
   "fill": [
    {
     "q": "Position the anatomy of interest at the appropriate ______.",
     "a": [
      "isocenter",
      "isocenter."
     ],
     "sent": "Position the anatomy of interest at the appropriate isocenter",
     "why": "One of the technologist responsibilities on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the technologist responsibilities for the patient table.",
     "model": "Correct patient positioning; Secure patient safely; Remove unnecessary objects from the imaging field; Maintain sterile conditions; Position the anatomy of interest at the appropriate isocenter"
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "What does the detector do?",
     "opts": [
      "Converts transmitted X-ray information into an electronic image",
      "Produces the X-rays that pass through the patient",
      "Measures the radiation dose of the procedure",
      "Stores the images on the console"
     ],
     "a": 0,
     "why": "The detector converts transmitted X-ray information into an electronic image."
    }
   ],
   "fill": [
    {
     "q": "The detector converts transmitted X-ray information into an ______ image.",
     "a": [
      "electronic"
     ],
     "sent": "The detector converts transmitted X-ray information into an electronic image.",
     "why": "The sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the advantages of modern flat-panel systems.",
     "model": "High spatial resolution; Large field of view; Digital image acquisition; Fluoroscopy; DSA capability; Image processing; Last-image hold"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "Which of these is fluoroscopy used for?",
     "opts": [
      "Guidewire advancement",
      "Measuring bone mineral density",
      "Assessing cardiac output",
      "Measuring lung volumes"
     ],
     "a": 0,
     "why": "Used for: Vascular access; Catheter manipulation; Guidewire advancement; Catheter positioning; Contrast injection; Monitoring vascular anatomy; Guiding interventions."
    }
   ],
   "fill": [
    {
     "q": "Fluoroscopy provides ______-time X-ray imaging.",
     "a": [
      "real"
     ],
     "sent": "Fluoroscopy provides real-time X-ray imaging.",
     "why": "The first line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What is the rule for using fluoroscopy, and why?",
     "model": "Use fluoroscopy only when needed: Reducing unnecessary beam-on time is one of the most important radiation-protection measures."
    }
   ]
  }
 },
 "2": {
  "1": {
   "mcq": [
    {
     "q": "Which of these is a common arterial access site for angiography?",
     "opts": [
      "Common femoral artery",
      "Femoral vein",
      "Internal jugular vein",
      "Other peripheral venous access depending on procedure"
     ],
     "a": 0,
     "why": "Arterial: Common femoral artery; Radial artery; Brachial artery in selected procedures"
    }
   ],
   "fill": [
    {
     "q": "The choice depends on the vascular territory, procedure and ______ preference.",
     "a": [
      "operator"
     ],
     "sent": "The choice depends on the vascular territory, procedure and operator preference.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "List the common venous access sites.",
     "model": "Femoral vein; Internal jugular vein; Other peripheral venous access depending on procedure"
    }
   ]
  },
  "2": {
   "mcq": [
    {
     "q": "What is the basic sequence?",
     "opts": [
      "Needle → Guidewire → Sheath → Catheter",
      "Guidewire → Needle → Catheter → Sheath",
      "Catheter → Guidewire → Sheath → Needle",
      "Sheath → Needle → Guidewire → Catheter"
     ],
     "a": 0,
     "why": "Basic sequence: Needle → Guidewire → Sheath → Catheter"
    }
   ],
   "fill": [
    {
     "q": "A flexible tube used to reach the target vessel and deliver ______.",
     "a": [
      "contrast"
     ],
     "sent": "A flexible tube used to reach the target vessel and deliver contrast.",
     "why": "The definition of the catheter on the slide."
    }
   ],
   "essay": [
    {
     "q": "What is the guidewire used for?",
     "model": "Used to provide a pathway for catheter advancement; Maintains vascular access; Allows repeated catheter exchanges; Provides a stable access route"
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "What is a diagnostic catheter used primarily for?",
     "opts": [
      "Selective vessel catheterization",
      "Hemostasis after the procedure",
      "Measuring blood pressure",
      "Sterilizing the access site"
     ],
     "a": 0,
     "why": "Diagnostic catheter: Used primarily for: Selective vessel catheterization; Contrast injection; Diagnostic angiography"
    }
   ],
   "fill": [
    {
     "q": "Catheter selection depends on the vascular territory and ______.",
     "a": [
      "procedure"
     ],
     "sent": "Catheter selection depends on the vascular territory and procedure.",
     "why": "The important note on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the examples of angiographic catheters.",
     "model": "Judkins Left (JL); Judkins Right (JR); Pigtail; Multipurpose; Cobra; Simmons"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Angiography generally uses which contrast medium?",
     "opts": [
      "An iodinated radiopaque contrast medium",
      "A barium contrast medium",
      "An air contrast medium",
      "A gadolinium contrast medium"
     ],
     "a": 0,
     "why": "Angiography generally uses an iodinated radiopaque contrast medium for X-ray visualization of vessels."
    }
   ],
   "fill": [
    {
     "q": "Angiography generally uses an iodinated radiopaque contrast medium for X-ray ______ of vessels.",
     "a": [
      "visualization"
     ],
     "sent": "Angiography generally uses an iodinated radiopaque contrast medium for X-ray visualization of vessels.",
     "why": "The first line of the slide."
    }
   ],
   "essay": [
    {
     "q": "List the functions of the contrast medium.",
     "model": "Opacifies the blood vessel; Demonstrates vessel lumen; Allows assessment of vascular anatomy; Helps demonstrate stenosis, occlusion, aneurysm and other abnormalities"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Which of these is part of patient preparation before the procedure?",
     "opts": [
      "Verify patient identity",
      "Repeat images only when clinically necessary",
      "Complete image transfer/storage",
      "Document required technical information"
     ],
     "a": 0,
     "why": "Patient Preparation: Verify patient identity; Confirm examination/procedure; Review relevant history and laboratory information according to local protocol; Assess allergies/previous contrast reactions; Establish appropriate monitoring; Explain the procedure; Prepare the access site; Remove metallic objects when necessary; Establish IV access when required; Confirm consent according to institutional policy"
    }
   ],
   "essay": [
    {
     "q": "List the patient preparation steps before the procedure.",
     "model": "Verify patient identity; Confirm examination/procedure; Review relevant history and laboratory information according to local protocol; Assess allergies/previous contrast reactions; Establish appropriate monitoring; Explain the procedure; Prepare the access site; Remove metallic objects when necessary; Establish IV access when required; Confirm consent according to institutional policy"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "What is step 1 of the general sequence of the basic angiography procedure?",
     "opts": [
      "Patient positioning",
      "Local anesthesia",
      "Vascular puncture",
      "Contrast injection"
     ],
     "a": 0,
     "why": "1. Patient positioning; 2. Sterile preparation and draping; 3. Local anesthesia"
    }
   ],
   "fill": [
    {
     "q": "The exact procedure varies according to the vascular territory and clinical ______.",
     "a": [
      "indication"
     ],
     "sent": "The exact procedure varies according to the vascular territory and clinical indication.",
     "why": "The note under the sequence."
    }
   ],
   "essay": [
    {
     "q": "List the general sequence of the basic angiography procedure.",
     "model": "1. Patient positioning; 2. Sterile preparation and draping; 3. Local anesthesia; 4. Vascular puncture; 5. Guidewire insertion; 6. Sheath placement; 7. Catheter advancement; 8. Catheter positioning; 9. Contrast injection; 10. Fluoroscopy/image acquisition; 11. Catheter removal / intervention; 12. Hemostasis and post-procedure care"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Which of these is an important technical factor in image acquisition?",
     "opts": [
      "Frame rate",
      "Patient blood glucose",
      "Room temperature",
      "Contrast brand"
     ],
     "a": 0,
     "why": "Important technical factors: kVp; mA / pulse dose; Frame rate; Field of view; Collimation; Magnification; Projection angle; Patient positioning; Contrast injection rate; Contrast volume; Timing between injection and image acquisition"
    }
   ],
   "essay": [
    {
     "q": "List the important technical factors for image acquisition.",
     "model": "kVp; mA / pulse dose; Frame rate; Field of view; Collimation; Magnification; Projection angle; Patient positioning; Contrast injection rate; Contrast volume; Timing between injection and image acquisition"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "What is acquired before contrast in DSA?",
     "opts": [
      "A mask image",
      "A subtracted image",
      "A post-contrast image",
      "A scout radiograph of the chest"
     ],
     "a": 0,
     "why": "Acquire a mask image before contrast."
    }
   ],
   "fill": [
    {
     "q": "DSA is a temporal subtraction technique that removes superimposed structures and improves ______ of vessels.",
     "a": [
      "visualization"
     ],
     "sent": "DSA is a temporal subtraction technique that removes superimposed structures and improves visualization of vessels",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "Why should technologists understand DSA?",
     "model": "Although the presentation focuses on conventional angiography, technologists should understand DSA because it is routinely used in modern angiography."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "Which of these is an advantage of DSA?",
     "opts": [
      "Reduces background anatomy",
      "Removes the need for contrast",
      "Replaces fluoroscopy",
      "Increases the field of view"
     ],
     "a": 0,
     "why": "Advantages: Reduces background anatomy; Improves vessel conspicuity; Helps demonstrate smaller vessels"
    }
   ],
   "essay": [
    {
     "q": "List the advantages of DSA.",
     "model": "Reduces background anatomy; Improves vessel conspicuity; Helps demonstrate smaller vessels"
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "Which of these can produce artifacts?",
     "opts": [
      "Patient movement",
      "Adequate mask acquisition",
      "Stable positioning",
      "Appropriate timing"
     ],
     "a": 0,
     "why": "Factors that can produce artifacts: Patient movement; Table movement; Respiratory motion; Poor timing; Incorrect positioning; Metallic objects; Inadequate mask acquisition"
    }
   ],
   "essay": [
    {
     "q": "List the technologist actions to avoid artifacts.",
     "model": "Communicate with patient; Give breathing instructions when appropriate; Maintain stable positioning; Use appropriate timing; Repeat images only when clinically necessary"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Which of these is part of the technologist's role during the procedure?",
     "opts": [
      "Operate fluoroscopy system",
      "Prepare room and equipment",
      "Check room readiness for next procedure",
      "Complete image transfer/storage"
     ],
     "a": 0,
     "why": "During procedure: Operate fluoroscopy system; Select appropriate imaging modes; Adjust positioning/projection; Control collimation; Acquire and store images; Assist with contrast injector; Maintain sterile technique; Monitor radiation dose indicators; Communicate with physician and nursing team"
    }
   ],
   "essay": [
    {
     "q": "List the technologist's role before the procedure.",
     "model": "Prepare room and equipment; Check X-ray system; Prepare sterile equipment; Prepare contrast/injector; Check monitoring equipment; Prepare radiation-protection devices"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "Which of these is done after the procedure?",
     "opts": [
      "Complete image transfer/storage",
      "Operate fluoroscopy system",
      "Vascular puncture",
      "Local anesthesia"
     ],
     "a": 0,
     "why": "After procedure: Complete image transfer/storage; Clean and prepare equipment; Document required technical information; Check room readiness for next procedure"
    }
   ],
   "essay": [
    {
     "q": "List the after-procedure tasks.",
     "model": "Complete image transfer/storage; Clean and prepare equipment; Document required technical information; Check room readiness for next procedure"
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "What does ALARA stand for?",
     "opts": [
      "As Low As Reasonably Achievable",
      "As Low As Radiation Allows",
      "Always Limit All Radiation Areas",
      "Assess, Limit, Avoid, Record, Approve"
     ],
     "a": 0,
     "why": "As Low As Reasonably Achievable."
    }
   ],
   "fill": [
    {
     "q": "Radiation-protection literature emphasizes minimizing beam-on time, appropriate geometry and ______.",
     "a": [
      "collimation"
     ],
     "sent": "Radiation-protection literature emphasizes minimizing beam-on time, appropriate geometry and collimation.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "List the radiation-protection equipment.",
     "model": "Lead apron; Thyroid shield; Lead glasses; Ceiling-mounted shield; Table-side protective curtains; Personal dosimeter"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "Patient dose can increase with which of these?",
     "opts": [
      "High frame rate",
      "Tight collimation",
      "Lower frame rate",
      "Minimizing fluoroscopy time"
     ],
     "a": 0,
     "why": "Patient dose can increase with: Long fluoroscopy time; High frame rate; Magnification; Large field of view; Steep/complex projections; Repeated DSA acquisitions; High-dose fluoroscopy modes; Poor positioning; Unnecessary image acquisition"
    }
   ],
   "essay": [
    {
     "q": "List the factors that can increase patient dose.",
     "model": "Long fluoroscopy time; High frame rate; Magnification; Large field of view; Steep/complex projections; Repeated DSA acquisitions; High-dose fluoroscopy modes; Poor positioning; Unnecessary image acquisition"
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "Which of these is one of the five factors for image quality optimization?",
     "opts": [
      "Collimation",
      "Room temperature",
      "Patient blood pressure",
      "Contrast brand"
     ],
     "a": 0,
     "why": "Five important factors: 1. Collimation; 2. Patient positioning; 3. Detector proximity; 4. X-ray tube–patient distance; 5. Appropriate exposure settings"
    }
   ],
   "essay": [
    {
     "q": "List the five factors for image quality optimization.",
     "model": "Collimation; Patient positioning; Detector proximity; X-ray tube–patient distance; Appropriate exposure settings"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "Which of these is a vascular complication?",
     "opts": [
      "Pseudoaneurysm",
      "Allergic-like reaction",
      "Infection",
      "Vasovagal reaction"
     ],
     "a": 0,
     "why": "Vascular complications: Hematoma; Bleeding; Arterial thrombosis; Vessel dissection; Pseudoaneurysm"
    }
   ],
   "fill": [
    {
     "q": "The specific risks vary according to the procedure, access route and patient ______.",
     "a": [
      "condition"
     ],
     "sent": "The specific risks vary according to the procedure, access route and patient condition.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "List the contrast-related complications.",
     "model": "Allergic-like reaction; Extravasation; Kidney-related concerns in susceptible patients"
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "Which of these should the angiography room have access to?",
     "opts": [
      "Defibrillator",
      "Spirometer",
      "Ultrasound elastography unit",
      "Laboratory centrifuge"
     ],
     "a": 0,
     "why": "Emergency equipment: Oxygen; Suction; Patient monitoring; Defibrillator; Emergency medications; Resuscitation equipment; Contrast-reaction management equipment"
    }
   ],
   "fill": [
    {
     "q": "Angiography suites require physiological monitoring and emergency/resuscitation ______ appropriate to the procedures performed.",
     "a": [
      "capability"
     ],
     "sent": "Angiography suites require physiological monitoring and emergency/resuscitation capability appropriate to the procedures performed",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "List the emergency equipment the angiography room should have access to.",
     "model": "Oxygen; Suction; Patient monitoring; Defibrillator; Emergency medications; Resuscitation equipment; Contrast-reaction management equipment"
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "Which of these is a before-exposure checklist item?",
     "opts": [
      "Correct side/site",
      "Minimize fluoroscopy time",
      "Save required images",
      "Check patient condition"
     ],
     "a": 0,
     "why": "Before exposure: Correct patient; Correct procedure; Correct side/site; Equipment checked; Detector positioned; Patient positioned; Contrast prepared; Injector checked."
    }
   ],
   "essay": [
    {
     "q": "List the during-exposure checklist items.",
     "model": "Collimate; Minimize fluoroscopy time; Use appropriate frame/pulse rate; Monitor image quality; Monitor dose; Communicate with operator"
    }
   ]
  }
 },
 "3": {
  "1": {
   "mcq": [
    {
     "q": "Conventional coronary angiography is an invasive fluoroscopic examination used to demonstrate which arteries?",
     "opts": [
      "The right coronary artery (RCA) and left coronary artery (LCA)",
      "The carotid and vertebral arteries",
      "The renal arteries",
      "The mesenteric arteries"
     ],
     "a": 0,
     "why": "Conventional coronary angiography is an invasive fluoroscopic examination used to demonstrate the right coronary artery (RCA) and left coronary artery (LCA), including the left main (LM), LAD, LCx and their branches after injection of iodinated contrast through a selectively positioned catheter."
    }
   ],
   "fill": [
    {
     "q": "Multiple projections are required because each vessel segment can be foreshortened or overlapped in a single ______.",
     "a": [
      "view"
     ],
     "sent": "Multiple projections are required because each vessel segment can be foreshortened or overlapped in a single view",
     "why": "The second line of the slide."
    }
   ],
   "essay": [
    {
     "q": "Why are multiple projections required?",
     "model": "Each vessel segment can be foreshortened or overlapped in a single view; Important coronary segments should generally be assessed in more than one projection"
    }
   ]
  },
  "2": {
   "mcq": [
    {
     "q": "Which of these is listed under the left anterior descending artery (LAD)?",
     "opts": [
      "Septal branches",
      "Obtuse marginal branches",
      "Acute marginal branches",
      "PDA"
     ],
     "a": 0,
     "why": "Left anterior descending artery (LAD): Septal branches; Diagonal branches"
    }
   ],
   "essay": [
    {
     "q": "List the main coronary arteries named on the slide.",
     "model": "Left main coronary artery (LM); LAD; LCx; Right coronary artery (RCA)"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Which of these is a common indication for coronary angiography?",
     "opts": [
      "Acute coronary syndrome",
      "Severe uncontrolled hypertension",
      "Active infection",
      "Severe anemia"
     ],
     "a": 0,
     "why": "Common indications include: Suspected or known coronary artery disease; Acute coronary syndrome; STEMI/NSTEMI assessment; Unstable angina; Persistent/recurrent angina despite medical treatment; Abnormal non-invasive cardiac testing; Assessment before selected cardiac surgery; Evaluation of coronary bypass grafts; Assessment of coronary anatomy before PCI; Evaluation of selected congenital coronary abnormalities"
    }
   ],
   "essay": [
    {
     "q": "List the common indications for coronary angiography.",
     "model": "Suspected or known coronary artery disease; Acute coronary syndrome; STEMI/NSTEMI assessment; Unstable angina; Persistent/recurrent angina despite medical treatment; Abnormal non-invasive cardiac testing; Assessment before selected cardiac surgery; Evaluation of coronary bypass grafts; Assessment of coronary anatomy before PCI; Evaluation of selected congenital coronary abnormalities"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Which of these is listed as a relative contraindication/risk factor?",
     "opts": [
      "Severe uncontrolled hypertension",
      "Acute coronary syndrome",
      "STEMI/NSTEMI assessment",
      "Unstable angina"
     ],
     "a": 0,
     "why": "Relative contraindications/risk factors: Severe uncontrolled hypertension; Significant bleeding disorder; Severe anemia; Active infection; Severe renal dysfunction; Previous severe contrast reaction; Uncontrolled arrhythmia; Severe electrolyte abnormalities; Patient unable to cooperate"
    }
   ],
   "fill": [
    {
     "q": "There are few absolute contraindications when coronary angiography is urgently ______.",
     "a": [
      "required"
     ],
     "sent": "There are few absolute contraindications when coronary angiography is urgently required.",
     "why": "The important point on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the relative contraindications/risk factors.",
     "model": "Severe uncontrolled hypertension; Significant bleeding disorder; Severe anemia; Active infection; Severe renal dysfunction; Previous severe contrast reaction; Uncontrolled arrhythmia; Severe electrolyte abnormalities; Patient unable to cooperate"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "Which of these is reviewed before the examination?",
     "opts": [
      "Previous contrast reaction",
      "Room temperature",
      "Detector type",
      "X-ray tube age"
     ],
     "a": 0,
     "why": "Review: Previous contrast reaction; Renal function; Medications; Anticoagulants/antiplatelets; Bleeding history"
    }
   ],
   "essay": [
    {
     "q": "List what is reviewed before the examination.",
     "model": "Previous contrast reaction; Renal function; Medications; Anticoagulants/antiplatelets; Bleeding history"
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "According to the patient instructions, what may contrast injection produce?",
     "opts": [
      "A brief warm sensation",
      "A cold sensation in the leg",
      "A metallic taste",
      "Temporary loss of vision"
     ],
     "a": 0,
     "why": "Explain that contrast injection may produce a brief warm sensation."
    }
   ],
   "fill": [
    {
     "q": "Explain that contrast injection may produce a brief ______ sensation.",
     "a": [
      "warm"
     ],
     "sent": "Explain that contrast injection may produce a brief warm sensation.",
     "why": "One of the patient instructions on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the patient instructions.",
     "model": "Explain the procedure; Explain that contrast injection may produce a brief warm sensation; Instruct the patient to remain still; Explain breathing instructions when required"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Which of these is part of the main equipment?",
     "opts": [
      "Pressure monitoring system",
      "Spirometer",
      "Ultrasound probe",
      "Laboratory centrifuge"
     ],
     "a": 0,
     "why": "Main equipment: Digital angiography system; C-arm; Flat-panel detector; X-ray tube; Fluoroscopy system; ECG monitoring; Pressure monitoring system; Contrast injector; Catheters; Guidewires; Sterile drapes; Resuscitation equipment"
    }
   ],
   "essay": [
    {
     "q": "List the main equipment.",
     "model": "Digital angiography system; C-arm; Flat-panel detector; X-ray tube; Fluoroscopy system; ECG monitoring; Pressure monitoring system; Contrast injector; Catheters; Guidewires; Sterile drapes; Resuscitation equipment"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "What is the standard patient position?",
     "opts": [
      "Supine",
      "Prone",
      "Left lateral decubitus",
      "Sitting upright"
     ],
     "a": 0,
     "why": "Standard position: Supine; Patient lies on angiography table."
    }
   ],
   "essay": [
    {
     "q": "List the important technologist responsibilities for patient position.",
     "model": "Center the patient correctly; Maintain appropriate source-to-image geometry; Ensure cardiac anatomy is within the detector field; Remove unnecessary objects from the field; Follow radiation-protection principles"
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "Which approach has a lower access-site bleeding risk compared with femoral access in many settings?",
     "opts": [
      "Radial approach",
      "Femoral approach",
      "Brachial approach",
      "Axillary approach"
     ],
     "a": 0,
     "why": "Radial approach: Usually through radial artery; Increasingly common; Lower access-site bleeding risk compared with femoral access in many settings."
    }
   ],
   "fill": [
    {
     "q": "The physician performs vascular access and catheter manipulation; the technologist prepares and operates the angiography system and assists with image ______.",
     "a": [
      "acquisition"
     ],
     "sent": "The physician performs vascular access and catheter manipulation; the technologist prepares and operates the angiography system and assists with image acquisition.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "When is the femoral approach useful?",
     "model": "Useful when radial access is unsuitable or unavailable."
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "What is step 1 of the general sequence?",
     "opts": [
      "Vascular access",
      "Contrast injection",
      "Cine/DSA image acquisition",
      "Multiple projections obtained"
     ],
     "a": 0,
     "why": "1. Vascular access; 2. Guidewire/catheter introduction; 3. Catheter advanced under fluoroscopy"
    }
   ],
   "essay": [
    {
     "q": "List the general sequence of the basic procedure.",
     "model": "1. Vascular access; 2. Guidewire/catheter introduction; 3. Catheter advanced under fluoroscopy; 4. Coronary artery selectively cannulated; 5. Contrast injection; 6. Cine/DSA image acquisition; 7. Multiple projections obtained; 8. Images reviewed for diagnostic adequacy; 9. Additional views obtained when necessary"
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "Where is the catheter positioned for contrast injection?",
     "opts": [
      "Selectively at the coronary ostium",
      "In the femoral vein",
      "In the right atrium",
      "In the descending aorta"
     ],
     "a": 0,
     "why": "The catheter is positioned selectively at the coronary ostium."
    }
   ],
   "fill": [
    {
     "q": "The catheter is positioned selectively at the coronary ______.",
     "a": [
      "ostium"
     ],
     "sent": "The catheter is positioned selectively at the coronary ostium.",
     "why": "The first line of the slide."
    }
   ],
   "essay": [
    {
     "q": "List the technologist considerations for contrast injection.",
     "model": "Confirm correct patient and procedure; Confirm appropriate catheter position with the operator; Select correct acquisition protocol; Ensure adequate field of view; Avoid unnecessary repeat runs; Monitor image quality; Watch for motion and respiratory artifacts; Record/store diagnostic images"
    }
   ]
  }
 }
};
