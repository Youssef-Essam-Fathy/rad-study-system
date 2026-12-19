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
  }
 }
};
