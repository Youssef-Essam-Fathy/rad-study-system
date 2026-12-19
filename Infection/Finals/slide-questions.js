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
 },
 "4": {
  "2": {
   "mcq": [
    {
     "q": "Which of these is one of the MEDICAL WASTE TYPES in the image?",
     "opts": [
      "INFECTIOUS WASTE",
      "HOSPITAL LINEN",
      "STERILE SUPPLIES",
      "CLEANING EQUIPMENT"
     ],
     "a": 0,
     "why": "The image lists INFECTIOUS WASTE among the eight types."
    }
   ],
   "fill": [
    {
     "q": "GENERAL NON-HAZARDOUS ______",
     "a": [
      "WASTE"
     ],
     "sent": "GENERAL NON-HAZARDOUS WASTE",
     "why": "The last type written in the image."
    }
   ],
   "essay": [
    {
     "q": "List the eight types of medical waste shown in the image.",
     "model": "INFECTIOUS WASTE; HAZARDOUS WASTE; RADIOACTIVE WASTE; PHARMACEUTICAL WASTE; SHARPS WASTE; PATHOLOGICAL WASTE; CHEMOTHERAPEUTIC WASTE; GENERAL NON-HAZARDOUS WASTE"
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Which viruses does the slide list under VIRUSES?",
     "opts": [
      "HIV, Hepatitis B, Hepatitis A,C& Ocular infection",
      "Salmonella typhi and cholerae",
      "Malaria and Filariasis",
      "Pseudomonas and Clostridium Tetani"
     ],
     "a": 0,
     "why": "VIRUSES: HIV, Hepatitis B, Hepatitis A,C& Ocular infection"
    }
   ],
   "fill": [
    {
     "q": "BACTERIA: Salmonella typhi, cholerae, Clostridium Tetani, Pseudomonas,, skin and soft tissue ______",
     "a": [
      "infections"
     ],
     "sent": "BACTERIA: Salmonella typhi, cholerae, Clostridium Tetani, Pseudomonas,, skin and soft tissue infections",
     "why": "The bacterial list on the slide."
    }
   ],
   "essay": [
    {
     "q": "Name the parasites on the slide and how they are transmitted.",
     "model": "PARASITES: Malaria, Cutaneous leishmaniasis, Filariasis,; can be transmitted through Human excreta, blood and body fluids in poorly managed sewage system."
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "What is the half-life of technetium-99m on the slide?",
     "opts": [
      "6 hours",
      "13 hours",
      "14 days",
      "5730 years"
     ],
     "a": 0,
     "why": "technitium-99m – 6 hours"
    }
   ],
   "fill": [
    {
     "q": "Others have long half-lives (carbon-14 – ______ years)",
     "a": [
      "5730"
     ],
     "sent": "Others have long half-lives (carbon-14 – 5730 years)",
     "why": "The long half-life example on the slide."
    }
   ],
   "essay": [
    {
     "q": "How is radioactive waste produced, and which half-lives does the slide give?",
     "model": "in-vitro analysis of body tissue and fluid (PET using FDG); in-vivo organ imaging and tumor localization (PET/CT Fluorine-18); therapeutic practices (radiotherapy for tumor); technitium-99m – 6 hours; iodine-123 – 13 hours; phosphorus-32 – 14 days; carbon-14 – 5730 years"
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "What determines the health impacts of radioactive waste, according to the slide?",
     "opts": [
      "type and extent of exposure to ionizing radiation",
      "the colour of the container",
      "the number of staff on the shift",
      "the storage temperature only"
     ],
     "a": 0,
     "why": "Health impacts determined by type and extent of exposure to ionizing radiation"
    }
   ],
   "fill": [
    {
     "q": "Tissue destruction, hemorrhage, hair loss, diarrhea; ______ at high doses",
     "a": [
      "death"
     ],
     "sent": "Tissue destruction, hemorrhage, hair loss, diarrhea; death at high doses",
     "why": "The last effect on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the health effects of radioactive waste given on the slide.",
     "model": "Chromosomal damage; Headaches, dizziness, vomiting; Tissue destruction, hemorrhage, hair loss, diarrhea; death at high doses"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Where do most errors in the medical waste management system occur?",
     "opts": [
      "at the segregation point",
      "at the incinerator",
      "at the transport stage",
      "at the storage room"
     ],
     "a": 0,
     "why": "Most errors in the medical waste management system occur at the segregation point"
    }
   ],
   "fill": [
    {
     "q": "into color coded bags at the place where it is ______.",
     "a": [
      "generated"
     ],
     "sent": "into color coded bags at the place where it is generated.",
     "why": "The first line of the slide."
    }
   ],
   "essay": [
    {
     "q": "How and where should sorting be done, and who should do it?",
     "model": "into color coded bags at the place where it is generated.; should be at the point of origin by the individuals most knowledgeable about the waste's origin and its hazard potential; Most errors in the medical waste management system occur at the segregation point"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "Where are ordinary waste items that were not contaminated with body fluids discarded?",
     "opts": [
      "الكيس الأسود",
      "الكيس الأحمر",
      "صندوق الأمان",
      "أي كيس متاح"
     ],
     "a": 0,
     "why": "١- المخلفات العادية ... ويتم إلقاء ذلك النوع من المخلفات في ← الكيس الأسود"
    }
   ],
   "fill": [
    {
     "q": "المخلفات المعدية: المواد التي تلوثت أو تشبعت بسوائل الجسم ... ويتم إلقاء ذلك النوع من المخلفات في ← الكيس ______",
     "a": [
      "الأحمر"
     ],
     "sent": "المخلفات المعدية: المواد التي تلوثت أو تشبعت بسوائل الجسم ... ويتم إلقاء ذلك النوع من المخلفات في ← الكيس الأحمر",
     "why": "The second stream in the poster."
    }
   ],
   "essay": [
    {
     "q": "Name the three streams in the poster and the container written for each.",
     "model": "١- المخلفات العادية ← الكيس الأسود; ٢- المخلفات المعدية ← الكيس الأحمر; ٣- المخلفات الحادة ← صندوق الأمان"
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "Separation of radioactive waste is based on:",
     "opts": [
      "Half-life, Activity and radionuclide content, Physical and chemical form",
      "the colour of the bag only",
      "the weight of the container",
      "the department that produced it"
     ],
     "a": 0,
     "why": "based on : Half-life; Activity and radionuclide content; Physical and chemical form"
    }
   ],
   "fill": [
    {
     "q": "Activity and radionuclide ______",
     "a": [
      "content"
     ],
     "sent": "Activity and radionuclide content",
     "why": "The second basis on the slide."
    }
   ],
   "essay": [
    {
     "q": "On what three bases is radioactive waste separated?",
     "model": "Half-life; Activity and radionuclide content; Physical and chemical form"
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "What must every radioactive waste label show?",
     "opts": [
      "Isotope, activity, date stored, initials and dose rate",
      "The patient's name and file number",
      "The ward and bed number",
      "Only the department name"
     ],
     "a": 0,
     "why": "On every label: Radiation symbol; Isotope, activity, date stored, initials and dose rate"
    }
   ],
   "fill": [
    {
     "q": "Short-lived waste never mixed with long-lived ______",
     "a": [
      "waste"
     ],
     "sent": "Short-lived waste never mixed with long-lived waste",
     "why": "The separation rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the container and labelling rules on the slide.",
     "model": "On every label: Radiation symbol; Isotope, activity, date stored, initials and dose rate; Visible trefoil on container and bag; Separate by half-life: Short-lived waste never mixed with long-lived waste; Lids and seals: Closed containers; no loose waste"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "Against which diseases should handling staff be vaccinated?",
     "opts": [
      "HBV and tetanus",
      "influenza and measles",
      "rabies and polio",
      "typhoid and cholera"
     ],
     "a": 0,
     "why": "Staff involved in handling should be vaccinated against HBV& tetanus."
    }
   ],
   "fill": [
    {
     "q": "containers should be discarded when they are 2/3 full or at least once per day; sealed, lifted by the ______.",
     "a": [
      "top"
     ],
     "sent": "containers should be discarded when they are 2/3 full or at least once per day; sealed, lifted by the top.",
     "why": "The last rule on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the handling rules on the slide.",
     "model": "is collecting and transporting waste within the facility.; Staff involved in handling should be vaccinated against HBV& tetanus.; Housekeepers should wear heavy utility gloves and eye protection during cleaning of the containers.; Plastic bags Should be impervious, tear resistant; Sharps containers should be puncture-resistant, leak proof on the sides and bottom, and closable.; containers should be discarded when they are 2/3 full or at least once per day; sealed, lifted by the top."
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "How many types of transport does the slide describe?",
     "opts": [
      "three",
      "two",
      "four",
      "one"
     ],
     "a": 0,
     "why": "three types"
    }
   ],
   "fill": [
    {
     "q": "Transportation should be done in sealed container/sanitation supervisor should ensure for ______.",
     "a": [
      "leakage"
     ],
     "sent": "Transportation should be done in sealed container/sanitation supervisor should ensure for leakage.",
     "why": "The last line on the slide."
    }
   ],
   "essay": [
    {
     "q": "Name the three types of medical waste transport.",
     "model": "Collection from the immediate generating area and transport to the temporary storage area on the generating unit.; Transport from the temporary storage area on the generating unit to the long term central collection and storage area.; Transport from the facility to a treatment or disposal site."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "For how long may waste be stored in the generation area?",
     "opts": [
      "not more than 48 hours",
      "not more than 7 days",
      "not more than 2 hours",
      "there is no limit"
     ],
     "a": 0,
     "why": "Waste should not be stored in the generation area for more than a period of 48 hours"
    }
   ],
   "fill": [
    {
     "q": "Interim storage is storing waste within the facility until it can be transported for final ______.",
     "a": [
      "disposal"
     ],
     "sent": "Interim storage is storing waste within the facility until it can be transported for final disposal.",
     "why": "The definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define interim storage and state the time limit on the slide.",
     "model": "Interim storage is storing waste within the facility until it can be transported for final disposal.; Waste should not be stored in the generation area for more than a period of 48 hours"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "Which of these must be inside the storage room?",
     "opts": [
      "Separate bins by isotope and half-life",
      "A waiting area for patients",
      "A hand-washing sink only",
      "An office desk"
     ],
     "a": 0,
     "why": "Inside the room: Separate bins by isotope and half-life"
    }
   ],
   "fill": [
    {
     "q": "Spill tray under liquid ______",
     "a": [
      "waste"
     ],
     "sent": "Spill tray under liquid waste",
     "why": "One of the items inside the room."
    }
   ],
   "essay": [
    {
     "q": "List the room requirements and the in-room requirements for the waste storage room.",
     "model": "The room: Locked, restricted access; Radiation trefoil sign on door; Shielded walls and floor as required; Ventilated and fire-resistant; Inside the room: Shielded, labeled containers; Separate bins by isotope and half-life; Spill tray under liquid waste; Survey meter kept nearby"
    }
   ]
  },
  "15": {
   "mcq": [
    {
     "q": "How many treatment technologies does the slide list?",
     "opts": [
      "six",
      "three",
      "four",
      "eight"
     ],
     "a": 0,
     "why": "Treatment technologies: 1.Incineration 2.Chemical Disinfection 3.Wet and dry thermal treatment 4.Microwave irradiation 5.Land disposal 6. Decay in Storage"
    }
   ],
   "fill": [
    {
     "q": "General waste should be dumped at municipal dumping ______.",
     "a": [
      "site"
     ],
     "sent": "General waste should be dumped at municipal dumping site.",
     "why": "The first line on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the six treatment technologies on the slide.",
     "model": "Incineration; Chemical Disinfection; Wet and dry thermal treatment; Microwave irradiation; Land disposal; Decay in Storage"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "Incineration is typically used for which waste?",
     "opts": [
      "pathological and pharmaceutical waste",
      "radioactive waste",
      "general household waste only",
      "liquid chemical waste only"
     ],
     "a": 0,
     "why": "Incineration is a common method of commercial disposal typically used for pathological and pharmaceutical waste."
    }
   ],
   "fill": [
    {
     "q": "a high-temperature process that reduces organic and combustible waste to inorganic, ______ matter",
     "a": [
      "incombustible"
     ],
     "sent": "a high-temperature process that reduces organic and combustible waste to inorganic, incombustible matter",
     "why": "The description on the slide."
    }
   ],
   "essay": [
    {
     "q": "What is incineration, what is it used for, and what does it achieve?",
     "model": "Incineration is a common method of commercial disposal typically used for pathological and pharmaceutical waste.; a high-temperature process that reduces organic and combustible waste to inorganic, incombustible matter and results in a very significant reduction of waste volume and weight"
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "Chemical disinfection processes are most appropriate for:",
     "opts": [
      "liquid wastes",
      "pathological waste only",
      "radioactive waste",
      "sharps only"
     ],
     "a": 0,
     "why": "Chemical disinfection processes are most appropriate for liquid wastes, although they can still be used to treat solid wastes."
    }
   ],
   "fill": [
    {
     "q": "This process involves the use of chemical agents for disinfection, such as ______",
     "a": [
      "chlorine"
     ],
     "sent": "This process involves the use of chemical agents for disinfection, such as chlorine",
     "why": "The example given on the slide."
    }
   ],
   "essay": [
    {
     "q": "Describe chemical disinfection as the slide states it.",
     "model": "This process involves the use of chemical agents for disinfection, such as chlorine,; Chemical disinfection processes are most appropriate for liquid wastes, although they can still be used to treat solid wastes."
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "What percentage of regulated medical wastes is suitable for autoclaving?",
     "opts": [
      "90%",
      "50%",
      "10%",
      "100%"
     ],
     "a": 0,
     "why": "90% of regulated medical wastes are suitable for autoclaving."
    }
   ],
   "fill": [
    {
     "q": "Autoclaves are not suitable,, for pathological, cytotoxic, or other toxic ______ wastes.",
     "a": [
      "chemical"
     ],
     "sent": "Autoclaves are not suitable,, for pathological, cytotoxic, or other toxic chemical wastes.",
     "why": "The exclusion on the slide."
    }
   ],
   "essay": [
    {
     "q": "How does an autoclave work, and which wastes are not suitable for it?",
     "model": "In this method, wastes are sterilized or disinfected prior to disposal in a landfill.; Bags of waste are placed in a chamber and steam is introduced for a determined period of time at a specified pressure and temperature. This assures the destruction of microorganisms.; 90% of regulated medical wastes are suitable for autoclaving.; Autoclaves are not suitable,, for pathological, cytotoxic, or other toxic chemical wastes."
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "Land disposal must be done:",
     "opts": [
      "without creating hazards to public health or safety",
      "only at night",
      "only for liquid waste",
      "after incineration only"
     ],
     "a": 0,
     "why": "method of disposing of solid waste on land without creating hazards to public health or safety,"
    }
   ],
   "fill": [
    {
     "q": "method of disposing of solid waste on land without creating hazards to public health or ______",
     "a": [
      "safety"
     ],
     "sent": "method of disposing of solid waste on land without creating hazards to public health or safety",
     "why": "The definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define land disposal as the slide states it.",
     "model": "method of disposing of solid waste on land without creating hazards to public health or safety,"
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "For how long is radioactive waste stored in decay in storage?",
     "opts": [
      "at least 10 times the half-life of the longest lived radionuclide in the waste",
      "48 hours",
      "one half-life of the shortest lived radionuclide",
      "one year exactly"
     ],
     "a": 0,
     "why": "Store the waste for at least 10 times the half-life of the longest lived radionuclide in the waste"
    }
   ],
   "fill": [
    {
     "q": "Conduct a radiation survey to confirm that radioactivity is below the ______ level",
     "a": [
      "clearance"
     ],
     "sent": "Conduct a radiation survey to confirm that radioactivity is below the clearance level",
     "why": "The second step on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the steps of decay in storage.",
     "model": "Store the waste for at least 10 times the half-life of the longest lived radionuclide in the waste; Conduct a radiation survey to confirm that radioactivity is below the clearance level; Disinfect mixed radioactive infectious waste before discarding with regular waste; Long-term storage at an authorized radioactive waste disposal facility"
    }
   ]
  },
  "22": {
   "mcq": [
    {
     "q": "Disinfection minimizes the number of microorganisms except:",
     "opts": [
      "bacterial spores",
      "viruses",
      "fungi",
      "all bacteria"
     ],
     "a": 0,
     "why": "Disinfection: Process by which we can minimize the number of microorganisms except bacterial spores."
    }
   ],
   "fill": [
    {
     "q": "Antiseptic: Chemical substance can be used to disinfect (animate) ______.",
     "a": [
      "surface"
     ],
     "sent": "Antiseptic: Chemical substance can be used to disinfect (animate) surface.",
     "why": "The antiseptic definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define disinfectant and antiseptic as the slide does, and state the difference.",
     "model": "Disinfectant: chemical substance to be used to disinfect (Inanimate) surface.; Antiseptic: Chemical substance can be used to disinfect (animate) surface."
    }
   ]
  },
  "24": {
   "mcq": [
    {
     "q": "Which organisms are targeted by high-level disinfection?",
     "opts": [
      "Mycobacterium tuberculosis, all fungi& Hepatitis B virus",
      "Staphylococcus aureus and Escherichia coli only",
      "Streptococcus and Hepatitis A only",
      "Bacterial spores only"
     ],
     "a": 0,
     "why": "Organisms Targeted: Includes Mycobacterium tuberculosis, all fungi& Hepatitis B virus"
    }
   ],
   "fill": [
    {
     "q": "Disinfectant Examples: Glutaraldehyde, Hydrogen peroxide, ______ acid",
     "a": [
      "Peracetic"
     ],
     "sent": "Disinfectant Examples: Glutaraldehyde, Hydrogen peroxide, Peracetic acid",
     "why": "The examples on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the effectiveness, the organisms targeted and the disinfectant examples for high-level disinfection.",
     "model": "Kills most microorganisms, including bacteria, viruses, fungi, and spores, but not necessarily all spores (some highly resistant spores may survive).; Includes Mycobacterium tuberculosis, all fungi& Hepatitis B virus; Glutaraldehyde; Hydrogen peroxide; Peracetic acid"
    }
   ]
  },
  "25": {
   "mcq": [
    {
     "q": "Which concentration of alcohol does the slide give for intermediate disinfection?",
     "opts": [
      "Alcohol (70%-90%)",
      "Alcohol 10%",
      "Alcohol 50%",
      "Alcohol 100%"
     ],
     "a": 0,
     "why": "Alcohol (70%-90%)"
    }
   ],
   "fill": [
    {
     "q": "Kills most bacteria, viruses, and fungi, but not bacterial ______",
     "a": [
      "spores"
     ],
     "sent": "Kills most bacteria, viruses, and fungi, but not bacterial spores",
     "why": "The effectiveness line on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the organisms targeted and the disinfectant examples for intermediate disinfection.",
     "model": "Includes Staphylococcus aureus, Escherichia coli,HCV, influenza virus and fungi.; Alcohol (70%-90%); Iodophors ex betadine"
    }
   ]
  },
  "26": {
   "mcq": [
    {
     "q": "Which organisms are NOT killed by low-level disinfection, according to the slide?",
     "opts": [
      "resistant organisms like Mycobacterium tuberculosis or bacterial spores",
      "Streptococcus and Staphylococcus aureus",
      "Hepatitis A and HIV",
      "some fungi"
     ],
     "a": 0,
     "why": "Kills most bacteria and some viruses, but not resistant organisms like Mycobacterium tuberculosis or bacterial spores."
    }
   ],
   "fill": [
    {
     "q": "Quaternary ammonium compounds(Sterillium ,cavicid) ; Phenolic compounds (phenic,dettol) ; Soap and ______",
     "a": [
      "water"
     ],
     "sent": "Quaternary ammonium compounds(Sterillium ,cavicid) ; Phenolic compounds (phenic,dettol) ; Soap and water",
     "why": "The examples on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the organisms targeted and the disinfectant examples for low-level disinfection.",
     "model": "Includes Streptococcus, Staphylococcus aureus, Hepatitis A, some fungi and ,HIV; Quaternary ammonium compounds(Sterillium ,cavicid); Phenolic compounds (phenic,dettol); Soap and water"
    }
   ]
  },
  "27": {
   "mcq": [
    {
     "q": "Which group sits at the top of the chart, most resistant to disinfectant?",
     "opts": [
      "Bacterial spores (e.g. Bacillus subtilis, Clostridium difficile)",
      "Lipid, enveloped viruses",
      "Vegetative bacteria",
      "Fungi"
     ],
     "a": 0,
     "why": "Bacterial spores (e.g. Bacillus subtilis, Clostridium difficile) sits at the top under More resistant to disinfectant."
    }
   ],
   "fill": [
    {
     "q": "Lipid, enveloped viruses (e.g. SARS-CoV-2, Influenza virus ______)",
     "a": [
      "A"
     ],
     "sent": "Lipid, enveloped viruses (e.g. SARS-CoV-2, Influenza virus A)",
     "why": "The bottom row of the chart."
    }
   ],
   "essay": [
    {
     "q": "List the groups in the chart from most resistant to least, with one example each.",
     "model": "Bacterial spores (e.g. Bacillus subtilis, Clostridium difficile); Mycobacteria (e.g. Mycobacterium tuberculosis); Small non-lipid, non-enveloped viruses (e.g. Norovirus, Rhinovirus, HPV); Fungi (e.g. Cryptococcus neoformans); Vegetative bacteria (e.g. Staphylococcus aureus, Escherichia coli); Lipid, enveloped viruses (e.g. SARS-CoV-2, Influenza virus A)"
    }
   ]
  },
  "29": {
   "mcq": [
    {
     "q": "An item that touches sterile tissue or the bloodstream requires:",
     "opts": [
      "Sterilization",
      "High-level disinfection",
      "Low-level disinfection",
      "Soap and water only"
     ],
     "a": 0,
     "why": "Critical: Touches Sterile tissue / bloodstream — Requires Sterilization"
    }
   ],
   "fill": [
    {
     "q": "Non-critical: Touches Intact skin only — Requires Low / intermediate-level ______",
     "a": [
      "disinfection"
     ],
     "sent": "Non-critical: Touches Intact skin only — Requires Low / intermediate-level disinfection",
     "why": "The non-critical column on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the Spaulding classification: what each class touches and the level each requires.",
     "model": "Critical — Touches Sterile tissue / bloodstream — Requires Sterilization; Semi-critical — Touches Mucous membranes, non-intact skin — Requires High-level disinfection; Non-critical — Touches Intact skin only — Requires Low / intermediate-level"
    }
   ]
  },
  "30": {
   "mcq": [
    {
     "q": "What level do angiography catheters and guidewires require?",
     "opts": [
      "Sterilization (or sterile single-use)",
      "High-level disinfection",
      "Low-level disinfection",
      "Soap and water"
     ],
     "a": 0,
     "why": "Angiography catheters, guidewires — Sterilization (or sterile single-use)"
    }
   ],
   "fill": [
    {
     "q": "Biopsy needles under CT / ______",
     "a": [
      "US"
     ],
     "sent": "Biopsy needles under CT / US",
     "why": "The first example on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the critical radiology items on the slide and the level they require.",
     "model": "Biopsy needles under CT / US; Angiography catheters, guidewires; Interventional radiology instruments; Drainage catheters; Contrast syringes and tubing to the patient — Sterilization (or sterile single-use)"
    }
   ]
  },
  "31": {
   "mcq": [
    {
     "q": "Does a probe cover change the class of the probe, according to the slide?",
     "opts": [
      "No, a probe cover does not change the class",
      "Yes, it makes it non-critical",
      "Yes, it removes the need for disinfection",
      "Only for transrectal probes"
     ],
     "a": 0,
     "why": "A probe cover does not change the class. Covers can leak: disinfect after every patient."
    }
   ],
   "fill": [
    {
     "q": "US probe used on an open ______",
     "a": [
      "wound"
     ],
     "sent": "US probe used on an open wound",
     "why": "The last semi-critical example on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the semi-critical radiology items and the level they require, plus the note about probe covers.",
     "model": "Transvaginal / transrectal US probe; HSG cannula and instruments; Rectal tip in barium enema; US probe used on an open wound — High-level disinfection (minimum); A probe cover does not change the class. Covers can leak: disinfect after every patient."
    }
   ]
  },
  "32": {
   "mcq": [
    {
     "q": "What level do non-critical items such as the CT gantry and examination table require?",
     "opts": [
      "Low or intermediate-level disinfection",
      "Sterilization",
      "High-level disinfection",
      "No cleaning at all"
     ],
     "a": 0,
     "why": "Non-critical items — Required level: Low or intermediate-level disinfection"
    }
   ],
   "fill": [
    {
     "q": "High-touch surfaces spread infection via ______.",
     "a": [
      "hands"
     ],
     "sent": "High-touch surfaces spread infection via hands.",
     "why": "The note on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the non-critical radiology items and what the slide says about a blood spill.",
     "model": "Abdominal US probe on intact skin; Examination table, CT gantry; MRI coils, lead aprons, cassettes; Control panels, injector surface — Low or intermediate-level disinfection; Blood spill: raise to intermediate level."
    }
   ]
  }
 },
 "5": {
  "2": {
   "mcq": [
    {
     "q": "A needle stick injury is:",
     "opts": [
      "penetration of the skin by needle or other sharp object that has been in contact with blood, tissue or other body fluids",
      "any cut on the hand during work",
      "a fall in the radiology room",
      "contact of intact skin with a patient"
     ],
     "a": 0,
     "why": "penetration of the skin by needle or other sharp object that has been in contact with blood, tissue or other body fluids."
    }
   ],
   "fill": [
    {
     "q": "penetration of the skin by needle or other sharp object that has been in contact with blood, tissue or other body ______.",
     "a": [
      "fluids"
     ],
     "sent": "penetration of the skin by needle or other sharp object that has been in contact with blood, tissue or other body fluids.",
     "why": "The definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define needle stick injury as the slide states it.",
     "model": "penetration of the skin by needle or other sharp object that has been in contact with blood, tissue or other body fluids."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Which pathogens does the slide name as bloodborne pathogens?",
     "opts": [
      "hepatitis B (HBV), hepatitis C (HCV) and human immunodeficiency virus (HIV)",
      "influenza, measles and chickenpox",
      "salmonella, shigella and cholera",
      "tuberculosis and Legionella"
     ],
     "a": 0,
     "why": "These pathogens include, but are not limited to, hepatitis B (HBV), hepatitis C (HCV) and human immunodeficiency virus (HIV)"
    }
   ],
   "fill": [
    {
     "q": "In addition to needle stick injuries, transmission of these viruses can also occur as a result of contamination of the mucous membranes, such as those of the eyes, with blood or body ______",
     "a": [
      "fluids"
     ],
     "sent": "In addition to needle stick injuries, transmission of these viruses can also occur as a result of contamination of the mucous membranes, such as those of the eyes, with blood or body fluids",
     "why": "The last bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define bloodborne pathogens, name the three on the slide, and state the other route of transmission it mentions.",
     "model": "are infectious microorganisms in human blood that can cause disease in humans.; hepatitis B (HBV), hepatitis C (HCV) and human immunodeficiency virus (HIV); contamination of the mucous membranes, such as those of the eyes, with blood or body fluids"
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Post exposure prophylaxis is:",
     "opts": [
      "any preventive medical treatment started after exposure to a pathogen in order to prevent the infection from occurring",
      "treatment given before any exposure",
      "treatment of an established infection",
      "a vaccine given in childhood"
     ],
     "a": 0,
     "why": "is any preventive medical treatment started after exposure to a pathogen in order to prevent the infection from occurring."
    }
   ],
   "fill": [
    {
     "q": "Post exposure prophylaxis (PEP): is any preventive medical treatment started after exposure to a pathogen in order to prevent the infection from ______.",
     "a": [
      "occurring"
     ],
     "sent": "Post exposure prophylaxis (PEP): is any preventive medical treatment started after exposure to a pathogen in order to prevent the infection from occurring.",
     "why": "The definition on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define post exposure prophylaxis as the slide states it.",
     "model": "is any preventive medical treatment started after exposure to a pathogen in order to prevent the infection from occurring."
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Which three infections are listed under MAINLY in the image?",
     "opts": [
      "Hepatitis B, Hepatitis C, HIV",
      "Malaria, Herpes, Syphilis",
      "Tuberculosis, Brucellosis, Gonorrhea",
      "Rocky mountain fever, Blast mycosis, Mycoplasmosis"
     ],
     "a": 0,
     "why": "MAINLY: Hepatitis B, Hepatitis C, HIV"
    }
   ],
   "fill": [
    {
     "q": "others: Rocky mountain fever, Syphilis, Mycobacteriosis, Gonorrhea, Mycoplasmosis, toxoplasmosis, Tuberculosis, Blast mycosis, Cryptococcus's, Malaria, Herpes, ______",
     "a": [
      "Brucellosis"
     ],
     "sent": "others: Rocky mountain fever, Syphilis, Mycobacteriosis, Gonorrhea, Mycoplasmosis, toxoplasmosis, Tuberculosis, Blast mycosis, Cryptococcus's, Malaria, Herpes, Brucellosis",
     "why": "The last item in the others list in the image."
    }
   ],
   "essay": [
    {
     "q": "List the infections in the MAINLY group and three from the others group.",
     "model": "MAINLY: Hepatitis B, Hepatitis C, HIV; others: Rocky mountain fever, Syphilis, Mycobacteriosis, Gonorrhea, Mycoplasmosis, toxoplasmosis, Tuberculosis, Blast mycosis, Cryptococcus's, Malaria, Herpes, Brucellosis"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "Which psychological effects does the slide list?",
     "opts": [
      "Health anxiety, trauma-related emotions and depression",
      "Only depression",
      "Only anxiety about radiation",
      "No psychological effect is mentioned"
     ],
     "a": 0,
     "why": "Health anxiety( about disclosure or transmission to a sexual partner) trauma-related emotions and depression"
    }
   ],
   "fill": [
    {
     "q": "Health effect:HBV,HCV,______",
     "a": [
      "HIV"
     ],
     "sent": "Health effect:HBV,HCV,HIV",
     "why": "The health effect line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What health and psychological effects of needle stick injury does the slide give?",
     "model": "Health effect:HBV,HCV,HIV; Psychological effect Health anxiety( about disclosure or transmission to a sexual partner) trauma-related emotions and depression"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "How many ways of needle stick injury does the slide list?",
     "opts": [
      "five",
      "three",
      "four",
      "six"
     ],
     "a": 0,
     "why": "The slide lists 1. Recapping needles 2. Disposing off needles 3. Administering injection 4. Drawing out blood 5. Handling trash and dirty items"
    }
   ],
   "fill": [
    {
     "q": "5. Handling trash and dirty ______",
     "a": [
      "items"
     ],
     "sent": "5. Handling trash and dirty items",
     "why": "The fifth route on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the five ways needle stick injury occurs, according to the slide.",
     "model": "Recapping needles; Disposing off needles; Administering injection; Drawing out blood; Handling trash and dirty items"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "Which injury tends to be larger, according to the slide?",
     "opts": [
      "scalpel injuries",
      "needle stick injuries",
      "both are the same",
      "neither is significant"
     ],
     "a": 0,
     "why": "scalpel injuries tend to be larger than a needle stick"
    }
   ],
   "fill": [
    {
     "q": "During surgery, a surgical needle or other sharp instrument may inadvertently penetrate the ______ and skin of operating room personnel.",
     "a": [
      "glove"
     ],
     "sent": "During surgery, a surgical needle or other sharp instrument may inadvertently penetrate the glove and skin of operating room personnel.",
     "why": "The first sentence on the slide."
    }
   ],
   "essay": [
    {
     "q": "How does a sharp injury happen during surgery, and how does it compare with a needle stick?",
     "model": "During surgery, a surgical needle or other sharp instrument may inadvertently penetrate the glove and skin of operating room personnel.; scalpel injuries tend to be larger than a needle stick"
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "Which practice is named as harmful to healthcare workers on this slide?",
     "opts": [
      "Recapping contaminated or used needles",
      "Wearing gloves",
      "Using a sharps container",
      "Hand hygiene"
     ],
     "a": 0,
     "why": "Practices that can harm healthcare workers — Recapping contaminated or used needles"
    }
   ],
   "fill": [
    {
     "q": "Do not RE-CAP the ______!",
     "a": [
      "needle"
     ],
     "sent": "Do not RE-CAP the needle!",
     "why": "The poster text in the image."
    }
   ],
   "essay": [
    {
     "q": "What practice does the slide warn against, and what does the poster say?",
     "model": "Recapping contaminated or used needles; Do not RE-CAP the needle!"
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "What percentage of needle stick injuries occur while recapping with the two handed method?",
     "opts": [
      "25–30%",
      "5%",
      "50%",
      "more than 60%"
     ],
     "a": 0,
     "why": "25–30% NSI occur while recapping the needle with two handed method"
    }
   ],
   "fill": [
    {
     "q": "Extremely dangerous to hold a needle in one hand and attempt to cover it with a small cap held in the other ______",
     "a": [
      "hand"
     ],
     "sent": "Extremely dangerous to hold a needle in one hand and attempt to cover it with a small cap held in the other hand",
     "why": "The last bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide say about recapping as a cause of needle stick injury?",
     "model": "Most common cause; 25–30% NSI occur while recapping the needle with two handed method; Extremely dangerous to hold a needle in one hand and attempt to cover it with a small cap held in the other hand"
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "Which practice does the slide warn about?",
     "opts": [
      "Placing needles on a surface or carrying them any distance prior to disposal",
      "Disposing of needles immediately in a sharps container",
      "Using forceps to handle needles",
      "Wearing gloves while handling sharps"
     ],
     "a": 0,
     "why": "Placing needles on a surface or carrying them any distance prior to disposal"
    }
   ],
   "fill": [
    {
     "q": "Placing needles on a surface or carrying them any distance prior to ______",
     "a": [
      "disposal"
     ],
     "sent": "Placing needles on a surface or carrying them any distance prior to disposal",
     "why": "The bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "Which practice that can harm healthcare workers does this slide describe?",
     "model": "Placing needles on a surface or carrying them any distance prior to disposal"
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "Which virus carries the highest average risk of infection after a needle-stick from an infected source, according to the slide?",
     "opts": [
      "HBV",
      "HCV",
      "HIV",
      "all are equal"
     ],
     "a": 0,
     "why": "HBV is printed at approximately 30%, against HCV approximately 3% and HIV approximately 0.3%"
    }
   ],
   "fill": [
    {
     "q": "HCV: )7%–0( ______≈",
     "a": [
      "3%"
     ],
     "sent": "HCV: )7%–0( 3%≈",
     "why": "The HCV line on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the average risk of infection after a needle-stick for HBV, HCV and HIV as the slide prints them.",
     "model": "HBV: )62%–23( 30%≈ ; HCV: )7%–0( 3%≈ ; HIV: )0.09%≈ enarbmem suocum(0.3% ≈"
    }
   ]
  },
  "14": {
   "mcq": [
    {
     "q": "How many injections are given every year around the world, according to the slide?",
     "opts": [
      "16 billion",
      "550 million",
      "16 million",
      "8 billion"
     ],
     "a": 0,
     "why": "16 billion injections/every year around the world."
    }
   ],
   "fill": [
    {
     "q": "Egypt: • 550 million injections every year • >______% of these injections are considered unsafe",
     "a": [
      "8"
     ],
     "sent": "Egypt: • 550 million injections every year • >8% of these injections are considered unsafe",
     "why": "The Egypt bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide say about injections in Egypt and about HCV in the 15–59 age group?",
     "model": "550 million injections every year; >8% of these injections are considered unsafe; HCV (15–59 y): ~10% → 0.28% (2025)"
    }
   ]
  },
  "16": {
   "mcq": [
    {
     "q": "A safe injection, phlebotomy, lancet procedure or intravenous device insertion is a process that:",
     "opts": [
      "does not harm the recipient, does not expose the provider to any avoidable risk, and does not result in any waste that is dangerous for other people",
      "harms the recipient only slightly",
      "exposes the provider to a small unavoidable risk",
      "produces waste that is safe for the environment"
     ],
     "a": 0,
     "why": "The three bullets under the definition."
    }
   ],
   "fill": [
    {
     "q": "• does not expose the provider to any avoidable ______;",
     "a": [
      "risk"
     ],
     "sent": "• does not expose the provider to any avoidable risk;",
     "why": "The second bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "Define a safe injection and list the three things such a process does.",
     "model": "A safe injection, phlebotomy (drawing blood), lancet procedure or intravenous device insertion; does not harm the recipient; does not expose the provider to any avoidable risk; does not result in any waste that is dangerous for other people (environment)"
    }
   ]
  },
  "17": {
   "mcq": [
    {
     "q": "If recapping is necessary, what does the slide say to use?",
     "opts": [
      "a one-handed technique or a device designed for recapping",
      "both hands carefully",
      "a larger cap",
      "a faster movement"
     ],
     "a": 0,
     "why": "If necessary, use a one-handed technique or a device designed for recapping."
    }
   ],
   "fill": [
    {
     "q": "Minimize Hand-to-Needle Contact: Use tools (e.g., ______) to handle needles when applicable.",
     "a": [
      "forceps"
     ],
     "sent": "Minimize Hand-to-Needle Contact: Use tools (e.g., forceps) to handle needles when applicable.",
     "why": "The last line on the slide."
    }
   ],
   "essay": [
    {
     "q": "What are steps 2 and 3 of prevention, and what does the slide say about recapping and hand-to-needle contact?",
     "model": "2)PROPER TRAINING AND EDUCATION 3)PROPER TECHNIQUE : Do Not Recap: Avoid recapping needles whenever possible. If necessary, use a one-handed technique or a device designed for recapping. Minimize Hand-to-Needle Contact: Use tools (e.g., forceps) to handle needles when applicable."
    }
   ]
  },
  "18": {
   "mcq": [
    {
     "q": "What kind of sharps containers does the slide call for?",
     "opts": [
      "clearly labeled, puncture-resistant sharps containers",
      "any plastic box",
      "clear glass containers",
      "containers that can be overfilled"
     ],
     "a": 0,
     "why": "Use clearly labeled, puncture-resistant sharps containers for immediate disposal of needles and other sharp objects."
    }
   ],
   "fill": [
    {
     "q": "Avoid Overfilling: Do not overfill sharps containers; follow facility protocols for timely ______.",
     "a": [
      "disposal"
     ],
     "sent": "Avoid Overfilling: Do not overfill sharps containers; follow facility protocols for timely disposal.",
     "why": "The last bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the two safe disposal practices on the slide.",
     "model": "Sharps Containers: Use clearly labeled, puncture-resistant sharps containers for immediate disposal of needles and other sharp objects.; Avoid Overfilling: Do not overfill sharps containers; follow facility protocols for timely disposal."
    }
   ]
  },
  "19": {
   "mcq": [
    {
     "q": "What do the two pictures on the slide show?",
     "opts": [
      "recapping by hand crossed out, and a syringe disposed directly into a sharps container",
      "two ways of recapping a needle",
      "a syringe being filled",
      "a needle being bent"
     ],
     "a": 0,
     "why": "The first picture has a no sign over recapping with two gloved hands; the second shows the syringe going straight into a yellow sharps container."
    }
   ],
   "fill": [
    {
     "q": "The yellow container in the second picture is a ______ container.",
     "a": [
      "sharps"
     ],
     "sent": "The yellow container in the second picture is a sharps container.",
     "why": "The yellow container shown is a sharps container."
    }
   ],
   "essay": [
    {
     "q": "Describe what the two pictures on the slide show and the rule they convey.",
     "model": "A no sign over recapping the needle with two gloved hands; a hand dropping the syringe directly into a yellow sharps container; do not recap by hand, dispose directly."
    }
   ]
  },
  "20": {
   "mcq": [
    {
     "q": "At what level does the slide mark a sharps container as SAFE?",
     "opts": [
      "2/3 full",
      "completely full",
      "1/4 full",
      "empty"
     ],
     "a": 0,
     "why": "2/3 full — SAFE"
    }
   ],
   "fill": [
    {
     "q": "Too Full — ______",
     "a": [
      "UNSAFE"
     ],
     "sent": "Too Full — UNSAFE",
     "why": "The label under the overfilled container."
    }
   ],
   "essay": [
    {
     "q": "What does the slide say about how full a sharps container should be?",
     "model": "Too Full — UNSAFE; 2/3 full — SAFE"
    }
   ]
  },
  "21": {
   "mcq": [
    {
     "q": "What does the SIP syringe have that a conventional syringe does not?",
     "opts": [
      "a sheath to prevent NSI",
      "a larger needle",
      "a glass barrel",
      "a longer plunger"
     ],
     "a": 0,
     "why": "It is as conventional syringe but It has sheath to prevent NSI"
    }
   ],
   "fill": [
    {
     "q": "SIP syringe — Sharp injury prevention syringe. It is as conventional syringe but It has ______ to prevent NSI",
     "a": [
      "sheath"
     ],
     "sent": "It is as conventional syringe but It has sheath to prevent NSI",
     "why": "The description of the SIP syringe."
    }
   ],
   "essay": [
    {
     "q": "What is the SIP syringe and what does it do?",
     "model": "SIP syringe — Sharp injury prevention syringe; It is as conventional syringe but It has sheath to prevent NSI"
    }
   ]
  },
  "22": {
   "mcq": [
    {
     "q": "AD syringe stands for:",
     "opts": [
      "Auto-disable syringe",
      "Auto-dose syringe",
      "Adult-dose syringe",
      "Anti-disease syringe"
     ],
     "a": 0,
     "why": "AD syringe — Auto-disable syringe"
    }
   ],
   "fill": [
    {
     "q": "Example : syringes of vaccination from 2000 ______",
     "a": [
      "WHO"
     ],
     "sent": "Example : syringes of vaccination from 2000 WHO",
     "why": "The source written beside the example."
    }
   ],
   "essay": [
    {
     "q": "What is the AD syringe and what example does the slide give?",
     "model": "AD syringe — Auto-disable syringe; Example : syringes of vaccination from 2000 WHO"
    }
   ]
  },
  "23": {
   "mcq": [
    {
     "q": "Which additional PPE does the slide name?",
     "opts": [
      "gowns and face shields",
      "lead apron and thyroid shield",
      "goggles only",
      "surgical cap only"
     ],
     "a": 0,
     "why": "Use other protective equipment (e.g., gowns, face shields) as necessary for specific procedures."
    }
   ],
   "fill": [
    {
     "q": "Wear Gloves: Always wear appropriate gloves when handling needles and ______.",
     "a": [
      "sharps"
     ],
     "sent": "Wear Gloves: Always wear appropriate gloves when handling needles and sharps.",
     "why": "The first bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide say about gloves and additional PPE?",
     "model": "Wear Gloves: Always wear appropriate gloves when handling needles and sharps.; Consider Additional PPE: Use other protective equipment (e.g., gowns, face shields) as necessary for specific procedures."
    }
   ]
  },
  "24": {
   "mcq": [
    {
     "q": "Why should work areas be kept organized and free from unnecessary items?",
     "opts": [
      "to reduce the risk of accidental injury",
      "to save space",
      "to look tidy for patients",
      "to reduce radiation dose"
     ],
     "a": 0,
     "why": "keep work areas organized and free from unnecessary items to reduce the risk of accidental injury."
    }
   ],
   "fill": [
    {
     "q": "Designated Areas: Use designated areas for the handling of sharps to minimize the chance of accidental ______.",
     "a": [
      "injuries"
     ],
     "sent": "Designated Areas: Use designated areas for the handling of sharps to minimize the chance of accidental injuries.",
     "why": "The second bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the two points of work area organization on the slide.",
     "model": "keep work areas organized and free from unnecessary items to reduce the risk of accidental injury.; Designated Areas: Use designated areas for the handling of sharps to minimize the chance of accidental injuries."
    }
   ]
  },
  "25": {
   "mcq": [
    {
     "q": "Where should the medication preparation area be?",
     "opts": [
      "not in patient area",
      "inside the patient area",
      "in the corridor",
      "in the dark room"
     ],
     "a": 0,
     "why": "Medication preparation area not in patient area"
    }
   ],
   "fill": [
    {
     "q": "Medication preparation area not in ______ area",
     "a": [
      "patient"
     ],
     "sent": "Medication preparation area not in patient area",
     "why": "The text in the image."
    }
   ],
   "essay": [
    {
     "q": "What does the slide say about where medications are prepared?",
     "model": "Medication preparation area not in patient area"
    }
   ]
  },
  "26": {
   "mcq": [
    {
     "q": "According to the slide, used needles and sharps should be:",
     "opts": [
      "disposed of immediately after use, without passing them to another person",
      "passed to a colleague for disposal",
      "left on a tray until the end of the shift",
      "recapped and stored"
     ],
     "a": 0,
     "why": "Dispose of needles and sharps immediately after use, without passing them to another person."
    }
   ],
   "fill": [
    {
     "q": "Don't Leave : Never leave used needles or sharps unattended on countertops or ______.",
     "a": [
      "trays"
     ],
     "sent": "Don't Leave : Never leave used needles or sharps unattended on countertops or trays.",
     "why": "The last line on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the two points of immediate action after use.",
     "model": "dispose Immediately: Dispose of needles and sharps immediately after use, without passing them to another person.; Don't Leave : Never leave used needles or sharps unattended on countertops or trays."
    }
   ]
  },
  "28": {
   "mcq": [
    {
     "q": "For how long should the puncture site be washed with soap and water?",
     "opts": [
      "at least 15 minutes",
      "at least 1 minute",
      "at least 5 minutes",
      "at least 1 hour"
     ],
     "a": 0,
     "why": "Immediately wash the puncture site with soap and water for at least 15 minutes."
    }
   ],
   "fill": [
    {
     "q": "Avoid Scrubbing: Do not scrub the wound, as this may worsen tissue ______.",
     "a": [
      "damage"
     ],
     "sent": "Avoid Scrubbing: Do not scrub the wound, as this may worsen tissue damage.",
     "why": "The last point on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide say about staying calm, washing the wound and scrubbing?",
     "model": "Stay Calm: Assess the situation and ensure safety.; Do Not Panic: Remain composed to facilitate a proper response.; Clean the Wound: Immediately wash the puncture site with soap and water for at least 15 minutes. If soap is unavailable, use clean water.; Avoid Scrubbing: Do not scrub the wound, as this may worsen tissue damage."
    }
   ]
  },
  "29": {
   "mcq": [
    {
     "q": "What does the slide say about antiseptic?",
     "opts": [
      "it is optional (no proven extra benefit)",
      "it is mandatory",
      "it must be injected into the wound",
      "bleach may be used instead"
     ],
     "a": 0,
     "why": "Antiseptic is optional (no proven extra benefit); never use bleach or inject antiseptic into the wound"
    }
   ],
   "fill": [
    {
     "q": "Cover the Wound Use a sterile bandage or dressing to cover the ______.",
     "a": [
      "injury"
     ],
     "sent": "Cover the Wound Use a sterile bandage or dressing to cover the injury.",
     "why": "The covering point on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does the slide say about squeezing the wound, antiseptic, covering, reporting and eye splash?",
     "model": "Do Not Squeeze Too Hard: Avoid excessive force that could cause more tissue damage.; Antiseptic is optional (no proven extra benefit); never use bleach or inject antiseptic into the wound; Cover the Wound Use a sterile bandage or dressing to cover the injury.; Report Immediately report the incident to a supervisor; Document the Injury; Splash to eyes, nose or mouth: irrigate well with clean water or saline"
    }
   ]
  },
  "30": {
   "mcq": [
    {
     "q": "PEP is time-critical: ideally within how long, and no later than how long?",
     "opts": [
      "ideally within 24 h, no later than 72 h",
      "ideally within 1 week, no later than 2 weeks",
      "ideally within 1 hour, no later than 6 hours",
      "ideally within 3 months, no later than 6 months"
     ],
     "a": 0,
     "why": "PEP is time-critical (ideally within 24 h, no later than 72 h)"
    }
   ],
   "fill": [
    {
     "q": "• HIV: final test at ______ weeks",
     "a": [
      "12"
     ],
     "sent": "• HIV: final test at 12 weeks",
     "why": "The HIV follow-up line on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the reporting, testing and follow-up points on the slide.",
     "model": "Report at once to infection control; PEP is time-critical (ideally within 24 h, no later than 72 h); Day 0 tests: exposed HCP (HIV Ag/Ab, anti-HBs if status unknown, anti-HCV) and source (HIV, HBsAg, HCV RNA); never delay PEP waiting for results; HIV: final test at 12 weeks; HCV & HBV repeat t 4–6 months"
    }
   ]
  },
  "31": {
   "mcq": [
    {
     "q": "Which of these is a cutaneous exposure listed on the slide?",
     "opts": [
      "non intact skin, or involving large amounts of blood or prolonged contact with blood",
      "a needle stick",
      "a splash in the eye",
      "a splash in the mouth"
     ],
     "a": 0,
     "why": "3) cutaneous exposure, e.g., non intact skin, or involving large amounts of blood or prolonged contact with blood, especially when exposed skin is chapped"
    }
   ],
   "fill": [
    {
     "q": "2) per mucosal, e.g., splash in eye or ______",
     "a": [
      "mouth"
     ],
     "sent": "2) per mucosal, e.g., splash in eye or mouth",
     "why": "The mucosal example on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three routes of significant exposure and give the slide's example for each.",
     "model": "1) percutaneous, e.g., needle stick; 2) per mucosal, e.g., splash in eye or mouth; 3) cutaneous exposure, e.g., non intact skin, or involving large amounts of blood or prolonged contact with blood, especially when exposed skin is chapped"
    }
   ]
  },
  "32": {
   "mcq": [
    {
     "q": "An unvaccinated exposed worker with a source that is HBsAg positive or unknown should receive:",
     "opts": [
      "HBIG ×1 + start or complete HepB vaccine",
      "no treatment",
      "HepB vaccine only",
      "HBIG ×2, one month apart"
     ],
     "a": 0,
     "why": "Unvaccinated / incomplete / refused — Source HBsAg+ or unknown: HBIG ×1 + start or complete HepB vaccine"
    }
   ],
   "fill": [
    {
     "q": "HBIG as soon as possible, ideally within 24 h (dose 0.06 mL/kg IM); vaccine at a different ______.",
     "a": [
      "site"
     ],
     "sent": "HBIG as soon as possible, ideally within 24 h (dose 0.06 mL/kg IM); vaccine at a different site.",
     "why": "The footnote under the table."
    }
   ],
   "essay": [
    {
     "q": "A vaccinated worker with unknown response is exposed to an HBsAg positive source. What does the table say?",
     "model": "Test anti-HBs: ≥10 none; <10 HBIG ×1 + vaccine dose, retest in 1–2 months"
    }
   ]
  },
  "33": {
   "mcq": [
    {
     "q": "What is the aim of management after HCV exposure, according to the slide?",
     "opts": [
      "early detection and early cure, since no vaccine and no PEP exists for HCV",
      "immediate vaccination",
      "a 28-day course of antivirals",
      "no testing is needed"
     ],
     "a": 0,
     "why": "No vaccine and no PEP exists for HCV; the aim is early detection and early cure"
    }
   ],
   "fill": [
    {
     "q": "If infected: refer early for direct-acting antivirals (cure rate about ______%)",
     "a": [
      "99"
     ],
     "sent": "If infected: refer early for direct-acting antivirals (cure rate about 99%)",
     "why": "The last bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "What is the testing plan after HCV exposure on the slide?",
     "model": "No vaccine and no PEP exists for HCV; the aim is early detection and early cure; Within 48 h: test the source (HCV RNA, or anti-HCV with reflex RNA) and the exposed worker (anti-HCV with reflex RNA); Source RNA+, anti-HCV+ (RNA unknown) or untested: HCV RNA at 3–6 weeks, then anti-HCV at 4–6 months; Symptoms of acute hepatitis at any time: test HCV RNA immediately"
    }
   ]
  },
  "34": {
   "mcq": [
    {
     "q": "How long is the HIV PEP course?",
     "opts": [
      "28-day course",
      "7-day course",
      "3-month course",
      "6-month course"
     ],
     "a": 0,
     "why": "28-day course"
    }
   ],
   "fill": [
    {
     "q": "Stop PEP if the source is confirmed HIV-______",
     "a": [
      "negative"
     ],
     "sent": "Stop PEP if the source is confirmed HIV-negative",
     "why": "The second bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the HIV PEP rules on the slide.",
     "model": "Start ASAP: ideally within 24 h, no later than 72 h; 28-day course; do not wait for source results; Stop PEP if the source is confirmed HIV-negative"
    }
   ]
  },
  "35": {
   "mcq": [
    {
     "q": "Which fluids does the slide list as without significant risk?",
     "opts": [
      "tears, non-blood-stained saliva, urine, sweat",
      "blood, semen, vaginal fluid",
      "amniotic fluid, cerebrospinal fluid",
      "any body fluid"
     ],
     "a": 0,
     "why": "Fluids without significant risk: tears, non-blood-stained saliva, urine, sweat"
    }
   ],
   "fill": [
    {
     "q": "Source with undetectable viral load: individual decision with an HIV ______",
     "a": [
      "expert"
     ],
     "sent": "Source with undetectable viral load: individual decision with an HIV expert",
     "why": "The last bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the exposures that do not require post-exposure prophylaxis.",
     "model": "The exposed person is already HIV-positive; The source is confirmed HIV-negative; Fluids without significant risk: tears, non-blood-stained saliva, urine, sweat; Source with undetectable viral load: individual decision with an HIV expert"
    }
   ]
  },
  "36": {
   "mcq": [
    {
     "q": "Which of these is listed under Before beginning a procedure?",
     "opts": [
      "Ensure adequate lighting",
      "Recap all needles",
      "Work in dim light to reduce glare",
      "Keep sharps pointed toward the user"
     ],
     "a": 0,
     "why": "Before beginning a procedure: Organize equipment. Ensure adequate lighting. Keep sharps pointed away from user. Locate a sharps disposal container."
    }
   ],
   "fill": [
    {
     "q": "Keep sharps pointed away from ______.",
     "a": [
      "user"
     ],
     "sent": "Keep sharps pointed away from user.",
     "why": "The third point on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the four preparation points under Before beginning a procedure.",
     "model": "Organize equipment. Ensure adequate lighting. Keep sharps pointed away from user. Locate a sharps disposal container."
    }
   ]
  },
  "37": {
   "mcq": [
    {
     "q": "According to the slide, when should the safety feature of devices be activated?",
     "opts": [
      "as soon as procedure is completed",
      "at the end of the shift",
      "before the procedure starts",
      "only if the patient asks"
     ],
     "a": 0,
     "why": "Activate the safety feature of devices as soon as procedure is completed."
    }
   ],
   "fill": [
    {
     "q": "Do not pass needles ______.",
     "a": [
      "unsheathed"
     ],
     "sent": "Do not pass needles unsheathed.",
     "why": "The fourth point on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the points under During a procedure.",
     "model": "Maintain visual contact with sharps. Be aware of nearby personnel. Control the location of sharps to avoid injury. Do not pass needles unsheathed. Consider alerting others when passing sharps and consider a neutral zone for placing and retrieving sharps. Activate the safety feature of devices as soon as procedure is completed."
    }
   ]
  },
  "38": {
   "mcq": [
    {
     "q": "How should reusable sharps be transported?",
     "opts": [
      "in a closed, labeled container",
      "in an open tray",
      "in a pocket",
      "wrapped in a cloth"
     ],
     "a": 0,
     "why": "Transport reusable sharps in a closed, labeled container."
    }
   ],
   "fill": [
    {
     "q": "Check procedure trays and waste materials for exposed sharps before ______.",
     "a": [
      "handling"
     ],
     "sent": "Check procedure trays and waste materials for exposed sharps before handling.",
     "why": "The first point on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the cleanup points on the slide.",
     "model": "Check procedure trays and waste materials for exposed sharps before handling. Look for sharps and equipment left behind inadvertently. Transport reusable sharps in a closed, labeled container. Secure the container to prevent spilling contents."
    }
   ]
  },
  "39": {
   "mcq": [
    {
     "q": "How did the injury happen in the scenario?",
     "opts": [
      "a hidden needle in the table sheet pricked her finger while she stripped the sheet",
      "she recapped a needle with two hands",
      "a patient bit her",
      "she dropped a sharps container on her foot"
     ],
     "a": 0,
     "why": "When the radiographer strips the sheet to prepare the table for the next patient, a hidden needle pricks her finger."
    }
   ],
   "fill": [
    {
     "q": "Act: wash, report, test source and worker, start PEP within ______ h.",
     "a": [
      "72"
     ],
     "sent": "Act: wash, report, test source and worker, start PEP within 72 h.",
     "why": "The act line on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the reasons the slide lists for why this injury happens, and the action to take.",
     "model": "sharps left by other staff, hidden in linen or on the table, rushing to turn over the room, dim lighting, and no shared responsibility for disposal.; wash, report, test source and worker, start PEP within 72 h."
    }
   ]
  },
  "40": {
   "mcq": [
    {
     "q": "Where was the used needle left in the optometry scenario?",
     "opts": [
      "on the slit-lamp table",
      "in the sharps container",
      "in the patient's file",
      "in the sink"
     ],
     "a": 0,
     "why": "the ophthalmologist performs an anaesthetic injection and leaves the used needle on the slit-lamp table."
    }
   ],
   "fill": [
    {
     "q": "Act: wash, report, test source and worker, start PEP within 72 h if ______.",
     "a": [
      "indicated"
     ],
     "sent": "Act: wash, report, test source and worker, start PEP within 72 h if indicated.",
     "why": "The act line on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the reasons the slide lists for why this injury happens, and the action to take.",
     "model": "the exam room is shared by several staff, the room is dark for slit-lamp work, the pace between patients is fast, and nobody owns disposal of sharps.; wash, report, test source and worker, start PEP within 72 h if indicated."
    }
   ]
  }
 },
 "6": {
  "2": {
   "mcq": [
    {
     "q": "Why do radiology departments face unique infection risks, according to the slide?",
     "opts": [
      "due to high patient turnover and shared equipment",
      "because radiographers work alone",
      "because imaging rooms have no ventilation",
      "because patients stay for weeks"
     ],
     "a": 0,
     "why": "Radiology departments face unique infection risks due to high patient turnover and shared equipment."
    }
   ],
   "fill": [
    {
     "q": "Radiologic technologists play a vital role in preventing healthcare-associated infections (______).",
     "a": [
      "HAIs"
     ],
     "sent": "Radiologic technologists play a vital role in preventing healthcare-associated infections (HAIs).",
     "why": "The first bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "State the three points the slide makes about the technologist's role.",
     "model": "Radiologic technologists play a vital role in preventing healthcare-associated infections (HAIs).; Strict infection control practices protect patients, staff, and the healthcare environment.; Radiology departments face unique infection risks due to high patient turnover and shared equipment."
    }
   ]
  },
  "3": {
   "mcq": [
    {
     "q": "Which indicators of infection does the slide name?",
     "opts": [
      "fever, cough, skin lesions, or other indicators of infection",
      "blood pressure and pulse only",
      "weight loss only",
      "the patient's age only"
     ],
     "a": 0,
     "why": "Identify fever, cough, skin lesions, or other indicators of infection."
    }
   ],
   "fill": [
    {
     "q": "Screen for contagious diseases through history of recent illness, travel, or ______.",
     "a": [
      "exposure"
     ],
     "sent": "Screen for contagious diseases through history of recent illness, travel, or exposure.",
     "why": "The third bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "What does patient assessment and screening involve, according to the slide?",
     "model": "Assess patients for signs and symptoms of infection before imaging procedures.; Identify fever, cough, skin lesions, or other indicators of infection.; Screen for contagious diseases through history of recent illness, travel, or exposure."
    }
   ]
  },
  "4": {
   "mcq": [
    {
     "q": "Standard precautions are applied:",
     "opts": [
      "for all patients",
      "only for suspected infection",
      "only in the operating theatre",
      "only for inpatients"
     ],
     "a": 0,
     "why": "Apply standard precautions for all patients."
    }
   ],
   "fill": [
    {
     "q": "Follow established infection control guidelines (CDC, WHO, hospital ______).",
     "a": [
      "policies"
     ],
     "sent": "Follow established infection control guidelines (CDC, WHO, hospital policies).",
     "why": "The first bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points on adhering to infection control protocols.",
     "model": "Follow established infection control guidelines (CDC, WHO, hospital policies).; Apply standard precautions for all patients.; Ensure compliance with hand hygiene and PPE use among staff."
    }
   ]
  },
  "5": {
   "mcq": [
    {
     "q": "Under airborne precautions on the CT table, what is required for staff?",
     "opts": [
      "N95 respirator",
      "surgical mask",
      "face shield only",
      "no mask if the room is ventilated"
     ],
     "a": 0,
     "why": "Airborne Precautions (Tuberculosis) — N95 respirator for staff"
    }
   ],
   "fill": [
    {
     "q": "Droplet Precautions (Influenza) — Prefer scheduling at end of CT ______",
     "a": [
      "list"
     ],
     "sent": "Droplet Precautions (Influenza) — Prefer scheduling at end of CT list",
     "why": "The droplet row on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the key practices for contact, droplet and airborne precautions on the CT table.",
     "model": "Contact (MRSA, VRE): Wear gloves and gown during patient handling; Cover CT table and positioning aids; Clean gantry, table, and control panels after procedure; Droplet (Influenza): Surgical mask for technologist; Patient wears mask during transport; Prefer scheduling at end of CT list; Airborne (Tuberculosis): N95 respirator for staff; Perform only essential imaging; Ensure adequate room ventilation before next patient"
    }
   ]
  },
  "6": {
   "mcq": [
    {
     "q": "What does the slide say about the N95 for airborne precautions in MRI?",
     "opts": [
      "MRI-safe N95 if available",
      "any N95 respirator",
      "no respirator is needed",
      "surgical mask only"
     ],
     "a": 0,
     "why": "Airborne Precautions — MRI-safe N95 if available"
    }
   ],
   "fill": [
    {
     "q": "Droplet Precautions — Minimize number of staff inside MRI ______",
     "a": [
      "room"
     ],
     "sent": "Droplet Precautions — Minimize number of staff inside MRI room",
     "why": "The droplet row on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the practices listed for contact, droplet and airborne precautions on the MRI table.",
     "model": "Contact: Use MRI-safe gloves; Cover coils and patient table with disposable covers; Disinfect coils, pads, and immobilization devices; Droplet: MRI-safe surgical mask for staff and patient; Minimize number of staff inside MRI room; Airborne: MRI-safe N95 if available; Restrict room entry during examination; Thorough cleaning after procedure"
    }
   ]
  },
  "7": {
   "mcq": [
    {
     "q": "Under contact precautions, where is the cassette cover removed?",
     "opts": [
      "inside the room",
      "in the corridor",
      "in the darkroom",
      "at the next patient"
     ],
     "a": 0,
     "why": "Contact Precautions — Remove cover inside room and disinfect detector"
    }
   ],
   "fill": [
    {
     "q": "Airborne Precautions — Keep portable unit outside room when ______",
     "a": [
      "possible"
     ],
     "sent": "Airborne Precautions — Keep portable unit outside room when possible",
     "why": "The airborne row on the slide."
    }
   ],
   "essay": [
    {
     "q": "Give the practices for contact, droplet and airborne precautions on the portable X-ray table.",
     "model": "Contact: Wear gloves and gown before entering room; Cover cassette/detector with disposable plastic; Remove cover inside room and disinfect detector; Droplet: Surgical mask during bedside imaging; Minimize close contact time; Airborne: Wear N95 respirator before room entry; Keep portable unit outside room when possible; Disinfect equipment after exiting room"
    }
   ]
  },
  "8": {
   "mcq": [
    {
     "q": "When should imaging equipment be cleaned and disinfected?",
     "opts": [
      "after each patient as required",
      "once per week",
      "only when visibly soiled",
      "at the end of the month"
     ],
     "a": 0,
     "why": "Clean and disinfect imaging equipment after each patient as required."
    }
   ],
   "fill": [
    {
     "q": "Oversee sterilization and maintenance of instruments used in ______ procedures.",
     "a": [
      "interventional"
     ],
     "sent": "Oversee sterilization and maintenance of instruments used in interventional procedures.",
     "why": "The third bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points of equipment and environmental hygiene.",
     "model": "Clean and disinfect imaging equipment after each patient as required.; Ensure proper cleaning of examination rooms and high-touch surfaces.; Oversee sterilization and maintenance of instruments used in interventional procedures."
    }
   ]
  },
  "9": {
   "mcq": [
    {
     "q": "PPE should be used during procedures involving:",
     "opts": [
      "bodily fluids or potential contamination",
      "any procedure at all",
      "only surgery",
      "only when the patient is known to be infected"
     ],
     "a": 0,
     "why": "Use PPE during procedures involving bodily fluids or potential contamination."
    }
   ],
   "fill": [
    {
     "q": "Dispose of PPE safely to prevent cross-______.",
     "a": [
      "contamination"
     ],
     "sent": "Dispose of PPE safely to prevent cross-contamination.",
     "why": "The third bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points on PPE use.",
     "model": "Wear appropriate PPE such as gloves, masks, gowns, and eye protection.; Use PPE during procedures involving bodily fluids or potential contamination.; Dispose of PPE safely to prevent cross-contamination."
    }
   ]
  },
  "10": {
   "mcq": [
    {
     "q": "Which topics does the slide say staff should be educated on?",
     "opts": [
      "hand hygiene and cleaning protocols",
      "billing and coding",
      "machine maintenance schedules only",
      "radiation physics only"
     ],
     "a": 0,
     "why": "Educate radiology staff on hand hygiene and cleaning protocols."
    }
   ],
   "fill": [
    {
     "q": "Participate in ongoing infection control ______ programs.",
     "a": [
      "training"
     ],
     "sent": "Participate in ongoing infection control training programs.",
     "why": "The first bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points on education and training.",
     "model": "Participate in ongoing infection control training programs.; Educate radiology staff on hand hygiene and cleaning protocols.; Inform patients about infection prevention measures and procedure expectations."
    }
   ]
  },
  "11": {
   "mcq": [
    {
     "q": "What should be done about suspected infections or breaches in infection control?",
     "opts": [
      "report them promptly",
      "record them at the end of the month",
      "wait for the next audit",
      "leave them to the treating doctor"
     ],
     "a": 0,
     "why": "Report suspected infections or breaches in infection control promptly."
    }
   ],
   "fill": [
    {
     "q": "Identify trends or potential ______ early.",
     "a": [
      "outbreaks"
     ],
     "sent": "Identify trends or potential outbreaks early.",
     "why": "The second bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points on monitoring and reporting.",
     "model": "Track infections associated with radiologic procedures.; Identify trends or potential outbreaks early.; Report suspected infections or breaches in infection control promptly."
    }
   ]
  },
  "12": {
   "mcq": [
    {
     "q": "What should be applied during interventional radiology procedures?",
     "opts": [
      "strict aseptic techniques",
      "standard precautions only",
      "no special technique",
      "droplet precautions only"
     ],
     "a": 0,
     "why": "Apply strict aseptic techniques during interventional radiology procedures."
    }
   ],
   "fill": [
    {
     "q": "Monitor patients post-procedure for signs of ______.",
     "a": [
      "infection"
     ],
     "sent": "Monitor patients post-procedure for signs of infection.",
     "why": "The third bullet on the slide."
    }
   ],
   "essay": [
    {
     "q": "List the three points on safe practices in interventional procedures.",
     "model": "Apply strict aseptic techniques during interventional radiology procedures.; Maintain sterile fields and proper instrument handling.; Monitor patients post-procedure for signs of infection."
    }
   ]
  },
  "13": {
   "mcq": [
    {
     "q": "What does adherence to protocols achieve, according to the conclusion?",
     "opts": [
      "reduces infection risks and improves patient outcomes",
      "increases patient turnover",
      "removes the need for PPE",
      "replaces staff training"
     ],
     "a": 0,
     "why": "Adherence to protocols reduces infection risks and improves patient outcomes."
    }
   ],
   "fill": [
    {
     "q": "Continuous education and ______ are essential for safe radiology practice.",
     "a": [
      "vigilance"
     ],
     "sent": "Continuous education and vigilance are essential for safe radiology practice.",
     "why": "The third bullet of the conclusion."
    }
   ],
   "essay": [
    {
     "q": "State the three points of the conclusion.",
     "model": "Radiologic technologists are key contributors to infection prevention and control.; Adherence to protocols reduces infection risks and improves patient outcomes.; Continuous education and vigilance are essential for safe radiology practice."
    }
   ]
  }
 }
};
