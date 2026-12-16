# PMHNP-BC medical knowledge audit

**December 16, 2026** · Reviewed 293 questions across 12 exams at `83cef7d` · Follow-up bank of 377 questions across 16 exams

**The biggest gap was interpreting several findings together.** The original questions gave good practice with medication toxicity, abnormal values and psychiatric emergencies. Fewer required the learner to weigh two explanations for the same symptom or decide which test could distinguish them. [Mini Exam 14](index.html) adds 20 such cases. Mini Exam 16 now has 20 medication cases and three short drug identification questions.

## What the blueprint supports

The [ANCC outline, pp. 2–4](https://www.nursingworld.org/globalassets/study-aids/exam-35-pmhnp-tco_2026-brand-update_final.pdf) lists body systems as secondary classifications. It specifically calls for advanced pathophysiology, physical assessment, selection and interpretation of tests, differential diagnosis and medication management. ANCC publishes neither a quota per body system nor a list of specific lab combinations that will appear.

I reviewed stems, answers and teaching points across the [Claude](bank-claude.js), [ChatGPT](bank-chatgpt.js) and [Grok](bank-grok.js) banks. A direct item requires the relevant knowledge to choose the answer. An incidental symptom or a distractor gives weaker evidence. Rows can overlap, so these are examples of coverage, not independent question counts. The IDs below are searchable in the bank files.

## Where the new questions add practice

| ANCC body system | Earlier coverage | Additional decision to practice |
|---|---|---|
| Cardiovascular | QTc risk and clozapine myocarditis (`cl-066`, `cl-013`) | Match ambulatory rhythm monitoring to the frequency of [palpitations](https://www.aafp.org/afp/2017/1215/p784) that precede fear (`gpt-109`). |
| Endocrine | Thyroid disease, prediabetes, hypoglycemia and SIADH (`cl-079`, `cl-072`, `gpt-077`, `grok-056`) | Distinguish adrenal insufficiency from SIADH, triage possible [ketoacidosis](https://www.cdc.gov/diabetes/about/diabetic-ketoacidosis.html) and investigate [calcium elevation during lithium therapy](https://pmc.ncbi.nlm.nih.gov/articles/PMC9780408/) (`gpt-108`, `gpt-110`, `gpt-114`). |
| Gastrointestinal | Clozapine hypomotility, valproate hyperammonemia and cirrhosis (`grok-037`, `grok-049`, `grok-055`) | Interpret alcohol-related patterns and distinguish [liver injury from impaired synthesis](https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder) (`gpt-106`, `gpt-111`). |
| Genitourinary and renal | Lithium-related polyuria and acamprosate dosing (`grok-054`, `gpt-012`) | Evaluate [bacteriuria during delirium](https://www.idsociety.org/practice-guideline/asymptomatic-bacteriuria/), drug accumulation in acute kidney injury and antidepressant selection in advanced renal disease (`gpt-117`, `gpt-125`, `gpt-154`). |
| Head, eyes, ears, nose and throat | Few direct decisions. The existing vomiting case (`cl-017`) includes physical clues. | Recognize progressive asymmetric hearing loss and urgent ocular symptoms after topiramate (`gpt-115`, `gpt-119`). |
| Hematopoietic | B12 deficiency, ANC and SSRI-associated bleeding (`gpt-008`, `cl-063`, `gpt-045`) | Compare alcohol-associated macrocytosis with [iron deficiency](https://www.merckmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia) and inflammatory anemia (`gpt-106`, `gpt-107`). |
| Immune | Medication hypersensitivity risk (`grok-016`, `grok-041`) | Recognize [autoimmune encephalitis](https://pmc.ncbi.nlm.nih.gov/articles/PMC9987224/) and possible lupus nephritis (`gpt-113`, `gpt-123`). |
| Integumentary | Serious drug rash (`grok-041`) | Use mucosal pigmentation or a photosensitive rash to identify systemic illness (`gpt-108`, `gpt-123`). Skin findings remain supporting clues in these cases. |
| Musculoskeletal | Rigidity and CK in neuroleptic malignant syndrome (`grok-051`) | Apply [pediatric alkaline phosphatase ranges](https://www.mayocliniclabs.com/test-catalog/Overview/800001), assess energy deficiency with bone injuries and consider muscle as an AST source (`gpt-116`, `gpt-121`, `gpt-124`). |
| Neurological | Focal seizures, cortical sensation and Wilson disease (`gpt-049`, `gpt-041`, `gpt-063`) | Investigate rapid neurologic deterioration with psychosis (`gpt-113`) and practice localization in [Mini Exam 13](NEUROSCIENCE-AUDIT.md). |
| Psychiatric | Substance-related psychosis and delirium (`cl-054`, `grok-007`) | Use exposure timing to distinguish steroid-associated mania from a primary disorder, then contrast it with recurrent mania during antidepressant treatment (`gpt-112`, `gpt-148`). |
| Reproductive | Postpartum thyroid disease, mood changes and obstetric emergencies (`gpt-032`, `gpt-070`, `gpt-080`) | Interpret [low free T4 with an unexpectedly normal TSH](https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism) after major blood loss and assess amenorrhea in an athlete (`gpt-120`, `gpt-121`). |
| Respiratory | Adult apnea, monitoring after opioid reversal (`cl-074`, `gpt-038`, `grok-042`) | Choose a sleep study for a child with inattention and interpret [respiratory acidosis](https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/respiratory-acidosis) in a confused adult (`gpt-118`, `gpt-122`). |

## Worked pattern for review

**Increased MCV and elevated triglycerides** can accompany sustained heavy alcohol use. Alcohol can enlarge red cells even with normal folate, and heavy intake can raise triglycerides. Neither result establishes alcohol use disorder. See the [hematology review](https://pmc.ncbi.nlm.nih.gov/articles/PMC6826798/) and [NHLBI guidance on high triglycerides](https://www.nhlbi.nih.gov/health/high-blood-triglycerides).

Try `gpt-106` alongside `gpt-008` and `gpt-124`. Ask what else could explain a high MCV or an elevated AST. Then use `gpt-111` to distinguish organ injury from loss of function.

## Prescribing decisions

The original bank already asks which medication treats severe irritability in autism (`cl-112`). The new pediatric case requires the correct **drug and starting dose** for a specified age and weight. Compare the [aripiprazole](https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021436s046s050lbl.pdf) and [risperidone](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00c569bf-3bfa-4869-bc0d-e4b36887b7c1) dosing tables. The age in a vignette alone cannot establish a weight-based dose.

In Mini Exam 16, look for the detail that changes the order. Examples include time off medication (`gpt-149`, `gpt-151`), a strong enzyme inhibitor (`gpt-150`), the exact product being prescribed (`gpt-152`, `gpt-156`), recent opioid exposure (`gpt-153`), lactation and previous response ([LactMed](https://www.ncbi.nlm.nih.gov/books/NBK501186/), `gpt-159`), and the tradeoffs of an antipsychotic switch ([CAMP trial](https://pubmed.ncbi.nlm.nih.gov/21768610/), `gpt-160`).

### Long-acting injectable antipsychotics

| Where to practice | Decision | Source |
|---|---|---|
| Exam 6, Q27 | Decide when a patient can leave after observation. | [Zyprexa Relprevv prescribing information](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=11544cba-64a9-49cb-8d74-da228053b252) |
| Exam 16, Q7 and Q19 | Choose oral coverage for two different products. | [Risperdal Consta](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb34ee82-d2c2-43b8-ba21-2825c0954691) and [Abilify Maintena](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee49f3b1-1650-47ff-9fb1-ea53fe0b92b6) |
| Exam 16, Q17 | Weigh patient preference and adherence when discussing a switch. | [APA schizophrenia guideline, statement 10](https://psychiatryonline.org/doi/10.1176/appi.ajp.2020.177901) |
| Exam 16, Q18 and Q20 | Adjust initiation for renal function and restart after a missed maintenance injection. | [Invega Sustenna prescribing information](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1af14e42-951d-414d-8564-5d5fce138554) |

## Three clinical distinctions clarified in the revision

| Original item | Review note |
|---|---|
| Exam 1, Q18 · `cl-018` | A normal glucose level now isolates recognition of Wernicke encephalopathy. The explanation covers [concurrent treatment if glucose is low](https://www.asam.org/docs/default-source/quality-science/the_asam_clinical_practice_guideline_on_alcohol-1.pdf). |
| Exam 7, Q3 · `cl-063` | The case now confirms the initial low ANC within 24 hours before asking about ongoing monitoring. See the [Clozaril label, Table 1](https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/019758s106lbl.pdf). |
| Exam 7, Q6 · `cl-066` | Repeat ECGs establish persistent prolongation after treatment of reversible contributors. The [citalopram label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bef27fa1-7876-4ce3-834c-a4855aec66c9) calls for discontinuation if QTc remains above 500 ms. |

Coverage is still uneven, particularly for independent skin findings, eye and ear disorders, and infant assessment. Use the question sets for targeted practice. A single example in a system cannot establish mastery or predict a score.
