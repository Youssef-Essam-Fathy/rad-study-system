/* Per-slide questions for the finals page.
   Shape: SLIDE_QUESTIONS[lecture][slide] = {mcq:[{q,opts,a,why}], fill:[{q,a:[...],why}], essay:[{q,model}]}
   MCQ answers gate forward navigation; fill-in-the-blank and short answers show the model answer without blocking. */
window.SLIDE_QUESTIONS = {
"1": {
 "1": {
  mcq: [{q: "What is the job of this first lecture, Basic Angiographic Technique?",
         opts: ["To list the radiation dose of every vascular study",
                "To build the foundation: what angiography is, how the image forms, and the room equipment",
                "To teach coronary stenting step by step",
                "To compare angiography with CT and MRI"],
         a: 1,
         why: "The lecture is the base every later part stands on: definition, image formation, equipment, and the technologist's role for each item."}],
  fill: [{q: "The lecture ends by tying each equipment item to the ______ role.",
          a: ["technologist", "technologist's", "technologists", "radiographer"],
          why: "Every item is linked back to what the technologist does with it."}],
  essay: [{q: "In one sentence, why is this part not 'extra theory'?",
           model: "Because it is what makes you understand what you are doing in the room: every later part is detail built on this foundation."}]
 },
 "2": {
  mcq: [{q: "Angiography is best defined as:",
         opts: ["Plain radiography of the chest without any contrast",
                "An X-ray technique that visualises blood vessels after a radiopaque contrast medium is given",
                "An ultrasound study of the vessel wall",
                "A nuclear medicine perfusion scan"],
         a: 1,
         why: "The definition is X-ray imaging of vessels after a radiopaque contrast medium, a material that attenuates X-rays more than the surrounding tissue."}],
  fill: [{q: "The image must be acquired while the contrast is still ______ through the vessel.",
          a: ["passing", "flowing", "running"],
          why: "Contrast washes out quickly; a late frame comes back empty."}],
  essay: [{q: "Why does angiography depend on timing more than a plain radiograph?",
           model: "Because the vessel is only visible while contrast is inside it. The image depends on the injection, not only on the patient's position, so a late frame is empty."}]
 },
 "3": {
  mcq: [{q: "Which of these is an interventional use, not a diagnostic one?",
         opts: ["Locating an arterial stenosis", "Assessing an aneurysm size",
                "Guiding stent placement", "Identifying a vascular malformation"],
         a: 2,
         why: "Interventional use means providing imaging guidance during angioplasty, stenting, embolisation or thrombectomy. The other three are diagnostic purposes."}],
  fill: [{q: "Angiography can guide angioplasty, stent placement, embolisation and ______.",
          a: ["thrombectomy", "thrombectomy."],
          why: "Those four are the interventional procedures named on the slide."}],
  essay: [{q: "List the six diagnostic purposes of angiography.",
           model: "Evaluate suspected vascular disease; locate arterial stenosis or occlusion; assess aneurysms; identify vascular malformations; locate active bleeding; evaluate vascular anatomy before treatment."}]
 },
 "4": {
  mcq: [{q: "Which two findings must be kept apart in the report?",
         opts: ["Artery and vein", "Stenosis and occlusion", "Aneurysm and malformation", "Bleeding and thrombosis"],
         a: 1,
         why: "Stenosis still has some flow, occlusion has none, and that difference changes the treatment plan."}],
  fill: [{q: "Catheter angiography uses a catheter plus contrast while X-ray ______ provides real-time guidance.",
          a: ["fluoroscopy", "fluoroscopy."],
          why: "Fluoroscopy gives the real-time view the catheter work depends on."}],
  essay: [{q: "What is the difference between stenosis and occlusion?",
           model: "Stenosis is a narrowing with some flow still passing. Occlusion is a complete block with no flow. The report must say which one it is because the plan differs."}]
 },
 "5": {
  mcq: [{q: "Why does contrast make the vessels visible?",
         opts: ["It cools the vessel wall", "It attenuates X-rays differently from the surrounding tissue",
                "It increases blood flow", "It dilates the vessel"],
         a: 1,
         why: "The attenuation difference appears on the image as a difference in density, which is what outlines the lumen."}],
  fill: [{q: "Routine X-ray is usually static imaging, while angiography is ______ vascular imaging.",
          a: ["dynamic", "dynamic."],
          why: "Angiography shows the vessel over time, during contrast passage."}],
  essay: [{q: "Give three differences between routine X-ray and angiography from the comparison table.",
           model: "Any three of: static vs dynamic vascular imaging; no catheter required vs a catheter commonly required; no intravascular contrast vs intravascular contrast; limited vs direct vessel visualisation; short examination vs usually longer procedure; primarily diagnostic vs diagnostic and able to guide intervention."}]
 },
 "6": {
  mcq: [{q: "In the image-formation chain, what comes immediately after the patient?",
         opts: ["The monitor", "The image processor", "The detector", "The contrast injector"],
         a: 2,
         why: "The chain is tube, patient, detector, image processor, monitor. Weakness in any link shows up as a poor image at the end."}],
  fill: [{q: "The chain is: X-ray tube → patient → ______ → image processor → monitor.",
          a: ["detector", "the detector", "flat-panel detector", "image receptor"],
          why: "The detector receives the transmitted radiation before processing."}],
  essay: [{q: "List the seven steps of image formation.",
           model: "Tube produces X-rays; X-rays pass through the patient; the detector receives transmitted radiation; contrast is injected into the vessel; contrast increases vessel visibility; images are acquired during contrast passage; images are displayed on the monitor."}]
 },
 "7": {
  mcq: [{q: "Which item belongs to the angiography room equipment list?",
         opts: ["Spirometer", "Flat-panel detector", "Ultrasound probe", "Laboratory centrifuge"],
         a: 1,
         why: "The list has eleven items, and the flat-panel detector or image receptor is one of them."}],
  fill: [{q: "The angiography room equipment list has ______ items.",
          a: ["eleven", "11", "eleven."],
          why: "Eleven items, from the X-ray tube to the radiation-protection equipment."}],
  essay: [{q: "Name six items from the equipment list.",
           model: "Any six of: X-ray tube, flat-panel detector or image receptor, C-arm or ceiling-mounted gantry, patient table, high-voltage generator, control console, image-processing system, monitors, contrast injector, physiological monitoring equipment, radiation-protection equipment."}]
 },
 "8": {
  mcq: [{q: "What did combining fluoroscopy, acquisition, processing and display in one system make possible?",
         opts: ["DSA, last-image hold and post-processing", "CT reconstruction", "MRI cardiac gating", "Ultrasound elastography"],
         a: 0,
         why: "Integration is what allowed DSA and last-image hold, and it also allowed dose reduction because the system improves the image instead of repeating the run."}],
  fill: [{q: "Because the system can process and improve the image, it can reduce ______ instead of repeating the run.",
          a: ["dose", "radiation dose", "the dose"],
          why: "Processing replaces the repeat exposure, so patient and team dose fall."}],
  essay: [{q: "Why must the technologist know the limits of the integrated system?",
           model: "Because quality decisions are now taken at the console: windowing, field size, frame rate and isocentre position all change the image and the dose."}]
 },
 "9": {
  mcq: [{q: "In the room photograph, where does the technologist work?",
         opts: ["At the table beside the operator", "At the control console",
                "At the anaesthesia station", "Outside the room"],
         a: 1,
         why: "The team works at the table, the technologist works at the console, and the large monitor is in sight of both."}],
  fill: [{q: "The large monitor in front of the team shows the same image as the ______.",
          a: ["console", "control console", "the console"],
          why: "That shared view is how technologist and operator communicate during the run."}],
  essay: [{q: "What does this photograph show about who stands where?",
           model: "The team stands at the table in sterile clothing, the technologist at the console, and the monitors are placed so both can see the same image."}]
 },
 "10": {
  mcq: [{q: "What defines where each person stands in the room?",
         opts: ["The floor markings", "The size of the monitors", "The patient's preference", "The brand of the injector"],
         a: 0,
         why: "Floor markings set each person's place and keep anyone out of the C-arm's path while it rotates."}],
  fill: [{q: "The ______ is the centre of the room and the C-arm rotates around it.",
          a: ["table", "patient table", "the table"],
          why: "Everything else is placed within reach and line of sight of the table."}],
  essay: [{q: "Why does rearranging equipment around the table matter?",
           model: "Because the space must stay safe and clear: the C-arm swings to oblique angles and slides toward the patient's ends, so clutter becomes collision risk and breaks the working routes."}]
 },
 "11": {
  mcq: [{q: "In the room layout diagram, who stands at the working end of the table?",
         opts: ["The anaesthetist", "The nurse", "The interventional neuroradiologist", "The technologist"],
         a: 2,
         why: "The operator stands at the working end; anaesthesia is at the patient's head, the technologist at the console, nursing at the entrance."}],
  fill: [{q: "A bolster is placed under the patient's ______ and thigh.",
          a: ["hip", "hip.", "the hip"],
          why: "The bolster under hip and thigh is part of the standard layout on the diagram."}],
  essay: [{q: "Where is the surgical instrument table placed, and why does it matter?",
           model: "On the team's left, inside the sterile field and within reach, so supplies can be taken during the procedure without leaving the field or crossing the C-arm."}]
 },
 "12": {
  mcq: [{q: "How long is the angiography room on the floor plan?",
         opts: ["3.4 m", "3.9 m", "5.44 m", "2.64 m"],
         a: 2,
         why: "The room is 5.44 m long, made of an upper section of 2.64 m and a lower section of 2.64 m."}],
  fill: [{q: "The workbench is ______ to ______ metres away.",
          a: ["3.4 to 3.6", "3.4-3.6", "3.4 and 3.6", "3.4 3.6"],
          why: "That distance sets how quickly supplies are reached during the procedure."}],
  essay: [{q: "Why are the floor-plan distances not cosmetic?",
           model: "They set how far the table and C-arm can travel, how fast supplies are reached, and the emergency route from the nursing position. A cramped room becomes collision and contamination risk."}]
 },
 "13": {
  mcq: [{q: "What does the C-arm itself allow?",
         opts: ["Different projection angles by rotating around the patient", "Cooling the X-ray tube",
                "Measuring the radiation dose", "Storing the images"],
         a: 0,
         why: "The rotation is the origin of every projection used later: AP, lateral and oblique, without moving the patient."}],
  fill: [{q: "In many systems the X-ray tube sits ______ the patient table.",
          a: ["below", "under", "beneath"],
          why: "Tube under the table and detector above keeps the patient close to the detector, which lowers dose and sharpens the image."}],
  essay: [{q: "Why does tube-under-table geometry help the patient?",
           model: "The patient lies close to the detector, which reduces dose and improves sharpness, because the source is further away and the detector is nearer."}]
 },
 "14": {
  mcq: [{q: "Which is NOT one of the five C-arm considerations for the technologist?",
         opts: ["Collision avoidance", "Field-size selection", "The patient's blood pressure", "Source-to-image distance"],
         a: 2,
         why: "The five are positioning, tube-detector geometry, collision avoidance, field size and source-to-image distance. Blood pressure is monitored, but it is not a C-arm consideration."}],
  fill: [{q: "The detector should be close to the patient and the source ______ away.",
          a: ["far", "far away", "further"],
          why: "Close detector plus far source is the geometry that lowers dose and improves quality."}],
  essay: [{q: "What do you do when collimation does not cover the region of interest?",
           model: "Adjust the field so it covers the region. Do not raise kV or mAs to compensate."}]
 },
 "15": {
  mcq: [{q: "What is the isocentre?",
         opts: ["The centre of the monitor", "The point the C-arm rotates around",
                "The middle of the contrast injector", "The table's maximum weight"],
         a: 1,
         why: "If the region sits away from the isocentre, the image is distorted, magnification changes, collimation no longer lines up and dose rises with no benefit."}],
  fill: [{q: "The tabletop must be ______ so X-rays pass through it.",
          a: ["radiolucent", "radiolucent."],
          why: "A radiolucent top is one of the five table requirements."}],
  essay: [{q: "What happens if the anatomy of interest is away from the isocentre?",
           model: "The image is distorted, magnification changes, collimation no longer lines up, and the dose rises without any benefit."}]
 },
 "16": {
  mcq: [{q: "Which is an advantage of the flat-panel detector?",
         opts: ["It removes the need for contrast", "High spatial resolution with a large field of view",
                "It replaces the high-voltage generator", "It measures the patient's blood pressure"],
         a: 1,
         why: "The list of advantages includes high spatial resolution, large field of view, digital acquisition, fluoroscopy, DSA, processing and last-image hold."}],
  fill: [{q: "______ hold lets you review the last frame without exposing the patient again.",
          a: ["last-image", "last image", "Last-image", "last-image hold"],
          why: "It saves dose and procedure time, because the frame is kept instead of repeated."}],
  essay: [{q: "What practical value does last-image hold have?",
           model: "You can review and discuss the last frame without exposing the patient again, which saves both dose and procedure time."}]
 },
 "17": {
  mcq: [{q: "What is the golden rule of fluoroscopy?",
         opts: ["Keep it on continuously so nothing is missed", "Use it only when needed",
                "Always use the highest frame rate", "Never use last-image hold"],
         a: 1,
         why: "Reducing unnecessary beam-on time is one of the most important radiation-protection measures."}],
  fill: [{q: "Fluoroscopy is ______-time X-ray imaging.",
          a: ["real", "real."],
          why: "Real-time imaging is what lets the team follow catheters and guidewires live."}],
  essay: [{q: "Give three practical ways to reduce beam-on time.",
           model: "Know what you want to see before pressing the pedal; use last-image hold instead of repeating runs; lower the frame rate when motion is not needed. Working in stages and tracking dose also helps."}]
 }
}
};
