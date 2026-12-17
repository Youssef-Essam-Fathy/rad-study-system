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
  "2": {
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
  "3": {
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
  "4": {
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
  "5": {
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
  "6": {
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
  "7": {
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
  "8": {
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
  "13": {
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
  "14": {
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
  "15": {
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
  "16": {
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
  "17": {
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
  "2": {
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
  "3": {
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
  "7": {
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
  "8": {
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
  "9": {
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
  "10": {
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
  "12": {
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
  "13": {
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
  "14": {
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
  "15": {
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
  "16": {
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
 },
 "4": {
  "3": {
   "mcq": [
    {
     "q": "What does RAO stand for?",
     "opts": [
      "Right Anterior Oblique",
      "Left Anterior Oblique",
      "Right Atrial Oblique",
      "Rotated Anterior Oblique"
     ],
     "a": 0,
     "why": "RAO: Right Anterior Oblique; Image intensifier rotated toward the patient's right side."
    }
   ],
   "fill": [
    {
     "q": "Cranial: detector/C-arm angled toward the ______.",
     "a": [
      "head"
     ],
     "sent": "Detector/C-arm angled toward the head.",
     "why": "The definition of cranial angulation on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does LAO stand for, and what does it mean?",
     "model": "Left Anterior Oblique; Image intensifier rotated toward the patient's left side"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Which projection demonstrates the left main bifurcation / proximal LAD and LCx?",
     "opts": [
      "LAO caudal",
      "RAO cranial",
      "AP cranial",
      "RAO/AP caudal"
     ],
     "a": 0,
     "why": "LAO caudal: Left main bifurcation / proximal LAD and LCx"
    }
   ],
   "essay": [
    {
     "q": "Which anatomy does the LAO cranial projection demonstrate?",
     "model": "LAD, diagonals, septals"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Which projection is commonly called the SPIDER VIEW?",
     "opts": [
      "The LAO-caudal projection",
      "The RAO-cranial projection",
      "The AP-cranial projection",
      "The LAO-cranial projection"
     ],
     "a": 0,
     "why": "The LAO-caudal projection is commonly called the: SPIDER VIEW"
    }
   ],
   "essay": [
    {
     "q": "What is the SPIDER VIEW particularly useful for demonstrating?",
     "model": "Left main coronary artery; LM bifurcation; Proximal LAD; Proximal LCx; Ramus intermedius when present"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Cranial angulation is particularly useful for which branches?",
     "opts": [
      "Septal branches",
      "Acute marginal branches",
      "Obtuse marginal branches",
      "Posterolateral branches"
     ],
     "a": 0,
     "why": "Cranial angulation: Particularly useful for: LAD; Diagonal branches; Septal branches; Distal LAD"
    }
   ],
   "essay": [
    {
     "q": "Cranial angulation is particularly useful for which structures?",
     "model": "LAD; Diagonal branches; Septal branches; Distal LAD"
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "Which projection demonstrates the RCA ostium and proximal RCA?",
     "opts": [
      "LAO",
      "RAO",
      "LAO cranial",
      "AP cranial"
     ],
     "a": 0,
     "why": "LAO: RCA ostium and proximal RCA"
    }
   ],
   "essay": [
    {
     "q": "Which anatomy does the AP cranial projection demonstrate?",
     "model": "Distal RCA bifurcation/PDA"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "What does LAO 30–45° demonstrate?",
     "opts": [
      "RCA ostium",
      "Distal RCA",
      "PDA",
      "Posterolateral branches"
     ],
     "a": 0,
     "why": "LAO 30–45° Demonstrates: RCA ostium; Proximal RCA; Mid RCA"
    }
   ],
   "essay": [
    {
     "q": "What does RAO 20–30° demonstrate?",
     "model": "Mid RCA; Distal RCA; PDA"
    }
   ]
  }
 },
 "5": {
  "2": {
   "mcq": [
    {
     "q": "Conventional renal angiography is a catheter-based fluoroscopic examination used to visualize what?",
     "opts": [
      "The renal arteries and their branches",
      "The coronary arteries",
      "The mesenteric arteries",
      "The cerebral arteries"
     ],
     "a": 0,
     "why": "Conventional renal angiography is a catheter-based fluoroscopic examination used to visualize the renal arteries and their branches after intra-arterial injection of iodinated contrast medium."
    }
   ],
   "fill": [
    {
     "q": "It provides detailed information about renal arterial stenosis, aneurysms, vascular malformations, and other renal vascular ______.",
     "a": [
      "abnormalities"
     ],
     "sent": "It provides detailed information about renal arterial stenosis, aneurysms, vascular malformations, and other renal vascular abnormalities.",
     "why": "The second line of the definition."
    }
   ],
   "essay": [
    {
     "q": "Define conventional renal angiography.",
     "model": "Conventional renal angiography is a catheter-based fluoroscopic examination used to visualize the renal arteries and their branches after intra-arterial injection of iodinated contrast medium."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Where do the renal arteries usually originate?",
     "opts": [
      "From its lateral walls",
      "From the anterior surface",
      "From the common iliac artery",
      "From the superior mesenteric artery"
     ],
     "a": 0,
     "why": "The renal arteries usually originate from its lateral walls, around the L1–L2 vertebral level, although normal variants are common."
    }
   ],
   "fill": [
    {
     "q": "The renal arteries usually originate from its lateral walls, around the ______ vertebral level.",
     "a": [
      "L1–L2",
      "L1-L2",
      "L1 to L2"
     ],
     "sent": "The renal arteries usually originate from its lateral walls, around the L1–L2 vertebral level, although normal variants are common.",
     "why": "The origin line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What is stated about the right and left main renal arteries?",
     "model": "The right renal artery usually courses behind the inferior vena cava (IVC) and is longer; The left renal artery is generally shorter; Accessory renal arteries may supply either kidney"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Segmental arteries are functionally what?",
     "opts": [
      "End arteries",
      "Veins",
      "Lymphatic vessels",
      "Collateral vessels"
     ],
     "a": 0,
     "why": "Segmental arteries are functionally end arteries."
    }
   ],
   "fill": [
    {
     "q": "The parenchymal or nephrographic phase shows contrast ______ of the renal tissue.",
     "a": [
      "enhancement"
     ],
     "sent": "The parenchymal or nephrographic phase shows contrast enhancement of the renal tissue.",
     "why": "The last line of the slide."
    }
   ],
   "essay": [
    {
     "q": "Which arteries do the segmental arteries give rise to?",
     "model": "Interlobar, arcuate, and interlobular arteries"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Which of these is a main indication for renal angiography?",
     "opts": [
      "Renal artery stenosis",
      "Severe aortic atherosclerosis",
      "Pregnancy or possible pregnancy",
      "Infection at proposed access site"
     ],
     "a": 0,
     "why": "Main indications: Renal artery stenosis, particularly when invasive assessment or treatment is being considered; Suspected renovascular hypertension in appropriately selected patients; Renal artery aneurysm or pseudoaneurysm; Renal arteriovenous malformation or fistula; Renal arterial occlusion, trauma, or selected cases of active bleeding; Mapping renal arterial anatomy before selected vascular or surgical procedures; Assessment before or during renal artery angioplasty and stenting."
    }
   ],
   "essay": [
    {
     "q": "List the main indications for renal angiography.",
     "model": "Renal artery stenosis, particularly when invasive assessment or treatment is being considered; Suspected renovascular hypertension in appropriately selected patients; Renal artery aneurysm or pseudoaneurysm; Renal arteriovenous malformation or fistula; Renal arterial occlusion, trauma, or selected cases of active bleeding; Mapping renal arterial anatomy before selected vascular or surgical procedures; Assessment before or during renal artery angioplasty and stenting"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "For infection at the proposed access site, what is the technologist's responsibility?",
     "opts": [
      "Notify the procedural team.",
      "Check renal function and help minimize contrast volume.",
      "Alert the radiologist and confirm the agreed risk-management plan.",
      "Verify coagulation results and medication instructions."
     ],
     "a": 0,
     "why": "Infection at proposed access site: Notify the procedural team."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "What is reviewed in previous imaging for renal artery assessment?",
     "opts": [
      "Renal artery origins, accessory arteries, stenosis, aortic calcification, and kidney size",
      "Kidney size only",
      "Aortic calcification only",
      "Accessory arteries only"
     ],
     "a": 0,
     "why": "Confirm the indication and review CTA, MRA, or Doppler findings for renal artery origins, accessory arteries, stenosis, aortic calcification, and kidney size."
    }
   ],
   "fill": [
    {
     "q": "Medication changes must be directed by the ______ team.",
     "a": [
      "treating"
     ],
     "sent": "Medication changes must be directed by the treating team.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "What is reviewed in the laboratory results?",
     "model": "Creatinine/eGFR, blood count, and coagulation tests when clinically indicated."
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "What should be documented for the access site?",
     "opts": [
      "Baseline distal pulses",
      "Room temperature",
      "Detector size",
      "Contrast brand"
     ],
     "a": 0,
     "why": "Document baseline distal pulses."
    }
   ],
   "fill": [
    {
     "q": "Assess hydration and any fluid restrictions in patients with renal or ______ disease.",
     "a": [
      "cardiac"
     ],
     "sent": "Assess hydration and any fluid restrictions in patients with renal or cardiac disease.",
     "why": "The hydration line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What is prepared for monitoring?",
     "model": "Establish IV access as ordered; monitor ECG, blood pressure, oxygen saturation, and patient symptoms as appropriate"
    }
   ]
  },
  "21": {
   "mcq": [
    {
     "q": "Which catheter is commonly used for nonselective abdominal aortography?",
     "opts": [
      "Pigtail catheter",
      "Selective renal/visceral catheter",
      "Guidewire and vascular sheath",
      "Pressure transducer"
     ],
     "a": 0,
     "why": "Pigtail catheter: Commonly used for nonselective abdominal aortography"
    }
   ],
   "essay": [
    {
     "q": "What is the selective renal/visceral catheter used for?",
     "model": "Catheterization of a renal artery origin"
    }
   ]
  }
 },
 "6": {
  "1": {
   "mcq": [
    {
     "q": "In step 1, where is the catheter positioned?",
     "opts": [
      "In the abdominal aorta at the renal artery level",
      "In the renal vein",
      "In the inferior vena cava",
      "In the femoral vein"
     ],
     "a": 0,
     "why": "A catheter is positioned in the abdominal aorta at the renal artery level under fluoroscopy."
    }
   ],
   "fill": [
    {
     "q": "A DSA run outlines both renal artery origins and may reveal accessory arteries, aortic disease, or abnormal vessel ______.",
     "a": [
      "anatomy"
     ],
     "sent": "A DSA run outlines both renal artery origins and may reveal accessory arteries, aortic disease, or abnormal vessel anatomy.",
     "why": "The DSA run line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the technologist do in step 1?",
     "model": "Center on the renal artery origins, ensure adequate coverage, and coordinate the acquisition and injection with the operator."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "What can selective imaging improve visualization of?",
     "opts": [
      "The ostium, main renal artery, and branches",
      "The renal vein",
      "The urinary bladder",
      "The ureter"
     ],
     "a": 0,
     "why": "Selective imaging can improve visualization of the ostium, main renal artery, and branches."
    }
   ],
   "essay": [
    {
     "q": "What does the technologist do in step 2?",
     "model": "Maintain clear fluoroscopic visualization, communicate patient movement or image-quality issues, and prepare the requested DSA run"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "In step 3, contrast is injected using what?",
     "opts": [
      "The operator's approved injection settings",
      "The manufacturer's default settings",
      "The technologist's own settings",
      "The lowest possible pressure"
     ],
     "a": 0,
     "why": "Contrast is injected into the selected renal artery using the operator's approved injection settings."
    }
   ],
   "essay": [
    {
     "q": "What does the technologist do in step 3?",
     "model": "Acquire the arterial phase with suitable timing and avoid unnecessary repeat runs or excessive contrast."
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Which images may show the nephrogram, renal perfusion, kidney size, and delayed vascular filling?",
     "opts": [
      "Additional images",
      "The mask image",
      "The scout image",
      "The last-image hold"
     ],
     "a": 0,
     "why": "Additional images may show the nephrogram, renal perfusion, kidney size, and delayed vascular filling."
    }
   ],
   "fill": [
    {
     "q": "The required timing depends on the clinical question and the observed ______.",
     "a": [
      "flow"
     ],
     "sent": "The required timing depends on the clinical question and the observed flow.",
     "why": "The timing line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the technologist do in step 4?",
     "model": "Continue acquisition only as requested and ensure the complete renal outline is included when needed."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "What is the purpose of the AP view?",
     "opts": [
      "Identify both renal artery origins, accessory arteries, aortic disease, and overall anatomy",
      "Assess the nephrogram",
      "Measure kidney size only",
      "Evaluate the bladder"
     ],
     "a": 0,
     "why": "Purpose: Identify both renal artery origins, accessory arteries, aortic disease, and overall anatomy."
    }
   ],
   "fill": [
    {
     "q": "The projection should be selected to display the renal artery ostium and lesion with minimal vessel overlap and ______.",
     "a": [
      "foreshortening"
     ],
     "sent": "The projection should be selected to display the renal artery ostium and lesion with minimal vessel overlap and foreshortening.",
     "why": "The opening line of the slide."
    }
   ],
   "essay": [
    {
     "q": "What is the limitation of the AP view?",
     "model": "Ostial stenosis may be obscured by vessel overlap or the angle of origin."
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "What is the purpose of the RAO view?",
     "opts": [
      "Separate overlapping structures and better display the renal artery origin and proximal segment",
      "Display the nephrogram",
      "Assess delayed filling",
      "Measure the kidney length"
     ],
     "a": 0,
     "why": "Purpose: Separate overlapping structures and better display the renal artery origin and proximal segment."
    }
   ],
   "fill": [
    {
     "q": "Approximately 20–30° RAO may be useful for a right renal artery study; adjust according to ______.",
     "a": [
      "anatomy"
     ],
     "sent": "Approximately 20–30° RAO may be useful for a right renal artery study; adjust according to anatomy.",
     "why": "The starting-angle line on the slide."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "When is the LAO view useful?",
     "opts": [
      "When AP or RAO is suboptimal",
      "Only for the right kidney",
      "Only after stenting",
      "Only in children"
     ],
     "a": 0,
     "why": "Purpose: Demonstrate the renal artery ostium and reduce overlap when AP or RAO is suboptimal."
    }
   ],
   "essay": [
    {
     "q": "Is the LAO view a fixed universal view for the left renal artery?",
     "model": "This is not a fixed universal view for the left renal artery; the operator selects the angle that best profiles the vessel."
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "What may the additional oblique projection evaluate?",
     "opts": [
      "Branch disease, suspected fibromuscular dysplasia, aneurysms, or a lesion hidden by overlap",
      "Only the main renal artery",
      "Only the nephrogram",
      "Only the access site"
     ],
     "a": 0,
     "why": "Purpose: Evaluate branch disease, suspected fibromuscular dysplasia, aneurysms, or a lesion hidden by overlap."
    }
   ],
   "essay": [
    {
     "q": "What is the image goal of the additional oblique projection?",
     "model": "Display the lesion without foreshortening and show the vessel both proximal and distal to it."
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "Which phase uses timed DSA or follow-up acquisition?",
     "opts": [
      "Parenchymal phase",
      "Delayed phase",
      "Selective renal arteriogram",
      "Abdominal aortogram"
     ],
     "a": 0,
     "why": "Parenchymal phase: Timed DSA or follow-up acquisition. Assess renal tissue enhancement."
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "What should be ensured before contrast injection?",
     "opts": [
      "Correct mask acquisition",
      "Room temperature",
      "Detector brand",
      "Patient blood pressure"
     ],
     "a": 0,
     "why": "Ensure correct mask acquisition before contrast injection."
    }
   ],
   "essay": [
    {
     "q": "List the DSA acquisition checklist for technologists.",
     "model": "Select an appropriate field of view covering the relevant renal artery and its branches; Use the available DSA road map or prior imaging to assist with orientation; Ensure correct mask acquisition before contrast injection; Coordinate the injection and image acquisition to capture the arterial phase; Minimize motion between mask and contrast images; Check for adequate vessel opacification, contrast timing, and image noise; Review the series for accessory arteries, branch filling, and adequate renal coverage; Use pulsed fluoroscopy and dose-saving features according to the laboratory protocol"
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "When should appropriate magnification be used?",
     "opts": [
      "Only when needed",
      "Always",
      "Never",
      "Only in children"
     ],
     "a": 0,
     "why": "Collimate to the required anatomy and use appropriate magnification only when needed."
    }
   ],
   "essay": [
    {
     "q": "List the radiation protection and patient safety points.",
     "model": "Collimate to the required anatomy and use appropriate magnification only when needed; Keep the detector close to the patient and avoid unnecessary geometric magnification; Use pulsed fluoroscopy, last-image hold, and the lowest suitable dose settings; Avoid unnecessary repeat DSA runs and prolonged fluoroscopy; Monitor contrast use carefully, especially in patients with impaired renal function; Maintain sterile technique and monitor for allergic-like reactions, hemodynamic changes, and access-site complications; Follow local dose-alert procedures and document radiation dose indicators"
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "What should be observed at the access site?",
     "opts": [
      "Bleeding, swelling, or hematoma",
      "Room temperature",
      "Contrast brand",
      "Detector position"
     ],
     "a": 0,
     "why": "Observe the access site for bleeding, swelling, or hematoma."
    }
   ],
   "fill": [
    {
     "q": "Reassess distal pulses and limb perfusion compared with ______.",
     "a": [
      "baseline"
     ],
     "sent": "Reassess distal pulses and limb perfusion compared with baseline.",
     "why": "The distal pulse line on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the post-procedure care points.",
     "model": "Confirm that the catheter and sheath have been removed or managed according to the procedure plan; Observe the access site for bleeding, swelling, or hematoma; Reassess distal pulses and limb perfusion compared with baseline; Monitor vital signs and symptoms according to local recovery protocol; Follow the prescribed activity restrictions based on the access route and hemostasis method; Ensure that hydration and renal-function follow-up are addressed when clinically indicated; Escalate new severe abdominal or back pain, reduced limb perfusion, significant bleeding, breathing difficulty, or hemodynamic instability immediately"
    }
   ]
  }
 },
 "7": {
  "2": {
   "mcq": [
    {
     "q": "Conventional cerebral angiography is catheter-based X-ray imaging of what?",
     "opts": [
      "The arteries supplying the brain and head/neck",
      "The coronary arteries",
      "The renal arteries",
      "The lower limb arteries"
     ],
     "a": 0,
     "why": "Conventional cerebral angiography is catheter-based X-ray imaging of the arteries supplying the brain and head/neck."
    }
   ],
   "fill": [
    {
     "q": "DSA improves visualization of vessels by subtracting background structures such as bone and ______ tissue.",
     "a": [
      "soft"
     ],
     "sent": "DSA improves visualization of vessels by subtracting background structures such as bone and soft tissue.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "What does cerebral angiography commonly use?",
     "model": "Fluoroscopy; Digital subtraction angiography (DSA); Selective arterial catheterization; Iodinated contrast media; High-resolution flat-panel detector systems"
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Which of these is an indication for cerebral angiography?",
     "opts": [
      "Intracranial aneurysm evaluation",
      "Renal artery stenosis",
      "Lower limb claudication",
      "Coronary artery disease"
     ],
     "a": 0,
     "why": "Cerebral angiography may be used for: Intracranial aneurysm evaluation; Arteriovenous malformation (AVM); Dural arteriovenous fistula; Arterial stenosis or occlusion; Collateral circulation assessment; Vasospasm; Vascular malformations; Preoperative vascular mapping; Evaluation following selected cerebrovascular events; Guidance of endovascular treatment"
    }
   ],
   "essay": [
    {
     "q": "List the uses of cerebral angiography.",
     "model": "Intracranial aneurysm evaluation; Arteriovenous malformation (AVM); Dural arteriovenous fistula; Arterial stenosis or occlusion; Collateral circulation assessment; Vasospasm; Vascular malformations; Preoperative vascular mapping; Evaluation following selected cerebrovascular events; Guidance of endovascular treatment"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Why is biplane angiography commonly used in neuroangiography?",
     "opts": [
      "Simultaneous projections can provide important spatial information",
      "It removes the need for contrast",
      "It replaces the detector",
      "It removes the need for radiation protection"
     ],
     "a": 0,
     "why": "Biplane angiography is commonly used in neuroangiography because simultaneous projections can provide important spatial information and may reduce procedure time and contrast requirements."
    }
   ],
   "essay": [
    {
     "q": "What does a modern neuroangiography room generally include?",
     "model": "Fixed angiographic X-ray system; Flat-panel detector; Fluoroscopy; Digital subtraction angiography; Roadmapping capability; Image-storage/archiving system; Injection system; Pressure monitoring; Patient monitoring equipment; Radiation-protection equipment"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Which of these is part of the technologist's contribution?",
     "opts": [
      "Selection of appropriate imaging programs",
      "Performing vascular manipulation",
      "Prescribing medication",
      "Obtaining informed consent"
     ],
     "a": 0,
     "why": "The technologist contributes to: Room preparation; Equipment and detector preparation; Patient positioning; Sterile-field support; DSA acquisition; Selection of appropriate imaging programs; Contrast-injector preparation according to the physician's protocol; Image processing; Image-quality assessment; Radiation-dose monitoring; Documentation and image archiving; Patient safety and communication"
    }
   ],
   "essay": [
    {
     "q": "Within what does the technologist work?",
     "model": "The technologist works within institutional policy, scope of practice, and the supervising physician's protocol."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Who obtains the informed consent, according to the slide?",
     "opts": [
      "The responsible clinician",
      "The technologist",
      "The receptionist",
      "The patient's relative"
     ],
     "a": 0,
     "why": "Confirm informed consent has been obtained by the responsible clinician."
    }
   ],
   "essay": [
    {
     "q": "List the patient preparation steps before the examination.",
     "model": "Confirm patient identity; Confirm the requested examination and clinical indication; Review relevant history and previous imaging; Check allergies/adverse reactions according to institutional policy; Review renal function and other required laboratory information according to local policy; Establish appropriate IV access when required; Confirm informed consent has been obtained by the responsible clinician; Explain the examination to the patient; Remove metallic objects from the imaging field; Establish appropriate monitoring"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "What is a major cause of subtraction artifacts?",
     "opts": [
      "Patient motion",
      "Tight collimation",
      "A good mask image",
      "A low frame rate"
     ],
     "a": 0,
     "why": "Patient motion is a major cause of subtraction artifacts."
    }
   ],
   "essay": [
    {
     "q": "Describe the typical positioning.",
     "model": "Patient supine; Head positioned straight and immobilized; Midline aligned with the detector; Avoid unnecessary head rotation; Ensure the area of interest is centered within the detector"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "Which of these is checked before acquisition?",
     "opts": [
      "Mask-image quality",
      "Room temperature",
      "Detector brand",
      "Contrast bottle colour"
     ],
     "a": 0,
     "why": "Check: Head position; Detector position; Field of view; Collimation; Immobilization; Mask-image quality"
    }
   ],
   "essay": [
    {
     "q": "List what is checked before acquisition.",
     "model": "Head position; Detector position; Field of view; Collimation; Immobilization; Mask-image quality"
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "What is the basic concept sequence for catheter-based vascular access?",
     "opts": [
      "Vascular access → guidewire/catheter navigation → selective vessel catheterization → contrast injection → DSA acquisition",
      "Contrast injection → vascular access → DSA acquisition",
      "DSA acquisition → vascular access → contrast injection",
      "Selective vessel catheterization → vascular access → contrast injection"
     ],
     "a": 0,
     "why": "Vascular access → guidewire/catheter navigation → selective vessel catheterization → contrast injection → DSA acquisition"
    }
   ],
   "essay": [
    {
     "q": "Who performs the specific access technique, catheter selection, and vascular manipulation?",
     "model": "The specific access technique, catheter selection, and vascular manipulation are performed by the appropriately trained physician/operator."
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "When is the mask image obtained?",
     "opts": [
      "Before contrast",
      "After contrast",
      "After subtraction",
      "After archiving"
     ],
     "a": 0,
     "why": "Mask image: Obtained before contrast. Represents the background anatomy."
    }
   ],
   "fill": [
    {
     "q": "Bone is largely ______.",
     "a": [
      "removed"
     ],
     "sent": "Bone is largely removed.",
     "why": "One of the results of subtraction on the slide."
    }
   ],
   "essay": [
    {
     "q": "What are the two principal image sets obtained in DSA?",
     "model": "1. Mask image; 2. Contrast images"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "What comes right after acquiring the mask in the DSA acquisition sequence?",
     "opts": [
      "Inject contrast",
      "Acquire the venous phase",
      "Review subtraction images",
      "Archive diagnostic images"
     ],
     "a": 0,
     "why": "Acquire mask → Inject contrast → Acquire arterial phase"
    }
   ],
   "essay": [
    {
     "q": "List the simplified DSA acquisition sequence.",
     "model": "Position patient; Select vessel/projection; Acquire mask; Inject contrast; Acquire arterial phase; Acquire capillary/parenchymal phase; Acquire venous phase; Review subtraction images; Archive diagnostic images"
    }
   ]
  }
 },
 "8": {
  "1": {
   "mcq": [
    {
     "q": "The major arterial supply can be divided into which two circulations?",
     "opts": [
      "Anterior and posterior circulation",
      "Superficial and deep circulation",
      "Cranial and spinal circulation",
      "Left and right hemisphere circulation"
     ],
     "a": 0,
     "why": "The major arterial supply can be divided into: Anterior circulation; Posterior circulation"
    }
   ],
   "fill": [
    {
     "q": "The anterior and posterior circulations communicate through the ______ of Willis.",
     "a": [
      "Circle"
     ],
     "sent": "The anterior and posterior circulations communicate through the Circle of Willis.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "Which arteries make up the posterior circulation?",
     "model": "Vertebral arteries; Basilar artery; Posterior cerebral arteries"
    }
   ]
  },
  "2": {
   "mcq": [
    {
     "q": "Which of these is an important ICA segment?",
     "opts": [
      "Cavernous segment",
      "M1 segment",
      "A1 segment",
      "P1 segment"
     ],
     "a": 0,
     "why": "Important ICA segments include: Cervical segment; Petrous segment; Cavernous segment; Clinoid/supraclinoid region"
    }
   ],
   "essay": [
    {
     "q": "List the terminal ICA branches.",
     "model": "Anterior cerebral artery; Middle cerebral artery"
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "What does the ACA supply?",
     "opts": [
      "Much of the medial frontal and parietal cerebral hemispheres",
      "The lateral cerebral hemisphere",
      "The cerebellum",
      "The brainstem"
     ],
     "a": 0,
     "why": "The ACA supplies much of the medial frontal and parietal cerebral hemispheres."
    }
   ],
   "essay": [
    {
     "q": "List the important segments of the ACA.",
     "model": "A1; A2; Distal ACA branches"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "What is the MCA?",
     "opts": [
      "The major lateral cerebral hemisphere artery",
      "The major medial cerebral hemisphere artery",
      "The main posterior circulation artery",
      "A branch of the vertebral artery"
     ],
     "a": 0,
     "why": "The MCA is the major lateral cerebral hemisphere artery."
    }
   ],
   "fill": [
    {
     "q": "The MCA is the major lateral cerebral hemisphere ______.",
     "a": [
      "artery"
     ],
     "sent": "The MCA is the major lateral cerebral hemisphere artery.",
     "why": "The first line of the slide."
    }
   ],
   "essay": [
    {
     "q": "List the MCA segments.",
     "model": "M1 — horizontal segment; M2 — insular segments; M3 — opercular branches; M4 — cortical branches"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "The vertebral arteries arise from which arteries?",
     "opts": [
      "The subclavian arteries",
      "The carotid arteries",
      "The aorta",
      "The basilar artery"
     ],
     "a": 0,
     "why": "The vertebral arteries arise from the subclavian arteries."
    }
   ],
   "essay": [
    {
     "q": "List the important branches of the vertebral artery.",
     "model": "Posterior inferior cerebellar artery (PICA); Anterior spinal artery branches"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "The basilar artery terminates by dividing into what?",
     "opts": [
      "Right and left posterior cerebral arteries",
      "Right and left anterior cerebral arteries",
      "Right and left middle cerebral arteries",
      "Right and left vertebral arteries"
     ],
     "a": 0,
     "why": "It terminates by dividing into: Right and left posterior cerebral arteries"
    }
   ],
   "essay": [
    {
     "q": "List the important branches of the basilar artery.",
     "model": "Anterior inferior cerebellar arteries; Pontine branches; Superior cerebellar arteries"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "What does the Circle of Willis provide?",
     "opts": [
      "An arterial communication between the anterior and posterior circulations",
      "Venous drainage of the brain",
      "Lymphatic drainage of the brain",
      "Production of cerebrospinal fluid"
     ],
     "a": 0,
     "why": "The Circle of Willis provides an arterial communication between the anterior and posterior circulations."
    }
   ],
   "essay": [
    {
     "q": "List the major components of the Circle of Willis.",
     "model": "Right and left ACA; Anterior communicating artery; Right and left ICA; Right and left posterior communicating arteries; Right and left PCA; Proximal posterior cerebral circulation"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "What is the purpose of changing projection?",
     "opts": [
      "Separate overlapping vessels",
      "Increase the radiation dose",
      "Reduce the contrast volume",
      "Shorten the procedure only"
     ],
     "a": 0,
     "why": "The purpose of changing projection is to: Separate overlapping vessels; Demonstrate aneurysm morphology; Evaluate vessel origins; Define AVM architecture; Improve visualization of vascular relationships"
    }
   ],
   "essay": [
    {
     "q": "List the important projection types.",
     "model": "AP; PA; Lateral; Oblique; Towne-type projections when appropriate; Rotational angiography"
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "Which of these does the frontal projection provide assessment of?",
     "opts": [
      "ACA",
      "The ICA siphon",
      "Venous drainage",
      "The cerebellum only"
     ],
     "a": 0,
     "why": "The frontal projection provides assessment of: ACA; MCA; ICA; Circle of Willis; Major branches; Midline vascular structures"
    }
   ],
   "essay": [
    {
     "q": "List the technologist considerations for the AP/PA projection.",
     "model": "Minimize head rotation; Center the anatomy; Collimate appropriately; Ensure adequate vessel opacification; Avoid motion between mask and contrast acquisition"
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "What is the lateral projection useful for evaluating?",
     "opts": [
      "ICA siphon",
      "The Circle of Willis only",
      "The vertebral origins only",
      "The scalp arteries"
     ],
     "a": 0,
     "why": "The lateral projection is useful for evaluating: ICA siphon; ACA; MCA; PCA; Basilar artery; Major aneurysms; Venous drainage"
    }
   ],
   "fill": [
    {
     "q": "Correct head positioning is particularly important because rotation can cause vessel overlap and subtraction ______.",
     "a": [
      "artifacts"
     ],
     "sent": "Correct head positioning is particularly important because rotation can cause vessel overlap and subtraction artifacts.",
     "why": "The closing line of the slide."
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Oblique views can help do what?",
     "opts": [
      "Separate overlapping structures",
      "Remove the need for a mask image",
      "Replace rotational angiography",
      "Reduce the study to a single projection"
     ],
     "a": 0,
     "why": "Oblique views can help separate overlapping structures."
    }
   ],
   "essay": [
    {
     "q": "What may oblique views be particularly useful for?",
     "model": "ICA bifurcation; MCA branches; ACA/ACom complex; Aneurysm neck; Vessel origins"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "What does rotational DSA acquire?",
     "opts": [
      "Multiple projections during rotation of the C-arm",
      "A single AP projection",
      "Only venous phase images",
      "Only mask images"
     ],
     "a": 0,
     "why": "Rotational DSA acquires multiple projections during rotation of the C-arm."
    }
   ],
   "essay": [
    {
     "q": "When is rotational angiography particularly useful?",
     "model": "Rotational angiography is particularly useful when conventional 2D projections do not adequately define complex vascular anatomy"
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "Contrast injection parameters are selected according to which of these?",
     "opts": [
      "Vessel being examined",
      "Room temperature",
      "Detector brand",
      "Patient age only"
     ],
     "a": 0,
     "why": "Contrast injection parameters are selected according to: Vessel being examined; Catheter position; Catheter characteristics; Patient circulation; Clinical question; Operator protocol"
    }
   ],
   "essay": [
    {
     "q": "List the important injection parameters.",
     "model": "Contrast concentration; Injection rate; Injection volume; Injection duration; Imaging frame rate"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "Which phase shows tissue vascularity and cerebral blush?",
     "opts": [
      "Capillary/parenchymal phase",
      "Arterial phase",
      "Venous phase",
      "Mask phase"
     ],
     "a": 0,
     "why": "Capillary/parenchymal phase: Shows: Tissue vascularity; Cerebral blush"
    }
   ],
   "fill": [
    {
     "q": "Correct timing is essential for demonstrating the complete vascular ______.",
     "a": [
      "cycle"
     ],
     "sent": "Correct timing is essential for demonstrating the complete vascular cycle.",
     "why": "The closing line of the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the venous phase show?",
     "model": "Superficial veins; Deep veins; Dural venous sinuses"
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "A diagnostic cerebral DSA image should demonstrate which of these?",
     "opts": [
      "Adequate vessel opacification",
      "Maximum magnification",
      "The highest possible frame rate",
      "The largest possible field of view"
     ],
     "a": 0,
     "why": "A diagnostic cerebral DSA image should demonstrate: Adequate vessel opacification; Appropriate contrast-to-noise ratio; Good spatial resolution; Minimal motion; Appropriate field of view; Adequate subtraction; Complete coverage of the region of interest"
    }
   ],
   "essay": [
    {
     "q": "List what a diagnostic cerebral DSA image should demonstrate.",
     "model": "Adequate vessel opacification; Appropriate contrast-to-noise ratio; Good spatial resolution; Minimal motion; Appropriate field of view; Adequate subtraction; Complete coverage of the region of interest"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "What is the cause of misregistration artifact?",
     "opts": [
      "Movement between mask and contrast images",
      "Poor catheter position",
      "Low contrast concentration",
      "A high frame rate"
     ],
     "a": 0,
     "why": "Misregistration artifact. Cause: Movement between mask and contrast images"
    }
   ],
   "essay": [
    {
     "q": "What can cause motion artifact?",
     "model": "Patient movement; Swallowing; Breathing/motion"
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "What can cause inadequate subtraction?",
     "opts": [
      "Poor mask",
      "Inappropriate projection",
      "Incorrect catheter position",
      "Timing problem"
     ],
     "a": 0,
     "why": "Inadequate subtraction. Cause: Poor mask; Patient movement; Detector/C-arm movement"
    }
   ],
   "essay": [
    {
     "q": "What are the possible causes of poor opacification?",
     "model": "Incorrect catheter position; Inadequate injection; Timing problem; Vascular pathology"
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "What is the primary radiation protection principle?",
     "opts": [
      "ALARA",
      "Maximum dose",
      "A fixed frame rate",
      "Continuous fluoroscopy"
     ],
     "a": 0,
     "why": "The primary principle is: ALARA. As Low As Reasonably Achievable"
    }
   ],
   "essay": [
    {
     "q": "List the technologist strategies for radiation protection.",
     "model": "Collimate to the region of interest; Use appropriate pulsed fluoroscopy; Use the lowest practical frame rate; Avoid unnecessary repeat runs; Use last-image hold when appropriate; Keep the detector close to the patient; Use appropriate source-to-detector geometry; Monitor cumulative dose; Use protective shielding appropriately"
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "Which of these affects patient dose?",
     "opts": [
      "Fluoroscopy time",
      "Room temperature",
      "Contrast brand",
      "Detector brand"
     ],
     "a": 0,
     "why": "Factors affecting dose include: Fluoroscopy time; DSA acquisition time; Number of angiographic runs; Frame rate; Field size; Magnification; Patient size; Detector geometry; Automatic exposure-control settings"
    }
   ],
   "essay": [
    {
     "q": "List the factors affecting patient dose.",
     "model": "Fluoroscopy time; DSA acquisition time; Number of angiographic runs; Frame rate; Field size; Magnification; Patient size; Detector geometry; Automatic exposure-control settings"
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "The team should be prepared to recognize which of these?",
     "opts": [
      "Mild reactions",
      "Only severe reactions",
      "Only extravasation",
      "Only hemodynamic complications"
     ],
     "a": 0,
     "why": "The team should be prepared to recognize: Mild reactions; Moderate reactions; Severe reactions; Contrast extravasation; Hemodynamic complications"
    }
   ],
   "fill": [
    {
     "q": "Iodinated contrast can cause adverse ______.",
     "a": [
      "reactions"
     ],
     "sent": "Iodinated contrast can cause adverse reactions.",
     "why": "The first line of the slide."
    }
   ]
  },
  "21": {
   "mcq": [
    {
     "q": "Which of these is an important infection control measure?",
     "opts": [
      "Hand hygiene",
      "Reusing sharps",
      "Skipping skin preparation",
      "Dropping sterile technique for short cases"
     ],
     "a": 0,
     "why": "Important measures include: Hand hygiene; Appropriate sterile technique; Sterile preparation of the procedural field; Sterile catheter/guidewire handling; Appropriate skin preparation; Proper disposal of sharps; Appropriate personal protective equipment; Maintaining sterile connections"
    }
   ],
   "essay": [
    {
     "q": "List the important infection control measures.",
     "model": "Hand hygiene; Appropriate sterile technique; Sterile preparation of the procedural field; Sterile catheter/guidewire handling; Appropriate skin preparation; Proper disposal of sharps; Appropriate personal protective equipment; Maintaining sterile connections"
    }
   ]
  },
  "22": {
   "mcq": [
    {
     "q": "Which of these is a possible complication?",
     "opts": [
      "Access-site bleeding",
      "Improved spatial resolution",
      "Reduced fluoroscopy time",
      "Complete vessel opacification"
     ],
     "a": 0,
     "why": "Potential complications include: Access-site bleeding; Hematoma; Arterial injury; Thromboembolism; Vasospasm; Contrast reaction; Contrast-associated complications; Infection; Neurologic complications; Rarely, stroke or other serious vascular complications"
    }
   ],
   "essay": [
    {
     "q": "List the potential complications.",
     "model": "Access-site bleeding; Hematoma; Arterial injury; Thromboembolism; Vasospasm; Contrast reaction; Contrast-associated complications; Infection; Neurologic complications; Rarely, stroke or other serious vascular complications"
    }
   ]
  },
  "23": {
   "mcq": [
    {
     "q": "Before completing the examination, which anatomy check is made?",
     "opts": [
      "Correct vessel",
      "Correct labeling",
      "All required images archived",
      "Appropriate projection"
     ],
     "a": 0,
     "why": "Anatomy: Correct vessel? Complete territory?"
    }
   ],
   "essay": [
    {
     "q": "List the documentation checks before completing the examination.",
     "model": "Correct patient; Correct side; Correct labeling; All required images archived"
    }
   ]
  }
 },
 "9": {
  "2": {
   "mcq": [
    {
     "q": "What does conventional angiography use?",
     "opts": [
      "A catheter, iodinated contrast medium, and fluoroscopic X-ray imaging",
      "A catheter and ultrasound",
      "An endoscope and air",
      "An MRI scanner and gadolinium"
     ],
     "a": 0,
     "why": "Conventional angiography uses a catheter, iodinated contrast medium, and fluoroscopic X-ray imaging to demonstrate blood vessels in real time."
    }
   ],
   "essay": [
    {
     "q": "What is the main purpose of cerebral angiography?",
     "model": "Demonstrate intracranial and extracranial cerebral arteries."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "What is the main purpose of renal angiography?",
     "opts": [
      "Demonstrate renal arteries and their branches",
      "Assess the coronary arteries",
      "Demonstrate the cerebral arteries",
      "Assess the lower limb arteries"
     ],
     "a": 0,
     "why": "Renal angiography — Main purpose: Demonstrate renal arteries and their branches."
    }
   ],
   "essay": [
    {
     "q": "What is the key anatomy for coronary angiography?",
     "model": "Left main, LAD, circumflex, and right coronary artery."
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Which of these is part of the pre-procedure checklist?",
     "opts": [
      "Verify patient identity, examination, indication and consent status",
      "Archive the diagnostic images",
      "Remove the catheter",
      "Apply hemostasis"
     ],
     "a": 0,
     "why": "Pre-procedure checklist: Verify patient identity, examination, indication and consent status."
    }
   ],
   "essay": [
    {
     "q": "List the pre-procedure checklist items.",
     "model": "Verify patient identity, examination, indication and consent status; Review renal function (eGFR/creatinine), previous contrast reactions and relevant laboratory results; Check bleeding risk, platelet count and coagulation tests when indicated; Confirm pregnancy status when relevant and follow radiation-protection procedures; Check fasting instructions, allergies, IV access and prescribed premedication; Review anticoagulants, antiplatelet medicines and other relevant medications with the clinical team; Remove metal objects from the imaging field and position the patient comfortably; Prepare the sterile tray, catheter, guidewire, contrast injector, pressure monitoring and emergency equipment; Confirm the C-arm, detector, table movement, DSA protocol and dose-monitoring systems are ready."
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Which of these is an indication for cerebral angiography?",
     "opts": [
      "Intracranial aneurysm and suspected aneurysmal vascular lesions",
      "Renal artery stenosis",
      "Coronary artery disease",
      "Lower limb claudication"
     ],
     "a": 0,
     "why": "Indications: Intracranial aneurysm and suspected aneurysmal vascular lesions; Arteriovenous malformation (AVM) and dural arteriovenous fistula; Intracranial arterial stenosis or occlusion; Selected cases of acute ischemic stroke requiring endovascular treatment; Assessment of cerebral collateral circulation and pre-/post-treatment vascular anatomy."
    }
   ],
   "essay": [
    {
     "q": "List the indications for cerebral angiography.",
     "model": "Intracranial aneurysm and suspected aneurysmal vascular lesions; Arteriovenous malformation (AVM) and dural arteriovenous fistula; Intracranial arterial stenosis or occlusion; Selected cases of acute ischemic stroke requiring endovascular treatment; Assessment of cerebral collateral circulation and pre-/post-treatment vascular anatomy."
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "What does the internal carotid artery supply?",
     "opts": [
      "The anterior cerebral circulation",
      "The posterior circulation",
      "The occipital lobe",
      "The cerebellum"
     ],
     "a": 0,
     "why": "Internal carotid artery (ICA): Supplies the anterior cerebral circulation."
    }
   ],
   "essay": [
    {
     "q": "What does the middle cerebral artery supply?",
     "model": "Supplies much of the lateral cerebral hemisphere."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "How is the patient positioned for cerebral angiography?",
     "opts": [
      "Supine, with the head centered and supported",
      "Prone with the head turned",
      "Sitting upright",
      "Left lateral decubitus"
     ],
     "a": 0,
     "why": "Patient setup: Supine, with the head centered and supported."
    }
   ],
   "essay": [
    {
     "q": "What does the posterior cerebral artery supply?",
     "model": "Supplies much of the occipital lobe and parts of the temporal lobe."
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "What does the lateral projection show?",
     "opts": [
      "The anterior and posterior relationships of intracranial arteries",
      "Vessel symmetry only",
      "The midline relationships only",
      "The dural sinuses only"
     ],
     "a": 0,
     "why": "Lateral projection: Shows the anterior and posterior relationships of intracranial arteries and helps localize aneurysms and vascular lesions."
    }
   ],
   "essay": [
    {
     "q": "What does the AP / frontal projection demonstrate?",
     "model": "Demonstrates the intracranial arterial tree and helps assess vessel symmetry, branching and midline relationships."
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "What are oblique or angled projections used to demonstrate?",
     "opts": [
      "The aneurysm neck, arterial origins or posterior circulation",
      "Only the venous phase",
      "Only the carotid bifurcation",
      "Only the occipital lobe"
     ],
     "a": 0,
     "why": "Oblique or angled projections: Used selectively to separate overlapping vessels and better demonstrate the aneurysm neck, arterial origins or posterior circulation."
    }
   ],
   "essay": [
    {
     "q": "On what does the exact angle depend?",
     "model": "The exact angle depends on the target vessel and lesion"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "What is step 1 of the procedure workflow?",
     "opts": [
      "Confirm the requested vascular territory and the intended DSA protocol",
      "Acquire mask images",
      "Apply hemostasis",
      "Advance the catheter"
     ],
     "a": 0,
     "why": "1. Confirm the requested vascular territory and the intended DSA protocol."
    }
   ],
   "essay": [
    {
     "q": "What can obscure small aneurysms and distal branches in cerebral DSA?",
     "model": "In cerebral DSA, patient motion and poor mask subtraction can obscure small aneurysms and distal branches."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "Which of these is an indication for conventional coronary angiography?",
     "opts": [
      "Acute coronary syndrome, including selected patients with myocardial infarction",
      "Renal artery stenosis",
      "Intracranial aneurysm",
      "Lower limb claudication"
     ],
     "a": 0,
     "why": "Indications: Acute coronary syndrome, including selected patients with myocardial infarction."
    }
   ],
   "essay": [
    {
     "q": "Which coronary indication is listed first?",
     "model": "Acute coronary syndrome, including selected patients with myocardial infarction."
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "How is the patient positioned for coronary angiography?",
     "opts": [
      "Supine on the angiography table, with the chest centered beneath the detector",
      "Prone",
      "Left lateral decubitus",
      "Sitting upright"
     ],
     "a": 0,
     "why": "Patient setup: Supine on the angiography table, with the chest centered beneath the detector."
    }
   ],
   "essay": [
    {
     "q": "What is connected for monitoring during coronary angiography?",
     "model": "ECG leads, blood-pressure monitoring and oxygen-saturation monitoring should be connected."
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "What is the RAO caudal — spider view useful for?",
     "opts": [
      "The left main bifurcation and proximal LAD/LCx relationship",
      "The RCA ostium",
      "The distal RCA",
      "The renal arteries"
     ],
     "a": 0,
     "why": "RAO caudal — spider view: Useful for the left main bifurcation and proximal LAD/LCx relationship."
    }
   ],
   "essay": [
    {
     "q": "What is the LAO cranial view often useful for?",
     "model": "Often useful for the LAD, diagonal branches and septal branch separation."
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "What does the RAO cranial view help demonstrate?",
     "opts": [
      "The LAD and diagonal branches with a different degree of overlap",
      "The left main only",
      "The RCA ostium only",
      "The renal arteries"
     ],
     "a": 0,
     "why": "RAO cranial: Helps demonstrate the LAD and diagonal branches with a different degree of overlap."
    }
   ],
   "essay": [
    {
     "q": "What is the LAO view for the RCA frequently used to show?",
     "model": "Frequently used to show the RCA course and its branches."
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "How are these projection angles described?",
     "opts": [
      "Illustrative starting ranges, not mandatory settings",
      "Mandatory settings",
      "The only permitted projections",
      "Fixed protocol angles"
     ],
     "a": 0,
     "why": "These angles are illustrative starting ranges, not mandatory settings."
    }
   ],
   "essay": [
    {
     "q": "What is step 1 of the coronary procedure workflow?",
     "model": "Prepare the cardiac catheterization lab and ECG/hemodynamic monitoring."
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "What must coronary images clearly show?",
     "opts": [
      "The ostia, proximal segments, major branches and distal vessels",
      "Only the ostia",
      "Only the distal vessels",
      "Only the major branches"
     ],
     "a": 0,
     "why": "Coronary images must clearly show the ostia, proximal segments, major branches and distal vessels."
    }
   ],
   "essay": [
    {
     "q": "What does the technologist tip recommend?",
     "model": "Coronary images must clearly show the ostia, proximal segments, major branches and distal vessels; Use appropriate collimation and frame rate, avoid unnecessary repeat runs, and follow the lab's contrast and radiation-dose protocols."
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "Which of these is an indication for conventional renal angiography?",
     "opts": [
      "Suspected renal artery stenosis",
      "Acute coronary syndrome",
      "Intracranial aneurysm",
      "Carotid stenosis"
     ],
     "a": 0,
     "why": "Indications: Suspected renal artery stenosis, including selected renovascular hypertension evaluations; Renal artery aneurysm or arteriovenous fistula; Renal vascular injury or active bleeding; Assessment of renal artery anatomy before selected interventions or surgery; Planning or performing angioplasty, stenting or embolization when clinically indicated."
    }
   ],
   "essay": [
    {
     "q": "List the renal angiography indications.",
     "model": "Suspected renal artery stenosis, including selected renovascular hypertension evaluations; Renal artery aneurysm or arteriovenous fistula; Renal vascular injury or active bleeding; Assessment of renal artery anatomy before selected interventions or surgery; Planning or performing angioplasty, stenting or embolization when clinically indicated."
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "Which artery usually arises from the aorta and passes posterior to the inferior vena cava?",
     "opts": [
      "Right renal artery",
      "Left renal artery",
      "Segmental arteries",
      "Renal veins"
     ],
     "a": 0,
     "why": "Right renal artery: Usually arises from the aorta and passes posterior to the inferior vena cava."
    }
   ],
   "essay": [
    {
     "q": "What does the nephrographic phase demonstrate?",
     "model": "Demonstrates renal parenchymal enhancement after arterial filling."
    }
   ]
  },
  "21": {
   "mcq": [
    {
     "q": "What should the detector position include?",
     "opts": [
      "The abdominal aorta and both renal artery origins",
      "Only the left kidney",
      "Only the right kidney",
      "Only the bladder"
     ],
     "a": 0,
     "why": "Position the detector to include the abdominal aorta and both renal artery origins."
    }
   ],
   "essay": [
    {
     "q": "What anatomical variants are common?",
     "model": "Anatomical variants are common, including accessory renal arteries and early branching."
    }
   ]
  },
  "22": {
   "mcq": [
    {
     "q": "What does the AP projection provide?",
     "opts": [
      "An overview of the abdominal aorta, renal artery origins and bilateral renal arterial anatomy",
      "Only ostial stenosis",
      "Only accessory arteries",
      "Only the nephrogram"
     ],
     "a": 0,
     "why": "AP projection: Provides an overview of the abdominal aorta, renal artery origins and bilateral renal arterial anatomy."
    }
   ],
   "essay": [
    {
     "q": "What can the AP projection reveal?",
     "model": "It can reveal vessel asymmetry, ostial disease or accessory arteries."
    }
   ]
  },
  "23": {
   "mcq": [
    {
     "q": "Why is LAO or RAO rotation selected?",
     "opts": [
      "To separate renal artery origins from the aorta and improve assessment of ostial stenosis",
      "To reduce the field of view",
      "To remove the need for contrast",
      "To shorten the procedure only"
     ],
     "a": 0,
     "why": "LAO or RAO rotation is selected to separate renal artery origins from the aorta and improve assessment of ostial stenosis."
    }
   ],
   "essay": [
    {
     "q": "What is step 1 of the renal procedure workflow?",
     "model": "Review renal function, contrast history and the clinical question."
    }
   ]
  }
 }
};
