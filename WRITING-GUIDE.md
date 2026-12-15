# Writing guide: PMHNP practice exam questions

You are helping build a bank of original practice questions for the **ANCC PMHNP-BC** (Psychiatric–Mental Health Nurse Practitioner) board exam. Three AI authors (Claude, ChatGPT and Grok) each write their own set. The best questions from all three will be combined into six 30-question practice exams.

## Your file, and the only file you may edit

| You are | Edit only this file | Your ids |
|---|---|---|
| ChatGPT | `bank-chatgpt.js` | `gpt-001`, `gpt-002`, `gpt-003` … |
| Grok | `bank-grok.js` | `grok-001`, `grok-002` … |
| Claude | `bank-claude.js` | `cl-001`, `cl-002` … |

- **Do not edit, rename, reformat or delete any other file** in this folder, including `index.html`, `bank.js`, the other authors' files and this guide.
- Do not read the other authors' files for ideas. Each set should be independent.
- Ids must be unique, never reused, and numbered in order with three digits.

## How many questions

Write **60 questions**, split across the five ANCC domains like this:

| Domain key `d` | Domain | Questions |
|---|---|---|
| `sci` | Scientific Foundation | 14 |
| `adv` | Advanced Practice Skills | 16 |
| `dx` | Diagnosis and Treatment | 12 |
| `psy` | Psychotherapy and Related Theories | 8 |
| `eth` | Ethical and Legal Principles | 10 |

## What each domain covers

- **sci, Scientific Foundation:** neuroanatomy and neurophysiology; neurotransmitters and receptors; pharmacokinetics (absorption, half-life, CYP450 metabolism and interactions) and pharmacodynamics; pharmacogenomics and genetics; stress, endocrine and immune links; research methods, study design, validity and basic statistics.
- **adv, Advanced Practice Skills:** the psychiatric interview and mental status exam; suicide and violence risk assessment; screening tools and rating scales (PHQ-9, GAD-7, AUDIT, CAGE, MoCA, AIMS, CRAFFT and others); physical exam, labs and medical workup, including ruling out medical causes; health promotion and prevention; cultural humility; assessing children, adolescents and older adults; care coordination, quality and health policy.
- **dx, Diagnosis and Treatment:** DSM-5-TR diagnosis across disorders (mood, anxiety, trauma, OCD, psychotic, neurocognitive, substance, personality, neurodevelopmental, eating, sleep); choosing, dosing and monitoring medications; adverse effects and dangerous syndromes (NMS, serotonin syndrome, lithium toxicity, agranulocytosis); interactions; pregnancy, lactation, children and older adults; substance use treatment; ECT, TMS and other somatic treatments.
- **psy, Psychotherapy and Related Theories:** CBT, DBT, IPT, motivational interviewing, psychodynamic and supportive therapy; family and group therapy (including Yalom's factors); crisis intervention; the therapeutic relationship (Peplau's phases); developmental theories (Erikson, Piaget, Freud, Mahler); defense mechanisms; stages of change.
- **eth, Ethical and Legal Principles:** confidentiality, HIPAA and 42 CFR Part 2; duty to warn and protect (Tarasoff); informed consent and decision-making capacity; involuntary commitment and patient rights; mandatory reporting (child, elder and intimate partner abuse); scope of practice and prescriptive authority; ethical principles (autonomy, beneficence, nonmaleficence, justice); boundaries.

Spread your questions across these subtopics. Don't write several questions that test the same fact.

## Question style (match the real ANCC exam)

- **Original questions only.** Never copy or closely paraphrase questions from ANA, ANCC, Prometric, review books, question banks or websites.
- One best answer and **exactly 4 choices**. No "all of the above" or "none of the above".
- Most questions should be **short clinical vignettes** that ask for the best next step, the most likely diagnosis, the drug to avoid, the right monitoring, and so on. Some can be direct knowledge questions.
- Wrong choices must be plausible: real drugs, real diagnoses or real actions that a less-prepared test taker might pick.
- Keep the question stem to 1–4 sentences. Keep choices short, similar in length and grammatically parallel. The correct choice must not stand out by being the longest or most detailed.
- "NOT" and "EXCEPT" questions are allowed but rare (at most 3 of your 60). Write the negative word in capitals.
- **Spread the correct answer evenly.** Across your 60 questions, `"ans"` should be 0, 1, 2 and 3 about 15 times each. Don't make patterns.
- Use generic drug names. Add a brand name in parentheses only when it helps.
- Use US practice, current FDA labeling, DSM-5-TR and current guidelines. If a fact is uncertain or changing, don't write a question about it.
- The patients are fictional. Use a mix of ages, sexes and backgrounds.

## The rationale (`why`)

2–4 sentences. Say why the right answer is right, and briefly why the most tempting wrong answer is wrong. It is shown right after the learner answers, so it should teach. Don't start with "The correct answer is …".

## Exact format

Your file already contains this wrapper. Put your questions inside the square brackets:

```js
/* … comment line … */
addQuestions("chatgpt", [
  {
    "id": "gpt-001",
    "d": "dx",
    "topic": "Lithium toxicity",
    "stem": "A patient on lithium for bipolar I disorder starts a new medication from primary care and, a week later, has coarse tremor, diarrhea and confusion. Which newly started medication most likely caused this?",
    "opts": ["Ibuprofen", "Acetaminophen", "Sertraline", "Levothyroxine"],
    "ans": 0,
    "why": "NSAIDs such as ibuprofen lower renal lithium clearance and can raise the lithium level into the toxic range. Coarse tremor, GI upset and confusion are classic signs of toxicity. Acetaminophen is the safer pain reliever for a patient on lithium.",
    "ref": "Lithium prescribing information"
  },
  {
    "id": "gpt-002",
    ...
  }
]);
```

Fields:
- `id`: your prefix plus a 3-digit number.
- `d`: one of `sci`, `adv`, `dx`, `psy`, `eth`.
- `topic`: 2–6 words.
- `stem`: the question.
- `opts`: exactly 4 strings.
- `ans`: the index of the correct choice, where 0 means the first choice.
- `why`: the rationale.
- `ref`: a short source, such as "DSM-5-TR", "APA schizophrenia guideline 2020" or "Clozapine prescribing information".

**The part inside the brackets must be strict JSON:**
- double quotes only
- no comments
- no trailing comma after the last item
- no line breaks inside strings
- write curly quotes or apostrophes as plain characters, or avoid them

Keep the first line (the comment), the `addQuestions("…", [` line and the final `]);` exactly as they are.

## When you finish

1. Check your own work. Count the questions per domain and how many times each `ans` value is used. Make sure every id is unique and that each `ans` really is the correct choice.
2. Reply with a short summary: the total, the count per domain, the count per answer position, and any questions you are unsure about.
