/* ======================================================================
   PRACTICE EXAM QUESTION BANK
   - Each question lives here once, with a stable id ("q001", "q002", …).
     Saved results are keyed by question id, so never reuse or renumber an id.
   - EXAMS lists which question ids make up each exam, in order.
     A question may appear in only one exam, so the six exams don't overlap.
   - Every question is tagged with its ANCC domain (d) so each exam can be
     checked against BLUEPRINT and scored by domain at the end.
   Fields: id, d (domain key), topic, stem, opts (choices, shown in this order),
           ans (index of the right choice), why (rationale shown after Submit),
           ref (where to read more, e.g. "Manual p. 312")
   ====================================================================== */

/* ANCC PMHNP-BC domains. n = questions per 30-item exam, scaled from the
   ANCC Test Content Outline (Feb 2025: 33 / 41 / 33 / 17 of 150 scored items;
   the ethics count is inferred). Check the current outline before finalizing. */
const DOMAINS={
  sci:  {name:"Scientific Foundation",              n:7},
  adv:  {name:"Advanced Practice Skills",           n:8},
  dx:   {name:"Diagnosis and Treatment",            n:6},
  psy:  {name:"Psychotherapy and Related Theories", n:4},
  eth:  {name:"Ethical and Legal Principles",       n:5},
};

const BANK=[
  {id:"q001", d:"dx", topic:"Lithium toxicity",
   stem:"A patient on lithium for bipolar I disorder starts a new medication from primary care and, a week later, has coarse tremor, diarrhea and confusion. Which newly started medication most likely caused this?",
   opts:["Ibuprofen","Acetaminophen","Sertraline","Levothyroxine"],
   ans:0,
   why:"NSAIDs such as ibuprofen lower renal lithium clearance and can raise the lithium level into the toxic range. Coarse tremor, GI upset and confusion are classic signs of toxicity. Thiazides and ACE inhibitors do the same. Acetaminophen is the safer pain reliever for a patient on lithium.",
   ref:"Placeholder question"},
];

const EXAMS=[
  {id:1, title:"Practice Exam 1", q:["q001"]},
  {id:2, title:"Practice Exam 2", q:[]},
  {id:3, title:"Practice Exam 3", q:[]},
  {id:4, title:"Practice Exam 4", q:[]},
  {id:5, title:"Practice Exam 5", q:[]},
  {id:6, title:"Practice Exam 6", q:[]},
];
