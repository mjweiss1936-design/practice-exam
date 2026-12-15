/* Claude's questions. Ids: cl-001, cl-002, … Strict JSON inside the brackets. See WRITING-GUIDE.md. */
addQuestions("claude", [
  {
    "id": "cl-001",
    "exam": 1,
    "d": "dx",
    "topic": "Lithium toxicity",
    "stem": "A patient on lithium for bipolar I disorder starts a new medication from primary care and, a week later, has coarse tremor, diarrhea and confusion. Which newly started medication most likely caused this?",
    "opts": ["Ibuprofen", "Acetaminophen", "Sertraline", "Levothyroxine"],
    "ans": 0,
    "why": "NSAIDs such as ibuprofen lower renal lithium clearance and can raise the lithium level into the toxic range. Coarse tremor, GI upset and confusion are classic signs of toxicity. Thiazides and ACE inhibitors do the same. Acetaminophen is the safer pain reliever for a patient on lithium.",
    "ref": "Placeholder question"
  }
]);
