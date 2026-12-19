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
     "q": "What is the chain of infection?",
     "opts": [
      "the process by which a pathogen spreads from one host to the next",
      "the process by which a pathogen is destroyed inside the reservoir",
      "the process by which a host develops immunity against a pathogen",
      "the process by which a pathogen is classified into species"
     ],
     "a": 0,
     "why": "the process by which a pathogen spreads from one host to the next"
    }
   ],
   "fill": [
    {
     "q": "There are six steps in the chain of infection .and transmission will only take place if all six ______ are intact.",
     "a": [
      "links"
     ],
     "sent": "There are six steps in the chain of infection .and transmission will only take place if all six links are intact.",
     "why": "The slide's second bullet."
    }
   ],
   "essay": [
    {
     "q": "According to the slide, when does transmission take place in the chain of infection?",
     "model": "There are six steps in the chain of infection .and transmission will only take place if all six links are intact."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Under Portals of Exit, what does the diagram list?",
     "opts": [
      "Blood, Secretions, Excretions, Skin",
      "People, Water, Food",
      "Physical Contact, Droplets, Airborne",
      "Bacteria, Fungi, Parasites, Prions"
     ],
     "a": 0,
     "why": "Portals of Exit – Blood, Secretions, Excretions, Skin"
    }
   ],
   "fill": [
    {
     "q": "Ways in which the infectious agent enters the susceptible ______",
     "a": [
      "host"
     ],
     "sent": "Ways in which the infectious agent enters the susceptible host",
     "why": "The caption written beside Portals of Entry in the diagram."
    }
   ],
   "essay": [
    {
     "q": "Which items does the diagram list under Modes of Transmission?",
     "model": "Physical Contact, Droplets, Airborne"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "How many factors decide how well a pathogen is able to thrive, according to the slide?",
     "opts": [
      "three factors",
      "two factors",
      "four factors",
      "six factors"
     ],
     "a": 0,
     "why": "How well any pathogen is able to thrive depends on three factors"
    }
   ],
   "fill": [
    {
     "q": "Its pathogenicity – its ability to produce ______.",
     "a": [
      "disease"
     ],
     "sent": "Its pathogenicity – its ability to produce disease",
     "why": "The slide's definition of pathogenicity."
    }
   ],
   "essay": [
    {
     "q": "Which three factors decide how well a pathogen is able to thrive, and what does the slide say each one means?",
     "model": "Its pathogenicity – its ability to produce disease; Its degree of virulence – its severity or harmfulness; Its invasiveness – its tendency to spread"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "A reservoir is:",
     "opts": [
      "the principal habitat in which a pathogen lives, flourishes and is able to multiply",
      "the route by which a pathogen leaves the host",
      "the route by which a pathogen enters a susceptible host",
      "the treatment given to remove a pathogen from equipment"
     ],
     "a": 0,
     "why": "A reservoir is the principal habitat in which a pathogen lives, flourishes and is able to multiply."
    }
   ],
   "fill": [
    {
     "q": "A reservoir is the principal habitat in which a pathogen lives, flourishes and is able to ______.",
     "a": [
      "multiply"
     ],
     "sent": "A reservoir is the principal habitat in which a pathogen lives, flourishes and is able to multiply.",
     "why": "The slide's definition of a reservoir."
    }
   ],
   "essay": [
    {
     "q": "Define a reservoir and name the three types listed on the slide.",
     "model": "A reservoir is the principal habitat in which a pathogen lives, flourishes and is able to multiply.; Human reservoirs; Animal & insect reservoirs; Environmental reservoirs"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Which one is more dangerous, according to the slide?",
     "opts": [
      "The carrier",
      "The acute clinical case",
      "Both are equally dangerous",
      "Neither is infectious"
     ],
     "a": 0,
     "why": "Which one is more dangerous? The carrier"
    }
   ],
   "fill": [
    {
     "q": "someone has been colonized with an infectious agent but is not ______",
     "a": [
      "unwell"
     ],
     "sent": "someone has been colonized with an infectious agent but is not unwell",
     "why": "The slide's definition of a carrier."
    }
   ],
   "essay": [
    {
     "q": "On the slide, which human reservoir is more dangerous, and what is the wording given for the two types?",
     "model": "Which one is more dangerous? The carrier. acute clinical cases: someone is infected and is displaying signs and symptoms of the disease; carriers: someone has been colonized with an infectious agent but is not unwell"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Which type of carrier is infectious even before their own symptoms start?",
     "opts": [
      "Incubatory carriers",
      "Inapparent (healthy) carriers",
      "Convalescent carriers",
      "Chronic carriers"
     ],
     "a": 0,
     "why": "Incubatory carriers – people who are infectious even before their own symptoms start ex:chicken pox"
    }
   ],
   "fill": [
    {
     "q": "Convalescent carriers – people who are in the recovery phase of their illness but who continue to be infectious for a short-term days or ______.",
     "a": [
      "weeks"
     ],
     "sent": "Convalescent carriers – people who are in the recovery phase of their illness but who continue to be infectious for a short-term days or weeks",
     "why": "The slide's definition of a convalescent carrier."
    }
   ],
   "essay": [
    {
     "q": "List the four types of carrier with the example the slide gives for each.",
     "model": "Incubatory carriers – people who are infectious even before their own symptoms start ex:chicken pox; Inapparent (healthy )carriers – in which an individual is able to transmit an infection to others, without ever developing the infection themselves ex:typhoid; Convalescent carriers – people who are in the recovery phase of their illness but who continue to be infectious for a short-term days or weeks ex:measles; Chronic carriers – anyone who has recovered but who continues to be a carrier for infection for long-term, years and even the entire life. Ex:HBV&HCV"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "An infectious disease transmitted under natural conditions from animal to human is called:",
     "opts": [
      "zoonosis",
      "nosocomial infection",
      "colonization",
      "HCAI"
     ],
     "a": 0,
     "why": "Any infectious disease that is transmitted under natural conditions from animal to human is referred to as zoonosis."
    }
   ],
   "fill": [
    {
     "q": "Lyme disease (which is transmitted via ______)",
     "a": [
      "ticks"
     ],
     "sent": "Lyme disease (which is transmitted via ticks)",
     "why": "The slide's example of a vector-borne zoonosis."
    }
   ],
   "essay": [
    {
     "q": "Define zoonosis and give the three examples on the slide with how each is transmitted.",
     "model": "Any infectious disease that is transmitted under natural conditions from animal to human is referred to as zoonosis.; Rabies (which is transmitted by dogs, cats, foxes and bats bites); Lyme disease (which is transmitted via ticks); Early Covid 19(which is transmitted by eating bats)"
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "Which organism has soil as its reservoir, according to the slide?",
     "opts": [
      "Clostridium tetani, the causative agent of tetanus",
      "Legionella pneumophila, the causative agent of Legionnaire's disease",
      "Pseudomonas",
      "Clostridium difficile"
     ],
     "a": 0,
     "why": "soil (which acts as a reservoir for Clostridium tetani, the causative agent of tetanus)"
    }
   ],
   "fill": [
    {
     "q": "Water,air-conditioning systems, swimming pools . ( reservoir for Legionella pneumophila, the causative agent of Legionnaire's ______).",
     "a": [
      "disease"
     ],
     "sent": "Water,air-conditioning systems, swimming pools . ( reservoir for Legionella pneumophila, the causative agent of Legionnaire's disease).",
     "why": "The slide's Legionella example."
    }
   ],
   "essay": [
    {
     "q": "Which environmental reservoirs are named on the slide, and which organism does each one harbour?",
     "model": "soil (which acts as a reservoir for Clostridium tetani, the causative agent of tetanus); Water,air-conditioning systems, swimming pools . ( reservoir for Legionella pneumophila, the causative agent of Legionnaire's disease).; Moist places such as sink-traps, drains and flower vases , contact lens soloutions & even antiseptic solutions can harbour Pseudomonas."
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "The portal of exit is:",
     "opts": [
      "any route which enables a pathogen to leave the reservoir or host",
      "any route by which a pathogen enters a susceptible host",
      "the habitat in which a pathogen lives and multiplies",
      "the severity or harmfulness of a pathogen"
     ],
     "a": 0,
     "why": "The portal of exit is any route which enables a pathogen to leave the reservoir or host."
    }
   ],
   "fill": [
    {
     "q": "Respiratory – through coughing, sneezing and ______",
     "a": [
      "talking"
     ],
     "sent": "Respiratory – through coughing, sneezing and talking",
     "why": "The respiratory portal of exit on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the five portals of exit on the slide and how each one works.",
     "model": "Alimentary – via vomiting, diarrhoea or biting; Genitourinary – via sexual transmission; Respiratory – through coughing, sneezing and talking; Skin – via skin lesions; Trans-placental – where transmission is from mother to foetus"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Direct transmission occurs when:",
     "opts": [
      "the disease agent contacts a vulnerable host directly, without the need of an intermediary host, objects, or substance",
      "the disease agent is carried by flies, fingers, fomites, food or fluids",
      "the disease agent floats in the air in infected nuclei of dust",
      "the disease agent is killed by an antiseptic solution"
     ],
     "a": 0,
     "why": "occurs when the disease agent contacts a vulnerable host directly, without the need of an intermediary host, objects, or substance."
    }
   ],
   "fill": [
    {
     "q": "Droplet Infection(during coughing, sneezing, speaking or spitting.as common ______)",
     "a": [
      "cold"
     ],
     "sent": "Droplet Infection(during coughing, sneezing, speaking or spitting.as common cold)",
     "why": "The droplet infection example on the slide."
    }
   ],
   "essay": [
    {
     "q": "What is direct transmission, and which five types does the slide list under it?",
     "model": "occurs when the disease agent contacts a vulnerable host directly, without the need of an intermediary host, objects, or substance.; Direct Contact with mm or skin(STDs, HIV/AIDS, scabies, skin and eye infections); Contact with Contaminated Soil( tetanus); Droplet Infection(during coughing, sneezing, speaking or spitting.as common cold); Inoculation into Skin or Mucosa rabies virus by dog bites, hepatitis B through contaminated needles and syringes; Transplacental (vertical)(TORCH)"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "Which of these belongs to the 5Fs of indirect transmission?",
     "opts": [
      "Fomites (eye and skin infections)",
      "Droplet infection during sneezing",
      "Contact with contaminated soil",
      "Transplacental transmission"
     ],
     "a": 0,
     "why": "Fomites (eye and skin infections)"
    }
   ],
   "fill": [
    {
     "q": "Fingers (typhoid fever, diarrhea, streptococcal ______)",
     "a": [
      "infections"
     ],
     "sent": "Fingers (typhoid fever, diarrhea, streptococcal infections)",
     "why": "The fingers item of the 5Fs."
    }
   ],
   "essay": [
    {
     "q": "Name the 5Fs on the slide with the example given for each, then the airborne examples.",
     "model": "Flies (vecror born) ex:plague; Fingers (typhoid fever, diarrhea, streptococcal infections); Fomites (eye and skin infections); Food (salmonella ,shigella); Fluids (cholera); Air Borne Transmission contaminated infected nuclei of dust will be floating in the air Ex: SARS, measles, tuberculosis"
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "The portal of entry is:",
     "opts": [
      "the means by which an infection is able to enter a susceptible host",
      "any route which enables a pathogen to leave the reservoir or host",
      "the place in which infectious agents live, grow and reproduce",
      "a person who transmits an infection without ever developing it"
     ],
     "a": 0,
     "why": "The portal of entry is the means by which an infection is able to enter a susceptible host."
    }
   ],
   "fill": [
    {
     "q": "Absorption (via mucous membranes such as the ______)",
     "a": [
      "eyes"
     ],
     "sent": "Absorption (via mucous membranes such as the eyes)",
     "why": "The absorption route of entry on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the four portals of entry on the slide and the route each one uses.",
     "model": "Inhalation (via the respiratory tract); Absorption (via mucous membranes such as the eyes); Ingestion (via the gastrointestinal tract); Inoculation (as the result of an inoculation injury)"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "Which of these is listed on the slide as a factor in how susceptible a host will be?",
     "opts": [
      "Whether there is any underlying chronic disease",
      "The colour of the patient's skin",
      "The number of visitors per day",
      "The time of day the patient was admitted"
     ],
     "a": 0,
     "why": "Whether there is any underlying chronic disease"
    }
   ],
   "fill": [
    {
     "q": "General resistance factors (such as mucous membranes, skin, cough reflex etc) that can help defend against ______",
     "a": [
      "infection"
     ],
     "sent": "General resistance factors (such as mucous membranes, skin, cough reflex etc) that can help defend against infection",
     "why": "The last factor on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the factors on the slide that decide how susceptible a host will be.",
     "model": "Their age – and in particular if they are very young or very old; presence of malnutrition or dehydration; Whether there is any underlying chronic disease; If the host suffers from immobility; If they are taking any medication which could disrupt or suppress their immune response; General resistance factors (such as mucous membranes, skin, cough reflex etc) that can help defend against infection"
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "What does the image on this slide say?",
     "opts": [
      "BREAKING THE CHAIN OF INFECTION",
      "CHAIN OF INFECTION STEPS",
      "STANDARD PRECAUTIONS",
      "HAND HYGIENE MOMENTS"
     ],
     "a": 0,
     "why": "The poster in the image reads BREAKING THE CHAIN OF INFECTION."
    }
   ],
   "fill": [
    {
     "q": "BREAKING THE ______ OF INFECTION",
     "a": [
      "CHAIN"
     ],
     "sent": "BREAKING THE CHAIN OF INFECTION",
     "why": "The title written on the image."
    }
   ],
   "essay": [
    {
     "q": "What does the picture on the slide show?",
     "model": "BREAKING THE CHAIN OF INFECTION"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "Under Reservoir, what does the infographic list?",
     "opts": [
      "Dirty surfaces and equipment, People, Water, Animals/insects, Soil (earth)",
      "Bacteria, Viruses, Fungi, Parasites",
      "Broken skin/incisions, Respiratory tract, Mucous membranes, Catheters and tubes",
      "Contact (direct or indirect), Ingestion, Inhalation"
     ],
     "a": 0,
     "why": "Reservoir – Dirty surfaces and equipment, People, Water, Animals/insects, Soil (earth)"
    }
   ],
   "fill": [
    {
     "q": "Susceptible host – Any person, especially those receiving ______",
     "a": [
      "healthcare"
     ],
     "sent": "Susceptible host – Any person, especially those receiving healthcare.",
     "why": "The line under Susceptible host in the infographic."
    }
   ],
   "essay": [
    {
     "q": "Which measures are listed in the BREAK THE CHAIN box for the infectious agent?",
     "model": "Diagnosis and treatment; Antimicrobial stewardship; Cleaning, disinfection, sterilization; Infection prevention policies; Pest control"
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "HCAIs first appear how long after hospital admission, according to the slide?",
     "opts": [
      "48 hours or more",
      "12 hours or more",
      "7 days or more",
      "6 months or more"
     ],
     "a": 0,
     "why": "first appear 48 hours or more after hospital admission"
    }
   ],
   "fill": [
    {
     "q": "are infections that occur while receiving health care, developed in a hospital or other health care facility that first appear 48 hours or more after hospital admission, or within ______ days after having received health care.",
     "a": [
      "30"
     ],
     "sent": "are infections that occur while receiving health care, developed in a hospital or other health care facility that first appear 48 hours or more after hospital admission, or within 30 days after having received health care.",
     "why": "The definition of HCAIs on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define health care-associated infections (HCAIs) as the slide states it.",
     "model": "are infections that occur while receiving health care, developed in a hospital or other health care facility that first appear 48 hours or more after hospital admission, or within 30 days after having received health care."
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "In the room photo, which surfaces carry the germ markers?",
     "opts": [
      "The bed, the mattress and the pillow",
      "Only the window and the wall",
      "Only the floor",
      "Nothing in the room carries a marker"
     ],
     "a": 0,
     "why": "The image places the germ markers on the bed, mattress, pillow, side table, monitor, pumps and the equipment around the patient."
    }
   ],
   "fill": [
    {
     "q": "In the photo the germ markers cover the bed, the pillow, the ______ and the equipment around the patient.",
     "a": [
      "mattress"
     ],
     "sent": "In the photo the germ markers cover the bed, the pillow, the mattress and the equipment around the patient.",
     "why": "Taken from the objects marked in the image itself."
    }
   ],
   "essay": [
    {
     "q": "Which objects in the room does the image mark with a germ symbol?",
     "model": "The bed, the mattress, the pillow, the side table, the monitor, the infusion pumps and the equipment and lines around the patient."
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "Which microorganism has the largest share in the chart?",
     "opts": [
      "Escherichia coli 16%",
      "Staphylococcus aureus 12%",
      "Enterococcus species 10%",
      "Candida species 6%"
     ],
     "a": 0,
     "why": "The blue slice for Escherichia coli is 16%, the largest in the chart."
    }
   ],
   "fill": [
    {
     "q": "Staphylococcus aureus — ______%",
     "a": [
      "12"
     ],
     "sent": "Staphylococcus aureus 12%",
     "why": "The share written for Staphylococcus aureus in the chart."
    }
   ],
   "essay": [
    {
     "q": "List the microorganisms in the chart legend with the percentage shown for each.",
     "model": "Escherichia coli 16%; Staphylococcus aureus 12%; Enterococcus species 10%; Pseudomonas aeruginosa 9%; Klebsiella species 9%; Negative coagulase staphylococci 7%; Candida species 6%; Clostridioides difficile 5%; Enterobacter species 4%; Proteus species 4%"
    }
   ]
  }
 },
 "2": {
  "2": {
   "mcq": [
    {
     "q": "Standard precautions apply:",
     "opts": [
      "to all patient care, regardless of suspected or confirmed infection status of the patient",
      "only to patients with a confirmed infection",
      "only to patients in intensive care",
      "only when the patient has a known blood-borne virus"
     ],
     "a": 0,
     "why": "standard Precautions are the minimum infection prevention practices that apply to all patient care, regardless of suspected or confirmed infection status of the patient, in any setting where health care is delivered"
    }
   ],
   "fill": [
    {
     "q": "standard Precautions are the minimum infection prevention practices that apply to all patient care, regardless of suspected or confirmed infection status of the patient, in any setting where health care is ______",
     "a": [
      "delivered"
     ],
     "sent": "standard Precautions are the minimum infection prevention practices that apply to all patient care, regardless of suspected or confirmed infection status of the patient, in any setting where health care is delivered",
     "why": "The definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define standard precautions as the slide states them.",
     "model": "standard Precautions are the minimum infection prevention practices that apply to all patient care, regardless of suspected or confirmed infection status of the patient, in any setting where health care is delivered"
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Which of these is listed among the components of standard precautions?",
     "opts": [
      "hand hygiene",
      "surgical hand scrub only before surgery",
      "antibiotic prophylaxis",
      "isolation of every patient"
     ],
     "a": 0,
     "why": "hand hygiene"
    }
   ],
   "fill": [
    {
     "q": "safe injections and sharps injury ______",
     "a": [
      "prevention"
     ],
     "sent": "safe injections and sharps injury prevention",
     "why": "One of the components on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the components of standard precautions as they appear on the slide.",
     "model": "hand hygiene; respiratory hygiene and cough etiquette; patient placement; Personal protective equipment; aseptic technique; safe injections and sharps injury prevention; Environmental cleaning; handling of laundry and linen; waste management; Decontamination and reprocessing of reusable patient care items and equipment"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Which pathogens does the slide name in connection with hand hygiene?",
     "opts": [
      "MRSA, VRE and Clostridium difficile",
      "Salmonella, Shigella and Vibrio cholerae",
      "Rabies, measles and tuberculosis",
      "Legionella pneumophila and Pseudomonas"
     ],
     "a": 0,
     "why": "transmission of several key healthcare-associated pathogens including MRSA, VRE and Clostridium difficile"
    }
   ],
   "fill": [
    {
     "q": "All these pathogens have been demonstrated to persist in the environment for days (in some cases ______)",
     "a": [
      "months"
     ],
     "sent": "All these pathogens have been demonstrated to persist in the environment for days (in some cases months)",
     "why": "The persistence statement on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does hand hygiene include, and why does it matter according to the slide?",
     "model": "Hand Hygiene includes cleaning hands with soap and water or alcohol-based hand rub in order to remove germs,; transmission of several key healthcare-associated pathogens including MRSA, VRE and Clostridium difficile. All these pathogens have been demonstrated to persist in the environment for days (in some cases months)"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Which moment is number 1 in the diagram?",
     "opts": [
      "BEFORE TOUCHING A PATIENT",
      "BEFORE CLEAN/ASEPTIC PROCEDURE",
      "AFTER BODY FLUID EXPOSURE RISK",
      "AFTER TOUCHING PATIENT SURROUNDINGS"
     ],
     "a": 0,
     "why": "The arrow numbered 1 in the diagram reads BEFORE TOUCHING A PATIENT."
    }
   ],
   "fill": [
    {
     "q": "3 AFTER BODY FLUID ______ RISK",
     "a": [
      "EXPOSURE"
     ],
     "sent": "3 AFTER BODY FLUID EXPOSURE RISK",
     "why": "The text of arrow 3 in the diagram."
    }
   ],
   "essay": [
    {
     "q": "List the five moments shown in the diagram, in order.",
     "model": "1 BEFORE TOUCHING A PATIENT; 2 BEFORE CLEAN/ASEPTIC PROCEDURE; 3 AFTER BODY FLUID EXPOSURE RISK; 4 AFTER TOUCHING A PATIENT; 5 AFTER TOUCHING PATIENT SURROUNDINGS"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Why is hand hygiene done before contact with a patient or patient environment?",
     "opts": [
      "this will protect the patient from harmful organisms carried on your hands",
      "This prevents the patient's own organisms from entering his or her body",
      "It removes dirt and organic matter from equipment",
      "It disinfects the medication vial septum"
     ],
     "a": 0,
     "why": "Before contact with a patient or patient environment this will protect the patient from harmful organisms carried on your hands."
    }
   ],
   "fill": [
    {
     "q": "Before aseptic/clean procedure This prevents the patient's own organisms from entering his or her ______",
     "a": [
      "body"
     ],
     "sent": "Before aseptic/clean procedure This prevents the patient's own organisms from entering his or her body.",
     "why": "The reason given for the aseptic/clean procedure moment."
    }
   ],
   "essay": [
    {
     "q": "Which moments before contact does the slide list, and what reason is given for the first two?",
     "model": "Before contact with a patient or patient environment this will protect the patient from harmful organisms carried on your hands.; Before aseptic/clean procedure This prevents the patient's own organisms from entering his or her body.; Handling dressings or touching open wounds; Performing invasive procedure"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Hand hygiene after body fluid exposure helps protect:",
     "opts": [
      "yourself and the health care environment from harmful patient organisms",
      "the patient from organisms carried on your hands",
      "the medication from contamination",
      "the linen from cross-contamination"
     ],
     "a": 0,
     "why": "After body fluid exposure This can help protect yourself and the health care environment from harmful patient organisms."
    }
   ],
   "fill": [
    {
     "q": "After contact with a patient/patient env Help protect yourself and the health care environment from harmful patient ______",
     "a": [
      "organisms"
     ],
     "sent": "After contact with a patient/patient env Help protect yourself and the health care environment from harmful patient organisms",
     "why": "The reason given for the post-contact moment."
    }
   ],
   "essay": [
    {
     "q": "Which post-contact moments does the slide list, and what is the reason given for each?",
     "model": "After body fluid exposure This can help protect yourself and the health care environment from harmful patient organisms.; After contact with a patient/patient env Help protect yourself and the health care environment from harmful patient organisms"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "When is alcoholic hand rub used, according to the slide?",
     "opts": [
      "after dirt removal",
      "before dirt removal",
      "only before surgery",
      "only after touching the patient surroundings"
     ],
     "a": 0,
     "why": "Alcoholic hand rub after dirt removal."
    }
   ],
   "fill": [
    {
     "q": "Surgical hand scrub before ______",
     "a": [
      "surgery"
     ],
     "sent": "Surgical hand scrub before surgery.",
     "why": "The third method on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three methods of hand hygiene on the slide.",
     "model": "Washing by soap and water.; Alcoholic hand rub after dirt removal.; Surgical hand scrub before surgery."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "What does step 2 say you can also do?",
     "opts": [
      "cover your nose with your bent elbow to stop the spread of the virus",
      "cover your nose with your hand",
      "wear a face shield",
      "leave the room immediately"
     ],
     "a": 0,
     "why": "You can also cover your nose with your bent elbow to stop the spread of the virus."
    }
   ],
   "fill": [
    {
     "q": "After using the tissue dispose of it in the ______ bin.",
     "a": [
      "waste"
     ],
     "sent": "After using the tissue dispose of it in the waste bin.",
     "why": "Step 3 written in the image."
    }
   ],
   "essay": [
    {
     "q": "List the four steps shown in the image.",
     "model": "When coughing or sneezing, cover your nose and mouth with a tissue paper or hand kerchief.; You can also cover your nose with your bent elbow to stop the spread of the virus.; After using the tissue dispose of it in the waste bin.; Decontaminate your hands using soap and water or alcohol gel."
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "What does the slide say to wear in contact with a patient with respiratory disease?",
     "opts": [
      "surgical mask",
      "N95 respirator",
      "face shield only",
      "gown only"
     ],
     "a": 0,
     "why": "Wear surgical mask in contact with patient with respiratory disease"
    }
   ],
   "fill": [
    {
     "q": "Discard tissue with respiratory ______",
     "a": [
      "secretion"
     ],
     "sent": "Discard tissue with respiratory secretion",
     "why": "The second point on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points of respiratory hygiene on the slide.",
     "model": "Cover nose, mouth during cough, sneeze with tissue or upper sleeve; Discard tissue with respiratory secretion; Wear surgical mask in contact with patient with respiratory disease"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Single patient rooms are recommended for:",
     "opts": [
      "Patients with known or suspected infections that are contagious",
      "Every patient admitted to the ward",
      "Patients who ask for a private room only",
      "Patients with a chronic disease only"
     ],
     "a": 0,
     "why": "Single Patient Rooms :Recommended for: Patients with known or suspected infections that are contagious (e.g., certain respiratory infections, draining wounds)."
    }
   ],
   "fill": [
    {
     "q": "Patients requiring additional privacy or if their condition poses a risk to ______",
     "a": [
      "others"
     ],
     "sent": "Patients requiring additional privacy or if their condition poses a risk to others.",
     "why": "The second indication for a single room."
    }
   ],
   "essay": [
    {
     "q": "For which patients does the slide recommend single patient rooms?",
     "model": "Patients with known or suspected infections that are contagious (e.g., certain respiratory infections, draining wounds).; Patients requiring additional privacy or if their condition poses a risk to others."
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "Cohorting patients can be done when:",
     "opts": [
      "Patients have the same infection type and are at similar risk levels",
      "Patients have different infections but the ward is full",
      "Patients are all afebrile",
      "Patients are all in single rooms"
     ],
     "a": 0,
     "why": "Cohorting Patients: can be done when: Patients have the same infection type (e.g., same pathogen) and are at similar risk levels."
    }
   ],
   "fill": [
    {
     "q": "This approach can be useful during outbreaks but should be done with caution to prevent cross-______.",
     "a": [
      "contamination"
     ],
     "sent": "This approach can be useful during outbreaks but should be done with caution to prevent cross-contamination.",
     "why": "The caution stated on the slide."
    }
   ],
   "essay": [
    {
     "q": "When can cohorting be done, and what caution does the slide give?",
     "model": "Patients have the same infection type (e.g., same pathogen) and are at similar risk levels.; This approach can be useful during outbreaks but should be done with caution to prevent cross-contamination."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "What does the choice of PPE depend on, according to the slide?",
     "opts": [
      "type of infection between patient and health care worker and type of disease transmission",
      "the patient's age and weight",
      "the number of staff on the shift",
      "the size of the room"
     ],
     "a": 0,
     "why": "Choice of PPE depends on type of infection between patient and health care worker and type of disease transmission"
    }
   ],
   "fill": [
    {
     "q": "Disposable PPE must be discarded in ______ bags",
     "a": [
      "biohozand"
     ],
     "sent": "Disposable PPE must be discarded in biohozand bags",
     "why": "The last bullet on the slide, written as it appears."
    }
   ],
   "essay": [
    {
     "q": "What is PPE, what does the choice depend on, and how is disposable PPE discarded?",
     "model": "Equipment used to protect person during deals with patient or its towels or secretions, or body fluids; Choice of PPE depends on type of infection between patient and health care worker and type of disease transmission; E.g. gloves, gown, surgical mask, goggles face shield, eye protector glasses.; Disposable PPE must be discarded in biohozand bags"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "Aseptic technique aims to:",
     "opts": [
      "prevent contamination and reduce the risk of infection during medical procedures",
      "remove dirt and organic matter from surfaces",
      "reduce the volume of waste produced",
      "replace hand hygiene before invasive procedures"
     ],
     "a": 0,
     "why": "Aseptic technique is a fundamental practice in healthcare that aims to prevent contamination and reduce the risk of infection during medical procedures."
    }
   ],
   "fill": [
    {
     "q": "Aseptic technique is a fundamental practice in healthcare that aims to prevent contamination and reduce the risk of infection during medical ______",
     "a": [
      "procedures"
     ],
     "sent": "Aseptic technique is a fundamental practice in healthcare that aims to prevent contamination and reduce the risk of infection during medical procedures.",
     "why": "The definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define aseptic technique as the slide states it.",
     "model": "Aseptic technique is a fundamental practice in healthcare that aims to prevent contamination and reduce the risk of infection during medical procedures."
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "Which rule does the slide give for medication vials?",
     "opts": [
      "Use new needle and syringe in every medication vial",
      "Keep one needle for the whole shift",
      "Store the vial in the patient's room",
      "Clean the septum with water only"
     ],
     "a": 0,
     "why": "Use new needle and syringe in every medication vial."
    }
   ],
   "fill": [
    {
     "q": "Medication vials septum are disinfected before ______",
     "a": [
      "use"
     ],
     "sent": "Medication vials septum are disinfected before use.",
     "why": "The fourth rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the safe injection rules on the slide.",
     "model": "Use new needle and syringe in every medication vial.; Skin at site of injection is rubbed by antiseptic.; Preparation of medicine in a clean areas.; Medication vials septum are disinfected before use.; Wear disposal gloves during injection.; New needle and syringe for every patient."
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "What does the slide say about syringes between patients?",
     "opts": [
      "Don't use the same syringes between patients even you changed the needle",
      "The same syringe may be used if the needle is changed",
      "The same syringe may be used for the same medication",
      "The same syringe may be used within the same shift"
     ],
     "a": 0,
     "why": "Don't use the same syringes between patients even you changed the needle."
    }
   ],
   "fill": [
    {
     "q": "Needles, syringes are discarded into sharp containers as ______",
     "a": [
      "biohazard"
     ],
     "sent": "Needles, syringes are discarded into sharp containers as biohazard.",
     "why": "The last rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the rules on this slide.",
     "model": "Use a medication vials for one patient only if possible.; Don't use the same syringes between patients even you changed the needle.; Don't use the same syringes used to infuse medication into an IV tubing port for anther patients.; Hand hygiene during injection and medication preparation.; Needles, syringes are discarded into sharp containers as biohazard."
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "What should be done with a used needle?",
     "opts": [
      "Discard it immediately and do not recap, cut, or remove it from the syringe",
      "Recap it carefully and keep it for the next patient",
      "Cut it from the syringe and put it in a normal bin",
      "Keep it on the trolley until the end of the round"
     ],
     "a": 0,
     "why": "Used needle should be discarded immediately and not recapped, or cut, removed from syringe."
    }
   ],
   "fill": [
    {
     "q": "Any needles or sharps should be places in a leak proof puncture resistant ______",
     "a": [
      "container"
     ],
     "sent": "Any needles or sharps should be places in a leak proof puncture resistant container.",
     "why": "The container requirement on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the sharps rules on the slide.",
     "model": "Used needle should be discarded immediately and not recapped, or cut, removed from syringe.; Any needles or sharps should be places in a leak proof puncture resistant container.; The container to be filed to 2/3 only not more than discarded as biohazard label."
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "What does the slide say to do after using detergent and disinfection?",
     "opts": [
      "Allow air to dry the area or item",
      "Wipe it dry with a shared cloth",
      "Cover it immediately with a sheet",
      "Rinse it with water and store it wet"
     ],
     "a": 0,
     "why": "Allow air to dry the area or item"
    }
   ],
   "fill": [
    {
     "q": "Removal of dirt, organic ______.",
     "a": [
      "mater"
     ],
     "sent": "Removal of dirt, organic mater.",
     "why": "The first point, written as it appears on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points of environmental cleaning on the slide.",
     "model": "Removal of dirt, organic mater.; Use detergent, disinfection.; Allow air to dry the area or item"
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "Effective handling of laundry and linen reduces the risk of:",
     "opts": [
      "cross-contamination",
      "needle stick injury",
      "medication error",
      "radiation exposure"
     ],
     "a": 0,
     "why": "reduce the risk of cross-contamination and protect both patients and healthcare workers"
    }
   ],
   "fill": [
    {
     "q": "By appropriate segregation, transportation, laundering, and ______",
     "a": [
      "storage"
     ],
     "sent": "By appropriate segregation, transportation, laundering, and storage",
     "why": "The four steps named on the slide."
    }
   ],
   "essay": [
    {
     "q": "Why is handling of laundry and linen vital, and by which four steps is it done?",
     "model": "Effective handling of laundry and linen is vital in controlling infection in healthcare settings.; reduce the risk of cross-contamination and protect both patients and healthcare workers; By appropriate segregation, transportation, laundering, and storage"
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "When are the safety boxes transported for disposal?",
     "opts": [
      "when filled to 2/3",
      "when completely full",
      "after every single use",
      "at the end of the month"
     ],
     "a": 0,
     "why": "Safety boxes resistant for puncture and leak are used then when filled to 2/3 they are transported after closing and labeling as biohazard material to be discarded."
    }
   ],
   "fill": [
    {
     "q": "Other disposable PPE, b body, body fluid polluted items are discarded in biohazard bags resistant to leaks and puncture and labeled to be ______.",
     "a": [
      "discarded"
     ],
     "sent": "Other disposable PPE, b body, body fluid polluted items are discarded in biohazard bags resistant to leaks and puncture and labeled to be discarded.",
     "why": "The second paragraph on the slide."
    }
   ],
   "essay": [
    {
     "q": "How does the slide say waste and safety boxes are disposed of?",
     "model": "Safety boxes resistant for puncture and leak are used then when filled to 2/3 they are transported after closing and labeling as biohazard material to be discarded.; Other disposable PPE, b body, body fluid polluted items are discarded in biohazard bags resistant to leaks and puncture and labeled to be discarded."
    }
   ]
  },
  "21": {
   "mcq": [
    {
     "q": "Which colour is used for HOUSEHOLD GARBAGE?",
     "opts": [
      "BLACK",
      "RED",
      "YELLOW",
      "GREEN"
     ],
     "a": 0,
     "why": "BLACK — HOUSEHOLD GARBAGE"
    }
   ],
   "fill": [
    {
     "q": "RED — RADIOACTIVE, CHEMOTHERAPEUTIC MEDICAL ______",
     "a": [
      "WASTE"
     ],
     "sent": "RED — RADIOACTIVE, CHEMOTHERAPEUTIC MEDICAL WASTE",
     "why": "The caption under the red bag."
    }
   ],
   "essay": [
    {
     "q": "Name the six bag colours with the use written under each.",
     "model": "BLACK — HOUSEHOLD GARBAGE; RED — RADIOACTIVE, CHEMOTHERAPEUTIC MEDICAL WASTE; YELLOW — INFECTIOUS, PATHOLOGICAL WASTE; GREEN — RECYCLABLE WASTE; PURPLE — LABORATORY CYTOTOXIC WASTE; CLEAR — HIGH TEMPERATURE STERILIZATION OF LABORATORY SUPPLIES"
    }
   ]
  },
  "22": {
   "mcq": [
    {
     "q": "Sterilization is:",
     "opts": [
      "the complete elimination of all microorganisms, including spores",
      "the removal of dirt and organic matter only",
      "the elimination of vegetative bacteria only",
      "the use of detergent on surfaces"
     ],
     "a": 0,
     "why": "This is the complete elimination of all microorganisms, including spores, usually performed on critical items (those that enter sterile tissue)."
    }
   ],
   "fill": [
    {
     "q": "Reprocessing includes cleaning, disinfecting, and sterilizing reusable items to make them safe for patient ______.",
     "a": [
      "use"
     ],
     "sent": "Reprocessing includes cleaning, disinfecting, and sterilizing reusable items to make them safe for patient use.",
     "why": "The reprocessing sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does reprocessing include, and how does the slide define sterilization?",
     "model": "Reprocessing includes cleaning, disinfecting, and sterilizing reusable items to make them safe for patient use.; This is the complete elimination of all microorganisms, including spores, usually performed on critical items (those that enter sterile tissue)."
    }
   ]
  }
 },
 "3": {
  "2": {
   "mcq": [
    {
     "q": "Transmission-based precautions are:",
     "opts": [
      "the second tier of basic infection control, used in addition to standard precautions",
      "the first tier of infection control, used instead of standard precautions",
      "only for patients in the operating theatre",
      "the same as standard precautions"
     ],
     "a": 0,
     "why": "Transmission-based precautions are the second tier of basic infection control."
    }
   ],
   "fill": [
    {
     "q": "They are always used in addition to Standard Precautions, never ______ of them.",
     "a": [
      "instead"
     ],
     "sent": "They are always used in addition to Standard Precautions, never instead of them.",
     "why": "The sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define transmission-based precautions and state their relation to standard precautions.",
     "model": "Transmission-based precautions are the second tier of basic infection control. They are used for patients who are known or suspected to be infected or colonized with certain infectious agents that need additional control measures to prevent transmission.; They are always used in addition to Standard Precautions, never instead of them."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Which three types of transmission-based precautions does the slide name?",
     "opts": [
      "contact, droplet and airborne",
      "contact, airborne and sterile",
      "droplet, airborne and isolation",
      "contact, droplet and cohorting"
     ],
     "a": 0,
     "why": "Three types of transmission-based precautions have been developed: contact, droplet and airborne."
    }
   ],
   "fill": [
    {
     "q": "Some infections need a combination of precautions (e.g., chickenpox and disseminated zoster: airborne + ______).",
     "a": [
      "contact"
     ],
     "sent": "Some infections need a combination of precautions (e.g., chickenpox and disseminated zoster: airborne + contact).",
     "why": "The combination example on the slide."
    }
   ],
   "essay": [
    {
     "q": "Name the three types of transmission-based precautions and the combination the slide gives.",
     "model": "Three types of transmission-based precautions have been developed: contact, droplet and airborne.; Some infections need a combination of precautions (e.g., chickenpox and disseminated zoster: airborne + contact)."
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "For which organisms does the slide say soap-and-water hand hygiene is preferred?",
     "opts": [
      "C. difficile and norovirus",
      "VRE and MRSA",
      "Candida auris and ESBL",
      "scabies and conjunctivitis"
     ],
     "a": 0,
     "why": "Other examples: C. difficile and norovirus (soap-and-water hand hygiene preferred)"
    }
   ],
   "fill": [
    {
     "q": "Used for known or suspected infections that spread by direct or indirect contact with the patient or the patient's ______ (room surfaces, equipment and objects).",
     "a": [
      "environment"
     ],
     "sent": "Used for known or suspected infections that spread by direct or indirect contact with the patient or the patient's environment (room surfaces, equipment and objects).",
     "why": "The scope of contact precautions on the slide."
    }
   ],
   "essay": [
    {
     "q": "When are contact precautions used, and which examples does the slide give?",
     "model": "Used for known or suspected infections that spread by direct or indirect contact with the patient or the patient's environment (room surfaces, equipment and objects).; Multidrug-resistant organisms (MDROs), colonized or infected: VRE, MRSA, ESBL, CRE, Candida auris.; Other examples: C. difficile and norovirus (soap-and-water hand hygiene preferred), scabies, acute viral conjunctivitis."
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "If a single-patient room is not available under contact precautions, the slide says to:",
     "opts": [
      "cohort patients with the same organism in one room",
      "put the patient in the corridor",
      "move the patient to another ward",
      "keep the patient in a room with any other patient"
     ],
     "a": 0,
     "why": "If not available: cohorting (patients with the same organism share a room)."
    }
   ],
   "fill": [
    {
     "q": "If not available: ______ (patients with the same organism share a room).",
     "a": [
      "cohorting"
     ],
     "sent": "If not available: cohorting (patients with the same organism share a room).",
     "why": "The second line of the slide."
    }
   ],
   "essay": [
    {
     "q": "How are patients placed under contact precautions?",
     "model": "In a single-patient room if available.; If not available: cohorting (patients with the same organism share a room)."
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "When is PPE removed under contact precautions?",
     "opts": [
      "before exiting the room, then hand hygiene",
      "after exiting the room",
      "at the nurses' station",
      "at the end of the shift"
     ],
     "a": 0,
     "why": "Doffing (remove): before exiting the room, then hand hygiene"
    }
   ],
   "fill": [
    {
     "q": "Donning (put on): upon room ______",
     "a": [
      "entry"
     ],
     "sent": "Donning (put on): upon room entry",
     "why": "The donning line on the slide."
    }
   ],
   "essay": [
    {
     "q": "Which PPE is used under contact precautions, and when is it put on and removed?",
     "model": "Gown and gloves; for all interactions that may involve contact with the patient or the patient's environment; Donning (put on): upon room entry; Doffing (remove): before exiting the room, then hand hygiene"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "In the DON sequence, what comes first?",
     "opts": [
      "Clean hands",
      "Gown",
      "Gloves",
      "Exit"
     ],
     "a": 0,
     "why": "DON: 1 Clean hands, 2 Gown, 3 Gloves"
    }
   ],
   "fill": [
    {
     "q": "DOFF: Gloves, Gown, Clean hands, ______",
     "a": [
      "Exit"
     ],
     "sent": "DOFF: Gloves, Gown, Clean hands, Exit",
     "why": "The doffing sequence in the infographic."
    }
   ],
   "essay": [
    {
     "q": "List the DON and DOFF orders shown in the infographic.",
     "model": "DON: 1 Clean hands, 2 Gown, 3 Gloves; DOFF: 1 Gloves, 2 Gown, 3 Clean hands, Exit"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "If equipment must be shared between patients under contact precautions, what does the slide require?",
     "opts": [
      "clean and disinfect it before use on another patient",
      "wipe it with water only",
      "cover it with a sheet",
      "use it only at the end of the shift"
     ],
     "a": 0,
     "why": "If common use of equipment for multiple patients is unavoidable, clean and disinfect it before use on another patient."
    }
   ],
   "fill": [
    {
     "q": "Use disposable or dedicated patient-care equipment (e.g., blood pressure ______).",
     "a": [
      "cuffs"
     ],
     "sent": "Use disposable or dedicated patient-care equipment (e.g., blood pressure cuffs).",
     "why": "The example given on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide require for patient-care equipment under contact precautions?",
     "model": "Use disposable or dedicated patient-care equipment (e.g., blood pressure cuffs).; If common use of equipment for multiple patients is unavoidable, clean and disinfect it before use on another patient."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "What is done with the infected or colonized areas of the patient's body during transport?",
     "opts": [
      "cover or contain them",
      "leave them exposed for observation",
      "clean them with alcohol at the destination",
      "cover them only in the elevator"
     ],
     "a": 0,
     "why": "Cover or contain the infected or colonized areas of the patient's body."
    }
   ],
   "fill": [
    {
     "q": "Limit transport and movement to medically necessary purposes ______.",
     "a": [
      "only"
     ],
     "sent": "Limit transport and movement to medically necessary purposes only.",
     "why": "The first line of the slide."
    }
   ],
   "essay": [
    {
     "q": "State the transport rules under contact precautions.",
     "model": "Limit transport and movement to medically necessary purposes only.; Cover or contain the infected or colonized areas of the patient's body.; Remove and dispose of contaminated PPE and perform hand hygiene before leaving.; Don clean PPE to handle the patient at the destination."
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "For C. difficile, the disinfectant used must be:",
     "opts": [
      "sporicidal",
      "alcohol-based only",
      "a plain detergent",
      "used once a week"
     ],
     "a": 0,
     "why": "use a hospital-approved disinfectant (sporicidal for C. difficile)"
    }
   ],
   "fill": [
    {
     "q": "Prioritize cleaning and disinfection: at least ______, or before use by another patient in outpatient settings.",
     "a": [
      "daily"
     ],
     "sent": "Prioritize cleaning and disinfection: at least daily, or before use by another patient in outpatient settings.",
     "why": "The frequency given on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide require for cleaning the room under contact precautions?",
     "model": "Prioritize cleaning and disinfection: at least daily, or before use by another patient in outpatient settings.; Focus on frequently touched surfaces and equipment near the patient; use a hospital-approved disinfectant (sporicidal for C. difficile)."
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Airborne precautions are used for particles that:",
     "opts": [
      "stay suspended in the air and are inhaled, even far from the source",
      "travel only about 1-2 m before falling",
      "spread only by direct contact with the patient's skin",
      "are carried by flies and fomites"
     ],
     "a": 0,
     "why": "Prevent transmission of diseases spread by infectious respiratory particles that stay suspended in the air and are inhaled, even far from the source"
    }
   ],
   "fill": [
    {
     "q": "Examples: tuberculosis, measles, chickenpox and disseminated zoster, smallpox. ______",
     "a": [
      "COVID-19"
     ],
     "sent": "Examples: tuberculosis, measles, chickenpox and disseminated zoster, smallpox. COVID-19",
     "why": "The last example on the slide."
    }
   ],
   "essay": [
    {
     "q": "What do airborne precautions prevent, and which examples does the slide list?",
     "model": "Prevent transmission of diseases spread by infectious respiratory particles that stay suspended in the air and are inhaled, even far from the source (traditionally droplet nuclei < 5 µm; Examples: tuberculosis, measles, chickenpox and disseminated zoster, smallpox. COVID-19"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "Which room does the slide require for airborne precautions?",
     "opts": [
      "an airborne infection isolation room (AIIR) with negative air pressure",
      "any single room with the window open",
      "a room with positive air pressure",
      "the patient's room on the general ward"
     ],
     "a": 0,
     "why": "In an airborne infection isolation room (AIIR) with negative air pressure"
    }
   ],
   "fill": [
    {
     "q": "Limited resources: mask the patient in a private room with the door ______ until transfer to an AIIR facility or return home.",
     "a": [
      "closed"
     ],
     "sent": "Limited resources: mask the patient in a private room with the door closed until transfer to an AIIR facility or return home.",
     "why": "The limited-resources rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the placement rules for airborne precautions.",
     "model": "In an airborne infection isolation room (AIIR) with negative air pressure; mask the patient if they must leave the room.; Limited resources: mask the patient in a private room with the door closed until transfer to an AIIR facility or return home.; Restrict susceptible healthcare personnel from entering (measles, chickenpox, disseminated zoster, smallpox) if immune staff are available."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "In the negative pressure room, what happens to the air?",
     "opts": [
      "Air forced suction out from the room and filter passed (antivirus)",
      "Air is pushed out into the corridor unfiltered",
      "Air is recirculated without any filter",
      "Air does not move"
     ],
     "a": 0,
     "why": "Air forced suction out from the room and filter passed (antivirus)"
    }
   ],
   "fill": [
    {
     "q": "Air enters the patient's ______",
     "a": [
      "room"
     ],
     "sent": "Air enters the patient's room",
     "why": "The legend in both diagrams."
    }
   ],
   "essay": [
    {
     "q": "Describe the difference between the positive and the negative pressure rooms as the diagram shows it.",
     "model": "Positive Pressure Room: the air inside is push out, which is air contaminated with the virus from patient; Negative Pressure Room: Air forced suction out from the room and filter passed (antivirus)"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "Which respirator does the slide require for airborne precautions?",
     "opts": [
      "a fit-tested NIOSH-approved N95 (or higher / equivalent FFP2)",
      "a surgical mask",
      "a cloth mask",
      "no respirator if the door is closed"
     ],
     "a": 0,
     "why": "Wear a fit-tested NIOSH-approved N95 (or higher / equivalent FFP2) respirator before entering the patient's room."
    }
   ],
   "fill": [
    {
     "q": "Remove the respirator after leaving the room and closing the ______.",
     "a": [
      "door"
     ],
     "sent": "Remove the respirator after leaving the room and closing the door.",
     "why": "The removal rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the PPE rule for airborne precautions, including when the respirator is removed.",
     "model": "Wear a fit-tested NIOSH-approved N95 (or higher / equivalent FFP2) respirator before entering the patient's room.; Remove the respirator after leaving the room and closing the door.; Then perform hand hygiene."
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "After placing the respirator on your face, which step comes next?",
     "opts": [
      "Take the upper strap and put it behind your head towards the crown of your head",
      "Mould the nosepiece",
      "Perform a fit check",
      "Wash your hands again"
     ],
     "a": 0,
     "why": "Take the upper strap and put it behind your head towards the crown of your head"
    }
   ],
   "fill": [
    {
     "q": "Mould the nosepiece of the respirator over the bridge of your nose to obtain a tight ______",
     "a": [
      "seal"
     ],
     "sent": "Mould the nosepiece of the respirator over the bridge of your nose to obtain a tight seal",
     "why": "The caption of that step in the poster."
    }
   ],
   "essay": [
    {
     "q": "List the donning steps shown on the poster.",
     "model": "Wash your hands with soap and water or use an alcohol based hand rub; Hold the respirator in the palm of your hand with the straps facing the floor; Place the N95 respirator on your face covering your nose and mouth; Take the upper strap and put it behind your head towards the crown of your head; Pull the bottom strap up and over the top of your head and put it behind your head below your ears; Mould the nosepiece of the respirator over the bridge of your nose to obtain a tight seal; Perform a fit check (by blowing up air from your mouth and feeling it all around the mask with your fingers) to ensure there is a good seal against the skin"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "In the DON order, which item comes right after the N95?",
     "opts": [
      "Eyewear",
      "Gloves",
      "Gown",
      "Clean hands"
     ],
     "a": 0,
     "why": "DON: 1 Clean hands, 2 Gown, 3 N95, 4 Eyewear, 5 Gloves"
    }
   ],
   "fill": [
    {
     "q": "DOFF: Gloves, Eyewear, Gown, Close door, N95, Clean ______",
     "a": [
      "hands"
     ],
     "sent": "DOFF: Gloves, Eyewear, Gown, Close door, N95, Clean hands",
     "why": "The doffing sequence in the infographic."
    }
   ],
   "essay": [
    {
     "q": "List the DON and DOFF orders shown for airborne precautions.",
     "model": "DON: 1 Clean hands, 2 Gown, 3 N95, 4 Eyewear, 5 Gloves; DOFF: 1 Gloves, 2 Eyewear, 3 Gown, Close door, 4 N95, 5 Clean hands"
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "Do transport staff need a mask or respirator if the patient is masked and skin lesions are covered?",
     "opts": [
      "No",
      "Yes, an N95",
      "Yes, a surgical mask",
      "Only in the elevator"
     ],
     "a": 0,
     "why": "Transport staff need no mask or respirator if the patient is masked and skin lesions are covered."
    }
   ],
   "fill": [
    {
     "q": "Instruct the patient to wear a surgical mask and observe cough ______.",
     "a": [
      "etiquette"
     ],
     "sent": "Instruct the patient to wear a surgical mask and observe cough etiquette.",
     "why": "The second rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the transport rules for airborne precautions.",
     "model": "Limit transport and movement to medically necessary purposes.; Instruct the patient to wear a surgical mask and observe cough etiquette.; Plan transport to limit exposure of others (e.g., no waiting in reception areas, empty elevator).; Transport staff need no mask or respirator if the patient is masked and skin lesions are covered."
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "After an airborne-precautions patient leaves, the room should remain unoccupied for:",
     "opts": [
      "1 hour or less, depending on the air handling capacity of the facility",
      "10 minutes in all facilities",
      "24 hours in all facilities",
      "no time at all if the window is open"
     ],
     "a": 0,
     "why": "the room should remain unoccupied for enough time to allow for complete air exchange (1 hour or less, depending on the air handling capacity of the facility)."
    }
   ],
   "fill": [
    {
     "q": "Environmental services personnel should wear an ______ respirator on room entry.",
     "a": [
      "N95"
     ],
     "sent": "Environmental services personnel should wear an N95 respirator on room entry.",
     "why": "The second line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide require for cleaning a room under airborne precautions?",
     "model": "Routine cleaning of high-touch surfaces is standard.; Environmental services personnel should wear an N95 respirator on room entry.; After the patient has left, the room should remain unoccupied for enough time to allow for complete air exchange (1 hour or less, depending on the air handling capacity of the facility)."
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "Droplets in droplet precautions are particles that:",
     "opts": [
      "are larger than 5 µm and travel only short distances before falling",
      "are smaller than 5 µm and stay suspended in the air",
      "are carried only by fomites",
      "are produced only during surgery"
     ],
     "a": 0,
     "why": "Prevent transmission of diseases spread by large respiratory droplets (particles > 5 µm) that travel only short distances (about 1–2 m / 3–6 ft) before falling."
    }
   ],
   "fill": [
    {
     "q": "They are produced when the infected patient talks, coughs, or sneezes, and during some procedures (e.g., suctioning, ______).",
     "a": [
      "bronchoscopy"
     ],
     "sent": "They are produced when the infected patient talks, coughs, or sneezes, and during some procedures (e.g., suctioning, bronchoscopy).",
     "why": "The procedures named on the slide."
    }
   ],
   "essay": [
    {
     "q": "What do droplet precautions prevent, when are droplets produced, and which examples are listed?",
     "model": "Prevent transmission of diseases spread by large respiratory droplets (particles > 5 µm) that travel only short distances (about 1–2 m / 3–6 ft) before falling.; They are produced when the infected patient talks, coughs, or sneezes, and during some procedures (e.g., suctioning, bronchoscopy).; Examples: seasonal influenza, pertussis, mumps, rubella, adenovirus, rhinovirus, Neisseria meningitidis."
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "What is the minimum separation between beds under droplet precautions on the slide?",
     "opts": [
      "at least 1 m (3 ft)",
      "at least 50 cm",
      "at least 5 m",
      "no separation is required"
     ],
     "a": 0,
     "why": "Separate beds by at least 1 m (3 ft); many facilities use 2 m (6 ft)."
    }
   ],
   "fill": [
    {
     "q": "A single-patient room is preferred; if unavailable, patients with the same infection may share a ______.",
     "a": [
      "room"
     ],
     "sent": "A single-patient room is preferred; if unavailable, patients with the same infection may share a room.",
     "why": "The placement rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the placement rule and the bed separation for droplet precautions.",
     "model": "A single-patient room is preferred; if unavailable, patients with the same infection may share a room.; Separate beds by at least 1 m (3 ft); many facilities use 2 m (6 ft)."
    }
   ]
  },
  "21": {
   "mcq": [
    {
     "q": "What does the slide say to wear for aerosol-generating procedures under droplet precautions?",
     "opts": [
      "an N95",
      "a surgical mask only",
      "a face shield only",
      "no mask"
     ],
     "a": 0,
     "why": "For aerosol-generating procedures, wear an N95."
    }
   ],
   "fill": [
    {
     "q": "Wear a surgical mask when entering the room; also put a mask on the ______.",
     "a": [
      "patient"
     ],
     "sent": "Wear a surgical mask when entering the room; also put a mask on the patient.",
     "why": "The first line on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the PPE rules for droplet precautions.",
     "model": "Wear a surgical mask when entering the room; also put a mask on the patient.; Add eye protection, gloves and gown per Standard Precautions if splash risk.; For aerosol-generating procedures, wear an N95."
    }
   ]
  },
  "22": {
   "mcq": [
    {
     "q": "In the DON order for droplet precautions, which item comes third?",
     "opts": [
      "Mask",
      "Gown",
      "Eyewear",
      "Gloves"
     ],
     "a": 0,
     "why": "DON: 1 Clean hands, 2 Gown, 3 Mask, 4 Eyewear, 5 Gloves"
    }
   ],
   "fill": [
    {
     "q": "Mask on before entering • Mask off at the ______",
     "a": [
      "door"
     ],
     "sent": "Mask on before entering • Mask off at the door",
     "why": "The rule written under the infographic."
    }
   ],
   "essay": [
    {
     "q": "List the DON and DOFF orders shown for droplet precautions.",
     "model": "DON: 1 Clean hands, 2 Gown, 3 Mask, 4 Eyewear, 5 Gloves; DOFF: 1 Gloves, 2 Eyewear, 3 Gown, Exit, 4 Mask, 5 Clean hands"
    }
   ]
  },
  "23": {
   "mcq": [
    {
     "q": "During transport under droplet precautions, the patient should wear:",
     "opts": [
      "a surgical mask",
      "an N95 respirator",
      "a face shield",
      "no mask"
     ],
     "a": 0,
     "why": "The patient should wear a surgical mask during transport and follow respiratory hygiene and cough etiquette."
    }
   ],
   "fill": [
    {
     "q": "Limit the movement and transport of the patient to medically necessary ______.",
     "a": [
      "purposes"
     ],
     "sent": "Limit the movement and transport of the patient to medically necessary purposes.",
     "why": "The first sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the transport rule for droplet precautions.",
     "model": "Limit the movement and transport of the patient to medically necessary purposes. The patient should wear a surgical mask during transport and follow respiratory hygiene and cough etiquette."
    }
   ]
  },
  "24": {
   "mcq": [
    {
     "q": "What should environmental services personnel wear before entering the room under droplet precautions?",
     "opts": [
      "a surgical mask",
      "an N95 respirator",
      "a gown only",
      "nothing"
     ],
     "a": 0,
     "why": "Environmental services personnel should don a surgical mask before room entry."
    }
   ],
   "fill": [
    {
     "q": "Daily cleaning of high-touch and horizontal surfaces with a hospital-approved ______.",
     "a": [
      "disinfectant"
     ],
     "sent": "Daily cleaning of high-touch and horizontal surfaces with a hospital-approved disinfectant.",
     "why": "The first line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide require for cleaning a room under droplet precautions?",
     "model": "Daily cleaning of high-touch and horizontal surfaces with a hospital-approved disinfectant.; Environmental services personnel should don a surgical mask before room entry."
    }
   ]
  },
  "25": {
   "mcq": [
    {
     "q": "Which imaging option does the slide prefer for a patient on transmission-based precautions?",
     "opts": [
      "portable imaging in the patient's room",
      "imaging in the main department at peak time",
      "imaging in the waiting area",
      "postponing all imaging"
     ],
     "a": 0,
     "why": "Prefer portable imaging in the patient's room."
    }
   ],
   "fill": [
    {
     "q": "Contact: gown and gloves, disposable cover for the detector or cassette, then clean and disinfect the machine, table and ______.",
     "a": [
      "probes"
     ],
     "sent": "Contact: gown and gloves, disposable cover for the detector or cassette, then clean and disinfect the machine, table and probes.",
     "why": "The contact paragraph on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the radiology rules for a patient on transmission-based precautions, including what changes for contact, droplet and airborne.",
     "model": "Notify the radiology department before the patient arrives; keep the isolation sign in place.; Prefer portable imaging in the patient's room. If the patient must come, go straight in (no waiting area), ideally at the end of the list.; Contact: gown and gloves, disposable cover for the detector or cassette, then clean and disinfect the machine, table and probes.; Droplet: surgical mask for patient and staff. Airborne: masked patient, N95 for staff, room kept empty until the air has cleared.; Hand hygiene before and after every patient; remove PPE before leaving the room."
    }
   ]
  },
  "26": {
   "mcq": [
    {
     "q": "What does the slide say about eye-drop bottles?",
     "opts": [
      "never share eye-drop bottles",
      "they may be shared if wiped",
      "they may be shared between two patients",
      "they are not mentioned"
     ],
     "a": 0,
     "why": "adenoviral conjunctivitis spreads easily, so use gloves and hand hygiene, and never share eye-drop bottles."
    }
   ],
   "fill": [
    {
     "q": "Use single-use or disinfected tonometer tips, trial lenses and diagnostic contact lenses, per the manufacturer's ______.",
     "a": [
      "instructions"
     ],
     "sent": "Use single-use or disinfected tonometer tips, trial lenses and diagnostic contact lenses, per the manufacturer's instructions.",
     "why": "The third line on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the contact and droplet measures the slide gives for optometry.",
     "model": "Contact: adenoviral conjunctivitis spreads easily, so use gloves and hand hygiene, and never share eye-drop bottles.; Clean slit-lamp chin and forehead rests, handles and other touched surfaces between patients; use a breath shield.; Use single-use or disinfected tonometer tips, trial lenses and diagnostic contact lenses, per the manufacturer's instructions.; Droplet: patient with cough or fever wears a surgical mask, stays 1–2 m from others, and non-urgent exams are postponed.; See suspected infectious cases at the end of the session and clean the room afterwards."
    }
   ]
  },
  "27": {
   "mcq": [
    {
     "q": "Which WHO document does the slide cite?",
     "opts": [
      "Global technical consultation report on proposed terminology for pathogens that transmit through the air (April 2024)",
      "Guideline for Isolation Precautions (2007)",
      "Transmission-Based Precautions, Infection Control guidance for healthcare providers",
      "Hand Hygiene in Health Care"
     ],
     "a": 0,
     "why": "WHO. Global technical consultation report on proposed terminology for pathogens that transmit through the air (April 2024)."
    }
   ],
   "fill": [
    {
     "q": "CDC. Transmission-Based Precautions, Infection Control guidance for healthcare providers (page reviewed April ______).",
     "a": [
      "2024"
     ],
     "sent": "CDC. Transmission-Based Precautions, Infection Control guidance for healthcare providers (page reviewed April 2024).",
     "why": "The first source on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three sources on the slide.",
     "model": "CDC. Transmission-Based Precautions, Infection Control guidance for healthcare providers (page reviewed April 2024).; CDC/HICPAC. Guideline for Isolation Precautions: Preventing Transmission of Infectious Agents in Healthcare Settings (2007).; WHO. Global technical consultation report on proposed terminology for pathogens that transmit through the air (April 2024)."
    }
   ]
  }
 }
};
