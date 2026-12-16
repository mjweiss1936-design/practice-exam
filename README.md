# PMHNP Practice Exams

Six untimed practice exams and ten focused mini exams contain 377 questions for PMHNP-BC study. Open [the exam app](index.html) on a computer or tablet. Each question gives immediate feedback and a reference.

## Coverage reviews

- [Difficulty and question design](DIFFICULTY-AUDIT.md) compares the original sets with the ANCC sample, describes revisions and lists the current question counts.
- [Neuroscience](NEUROSCIENCE-AUDIT.md) maps the topics in Mini Exam 13.
- [Medical knowledge](MEDICAL-KNOWLEDGE-AUDIT.md) reviews the 13 body systems and the cases in Mini Exams 14 and 16.
- [Quality improvement](QUALITY-IMPROVEMENT-AUDIT.md) connects earlier questions to the new cases in Mini Exam 15.

For long-acting injectable antipsychotics, try Exam 6, Q27 and Mini Exam 16, Q7 and Q17–20. Finish Mini Exam 16 with three short questions on similar drug names, Q21–23.

## Project files

- `bank.js`: the ANCC domains and per-exam blueprint (`DOMAINS`) and which questions make up each exam (`EXAMS`).
- `bank-claude.js`, `bank-chatgpt.js`, `bank-grok.js`: each AI author's questions (ids `cl-`, `gpt-`, `grok-`). Keep ids stable.
- `WRITING-GUIDE.md`: the instructions given to each author.
- `check_bank.py`: run `python check_bank.py` to check the files, balance and exams.
- `index.html`: the app.

Educational use only, not medical advice. See the Terms of use in the app.
