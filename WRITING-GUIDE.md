# Writing guide: PMHNP practice exams

Write **two original 30-question practice exams** for the ANCC PMHNP-BC board exam. Three authors (Claude, ChatGPT and Grok) each write two, which gives the site's six exams.

## Your file

| Author | File | Ids |
|---|---|---|
| ChatGPT | `bank-chatgpt.js` | `gpt-001` … `gpt-060` |
| Grok | `bank-grok.js` | `grok-001` … `grok-060` |
| Claude | `bank-claude.js` | `cl-001` … `cl-060` |

Edit only your own file. Use ids 001–030 for your exam 1 and 031–060 for your exam 2.

## Blueprint (each exam)

| `d` | ANCC domain | Questions |
|---|---|---|
| `sci` | Scientific Foundation | 7 |
| `adv` | Advanced Practice Skills | 8 |
| `dx` | Diagnosis and Treatment | 6 |
| `psy` | Psychotherapy and Related Theories | 4 |
| `eth` | Ethical and Legal Principles | 5 |

Cover the breadth of the current ANCC PMHNP-BC test content outline, and don't repeat topics between your two exams. Write in the style of the real exam:
- one best answer out of 4 choices (5 only when the choices are a full scale, like Schedule I–V)
- mostly clinical vignettes, with plausible wrong answers
- correct answers spread evenly across positions
- current US practice, DSM-5-TR and FDA labeling

Questions must be your own. Don't copy them from ANCC, ANA, review books or question banks.

## Format

Your file wraps a JSON array. Keep the wrapper and put the questions inside it as strict JSON:

```js
addQuestions("chatgpt", [
  {
    "id": "gpt-001",
    "exam": 1,
    "d": "dx",
    "topic": "Lithium toxicity",
    "stem": "A patient on lithium for bipolar I disorder starts a new medication from primary care and, a week later, has coarse tremor, diarrhea and confusion. Which newly started medication most likely caused this?",
    "opts": ["Ibuprofen", "Acetaminophen", "Sertraline", "Levothyroxine"],
    "ans": 0,
    "why": "NSAIDs lower renal lithium clearance and can push the level into the toxic range. Acetaminophen is the safer pain reliever for a patient on lithium.",
    "ref": "Lithium prescribing information"
  }
]);
```

- `exam` is 1 or 2. (Claude's bank also holds Mini Exams 7, 8 and 9, as `exam` 3, 4 and 5.)
- `ans` is the 0-based index of the correct choice.
- Select all that apply: `ans` is a list of the right choices, such as `[0, 2, 3]`. Give 5 or 6 choices with at least 2 right and 1 wrong, and end the stem with "Select all that apply." Scoring is all or nothing.
- `why` is a 2–4 sentence rationale, shown right after the learner answers. It should explain why the right answer is right and why the most tempting wrong answer is wrong.
  - Optional longer form: a line break (`\n`) starts a new paragraph, and a paragraph that begins with `Why not the others:` or `Remember:` gets a bold label. Claude's Exam 4 uses this form, with three paragraphs: the explanation, why each wrong choice is wrong, and a one-line takeaway.
- `ref` is a short source.

When you finish, reply with the domain and answer-position counts for each exam, and flag any questions you're unsure about.
