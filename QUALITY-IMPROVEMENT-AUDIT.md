# PMHNP-BC quality improvement audit

**December 16, 2026** · Baseline of 293 questions across 12 exams at `83cef7d` · 20 new questions in Mini Exam 15

**Five original questions directly tested quality improvement or safety systems.** They covered important tools, but a learner could answer all five without choosing how to measure patient experience or interpreting data from an improvement project. Mini Exam 15 adds those decisions in outpatient, inpatient and community settings.

## How the review was scoped

I included an item when choosing the answer required deciding how a service measures, improves or learns from care. I reviewed the [Claude](bank-claude.js), [ChatGPT](bank-chatgpt.js) and [Grok](bank-grok.js) questions. General research methods, individual patient assessment, clinical documentation and change theory were counted separately. The 25 direct questions after expansion are a study inventory. The [ANCC outline](https://www.nursingworld.org/globalassets/study-aids/exam-35-pmhnp-tco_2026-brand-update_final.pdf) does not assign quality improvement a dedicated percentage.

The topic list draws on the ANA *PMHNP Review and Resource Manual*, 5th ed., pp. 68–71, including improvement cycles, measurement, safety culture and health care quality. The references below give practical examples. The app’s domain tags organize feedback and do not imply an official item classification.

## What the original exams tested

| Existing question | Decision the learner must make | What still needed practice |
|---|---|---|
| Exam 1, Q11 · `cl-011` | Use root cause analysis after a sentinel event. | Match other questions about a service to patient feedback, workflow observations or performance data. |
| Exam 8, Q1 · `cl-086` | Compare a pilot result with a prediction during Study. | Set a measurable aim, act on the finding and test a change under different conditions. |
| Exam 8, Q3 · `cl-088` | Apply [Just Culture](https://psnet.ahrq.gov/primer/culture-safety) to human error. | Decide what a rise in voluntary reports can tell the team about harm. |
| Exam 8, Q8 · `cl-093` | Use failure mode and effects analysis before launching a new process. | Map real handoffs, generate possible causes and prioritize common problems. |
| Exam 8, Q14 · `cl-099` | Recognize a process measure in Donabedian’s model. | Choose structure, outcome and balancing measures and define the eligible population. |

Adjacent practice includes maintaining a change (`gpt-067`), documenting a medication error (`gpt-075`) and handing off a patient (`cl-100`). These questions reinforce implementation and safety without directly asking the learner to evaluate the service.

## Worked distinction for the clinic example

**Use a patient survey** when the objective is to learn how patients evaluate the clinic. A satisfaction rating captures an overall judgment. An experience item asks about something patients can report directly, such as how often a clinician explained the next step. [CMS describes this distinction in its CAHPS guidance](https://www.cms.gov/data-research/research/consumer-assessment-healthcare-providers-systems).

A family interview can add depth or describe a caregiver’s own experience. A chart audit can tell you whether staff documented education. A root cause analysis investigates a defined event. Choose the method by identifying whose perspective matters and what the team needs to learn.

## What Mini Exam 15 adds

| Question numbers | Practice decision | Review resource |
|---|---|---|
| 1, 17, 18 · `gpt-126`, `gpt-142`, `gpt-143` | Ask patients about specific experiences, reach people without portal access and compare clinics with different patient populations. | [AHRQ survey analysis guidance](https://www.ahrq.gov/sites/default/files/wysiwyg/cahps/surveys-guidance/helpful-resources/analysis/instructions-for-analyzing-data-50.pdf#page=7) |
| 2, 9, 20 · `gpt-127`, `gpt-134`, `gpt-145` | Define a time-bound aim, adapt a pilot and test it on another shift before spreading it. | IHI on [setting aims](https://www.ihi.org/library/model-for-improvement/setting-aims) and [testing changes](https://www.ihi.org/library/model-for-improvement/testing-changes) |
| 3, 13, 14 · `gpt-128`, `gpt-138`, `gpt-139` | Separate available resources, care delivered and changes in patient health. Check for unintended effects on other patients. | [AHRQ measure types](https://www.ahrq.gov/talkingquality/measures/types.html) and [IHI balancing measures](https://www.ihi.org/library/model-for-improvement/establishing-measures) |
| 4, 12, 16 · `gpt-129`, `gpt-137`, `gpt-141` | Choose a fishbone diagram for possible causes, a Pareto chart for ranked categories or a flowchart for actual steps. | [IHI Quality Improvement Essentials Toolkit](https://www.ihi.org/library/tools/quality-improvement-essentials-toolkit) |
| 5, 10 · `gpt-130`, `gpt-135` | Keep eligible patients in a rate even if no contact was attempted. Distinguish scheduling from completed follow-up in the HEDIS measure. | [CMS denominator exclusions](https://mmshub.cms.gov/measure-lifecycle/measure-specification/develop-specification/denominator/exclusions) and [NCQA follow-up after hospitalization](https://www.ncqa.org/report-cards/health-plans/state-of-health-care-quality-report/follow-up-after-hospitalization-for-mental-illness-fuh/) |
| 6, 15 · `gpt-131`, `gpt-140` | Find a shift relative to a run-chart median and interpret a control-limit signal. A change in a chart alone cannot establish causality. | [How to Measure and Interpret Quality Improvement Data](https://pmc.ncbi.nlm.nih.gov/articles/PMC4858492/) and [control chart rules](https://www.england.nhs.uk/improvement-hub/wp-content/uploads/sites/44/2017/11/A-guide-to-creating-and-interpreting-run-and-control-charts.pdf#page=24) |
| 7 · `gpt-132` | Separate willingness to report from incidence of harm. | [AHRQ PSNet on event reports](https://psnet.ahrq.gov/primer/reporting-patient-safety-events) |
| 8, 19 · `gpt-133`, `gpt-144` | Check access across language groups and recognize equity in the Quintuple Aim. | [IHI Quintuple Aim](https://www.ihi.org/library/topics/quintuple-aim) |
| 11 · `gpt-136` | Distinguish improving local care from conducting research and recognize when review is needed. | [HHS quality improvement FAQs](https://www.hhs.gov/ohrp/regulations-and-policy/guidance/faq/quality-improvement-activities/index.html) |

**Remaining limits.** The questions emphasize clinical judgment and basic interpretation. They do not teach calculation of control limits, full HEDIS abstraction rules or a particular institution’s reporting procedures. For further practice, use a missed item to explain which data you would collect, whose experience the data omit and how you would know the change helped.
