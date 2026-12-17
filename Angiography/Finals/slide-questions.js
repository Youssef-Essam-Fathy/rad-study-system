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
 }
};
