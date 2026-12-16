/* ChatGPT's questions. Ids: gpt-001, gpt-002, … Strict JSON inside the brackets. See WRITING-GUIDE.md. */
addQuestions("chatgpt", [
  {
    "id": "gpt-001",
    "exam": 1,
    "d": "adv",
    "topic": "Following up a positive PHQ-9 item",
    "stem": "A 46-year-old patient’s PHQ-9 score has fallen from 17 to 5. For the first time, the patient marks “several days” on item 9 about thoughts of death or self-harm. The patient smiles and says, “I’m finally sleeping again.” What should the PMHNP do first?",
    "opts": [
      "Ask which changes have helped the patient sleep better.",
      "Arrange an emergency transfer based on the new response.",
      "Ask about the thoughts and whether they are present now.",
      "Have the patient identify someone to call if symptoms worsen."
    ],
    "ans": 2,
    "why": "A low total score can conceal a new safety concern. Clarify whether the patient describes a passive wish to die, thoughts of self-injury or suicidal thinking, then assess intent, plan, access to means and prior behavior. The response alone does not establish imminent danger or determine the need for emergency transfer.",
    "ref": "Ayer et al., Clinical Pathway for Suicide Risk Screening in Adult Primary Care, step 2"
  },
  {
    "id": "gpt-002",
    "exam": 1,
    "d": "sci",
    "topic": "Smoking cessation and clozapine",
    "stem": "A patient who smokes a pack of cigarettes daily enters a smoke-free residential program and starts a nicotine patch. Five days later, the patient is unusually drowsy and drools more than usual. The clozapine dose is unchanged. Which change best explains these findings?",
    "opts": [
      "Loss of CYP1A2 induction slows clozapine clearance.",
      "Nicotine from the patch inhibits clozapine metabolism.",
      "Loss of CYP1A2 inhibition speeds clozapine clearance.",
      "Nicotine from the patch increases clozapine absorption."
    ],
    "ans": 0,
    "why": "Polycyclic aromatic hydrocarbons in cigarette smoke induce CYP1A2, an enzyme that metabolizes clozapine. The patch supplies nicotine without the smoke, so enzyme activity falls and clozapine levels can rise within days. New sedation after smoking cessation warrants prompt assessment of the dose and drug level.",
    "ref": "Clozapine prescribing information, Drug Interactions · VA Tobacco Use Disorder Quick Reference Guide"
  },
  {
    "id": "gpt-003",
    "exam": 1,
    "d": "dx",
    "topic": "Longitudinal course of psychosis",
    "stem": "A 26-year-old has had daily auditory hallucinations, persecutory delusions and declining work performance for 14 months. A major depressive episode lasted the first two months. Mood has been normal since then, but the psychosis persists. Evaluation excludes substance and medical causes. Which diagnosis best fits the course?",
    "opts": [
      "Major depressive disorder with psychotic features",
      "Schizoaffective disorder, depressive type",
      "Schizophreniform disorder",
      "Schizophrenia"
    ],
    "ans": 3,
    "why": "Schizophrenia best fits the prolonged psychosis and functional decline because depression occupied only two of the 14 months. Schizoaffective disorder requires at least two weeks of delusions or hallucinations outside a major mood episode. It also requires major mood episodes during most of the illness, which rules it out here.",
    "ref": "DSM-5-TR, Schizophrenia Spectrum and Other Psychotic Disorders"
  },
  {
    "id": "gpt-004",
    "exam": 1,
    "d": "psy",
    "topic": "Yalom’s therapeutic factors",
    "stem": "Several group members tell a patient, “When you give advice as soon as we start talking, we stop sharing.” The patient replies, “I thought I was being helpful. Now I understand why my partner shuts down when I offer solutions.” Which therapeutic factor is most evident?",
    "opts": ["Universality", "Interpersonal learning", "Group cohesiveness", "Imitative behavior"],
    "ans": 1,
    "why": "Interpersonal learning occurs when the patient uses direct feedback to recognize how offering advice affects others. Universality would mean discovering that others share the same experience, while cohesiveness describes a sense of belonging in the group.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., p. 158"
  },
  {
    "id": "gpt-005",
    "exam": 1,
    "d": "eth",
    "topic": "Collateral information and confidentiality",
    "stem": "An adult with decision-making capacity has asked the PMHNP to share no information with family. A sibling calls to describe changes in the adult’s behavior and asks whether the adult kept yesterday’s appointment. No serious or imminent threat is apparent. Which response is consistent with HIPAA?",
    "opts": [
      "“I can confirm attendance if we leave out the details of the visit.”",
      "“I can listen to what you’ve noticed, but I can’t confirm a visit.”",
      "“I need a signed release before I can hear your observations.”",
      "“I can discuss the visit if you’re listed as the emergency contact.”"
    ],
    "ans": 1,
    "why": "HIPAA permits a clinician to receive relevant information from family even when a patient objects to disclosure. Confirming attendance would itself reveal protected information. An emergency contact listing does not override this patient’s objection.",
    "ref": "HHS Office for Civil Rights, HIPAA FAQ on family concerns when an adult patient objects"
  },
  {
    "id": "gpt-006",
    "exam": 1,
    "d": "sci",
    "topic": "Early language development",
    "stem": "At a 24-month visit, a parent reports that a child follows simple directions and has a vocabulary of 40 words across the two languages spoken at home. Which additional finding most clearly warrants further language assessment now?",
    "opts": [
      "The child does not yet ask questions beginning with “why.”",
      "The child does not yet tell a parent about an event at daycare.",
      "The child does not yet state a first name when asked.",
      "The child does not yet put two words together in any language."
    ],
    "ans": 3,
    "why": "Most children combine at least two words by 24 months, such as “Daddy go.” Consider skills across both languages and evaluate a missed milestone without attributing the delay to bilingual exposure. Saying a first name on request and asking “why” are later milestones, typically assessed at age three.",
    "ref": "CDC developmental milestones, ages 2–4 · ASHA, Learning More Than One Language"
  },
  {
    "id": "gpt-007",
    "exam": 1,
    "d": "adv",
    "topic": "Motivational interviewing",
    "stem": "A patient rates the importance of reducing cannabis use as 4 on a scale from 0 to 10. Which follow-up question is most likely to elicit the patient’s own reasons for changing?",
    "opts": [
      "“What makes it a 4 for you instead of a 1?”",
      "“What keeps it from being an 8 for you?”",
      "“How confident are you that you could cut down?”",
      "“What do you like about your current routine?”"
    ],
    "ans": 0,
    "why": "Asking why the rating is a 4 instead of a 1 invites the patient to explain why change matters. This is a way to elicit change talk. Asking why the rating falls short of 8 can draw out reasons to keep using, known as sustain talk.",
    "ref": "SAMHSA TIP 35, exhibit 3.9, The Importance Ruler"
  },
  {
    "id": "gpt-008",
    "exam": 1,
    "d": "dx",
    "topic": "Cognitive symptoms and macrocytosis",
    "stem": "A 68-year-old is referred for low mood and forgetfulness. Examination reveals reduced vibration sense at both ankles and an unsteady gait. Hemoglobin is 10.8 g/dL and mean corpuscular volume is 112 fL. Which deficiency best accounts for both the blood count and the neurologic findings?",
    "opts": ["Folate", "Thiamine", "Cobalamin", "Iron"],
    "ans": 2,
    "why": "Cobalamin (vitamin B12) deficiency can cause macrocytic anemia and damage the spinal cord pathways that carry vibration and position sense. Folate deficiency can also raise the mean corpuscular volume above 100 fL, but it rarely explains this pattern of sensory loss.",
    "ref": "Merck Manual Professional, Vitamin B12 Deficiency"
  },
  {
    "id": "gpt-009",
    "exam": 1,
    "d": "sci",
    "topic": "Dopamine pathways",
    "stem": "A patient’s hallucinations diminish after starting risperidone. Two months later, the patient reports missed periods and milky nipple discharge. A pregnancy test is negative and serum prolactin is elevated. Blockade of dopamine D2 receptors in which pathway accounts for the new symptoms?",
    "opts": ["Mesolimbic", "Tuberoinfundibular", "Nigrostriatal", "Mesocortical"],
    "ans": 1,
    "why": "Tuberoinfundibular dopamine normally restrains prolactin release from the anterior pituitary. D2 blockade lifts that restraint, and the resulting prolactin elevation can cause galactorrhea and amenorrhea. Mesolimbic blockade helps explain the improvement in hallucinations, while nigrostriatal blockade can cause parkinsonism.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., p. 310"
  },
  {
    "id": "gpt-010",
    "exam": 1,
    "d": "adv",
    "topic": "Alcohol withdrawal risk prediction",
    "stem": "A patient admitted for pancreatitis reports daily heavy drinking and a prior withdrawal seizure. The patient is alert and has no tremor or sweating. Which instrument is designed to estimate the risk of developing complicated alcohol withdrawal during this admission?",
    "opts": ["AUDIT-C", "CIWA-Ar", "COWS", "PAWSS"],
    "ans": 3,
    "why": "The Prediction of Alcohol Withdrawal Severity Scale (PAWSS) estimates future risk in medically ill inpatients. CIWA-Ar measures current alcohol withdrawal symptoms, which can be minimal early on even in a patient at high risk. A prior withdrawal seizure is an important warning sign.",
    "ref": "ASAM Clinical Practice Guideline on Alcohol Withdrawal Management, recommendation VII.12"
  },
  {
    "id": "gpt-011",
    "exam": 1,
    "d": "eth",
    "topic": "Decision-making capacity",
    "stem": "A patient with pneumonia consistently declines antibiotics and accurately compares the benefits and risks of oral and IV therapy. The patient says, “Pneumonia can kill people, but my lungs were replaced with steel last year, so this X-ray must belong to someone else.” Which component of decision-making capacity is most directly impaired?",
    "opts": [
      "Recognizing personal consequences of the illness",
      "Understanding the information about treatment",
      "Comparing the consequences of available options",
      "Communicating a consistent treatment choice"
    ],
    "ans": 0,
    "why": "Appreciation means recognizing that the illness and its consequences apply to oneself. This patient can explain and compare treatment options, demonstrating understanding and reasoning. The belief about the lungs prevents the patient from appreciating the personal risk of refusing care.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., p. 18"
  },
  {
    "id": "gpt-012",
    "exam": 1,
    "d": "dx",
    "topic": "Medication selection for alcohol use disorder",
    "stem": "A patient with alcohol use disorder has completed withdrawal treatment, is abstinent and wants medication to support counseling. The patient takes prescribed oxycodone daily for cancer pain and has a stable creatinine clearance of 42 mL/min. Which regimen is most appropriate?",
    "opts": [
      "Acamprosate 333 mg three times daily",
      "Acamprosate 666 mg three times daily",
      "Naltrexone 50 mg once daily",
      "Naltrexone extended-release 380 mg IM every four weeks"
    ],
    "ans": 0,
    "why": "Acamprosate supports abstinence after withdrawal. At a creatinine clearance of 42 mL/min, the recommended dose is 333 mg three times daily, half the usual dose. Acamprosate is contraindicated at 30 mL/min or less. Both forms of naltrexone are contraindicated with ongoing oxycodone use because they block opioid analgesia and can precipitate withdrawal in a patient with physical opioid dependence.",
    "ref": "Acamprosate, naltrexone tablets and Vivitrol prescribing information, sections on dosing and contraindications"
  },
  {
    "id": "gpt-013",
    "exam": 1,
    "d": "psy",
    "topic": "Bowen family systems theory",
    "stem": "When two parents disagree about money, each privately asks their 15-year-old to persuade the other. The parents stop arguing with one another, but the teenager becomes anxious before payday. Which Bowen family systems concept best describes the way the parents manage their tension?",
    "opts": ["Differentiation of self", "Emotional cutoff", "Triangulation", "Multigenerational transmission"],
    "ans": 2,
    "why": "Triangulation occurs when two people manage tension by drawing in a third person. Recruiting the teenager as a go-between eases conflict for the parents while leaving their disagreement unresolved. Emotional cutoff would involve managing unresolved attachment through distance or reduced contact.",
    "ref": "Bowen Center for the Study of the Family, Triangles"
  },
  {
    "id": "gpt-014",
    "exam": 1,
    "d": "adv",
    "topic": "Thought process on the mental status exam",
    "stem": "Asked when sleep problems began, a patient replies at a normal pace, “We moved in April. The movers got lost because two streets have the same name. I had to draw them a map. We finally unpacked in May, and that’s when I stopped sleeping.” How should the PMHNP document the thought process?",
    "opts": ["Tangentiality", "Circumstantiality", "Flight of ideas", "Perseveration"],
    "ans": 1,
    "why": "Circumstantiality is evident when the patient gives unnecessary details but eventually answers the question with “May.” A tangential response would leave the original question unanswered. Flight of ideas typically involves rapid shifts from one topic to another.",
    "ref": "StatPearls, Mental Status Examination, Thought Process"
  },
  {
    "id": "gpt-015",
    "exam": 1,
    "d": "sci",
    "topic": "CYP2C19 and citalopram exposure",
    "stem": "A 34-year-old with normal liver function has a partial response to citalopram 20 mg daily. An existing pharmacogenomic report identifies the patient as a CYP2C19 poor metabolizer. What is the maximum daily dose of citalopram for this patient under US labeling?",
    "opts": ["10 mg", "20 mg", "30 mg", "40 mg"],
    "ans": 1,
    "why": "Reduced CYP2C19 activity increases exposure to citalopram at a given dose, raising concern for dose-related QT prolongation. The usual adult maximum of 40 mg drops to 20 mg daily in a CYP2C19 poor metabolizer, even in a younger adult with normal liver function.",
    "ref": "Celexa prescribing information, sections 2.2 and 5.2"
  },
  {
    "id": "gpt-016",
    "exam": 1,
    "d": "adv",
    "topic": "Postpartum psychiatric emergency",
    "stem": "Eight days after delivery, a patient arrives at the clinic with a partner and newborn. The patient has barely slept for three nights and insists that the baby was switched at birth because a voice confirmed it. The patient denies thoughts of harming anyone. What is the priority action?",
    "opts": [
      "Ask the partner to manage nighttime feeds and reassess in the morning.",
      "Complete a postpartum depression screen to determine the level of care.",
      "Arrange an urgent outpatient consultation after the patient rests at home.",
      "Supervise the patient and infant and arrange emergency evaluation."
    ],
    "ans": 3,
    "why": "A fixed false belief about the infant and a new hallucination soon after delivery suggest postpartum psychosis. Protect both patient and infant and obtain immediate medical and psychiatric evaluation, usually followed by hospitalization. Neither a denial of harmful intent nor a low depression screening score establishes safety when reality testing is impaired.",
    "ref": "ACOG, Summary of Perinatal Mental Health Conditions, Postpartum Psychosis"
  },
  {
    "id": "gpt-017",
    "exam": 1,
    "d": "eth",
    "topic": "Cultural formulation",
    "stem": "A patient referred for panic attacks says through a qualified interpreter, “My family calls these spells a loss of balance in the spirit.” The medical evaluation is reassuring. Which question best begins a cultural formulation of the problem?",
    "opts": [
      "“Would you like me to explain how panic affects your body?”",
      "“How often do the spells cause you to miss a day of work?”",
      "“What does losing balance in the spirit mean to you?”",
      "“Which treatments has your family suggested for these spells?”"
    ],
    "ans": 2,
    "why": "Start by eliciting the patient’s own meaning for the expression. The family’s explanation may differ from the patient’s understanding. Asking about suggested remedies can be valuable later, once the clinician understands what the patient believes is happening.",
    "ref": "APA, DSM-5-TR Cultural Formulation Interview, Cultural Definition of the Problem"
  },
  {
    "id": "gpt-018",
    "exam": 1,
    "d": "adv",
    "topic": "Instrumental activities of daily living",
    "stem": "A 78-year-old with increasing forgetfulness reports being fully independent. Which observation by the patient’s spouse indicates a decline in an instrumental activity of daily living?",
    "opts": [
      "“I’ve taken over sorting and scheduling the pills.”",
      "“I have to guide my spouse’s arms into a shirt now.”",
      "“I now help my spouse move from the bed to a chair.”",
      "“I now help my spouse wash and dry in the shower.”"
    ],
    "ans": 0,
    "why": "Managing medications is an instrumental activity that supports independent living and requires planning and memory. Dressing, transferring and bathing are basic activities of daily living. Asking who actually organizes and gives the medicines can uncover a loss of independence that a general question misses.",
    "ref": "Lawton–Brody IADL Scale · ANA PMHNP Review and Resource Manual, 5th ed., p. 200"
  },
  {
    "id": "gpt-019",
    "exam": 1,
    "d": "sci",
    "topic": "Serotonin toxicity on physical examination",
    "stem": "A patient taking venlafaxine and quetiapine develops fever, agitation and diaphoresis several hours after starting tramadol. During emergency evaluation, which finding most strongly favors serotonin syndrome over neuroleptic malignant syndrome?",
    "opts": ["Fluctuating blood pressure", "Elevated creatine kinase", "Generalized lead-pipe rigidity", "Inducible ankle clonus"],
    "ans": 3,
    "why": "Inducible ankle clonus with agitation or sweating strongly supports serotonin toxicity after tramadol is added to venlafaxine. Both drugs increase serotonergic activity. Neuroleptic malignant syndrome more typically causes sustained lead-pipe rigidity. Blood pressure changes and elevated creatine kinase can occur in either syndrome.",
    "ref": "Merck Manual Professional, Serotonin Syndrome · Tramadol prescribing information, Serotonin Syndrome Risk"
  },
  {
    "id": "gpt-020",
    "exam": 1,
    "d": "psy",
    "topic": "Exposure and response prevention",
    "stem": "A patient with obsessive-compulsive disorder spends an hour rereading routine emails and asking a coworker to check for offensive wording. The patient and PMHNP agree to start exposure and response prevention with a low-stakes message. Which assignment best implements this treatment?",
    "opts": [
      "Ask a coworker to approve the message once before sending it.",
      "Keep a record of each feared consequence and estimate its likelihood.",
      "Send it after one routine review and forgo reassurance.",
      "Read the draft repeatedly until the anxiety subsides, then send it."
    ],
    "ans": 2,
    "why": "Sending the email after a routine review exposes the patient to uncertainty. Resisting further checks and requests for reassurance is the response prevention step. Even a single coworker approval keeps the reassurance ritual in place.",
    "ref": "International OCD Foundation, Exposure and Response Prevention Therapy"
  },
  {
    "id": "gpt-021",
    "exam": 1,
    "d": "dx",
    "topic": "Persistent irritability in childhood",
    "stem": "For 15 months, a 9-year-old has had severe outbursts over minor frustrations four or five times a week at home and school. Parents and teachers describe an angry mood most of the day nearly every day between outbursts. There have been no symptom-free months and no episodes of mania or hypomania. Which diagnosis best fits?",
    "opts": [
      "Disruptive mood dysregulation disorder",
      "Oppositional defiant disorder",
      "Bipolar I disorder",
      "Intermittent explosive disorder"
    ],
    "ans": 0,
    "why": "Frequent outbursts across settings and persistent irritability between them for over a year support disruptive mood dysregulation disorder (DMDD). Bipolar I disorder requires a distinct manic episode. When a child meets criteria for both DMDD and oppositional defiant disorder, DMDD takes diagnostic precedence.",
    "ref": "DSM-5-TR, Disruptive Mood Dysregulation Disorder, criteria A–J"
  },
  {
    "id": "gpt-022",
    "exam": 1,
    "d": "adv",
    "topic": "Levels of prevention",
    "stem": "A school district asks a PMHNP to design a secondary prevention program for adolescent depression. Which activity best meets that goal?",
    "opts": [
      "Teach all incoming students strategies for coping with stress.",
      "Screen for depression and follow up on positive results.",
      "Coordinate school reentry for students hospitalized with depression.",
      "Offer a relapse prevention group to students in remission."
    ],
    "ans": 1,
    "why": "Screening with follow-up is secondary prevention because it aims to identify illness early and connect students with care. Teaching coping skills before illness develops is primary prevention. Reentry support and relapse prevention address the impact of an established illness and are tertiary prevention.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., pp. 129–130"
  },
  {
    "id": "gpt-023",
    "exam": 1,
    "d": "sci",
    "topic": "Electrolyte shifts during refeeding",
    "stem": "A severely malnourished adolescent with anorexia nervosa has a normal serum phosphorus concentration on admission. Two days after nutritional rehabilitation begins, the patient develops muscle weakness and the phosphorus level falls to 1.3 mg/dL. Which mechanism best explains this change?",
    "opts": [
      "Increased renal phosphate loss from excess parathyroid hormone",
      "Reduced intestinal phosphate absorption from vitamin D deficiency",
      "Movement of phosphate out of cells during muscle breakdown",
      "Movement of phosphate into cells in response to insulin"
    ],
    "ans": 3,
    "why": "Starvation can deplete total body phosphate even when the serum level initially appears normal. During refeeding, carbohydrate intake stimulates insulin release and drives phosphate into cells. The resulting hypophosphatemia can cause profound weakness. Muscle breakdown would release phosphate into the blood and tend to raise the level.",
    "ref": "StatPearls, Refeeding Syndrome, Pathophysiology"
  },
  {
    "id": "gpt-024",
    "exam": 1,
    "d": "eth",
    "topic": "Advocacy for school accommodations",
    "stem": "A public high school student with an anxiety disorder earns good grades but frequently leaves timed tests unfinished because panic symptoms disrupt concentration. The family asks how to obtain testing accommodations. Which recommendation should the PMHNP make?",
    "opts": [
      "Request a Section 504 evaluation and document how symptoms affect testing.",
      "Submit the diagnosis as authorization for the school to double testing time.",
      "Request a special education placement before discussing testing changes.",
      "Wait for a decline in course grades to demonstrate educational impairment."
    ],
    "ans": 0,
    "why": "Concentrating is a major life activity, and good grades do not rule out a substantial limitation. An individualized Section 504 evaluation allows the school team to consider the student’s functional needs and appropriate accommodations. A clinician’s diagnosis alone does not guarantee a particular amount of extra time.",
    "ref": "US Department of Education, Section 504 Protections for Students with Anxiety Disorders"
  },
  {
    "id": "gpt-025",
    "exam": 1,
    "d": "dx",
    "topic": "Antidepressant selection and tolerability",
    "stem": "An adult with recurrent major depressive disorder has early morning awakening, poor appetite and unwanted weight loss. Sertraline previously relieved the depression but caused anorgasmia. The patient wants to minimize sexual adverse effects and would welcome improved sleep and appetite. Which medication best fits these priorities?",
    "opts": ["Bupropion XL", "Escitalopram", "Mirtazapine", "Venlafaxine XR"],
    "ans": 2,
    "why": "Mirtazapine commonly causes sleepiness and increased appetite and generally carries a lower risk of sexual dysfunction than SSRIs. Bupropion is also less likely to cause sexual dysfunction, but it can worsen insomnia and reduce appetite. Discuss daytime sedation and weight change when choosing mirtazapine.",
    "ref": "Cochrane review CD006528 · Wellbutrin XL prescribing information, Adverse Reactions"
  },
  {
    "id": "gpt-026",
    "exam": 1,
    "d": "adv",
    "topic": "Recovery after a first episode of psychosis",
    "stem": "After a first episode of psychosis, a student wants to return to college this term. Symptoms are stable, but the student is worried about concentration and asks for help negotiating a reduced load and talking to instructors. Which coordinated specialty care referral best matches the student's immediate goal?",
    "opts": [
      "Cognitive remediation to practice sustained attention and working memory",
      "Individual therapy to address anxiety about discussing the illness",
      "Peer support to rehearse conversations about returning to campus",
      "Supported education to coordinate a return plan with the student"
    ],
    "ans": 3,
    "why": "Supported education addresses participation in school and can help the student plan a workable schedule and request accommodations. Cognitive remediation might improve attention, but it does not directly address the immediate need to negotiate a return. The student’s goal determines which service to prioritize.",
    "ref": "NIMH, Recovery After an Initial Schizophrenia Episode (RAISE), Coordinated Specialty Care"
  },
  {
    "id": "gpt-027",
    "exam": 1,
    "d": "psy",
    "topic": "Erikson’s stages of psychosocial development",
    "stem": "A 9-year-old with a reading disorder says, “Everyone else can finish a book. I’m no good at anything.” Which intervention most directly supports the central developmental task Erikson described for this age?",
    "opts": [
      "Let the child choose the order of the morning routine.",
      "Set reachable reading goals and praise progress.",
      "Encourage the child to invent stories and direct pretend play.",
      "Explore how different peer groups influence the child’s values."
    ],
    "ans": 1,
    "why": "During industry versus inferiority, school-age children build competence by mastering meaningful tasks. Achievable goals let this child see evidence of progress in an area of difficulty. Choosing routines promotes autonomy, while directing pretend play more closely reflects the preschool task of initiative.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., table 3–2, pp. 50–51"
  },
  {
    "id": "gpt-028",
    "exam": 1,
    "d": "sci",
    "topic": "Adrenergic effects of prazosin",
    "stem": "After the first bedtime dose of prazosin for PTSD-related nightmares, a patient becomes lightheaded on standing. Blood pressure falls from 122/76 mm Hg supine to 92/58 mm Hg standing. Which receptor action most directly explains this response?",
    "opts": [
      "Stimulation of central alpha-2 receptors",
      "Blockade of cardiac beta-1 receptors",
      "Blockade of vascular alpha-1 receptors",
      "Stimulation of vascular beta-2 receptors"
    ],
    "ans": 2,
    "why": "Standing normally triggers alpha-1-mediated vasoconstriction to help maintain blood pressure. Prazosin blocks this response, making orthostatic symptoms especially likely after the first dose. Clonidine can also lower blood pressure, but it acts mainly by stimulating central alpha-2 receptors and decreasing sympathetic outflow.",
    "ref": "Prazosin prescribing information, Clinical Pharmacology and Warnings"
  },
  {
    "id": "gpt-029",
    "exam": 1,
    "d": "eth",
    "topic": "Fair allocation of care",
    "stem": "A clinic’s same-day appointments usually go to patients who can call as soon as the phone lines open. Many hourly workers cannot call then. The PMHNP proposes assigning these limited appointments by clinical urgency instead of call order. Which ethical principle most directly supports this change?",
    "opts": ["Beneficence", "Justice", "Fidelity", "Autonomy"],
    "ans": 1,
    "why": "Justice concerns how a limited resource is distributed and whether patients have a fair opportunity to receive care. Beneficence supports promoting patient welfare generally. The specific issue here is who gets access when appointment slots are scarce.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., p. 18"
  },
  {
    "id": "gpt-030",
    "exam": 1,
    "d": "dx",
    "topic": "Early trauma response",
    "stem": "Three weeks ago, a patient witnessed a fatal collision. Since then, the patient has had intrusive memories, nightmares and flashbacks of the crash, tries to suppress thoughts about it and avoids the intersection. Insomnia, hypervigilance, exaggerated startle and poor concentration have made work impossible. Which diagnosis is most appropriate now?",
    "opts": ["Acute stress disorder", "Posttraumatic stress disorder", "Adjustment disorder with anxiety", "Panic disorder"],
    "ans": 0,
    "why": "Acute stress disorder requires at least nine symptoms lasting from three days to one month after trauma, with significant distress or impairment. This patient has three intrusion symptoms, two forms of avoidance and four arousal symptoms. Posttraumatic stress disorder requires symptoms lasting more than one month, even when impairment is already severe.",
    "ref": "DSM-5-TR, Acute Stress Disorder and Posttraumatic Stress Disorder"
  },
  {
    "id": "gpt-031",
    "exam": 2,
    "d": "adv",
    "topic": "Interpreting a bipolar screen",
    "stem": "A patient being evaluated for recurrent depression endorses nine symptoms on the Mood Disorder Questionnaire (MDQ) and rates their impact as serious. On review, the patient says the symptoms occurred at different times and no two occurred together. How should the PMHNP interpret the standard adult MDQ?",
    "opts": [
      "The screen is positive because the symptom count and impairment thresholds are met.",
      "The screen is negative because the symptoms did not cluster in time.",
      "The screen is positive for bipolar II disorder because the symptoms occurred separately.",
      "The screen is indeterminate until the duration of each symptom is established."
    ],
    "ans": 1,
    "why": "The standard MDQ requires at least seven endorsed symptoms, several occurring together, and at least moderate impairment. The negative result here reflects the missing time cluster. A high symptom count alone cannot establish bipolar disorder, and a negative screen still warrants a clinical history if suspicion persists.",
    "ref": "Hirschfeld et al., Mood Disorder Questionnaire, standard scoring instructions"
  },
  {
    "id": "gpt-032",
    "exam": 2,
    "d": "sci",
    "topic": "Postpartum thyrotoxicosis",
    "stem": "Ten weeks after delivery, a patient reports anxiety, heat intolerance and palpitations. TSH is suppressed, free T4 is elevated and TSH receptor antibodies are negative. The thyroid is painless with low blood flow on Doppler ultrasound. Which mechanism best explains the symptoms?",
    "opts": [
      "Antibody stimulation of thyroid hormone synthesis",
      "Autonomous hormone synthesis by a toxic nodule",
      "Increased pituitary stimulation of the thyroid",
      "Release of stored hormone from inflamed follicles"
    ],
    "ans": 3,
    "why": "Early postpartum onset, negative TSH receptor antibodies and low thyroid blood flow favor the thyrotoxic phase of postpartum thyroiditis. Injured follicles leak stored hormone. Graves disease usually increases glandular blood flow because antibodies stimulate new hormone synthesis.",
    "ref": "American Thyroid Association, Postpartum Thyroiditis · Ide et al., Thyroid, 2014"
  },
  {
    "id": "gpt-033",
    "exam": 2,
    "d": "dx",
    "topic": "Mania and duration criteria",
    "stem": "A 27-year-old with two past major depressive episodes develops four days of expansive mood, increased energy, grandiosity, pressured speech, minimal need for sleep and reckless spending. Hospitalization is necessary on day four because of dangerous behavior. Symptoms resolve with treatment on day six. There is no psychosis, substance exposure or medical cause. Which diagnosis fits best?",
    "opts": ["Bipolar I disorder", "Bipolar II disorder", "Cyclothymic disorder", "Other specified bipolar and related disorder"],
    "ans": 0,
    "why": "The elevated episode qualifies as mania because its severity required hospitalization, even though it lasted less than a week. One manic episode establishes bipolar I disorder. Four days may suggest hypomania, but the need for hospitalization because of the episode rules out that classification.",
    "ref": "DSM-5-TR, Bipolar I Disorder, manic episode criteria A and C"
  },
  {
    "id": "gpt-034",
    "exam": 2,
    "d": "eth",
    "topic": "Record access under HIPAA",
    "stem": "An adult requests a copy of the entire outpatient record. The clinic maintains a shared progress note, medication orders, symptom scale results and a therapist’s separate personal notes analyzing the content of counseling sessions. Which material falls outside the patient’s usual HIPAA right of access?",
    "opts": [
      "The shared progress note summarizing treatment response",
      "The symptom scale scores used in treatment planning",
      "The therapist’s separately maintained analysis of sessions",
      "The medication orders entered during psychotherapy visits"
    ],
    "ans": 2,
    "why": "HIPAA generally excludes a therapist’s separate analysis of counseling conversations from the patient’s right of access. Routine progress summaries, treatment plans and test results do not become psychotherapy notes simply because a therapist wrote them. State law may give the patient broader access.",
    "ref": "HHS Office for Civil Rights, psychotherapy notes and access rights, 45 CFR §§ 164.501 and 164.524"
  },
  {
    "id": "gpt-035",
    "exam": 2,
    "d": "psy",
    "topic": "Matching CBT-I techniques to maintaining factors",
    "stem": "A patient with chronic insomnia dozes on the sofa but becomes alert on getting into bed. The patient then spends hours in bed checking the time and reading work messages. Which CBT-I intervention most directly targets the learned association between bed and wakefulness?",
    "opts": [
      "Calculate a shorter sleep window from the average time asleep.",
      "Challenge the prediction that a poor night will ruin the next day.",
      "Leave bed when unable to sleep and return only when sleepy.",
      "Practice progressive muscle relaxation before getting into bed."
    ],
    "ans": 2,
    "why": "Stimulus control rebuilds the association between bed and sleep by moving prolonged wakefulness out of bed. A shorter sleep window is sleep restriction, which increases sleep pressure and consolidates sleep. Both belong in CBT-I, but the conditioned alertness on entering bed points to stimulus control.",
    "ref": "AASM, Behavioral and Psychological Treatments for Chronic Insomnia Disorder in Adults, 2021"
  },
  {
    "id": "gpt-036",
    "exam": 2,
    "d": "adv",
    "topic": "Registration and delayed recall",
    "stem": "During a cognitive examination, an older adult repeats only one of three words despite several presentations. Five minutes later the patient recalls that one word without a cue. Which interpretation of the memory findings is most defensible?",
    "opts": [
      "Incomplete registration limits conclusions about delayed retention.",
      "The delayed score demonstrates rapid loss of stored information.",
      "Recall of the learned word establishes intact new learning.",
      "The pattern establishes a retrieval deficit that cues will correct."
    ],
    "ans": 0,
    "why": "Delayed recall can test retention only for material the patient registered. The patient retained the one word demonstrably learned, so the other two omissions cannot establish rapid forgetting. Check attention, hearing and comprehension before retesting learning and recall.",
    "ref": "Merck Manual, Mental Status Testing · Clinical Assessment in Neurology, cognitive examination"
  },
  {
    "id": "gpt-037",
    "exam": 2,
    "d": "sci",
    "topic": "Topiramate and acid–base balance",
    "stem": "A patient taking topiramate for migraine prevention reports fatigue, tingling and rapid breathing. Serum sodium is 140 mEq/L, chloride 114 mEq/L and bicarbonate 16 mEq/L. Albumin and kidney function are normal. There is no diarrhea. Which process best explains the laboratory pattern?",
    "opts": [
      "Increased lactate production from impaired tissue perfusion",
      "Increased bicarbonate retention in response to hypoventilation",
      "Accumulation of ketoacids from reduced carbohydrate intake",
      "Renal bicarbonate loss from carbonic anhydrase inhibition"
    ],
    "ans": 3,
    "why": "The anion gap is 140 − (114 + 16) = 10 mEq/L, consistent with a normal-gap metabolic acidosis. Topiramate inhibits renal carbonic anhydrase, causing bicarbonate loss and a compensatory rise in chloride. Lactic acidosis and ketoacidosis typically raise the anion gap.",
    "ref": "Topamax prescribing information, Metabolic Acidosis"
  },
  {
    "id": "gpt-038",
    "exam": 2,
    "d": "dx",
    "topic": "A negative home sleep apnea test",
    "stem": "Despite remission of depressed mood, a patient still falls asleep during meetings. The patient sleeps eight hours nightly, snores loudly and has witnessed breathing pauses and hypertension. A technically adequate home sleep apnea test shows a respiratory event index of 3 per hour. What is the next diagnostic step?",
    "opts": [
      "Repeat the same home test on a second night.",
      "Obtain attended overnight polysomnography.",
      "Proceed directly to a daytime multiple sleep latency test.",
      "Use a sleepiness questionnaire to exclude sleep apnea."
    ],
    "ans": 1,
    "why": "Persistent clinical suspicion after one negative home test warrants overnight polysomnography. A home test can underestimate event frequency because monitoring time may exceed actual sleep time. Repeating the home test can miss the same problem, and a daytime latency test does not resolve the breathing question.",
    "ref": "AASM, Diagnostic Testing for Adult Obstructive Sleep Apnea, recommendation 3"
  },
  {
    "id": "gpt-039",
    "exam": 2,
    "d": "eth",
    "topic": "Effective communication and informed consent",
    "stem": "A Deaf adult uses American Sign Language. During consent for a medication with serious risks, prior exchanges in writing led to misunderstandings. A hearing partner offers to interpret. The patient requests a qualified interpreter and does not want the partner to interpret. What should the clinic arrange?",
    "opts": [
      "Provide a qualified interpreter at clinic expense for the consent discussion.",
      "Use the partner after documenting the partner’s willingness to interpret.",
      "Use written information with the partner available to clarify unfamiliar terms.",
      "Arrange a qualified interpreter and bill the patient only for interpreter time."
    ],
    "ans": 0,
    "why": "The clinic is responsible for effective communication during a complex consent discussion and cannot pass the cost of necessary aids to the patient. A willing companion alone does not satisfy the exception for an adult chosen by the patient. Here the patient declined that option, and writing has already failed.",
    "ref": "US Department of Justice, ADA Requirements, Effective Communication"
  },
  {
    "id": "gpt-040",
    "exam": 2,
    "d": "adv",
    "topic": "Adolescent substance screening and passenger risk",
    "stem": "On the CRAFFT 2.1, a 15-year-old reports no substance use in the past year but describes riding with an older cousin who had used cannabis. The teen expects the cousin to drive again this weekend. How should the PMHNP interpret and address this result?",
    "opts": [
      "Classify the screen as low risk and repeat it at the next annual visit.",
      "Record one day of cannabis use and complete the remaining use questions.",
      "Refer for a substance use disorder evaluation based on the positive car item.",
      "Address riding risk and agree on an alternative way home before the trip."
    ],
    "ans": 3,
    "why": "A positive CAR item despite no personal use places the adolescent in the CRAFFT medium risk group. Discuss impaired driving and make a concrete safe-ride plan. A passenger exposure warrants intervention even though it does not count as the teen’s own substance use.",
    "ref": "CRAFFT 2.1 Provider Manual, risk levels and recommended actions"
  },
  {
    "id": "gpt-041",
    "exam": 2,
    "d": "sci",
    "topic": "Cortical sensory examination",
    "stem": "After a stroke, a patient cannot identify a key or coin by touch with the left hand, even when asked to match it to a picture. The patient recognizes both objects on sight and by touch with the right hand. Strength, light touch, position sense and vibration are intact. Where is the lesion most likely located?",
    "opts": [
      "Left parietal association cortex",
      "Right primary motor cortex",
      "Right parietal association cortex",
      "Left dorsal columns of the cervical cord"
    ],
    "ans": 2,
    "why": "Failure to recognize a familiar object by touch despite intact basic sensation is astereognosis. With a left-hand deficit, the right parietal association cortex is the best localization. A left dorsal column lesion could disrupt discrimination in that hand but would also be expected to impair vibration or position sense.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., p. 103 · StatPearls, Astereognosis"
  },
  {
    "id": "gpt-042",
    "exam": 2,
    "d": "dx",
    "topic": "Bereavement in adolescence",
    "stem": "Eight months after a parent died of cancer, a 15-year-old reports intense yearning, disbelief, loneliness and a sense that life is meaningless nearly every day for the past two months. The teen cannot resume school or activities, and the response exceeds cultural expectations. The teen still enjoys visits with friends and denies pervasive low mood. Which diagnosis best fits?",
    "opts": [
      "Adjustment disorder with depressed mood",
      "Prolonged grief disorder",
      "Major depressive disorder",
      "Persistent depressive disorder"
    ],
    "ans": 1,
    "why": "Prolonged grief disorder can be diagnosed in adolescents at least six months after a death, compared with 12 months in adults. Yearning plus several persistent grief symptoms, impairment and distress beyond cultural expectations support the diagnosis. Adjustment disorder is less appropriate when the presentation meets criteria for a more specific disorder.",
    "ref": "DSM-5-TR, Prolonged Grief Disorder · APA, Prolonged Grief Disorder"
  },
  {
    "id": "gpt-043",
    "exam": 2,
    "d": "adv",
    "topic": "Teach-back after a dosing change",
    "stem": "A patient accurately repeats a new instruction to take one tablet twice daily, then places both tablets in the morning compartment of a pill organizer. Which response best completes teach-back at this visit?",
    "opts": [
      "“Let’s put the instructions on a morning and evening chart that you can take home.”",
      "“I’ll fill the first day for you. Can you tell me what the prescription label says?”",
      "“You read the label correctly. Would it help to have the pharmacy prepare dose packs?”",
      "“Let’s go over the timing a different way. Show me how you’d set up the next day.”"
    ],
    "ans": 3,
    "why": "A correct verbal response can mask a dosing error. Explain the schedule differently and have the patient demonstrate the task again. A written aid or pharmacy packaging may help, but neither verifies that the patient can apply the instructions today.",
    "ref": "AHRQ Health Literacy Universal Precautions Toolkit, Use the Teach-Back Method"
  },
  {
    "id": "gpt-044",
    "exam": 2,
    "d": "psy",
    "topic": "Countertransference and treatment boundaries",
    "stem": "A patient reminds the PMHNP of a sibling who died after years of addiction. Although the patient follows the agreed treatment plan and has no new safety concerns, the PMHNP repeatedly extends sessions and feels compelled to make nightly check-in calls. Which action best protects the therapeutic relationship?",
    "opts": [
      "Explore the patient’s transference as the cause of the longer sessions.",
      "Review the urge to rescue in supervision and restore the agreed limits.",
      "Disclose the sibling’s history so the patient understands the extra contact.",
      "Transfer the patient to a colleague as soon as the strong feelings emerge."
    ],
    "ans": 1,
    "why": "The clinician’s personal history is shaping the urge to rescue, a sign of countertransference. Supervision helps distinguish the clinician’s needs from the patient’s clinical needs while restoring predictable boundaries. Transference would refer to feelings the patient brings to the relationship.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., pp. 48–50"
  },
  {
    "id": "gpt-045",
    "exam": 2,
    "d": "sci",
    "topic": "SSRI-associated bleeding",
    "stem": "A patient hospitalized with an upper gastrointestinal bleed takes escitalopram and recently began regular naproxen. Platelet count, INR and activated partial thromboplastin time are normal. Which action of escitalopram most likely contributed to bleeding?",
    "opts": [
      "Reduced serotonin uptake into platelets impairs aggregation.",
      "Reduced hepatic synthesis of clotting factors slows coagulation.",
      "Irreversible platelet cyclooxygenase inhibition reduces thromboxane.",
      "Suppression of megakaryocytes reduces platelet production."
    ],
    "ans": 0,
    "why": "SSRIs block serotonin uptake into platelets, reducing the serotonin available to amplify aggregation. Platelet function can be impaired despite a normal count and normal routine coagulation tests. Irreversible platelet cyclooxygenase inhibition describes aspirin, while naproxen adds gastrointestinal and reversible platelet effects.",
    "ref": "Escitalopram prescribing information, Increased Risk of Bleeding · Saraghi et al., Anesthetic Considerations, Part II"
  },
  {
    "id": "gpt-046",
    "exam": 2,
    "d": "eth",
    "topic": "Therapeutic misconception in research",
    "stem": "During consent for a randomized trial of two active treatments, a patient accurately recalls the side effects and the right to withdraw. The patient adds, “Since you’re my clinician, you’ll put me in whichever group is better for me.” What should the PMHNP do next?",
    "opts": [
      "Compare the adverse effect profiles again to clarify the relative risks.",
      "Confirm that both study treatments are clinically reasonable options.",
      "Explain random assignment and have the patient describe how it works.",
      "Ask the patient to explain how to withdraw if the treatment is ineffective."
    ],
    "ans": 2,
    "why": "The patient assumes the study assignment will be individualized, a therapeutic misconception. Clarify randomization and check understanding before obtaining consent. Reassuring the patient that both treatments are reasonable leaves the specific misunderstanding intact.",
    "ref": "FDA, Informed Consent Guidance for IRBs, Clinical Investigators, and Sponsors, research procedures"
  },
  {
    "id": "gpt-047",
    "exam": 2,
    "d": "adv",
    "topic": "Verbal de-escalation",
    "stem": "In a crowded crisis center, a patient paces and says, “I’ve already told you that twice.” A nurse is asking about medication while a second staff member is discussing the wait. The patient follows simple requests and agrees to talk. Which adjustment should the PMHNP make first?",
    "opts": [
      "Ask one clinician to acknowledge the frustration while the others give the patient space.",
      "Have the team introduce their roles and then alternate brief questions to avoid repetition.",
      "Invite the patient to sit with the team so everyone can hear the history at the same time.",
      "Have a nurse review the history aloud while the PMHNP asks the patient to correct omissions."
    ],
    "ans": 0,
    "why": "One calm speaker and adequate personal space reduce competing demands during agitation. The patient can still engage, so acknowledge the frustration and establish contact first. Dividing the interview among several people may seem efficient, but it keeps the competing voices in place.",
    "ref": "American Association for Emergency Psychiatry, Project BETA, Verbal De-escalation of the Agitated Patient"
  },
  {
    "id": "gpt-048",
    "exam": 2,
    "d": "dx",
    "topic": "Personality traits versus compulsions",
    "stem": "Since early adulthood, a supervisor has missed deadlines while perfecting minor details, refused to delegate unless others follow exact rules and sacrificed friendships to work despite financial security. At home the supervisor insists on equally rigid routines and views them as the only proper way to live. There are no intrusive unwanted thoughts or feared consequences to neutralize. Which diagnosis best fits?",
    "opts": [
      "Obsessive-compulsive disorder",
      "Generalized anxiety disorder",
      "Narcissistic personality disorder",
      "Obsessive-compulsive personality disorder"
    ],
    "ans": 3,
    "why": "Obsessive-compulsive personality disorder involves pervasive rigidity, perfectionism and control that interfere with functioning across settings. The patient considers these exacting standards appropriate. OCD can occur with poor insight, but the history here lacks obsessions or rituals performed to relieve distress or avert a feared outcome.",
    "ref": "DSM-5-TR, Obsessive-Compulsive Personality Disorder"
  },
  {
    "id": "gpt-049",
    "exam": 2,
    "d": "sci",
    "topic": "Focal seizures presenting as fear",
    "stem": "A patient referred for panic attacks describes identical 45-second spells beginning with a rising abdominal sensation and intense fear. A partner observes staring, chewing movements and failure to respond, followed by several minutes of confusion. Which site of onset best explains the sequence?",
    "opts": ["Dorsolateral prefrontal cortex", "Mesial temporal structures", "Primary occipital cortex", "Dominant inferior parietal cortex"],
    "ans": 1,
    "why": "Mesial temporal seizures can begin with a rising epigastric sensation and fear, then progress to impaired awareness and oral automatisms. The stereotyped sequence and confusion afterward warrant neurologic evaluation. Frontal seizures can also be brief, but the visceral and emotional onset followed by chewing favors a temporal focus.",
    "ref": "ILAE EpilepsyDiagnosis.org, Temporal Lobe Seizure and Focal Emotional Seizure"
  },
  {
    "id": "gpt-050",
    "exam": 2,
    "d": "adv",
    "topic": "Medical instability during weight loss",
    "stem": "A 16-year-old has lost 18% of body weight in three months through severe restriction and compulsive exercise. BMI remains at the 58th percentile. Electrolytes are normal, but the awake resting pulse is 44/min. On standing, the patient becomes dizzy and the pulse rises to a sustained 88/min. Which disposition is most appropriate?",
    "opts": [
      "Begin outpatient family-based treatment with weekly vital signs.",
      "Refer to an eating disorder day program for supervised meals.",
      "Arrange immediate hospital evaluation for medical stabilization.",
      "Arrange exercise restriction and repeat orthostatic vital signs in 48 hours."
    ],
    "ans": 2,
    "why": "An awake pulse below 50/min and a sustained orthostatic increase over 40/min in an adolescent are markers of medical instability. Hospital evaluation is warranted even at a normal BMI and with normal electrolytes. Outpatient family-based therapy may be valuable once the patient is medically stable.",
    "ref": "Society for Adolescent Health and Medicine, Medical Management of Restrictive Eating Disorders, table 4"
  },
  {
    "id": "gpt-051",
    "exam": 2,
    "d": "eth",
    "topic": "Intermittent leave and confidentiality",
    "stem": "An eligible employee of a covered employer needs intermittent leave for treatment of a qualifying serious mental health condition. The employer requests federal FMLA certification. The patient wants to document the need for leave without naming the diagnosis. Which approach meets that goal?",
    "opts": [
      "Include the DSM diagnosis and prognosis but omit the treatment schedule.",
      "Certify a need for continuous leave because visits occur every week.",
      "Provide only dates of attendance without information about medical necessity.",
      "Give relevant medical facts and estimate leave frequency and duration."
    ],
    "ans": 3,
    "why": "Federal FMLA certification can establish the medical need for intermittent leave without naming the diagnosis. Include supporting medical facts and the anticipated frequency and duration of absences. Attendance dates alone may fail to establish the need for future leave.",
    "ref": "US Department of Labor, Fact Sheets 28G and 28O"
  },
  {
    "id": "gpt-052",
    "exam": 2,
    "d": "psy",
    "topic": "Readiness for behavior change",
    "stem": "A patient who vapes nicotine daily has set a quit date ten days from now, enrolled in a cessation program and arranged support from a roommate. The patient continues to vape at the usual rate. In the transtheoretical model, which stage and intervention best match the goal of quitting?",
    "opts": [
      "Contemplation. Explore whether the benefits of quitting outweigh the costs.",
      "Preparation. Rehearse a plan for cravings on the first day without nicotine.",
      "Action. Review the strategies that have sustained abstinence so far.",
      "Maintenance. Identify early warning signs of a return to regular vaping."
    ],
    "ans": 1,
    "why": "Preparation involves a commitment to change soon and concrete planning, even while the target behavior continues. The quit date and support arrangements go beyond weighing options in contemplation. Action for the stated goal begins when the patient implements cessation.",
    "ref": "SAMHSA TIP 35, chapter 6 · ANA PMHNP Review and Resource Manual, 5th ed., p. 58"
  },
  {
    "id": "gpt-053",
    "exam": 2,
    "d": "dx",
    "topic": "Urgent treatment of psychotic depression",
    "stem": "An inpatient with severe major depression believes the intestines have disappeared and has stopped eating and drinking. The medical team is treating dehydration and has excluded gastrointestinal disease. There is no history of mania. Once medically stabilized, which treatment should the PMHNP recommend for the most rapid definitive psychiatric response?",
    "opts": [
      "Electroconvulsive therapy",
      "Repetitive transcranial magnetic stimulation",
      "An antidepressant plus an antipsychotic",
      "An antidepressant plus cognitive therapy"
    ],
    "ans": 0,
    "why": "Electroconvulsive therapy is particularly appropriate for severe psychotic depression when refusal of food and fluids makes a rapid response essential. An antidepressant and antipsychotic together are an evidence-based alternative, but waiting for a medication trial can prolong medical danger. Prior failed medication trials are unnecessary in this emergency.",
    "ref": "VA/DoD Clinical Practice Guideline for Major Depressive Disorder, 2022, ECT recommendation"
  },
  {
    "id": "gpt-054",
    "exam": 2,
    "d": "sci",
    "topic": "Recognizing an inherited neurodevelopmental disorder",
    "stem": "A 7-year-old boy has intellectual disability, language delay, gaze avoidance and prominent ears. His mother experienced primary ovarian insufficiency at 33. His maternal grandfather developed intention tremor and gait ataxia in his late 60s. Which genetic finding in the child best unifies this family history?",
    "opts": [
      "A deletion in chromosome region 22q11.2",
      "A pathogenic variant in the MECP2 gene",
      "A full CGG repeat expansion in FMR1",
      "An extra copy of chromosome 21"
    ],
    "ans": 2,
    "why": "An FMR1 full mutation causes fragile X syndrome. Premutation carriers in the same family can develop ovarian insufficiency or late-onset tremor and ataxia, and the repeat can expand during maternal transmission. A 22q11.2 deletion can cause developmental difficulties but does not explain this pattern of premutation-associated syndromes.",
    "ref": "GeneReviews, FMR1 Disorders · CDC, Fragile X-Associated Disorders"
  },
  {
    "id": "gpt-055",
    "exam": 2,
    "d": "adv",
    "topic": "Two-stage autism screening",
    "stem": "A 20-month-old scores 5 on the M-CHAT-R. After the structured follow-up interview, two items still indicate elevated likelihood of autism. The child makes eye contact during the visit and has started combining words. What is the next step under the M-CHAT-R/F algorithm?",
    "opts": [
      "Repeat screening at 24 months because the follow-up score is below 3.",
      "Refer for diagnostic assessment and early intervention evaluation now.",
      "Arrange diagnostic testing and defer early intervention until confirmation.",
      "Record an autism diagnosis and refer for autism-specific treatment."
    ],
    "ans": 1,
    "why": "An initial score of 3 to 7 calls for follow-up, and a follow-up score of 2 or more is positive. Refer for both diagnostic evaluation and early intervention assessment without waiting for the next visit. The initial cutoff of 3 does not apply to the second stage, and a positive screen alone cannot establish a diagnosis.",
    "ref": "M-CHAT-R/F scoring algorithm, Robins, Fein and Barton"
  },
  {
    "id": "gpt-056",
    "exam": 2,
    "d": "eth",
    "topic": "Billing psychotherapy with medication management",
    "stem": "A PMHNP spends 45 minutes with an established outpatient. Medication management with separately documented moderate medical decision making takes 25 minutes. The remaining 20 minutes are distinct, documented individual psychotherapy. Under standard office E/M and psychotherapy coding rules, how should the services be reported?",
    "opts": [
      "Select the E/M level using all 45 minutes and add 90833.",
      "Select the E/M level using 25 minutes and add 90833.",
      "Select the E/M level by medical decision making and add 90833.",
      "Select the E/M level by medical decision making and add 90836."
    ],
    "ans": 2,
    "why": "For an office E/M visit with add-on psychotherapy, medical decision making determines the E/M level. The 20 psychotherapy minutes support 90833, which covers 16 to 37 minutes. Code 90836 begins at 38 psychotherapy minutes. Counting the entire 45 minutes as E/M would also double-count the psychotherapy time.",
    "ref": "APA, Quick Guide to Office/Outpatient E/M Coding · CMS article A57520"
  },
  {
    "id": "gpt-057",
    "exam": 2,
    "d": "sci",
    "topic": "Sleep–wake regulation",
    "stem": "A 19-year-old with nine months of irresistible daytime sleep episodes reports hearing voices only while falling asleep. Laughter sometimes causes the jaw to sag and both knees to buckle for several seconds while awareness remains intact. Which physiologic abnormality most likely accounts for this pattern?",
    "opts": [
      "Loss of nigrostriatal dopamine neurons",
      "Reduced melatonin secretion by the pineal gland",
      "Failure of normal muscle inhibition during REM sleep",
      "Loss of hypothalamic neurons that produce orexin"
    ],
    "ans": 3,
    "why": "Emotion-triggered loss of muscle tone with preserved awareness is cataplexy, which points to narcolepsy type 1 and loss of orexin-producing neurons. REM features can intrude into wakefulness or sleep transitions. Failure of normal muscle suppression during REM sleep instead produces dream enactment.",
    "ref": "NHLBI, Narcolepsy · NINDS, Orexin Receptor Therapies for Insomnia and Narcolepsy Type 1"
  },
  {
    "id": "gpt-058",
    "exam": 2,
    "d": "dx",
    "topic": "Anxiety criteria across the lifespan",
    "stem": "For eight months, an 11-year-old has worried excessively on most days about grades, storms, family finances and getting sick. The worries are hard to control and interfere with schoolwork. Irritability has been the only associated symptom throughout. Medical and substance causes have been excluded. Which diagnosis is best supported?",
    "opts": [
      "Generalized anxiety disorder",
      "Other specified anxiety disorder",
      "Separation anxiety disorder",
      "Adjustment disorder with anxiety"
    ],
    "ans": 0,
    "why": "Children need only one associated symptom for generalized anxiety disorder, compared with three for adults. Persistent irritability satisfies that requirement alongside impairing, hard-to-control worry across several domains for at least six months. Applying the adult symptom threshold would incorrectly suggest a subthreshold disorder.",
    "ref": "DSM-5-TR, Generalized Anxiety Disorder, criterion C"
  },
  {
    "id": "gpt-059",
    "exam": 2,
    "d": "adv",
    "topic": "Classifying suicidal behavior",
    "stem": "A patient describes an episode during which a roommate intervened just as the patient was about to act with intent to die. No potentially injurious act had begun. The patient says, “I would have gone through with it if my roommate hadn’t come in.” How should the PMHNP record the event on the C-SSRS?",
    "opts": [
      "Interrupted attempt",
      "Aborted or self-interrupted attempt",
      "Actual attempt without physical injury",
      "Suicidal ideation without behavior"
    ],
    "ans": 0,
    "why": "An outside intervention immediately prevented the act, which defines an interrupted attempt. In an aborted attempt, the patient stops independently. An actual attempt can occur without injury, but it requires that a potentially self-injurious act has begun.",
    "ref": "Columbia–Suicide Severity Rating Scale, Suicidal Behavior definitions"
  },
  {
    "id": "gpt-060",
    "exam": 2,
    "d": "psy",
    "topic": "Operant conditioning in school avoidance",
    "stem": "Each morning a child protests going to school. The parent develops intense anxiety during the protests and lets the child stay home. The parent’s anxiety subsides immediately, and the parent starts allowing absences more readily. Which process most directly strengthens the parent’s decision to allow an absence?",
    "opts": ["Positive reinforcement", "Negative punishment", "Negative reinforcement", "Positive punishment"],
    "ans": 2,
    "why": "The parent becomes more likely to allow an absence because that behavior removes an unpleasant feeling. This is negative reinforcement. Negative punishment also removes something, but it decreases the target behavior. The key here is the immediate relief the parent experiences when the protests end.",
    "ref": "OpenStax Psychology 2e, section 6.3, Operant Conditioning"
  },
  {
    "id": "gpt-061",
    "exam": 2,
    "d": "eth",
    "topic": "Decisions by a health care surrogate",
    "stem": "An adult with advanced dementia lacks capacity for a nonurgent treatment decision. The legally authorized surrogate asks which of two medically reasonable options to choose. No written directive addresses this situation, but the patient consistently told family and clinicians that staying alert mattered more than complete symptom relief. Which ethical standard should guide the surrogate first?",
    "opts": [
      "Best interests, using the option with the greatest average symptom reduction",
      "Substituted judgment, using what the surrogate would personally choose",
      "Best interests, using the option that places the least burden on caregivers",
      "Substituted judgment, using the patient’s prior values to weigh the options"
    ],
    "ans": 3,
    "why": "Substituted judgment asks what the patient would choose in light of known values, including reliably expressed oral preferences. The wish to preserve alertness offers guidance even without a specific written instruction. A best-interests assessment becomes central when the patient’s own preferences cannot reasonably be inferred.",
    "ref": "AMA Code of Medical Ethics, opinion 2.1.2, Decisions for Adult Patients Who Lack Capacity"
  },
  {
    "id": "gpt-062",
    "exam": 2,
    "d": "adv",
    "topic": "Interpreting a positive screening result",
    "stem": "A clinic validates a screen against diagnostic interviews in 1,000 patients. Of the 100 who have the disorder, 80 screen positive. Of the 900 without the disorder, 90 screen positive. For a patient drawn from this clinic who screens positive, what is the estimated probability of having the disorder?",
    "opts": ["10%", "47%", "80%", "90%"],
    "ans": 1,
    "why": "Positive predictive value uses everyone who screened positive as the denominator. Of 170 positive screens, 80 are true positives, so 80 divided by 170 is about 47%. The tempting 80% is sensitivity, which starts with patients known to have the disorder. When prevalence is low, false positives can outnumber true positives.",
    "ref": "National Cancer Institute, Cancer Screening Overview, predictive values"
  },
  {
    "id": "gpt-063",
    "exam": 2,
    "d": "sci",
    "topic": "Behavioral change with hepatic and neurologic signs",
    "stem": "A 19-year-old referred for a personality change has declining grades, irritability and newly slurred speech. Examination reveals a coarse postural tremor and mild rigidity. AST and ALT are elevated. The patient takes no medication, and slit-lamp examination shows no corneal rings. Which abnormality merits targeted evaluation despite the eye findings?",
    "opts": [
      "Reduced glucocerebrosidase activity in lysosomes",
      "Excess iron absorption from impaired hepcidin regulation",
      "Abnormal huntingtin from a CAG repeat expansion",
      "Impaired biliary copper excretion from ATP7B dysfunction"
    ],
    "ans": 3,
    "why": "Wilson disease can combine psychiatric changes, movement abnormalities and liver injury in a young person. ATP7B dysfunction impairs copper excretion into bile, and absence of Kayser–Fleischer rings does not exclude it. Serum ceruloplasmin and 24-hour urinary copper help evaluate the possibility. Iron overload can injure the liver but less readily explains this adolescent movement disorder.",
    "ref": "AASLD, Wilson Disease Practice Guidance, 2022"
  },
  {
    "id": "gpt-064",
    "exam": 2,
    "d": "dx",
    "topic": "Psychotherapy selection for binge-eating disorder",
    "stem": "An adult with binge-eating disorder declines medication and cannot attend the local eating disorder CBT program. Binges frequently follow conflict with a partner. Which available alternative has a specific American Psychiatric Association recommendation as a first-line psychotherapy for this disorder?",
    "opts": [
      "Group interpersonal psychotherapy",
      "Individual dialectical behavior therapy",
      "Individual supportive psychotherapy",
      "Group mindfulness-based stress reduction"
    ],
    "ans": 0,
    "why": "The APA recommends eating disorder-focused CBT or interpersonal therapy in individual or group formats for binge-eating disorder. Interpersonal therapy can address the link between conflict and binges. DBT skills may help regulate emotions, but DBT does not share this particular first-line recommendation.",
    "ref": "APA Practice Guideline for the Treatment of Patients With Eating Disorders, statement 15"
  },
  {
    "id": "gpt-065",
    "exam": 2,
    "d": "adv",
    "topic": "Responding to a trauma flashback",
    "stem": "During an intake, a patient recounting an assault suddenly grips the chair and says, “He’s coming through the door again.” The patient appears distant but can follow short directions. Which response is most appropriate in the next few moments?",
    "opts": [
      "“Slow your breathing and picture a place where you have felt protected in the past.”",
      "“Feel the chair supporting you. What can you see here in the room with me?”",
      "“Think about what usually triggers this memory. Did you notice a sound just now?”",
      "“Let’s pause to put a number on the fear, then decide how much of the story to tell.”"
    ],
    "ans": 1,
    "why": "The patient appears to be reliving the event. Directing attention to immediate sensory information helps restore orientation to the present. Imagery can be calming, but it directs attention inward when the first task is to reconnect with the surroundings.",
    "ref": "VA National Center for PTSD, Coping with Traumatic Stress Reactions, Flashbacks"
  },
  {
    "id": "gpt-066",
    "exam": 2,
    "d": "eth",
    "topic": "Religious fasting and shared decisions",
    "stem": "A patient with bipolar I disorder plans to fast from dawn to sunset during Ramadan. The patient previously relapsed after several nights of little sleep and now proposes taking both daily medication doses together at sunset. Which response best integrates spiritual needs and relapse prevention?",
    "opts": [
      "“Ask your religious adviser whether you qualify for an exemption before we discuss treatment.”",
      "“Keeping the daily amount unchanged should allow both doses to be taken at sunset.”",
      "“Let’s review your planned routine, safe dose timing and ways to protect your sleep.”",
      "“Because sleep loss preceded your last episode, I recommend you forgo fasting every year.”"
    ],
    "ans": 2,
    "why": "Collaborative planning respects the patient’s religious goals while addressing a known relapse trigger and the medication’s dosing requirements. Combining doses may alter peak concentrations even when the daily total stays the same. Offer spiritual consultation if the patient wants it, alongside a clinical review of risks and alternatives.",
    "ref": "Clinical Considerations While Providing Care for Patients During Ramadan · CANMAT/ISBD bipolar guidelines"
  },
  {
    "id": "gpt-067",
    "exam": 2,
    "d": "psy",
    "topic": "Sustaining a practice change",
    "stem": "A clinic has already addressed staff resistance and successfully piloted a new follow-up process after psychiatric discharge. Adherence drops when the pilot nurse rotates off service. Under Lewin’s change theory, which step most directly addresses the current problem?",
    "opts": [
      "Present baseline readmission data to build agreement that change is necessary.",
      "Build the process into assigned duties, orientation and routine audits.",
      "Invite a second team to test several alternative follow-up schedules.",
      "Ask staff to identify forces supporting and opposing the proposed change."
    ],
    "ans": 1,
    "why": "The clinic needs refreezing, the stage in which a successful change becomes routine practice. Assigned responsibilities, onboarding and feedback help the process survive staffing changes. Presenting baseline data to establish a need for change belongs to unfreezing, which this team has already completed.",
    "ref": "ANA PMHNP Review and Resource Manual, 5th ed., p. 58, Lewin’s change theory"
  },
  {
    "id": "gpt-068",
    "exam": 2,
    "d": "sci",
    "topic": "Herbal products and transplant medications",
    "stem": "A kidney transplant recipient started taking St. John’s wort for low mood three weeks ago. Despite consistent cyclosporine dosing, the patient now has a markedly lower trough level and rising creatinine. While coordinating urgent evaluation with the transplant team, which mechanism should the PMHNP suspect?",
    "opts": [
      "Induction of CYP3A4 and intestinal P-glycoprotein",
      "Inhibition of CYP3A4 and intestinal P-glycoprotein",
      "Reduced protein binding and slower hepatic clearance",
      "Inhibition of intestinal drug efflux with greater absorption"
    ],
    "ans": 0,
    "why": "St. John’s wort induces CYP3A4 and P-glycoprotein, increasing metabolism and drug efflux. This can lower cyclosporine exposure enough to jeopardize the graft. Inhibiting these pathways would tend to raise the trough level. Rising creatinine requires prompt evaluation because it cannot by itself distinguish rejection from other causes of graft dysfunction.",
    "ref": "NCCIH, St. John’s Wort · Cyclosporine prescribing information, Drug Interactions"
  },
  {
    "id": "gpt-069",
    "exam": 2,
    "d": "adv",
    "topic": "Physiologic dependence and opioid use disorder",
    "stem": "A patient on long-term prescribed opioid therapy develops tolerance and experiences withdrawal during a supervised taper. The patient reports craving the opioid but has taken it only as directed under medical supervision. A careful 12-month review identifies no other criteria. Which conclusion is best supported?",
    "opts": [
      "Mild opioid use disorder based on tolerance, withdrawal and craving",
      "Moderate opioid use disorder because symptoms persisted during tapering",
      "Physiologic dependence with too few criteria for opioid use disorder",
      "Opioid use disorder in early remission because only craving counts now"
    ],
    "ans": 2,
    "why": "Tolerance and withdrawal do not count toward opioid use disorder when opioids are taken solely under appropriate medical supervision. That leaves craving as one criterion, below the threshold of two in 12 months. Early remission would require a prior period in which the full disorder was present. The craving still warrants follow-up.",
    "ref": "CDC, Opioid Use Disorder, Diagnosis · DSM-5-TR, Opioid Use Disorder"
  },
  {
    "id": "gpt-070",
    "exam": 2,
    "d": "dx",
    "topic": "Premenstrual worsening of mood symptoms",
    "stem": "An adult with an ongoing major depressive episode reports severe premenstrual mood changes. Daily ratings across three cycles show the same six depressive symptoms at clinically significant levels throughout each month, with an increase before menses. No additional symptoms appear, and symptoms never become minimal after menses. Which interpretation best fits?",
    "opts": [
      "Premenstrual dysphoric disorder alone",
      "Major depressive disorder and a separate premenstrual dysphoric disorder",
      "Bipolar II disorder with rapid cycling",
      "Premenstrual exacerbation of major depressive disorder"
    ],
    "ans": 3,
    "why": "Persistent symptoms throughout the cycle with worsening of the same symptoms before menses indicate premenstrual exacerbation of depression. PMDD requires a distinct cyclic pattern with symptoms becoming minimal or absent in the postmenstrual week. A premenstrual increase in symptom intensity alone does not establish a second disorder.",
    "ref": "DSM-5-TR, Premenstrual Dysphoric Disorder, criteria A, E and F"
  },
  {
    "id": "gpt-071",
    "exam": 2,
    "d": "adv",
    "topic": "Suicide risk and voluntary admission",
    "stem": "An adult with severe depression reports suicidal intent and says, “I can’t keep myself safe at home.” The patient understands the proposed hospital care, requests admission and agrees to supervised transfer. An inpatient unit will accept the patient voluntarily. Family members insist on an involuntary hold. Which disposition is most appropriate?",
    "opts": [
      "Initiate an involuntary hold because suicidal intent precludes valid consent.",
      "Arrange a partial hospital program because the patient is actively seeking help.",
      "Maintain observation and arrange supervised transfer for voluntary admission.",
      "Obtain the family’s agreement to voluntary status before arranging transfer."
    ],
    "ans": 2,
    "why": "Current intent and inability to stay safe support hospitalization with continuous observation pending transfer. Voluntary admission meets that need because the patient can consent and accepts care. Suicidal intent alone does not establish incapacity, and the family’s preference does not determine admission status.",
    "ref": "VA/DoD Suicide Risk Guideline, 2024, sidebar 3a · SAMHSA, Civil Commitment and the Mental Health Care Continuum"
  },
  {
    "id": "gpt-072",
    "exam": 2,
    "d": "adv",
    "topic": "Danger to others and collateral evidence",
    "stem": "An adult with persecutory delusions declines voluntary admission and calmly denies intending to hurt anyone. Local law permits emergency involuntary hospitalization when mental illness creates a substantial near-term risk of serious physical harm to others. Which additional finding most strongly supports invoking that process?",
    "opts": [
      "Two witnesses saw the patient attack a neighbor today over the delusion and try to resume the assault.",
      "The patient’s family reports that a similar delusion led to an involuntary admission three years ago.",
      "The patient has stopped antipsychotic treatment and says the outpatient team is part of the conspiracy.",
      "The landlord reports that the patient has repeatedly filed complaints accusing neighbors of surveillance."
    ],
    "ans": 0,
    "why": "Witnessed violence driven by the delusion and an effort to continue it support a current risk of serious harm despite the patient’s denial. A prior admission and medication discontinuation inform risk assessment but provide less evidence of immediate danger. Document the specific behavior, its source and its connection to the illness.",
    "ref": "Massachusetts General Laws, ch. 123, §§ 1 and 12, example of a danger-to-others standard"
  },
  {
    "id": "gpt-073",
    "exam": 2,
    "d": "eth",
    "topic": "Grave disability and available support",
    "stem": "During a freeze, an adult with psychosis refuses to enter an apartment, believing its wiring transmits thoughts. The patient declines admission. Under local law, grave disability requires serious physical risk from inability to meet basic needs due to mental illness, with no adequate community protection available. Which finding most directly weighs against admission on this ground?",
    "opts": [
      "The patient denies wanting to die and accurately describes the symptoms of hypothermia.",
      "The patient can pay for a hotel but believes that every hotel has the same wiring.",
      "A relative offers a heated room, but the patient refuses to enter the relative’s home.",
      "The patient accepts a heated cabin, and staff confirm immediate access, transport and follow-up."
    ],
    "ans": 3,
    "why": "The accepted, verified shelter plan addresses the specific risk of exposure through a less restrictive alternative. Money or an offer of housing provides little protection if delusions prevent the patient from using it. Grave disability can endanger a person even when there is no intent to die.",
    "ref": "SAMHSA, Civil Commitment and the Mental Health Care Continuum · Massachusetts General Laws, ch. 123, § 1"
  },
  {
    "id": "gpt-074",
    "exam": 2,
    "d": "eth",
    "topic": "Withdrawal of voluntary consent and current danger",
    "stem": "A voluntary inpatient with major depression requests discharge. On reassessment, the patient discloses an intention to die by suicide immediately after leaving and refuses further hospitalization. No safe community plan is available. Local law permits emergency detention for an imminent risk of serious self-harm due to mental illness. What should the PMHNP do next?",
    "opts": [
      "Use the original voluntary consent to continue hospitalization until the risk resolves.",
      "Maintain direct observation and initiate the state’s emergency detention process.",
      "Honor the discharge request once the patient signs an acknowledgment of the risks.",
      "Obtain a finding of decisional incapacity before starting emergency proceedings."
    ],
    "ans": 1,
    "why": "The patient’s current intent, immediate time frame and inability to remain safe outside the hospital support emergency detention under the stated standard. Maintain direct observation and follow local procedures for authorization, documentation and review. The original consent does not authorize indefinite retention, and a separate incapacity finding is not a prerequisite under this danger standard.",
    "ref": "VA/DoD Suicide Risk Guideline, 2024, high acute risk · SAMHSA, Civil Commitment and the Mental Health Care Continuum"
  },
  {
    "id": "gpt-075",
    "exam": 1,
    "d": "eth",
    "topic": "Progress notes after a medication error",
    "stem": "After a duplicate medication dose, an inpatient reports dizziness. The PMHNP examines the patient, discusses the error and orders monitoring. A safety report has been filed. The progress note already lists both doses, the symptom and the examination findings. Which entry best completes the clinical note?",
    "opts": [
      "The case number assigned by risk management and the next scheduled vital signs",
      "The likely cause of the duplication and a proposal for changing the medication record",
      "What the patient was told, the monitoring ordered and when reassessment will occur",
      "The unit’s corrective action plan and the name of the person reviewing the event"
    ],
    "ans": 2,
    "why": "The clinical record should let the next clinician reconstruct what happened, how the patient was informed and what care remains necessary. A safety report serves a separate review process. A report number adds no clinical detail, and guesses about why the error happened should stay out of the note.",
    "ref": "AHRQ, Patient and Family Engagement, adverse event documentation · NSO, Incident Reports: A Safety Tool"
  },
  {
    "id": "gpt-076",
    "exam": 3,
    "d": "eth",
    "topic": "Safe contact after disclosure of partner violence",
    "stem": "During a private visit, a parent says, “My partner reads my texts and signs in to my patient portal. I want help, but a message from an advocate could put us in danger.” The PMHNP has assessed immediate safety. Before arranging follow-up, what should the PMHNP do first?",
    "opts": [
      "Send a portal message with a neutral subject line and the advocate’s number inside.",
      "Ask which contact methods, if any, are safe and review automatic notifications together.",
      "Ask the advocate to leave a voicemail that identifies only the clinic and callback number.",
      "Turn off portal access and text a password reset link to the phone listed in the chart."
    ],
    "ans": 1,
    "why": "Agree on a safe way and time to communicate before initiating contact, including whether any outgoing message is safe. An automatic appointment alert can expose a referral even when the clinician avoids sensitive wording. A neutral subject line offers little protection if the partner can open the message.",
    "ref": "Futures Without Violence, A Practical Guide on Intimate Partner Violence, Human Trafficking, and Exploitation and Technology Tools"
  },
  {
    "id": "gpt-077",
    "exam": 3,
    "d": "adv",
    "topic": "A medical cause of sudden agitation",
    "stem": "During morning group a patient with panic disorder reports a racing heart, shakiness and a sense of dread. This time the patient also loses track of simple instructions. The patient is alert and seated, with a regular pulse and normal oxygen saturation. The record shows a premeal insulin dose, but meal intake is undocumented. What should the PMHNP do first?",
    "opts": [
      "Use paced breathing and repeat the attention assessment after the anxiety subsides.",
      "Ask the staff member who delivered breakfast how much of the meal the patient ate.",
      "Obtain an ECG during the episode to correlate the palpitations with the rhythm.",
      "Check capillary glucose at the bedside and treat a low reading per protocol."
    ],
    "ans": 3,
    "why": "Autonomic symptoms can occur with either panic or hypoglycemia. New difficulty following instructions after premeal insulin raises concern for impaired brain function from low glucose. An immediate bedside measurement is more informative than estimating how much the patient ate and allows prompt treatment.",
    "ref": "American Diabetes Association, Signs, Symptoms, and Treatment for Hypoglycemia"
  },
  {
    "id": "gpt-078",
    "exam": 3,
    "d": "dx",
    "topic": "Complex sleep behaviors and hypnotic safety",
    "stem": "After a first prescribed dose of zolpidem, a patient prepared a meal while apparently asleep and left a burner on. The patient remembers nothing, took no other sedatives and is now alert and uninjured. Which instruction takes priority before tonight’s dose?",
    "opts": [
      "Stop zolpidem and avoid future use of eszopiclone and zaleplon as well.",
      "Reduce the zolpidem dose and ask a family member to monitor sleep.",
      "Switch to a shorter-acting hypnotic such as zaleplon to limit overnight exposure.",
      "Continue zolpidem only on nights when a full eight hours of sleep are possible."
    ],
    "ans": 0,
    "why": "Cooking while incompletely awake with no later recall is a complex sleep behavior. The FDA advises stopping the drug and contraindicates all three listed hypnotics after such an episode with any one of them. Switching to shorter-acting zaleplon still exposes the patient to this risk.",
    "ref": "FDA Drug Safety Communication, boxed warning for complex sleep behaviors, 2019"
  },
  {
    "id": "gpt-079",
    "exam": 3,
    "d": "adv",
    "topic": "Loss of contact during a telehealth emergency",
    "stem": "A patient attending a video visit from a hotel reports having just taken an overdose and becomes drowsy. The connection drops and an immediate callback goes unanswered. The PMHNP confirmed the hotel address and room number at the start of the visit. Which action takes priority?",
    "opts": [
      "Call the emergency contact to confirm the patient is still at the hotel.",
      "Ask hotel staff to check the room and report the patient’s level of alertness.",
      "Call emergency medical services for the hotel while staff retry contact.",
      "Review the medication record to estimate toxicity before requesting transport."
    ],
    "ans": 2,
    "why": "A reported overdose with declining alertness warrants immediate medical response at the patient’s location. Use the local emergency contact information in the telehealth plan and provide the room number. A support person or hotel employee can help responders reach the patient, but waiting for another assessment delays care.",
    "ref": "HHS, Creating an Emergency Plan for Telebehavioral Health · Poison Control, First Aid for Poisonings"
  },
  {
    "id": "gpt-080",
    "exam": 3,
    "d": "adv",
    "topic": "Postpartum triage beyond mood symptoms",
    "stem": "Four patients call the perinatal psychiatry clinic within two weeks of delivery. Each has an appointment later today. Which report requires immediate emergency medical evaluation instead of waiting for that visit?",
    "opts": [
      "“I feel panicky during feeds. My blood pressure is 128/80 and the feeling passes within a few minutes.”",
      "“I’m exhausted and tearful even after sleeping. I can care for the baby and have no thoughts of harm.”",
      "“My home pressure was 146/92 twice this morning. I feel well and my obstetrician is calling back shortly.”",
      "“My pressure is 152/98. I took something for a new headache, but it’s still there and I’m seeing spots.”"
    ],
    "ans": 3,
    "why": "A persistent new headache and visual symptoms with postpartum hypertension are urgent warning signs, even below the severe blood pressure threshold of 160 systolic or 110 diastolic. A psychiatric history should not delay emergency assessment for possible postpartum preeclampsia. The asymptomatic elevated readings also warrant prompt obstetric follow-up, but the neurologic symptoms change the priority.",
    "ref": "CDC Hear Her, Urgent Maternal Warning Signs · ACOG, Emergent Therapy for Acute-Onset Severe Hypertension"
  },
  {
    "id": "gpt-081",
    "exam": 3,
    "d": "adv",
    "topic": "Overdose prevention after loss of opioid tolerance",
    "stem": "An adult with opioid use disorder has just spent three months in jail without using opioids. The patient reports cravings, accepts a same-day treatment referral and asks to include a sibling in discharge teaching. Which additional action most directly reduces the risk of a fatal overdose if use recurs?",
    "opts": [
      "Schedule weekly toxicology testing and review each result with the patient.",
      "Provide take-home naloxone and teach both people how to respond to an overdose.",
      "Arrange daily check-ins with a recovery coach during the first week home.",
      "Have the patient identify triggers and rehearse ways to decline offers of opioids."
    ],
    "ans": 1,
    "why": "Tolerance falls during abstinence, so an amount previously tolerated can now cause fatal respiratory depression. Provide naloxone and teach the patient and sibling to recognize an overdose, call emergency services and administer naloxone. Relapse prevention and ongoing treatment are important, but they cannot reverse respiratory depression once an overdose occurs.",
    "ref": "CDC, Offer Naloxone to Reduce Overdose Risk · SAMHSA, Overdose Prevention and Response Toolkit"
  },
  {
    "id": "gpt-082",
    "exam": 3,
    "d": "dx",
    "topic": "Time-sensitive care after sexual assault",
    "stem": "An adult discloses a sexual assault 60 hours ago. Immediate safety and urgent injuries have been addressed. The exposure carries substantial HIV transmission risk, the assailant’s HIV status is unknown and the patient wants preventive treatment. A rapid HIV test is negative. What should the PMHNP prioritize?",
    "opts": [
      "Arrange immediate access to the first dose of HIV postexposure prophylaxis.",
      "Obtain the assailant’s HIV status before deciding whether to offer prophylaxis.",
      "Wait for all baseline laboratory results before starting preventive medication.",
      "Schedule repeat HIV testing because the initial test was negative."
    ],
    "ans": 0,
    "why": "HIV postexposure prophylaxis should begin as soon as possible, ideally within 24 hours and no later than 72 hours after exposure. At 60 hours, waiting for the source’s status or pending laboratory results could close that window. The negative baseline test cannot exclude infection from this recent exposure, so follow-up testing is still needed.",
    "ref": "CDC, Nonoccupational HIV Postexposure Prophylaxis Recommendations, 2025"
  },
  {
    "id": "gpt-083",
    "exam": 3,
    "d": "adv",
    "topic": "Driving risk despite a stable cognitive score",
    "stem": "A patient with early Alzheimer disease has an unchanged cognitive screening score. A spouse reports two recent near collisions and an episode of confusing the brake and accelerator. The patient drove to the clinic and plans to drive home. A formal driving evaluation is available in three weeks. What is the priority today?",
    "opts": [
      "Repeat the cognitive screen with a second instrument before advising restrictions.",
      "Recommend driving only on familiar roads in daylight until the evaluation.",
      "Advise stopping driving now and arrange another way home pending evaluation.",
      "Ask the spouse to ride along and give directions until the evaluation."
    ],
    "ans": 2,
    "why": "Pedal confusion and repeated near collisions are direct evidence of unsafe driving. Arrange transportation now and address future driving through evaluation and applicable local requirements. Familiar routes or a passenger giving directions cannot reliably prevent another pedal error, even when a screening score is unchanged.",
    "ref": "National Institute on Aging, Driving Safety and Alzheimer’s Disease"
  },
  {
    "id": "gpt-084",
    "exam": 3,
    "d": "adv",
    "topic": "Closing the gap after psychiatric discharge",
    "stem": "An inpatient recovering from a suicidal crisis has completed a safety plan. An outpatient clinic offers a visit in two days, but the last referral failed because the patient could not get there. A family member who sometimes provides rides works that day. Which discharge plan most directly reduces the risk of another failed transition?",
    "opts": [
      "Send the care plan today and ask the clinic to contact the patient after any missed appointment.",
      "Confirm a workable way to attend with the patient and clinic, then arrange contact within 24 hours.",
      "Book the two-day visit and ask the patient to call the transportation benefit line after discharge.",
      "Schedule a next-day check-in and give the patient the intake number for a closer outpatient clinic."
    ],
    "ans": 1,
    "why": "A scheduled visit is useful only if the patient can attend. Confirm transport or an accessible alternative before discharge and arrange early contact to check safety and follow-through. A prompt call alone leaves the access barrier unresolved, while handing over a number leaves the patient to arrange care during a difficult transition.",
    "ref": "National Action Alliance for Suicide Prevention, Best Practices in Care Transitions for Individuals with Suicide Risk"
  },
  {
    "id": "gpt-085",
    "exam": 3,
    "d": "adv",
    "topic": "Occult injury after neck compression",
    "stem": "At a crisis clinic, an adult reports that a partner compressed the patient’s neck several hours ago. The patient is now away from the partner and attributes a new hoarse voice to crying. Swallowing has become difficult. Oxygen saturation is 98% and there is no visible bruising. What should the PMHNP do first?",
    "opts": [
      "Complete a structured assessment of the risk of repeat partner violence.",
      "Document the injury history and arrange a forensic examination the next morning.",
      "Repeat the oxygen saturation after a brief period of observation in the clinic.",
      "Arrange immediate transfer by EMS for evaluation of possible airway injury."
    ],
    "ans": 3,
    "why": "New hoarseness and difficulty swallowing after neck compression are warning signs of possible airway injury. Normal oxygen saturation and an unmarked neck do not rule out serious internal damage. Arrange emergency evaluation first, then continue advocacy, documentation and safety planning without delaying transfer.",
    "ref": "Stellpflug et al., Approach Considerations for the Management of Strangulation in the Emergency Department, 2022"
  },
  {
    "id": "gpt-086",
    "exam": 4,
    "d": "sci",
    "topic": "Dopamine and reinforcement",
    "stem": "A patient in recovery describes an intense urge to use a stimulant when passing a familiar building, even when the drug no longer brings much pleasure. Which dopaminergic projection is most closely associated with the incentive value of drug cues?",
    "opts": [
      "Substantia nigra to dorsal striatum",
      "Ventral tegmental area to nucleus accumbens",
      "Ventral tegmental area to prefrontal cortex",
      "Arcuate nucleus to median eminence"
    ],
    "ans": 1,
    "why": "The mesolimbic projection from the ventral tegmental area to the nucleus accumbens helps learned cues motivate drug seeking. The mesocortical projection shares the same origin but reaches the prefrontal cortex and contributes to executive control. The nigrostriatal system also participates in habits and movement.",
    "ref": "Dopaminergic Circuits, PMC11951916 · Berridge and Robinson, Liking, Wanting and Incentive Sensitization, PMC5171207"
  },
  {
    "id": "gpt-087",
    "exam": 4,
    "d": "adv",
    "topic": "Language in the mental status examination",
    "stem": "At a poststroke follow-up, a patient describes a picture by saying, “Boy … cookie … fall.” The patient follows spoken commands, struggles to repeat a sentence and writes in similarly short, effortful phrases. Which finding should the PMHNP document?",
    "opts": [
      "Conduction aphasia",
      "Wernicke aphasia",
      "Isolated dysarthria",
      "Broca aphasia"
    ],
    "ans": 3,
    "why": "Nonfluent, grammatically sparse language with relatively preserved comprehension suggests Broca aphasia. Repetition can also be poor in conduction aphasia, but spontaneous speech there is relatively fluent. Dysarthria affects speech production and would not explain the same grammatical deficit in writing.",
    "ref": "NIDCD, Aphasia · Merck Manual Professional, Aphasia"
  },
  {
    "id": "gpt-088",
    "exam": 4,
    "d": "sci",
    "topic": "Benzodiazepines at GABA-A receptors",
    "stem": "A neuron exposed to a usual therapeutic concentration of diazepam shows little change until GABA is released. The same amount of GABA now produces a larger inhibitory response. Which mechanism best explains the observation?",
    "opts": [
      "Enhancing GABA action at a separate receptor site",
      "Activating the channel directly at the GABA binding site",
      "Suppressing the presynaptic transport of GABA back into the cell",
      "Reducing the enzymatic breakdown of GABA in the nerve terminal"
    ],
    "ans": 0,
    "why": "Diazepam is a positive allosteric modulator of the GABA-A receptor. At therapeutic concentrations it facilitates channel opening in response to GABA. A direct agonist at the GABA binding site could activate the receptor without waiting for GABA release.",
    "ref": "Diazepam potentiation of GABA-A receptor responses, PMC3852889"
  },
  {
    "id": "gpt-089",
    "exam": 4,
    "d": "sci",
    "topic": "Declarative and procedural memory",
    "stem": "After a hypoxic injury, a patient learns to trace a figure in a mirror more accurately each day. Each morning the patient denies having done the task and does not recognize the therapist. Which bilateral injury best explains this dissociation?",
    "opts": [
      "Cerebellar hemispheres",
      "Primary motor cortex",
      "Hippocampal formation",
      "Dorsal striatum"
    ],
    "ans": 2,
    "why": "Hippocampal injury disrupts the formation of new declarative memories, including memories of events and encounters. Improvement without conscious recollection shows that procedural learning is relatively spared. Injury to cerebellar or striatal circuits would be more likely to impair acquisition of the skill itself.",
    "ref": "Purves et al., Neuroscience, Brain Systems Underlying Declarative and Procedural Memories"
  },
  {
    "id": "gpt-090",
    "exam": 4,
    "d": "sci",
    "topic": "Presynaptic transmitter release",
    "stem": "An action potential reaches a presynaptic terminal normally, and vesicles contain adequate neurotransmitter. A drug prevents vesicles from fusing with the membrane by blocking the ion current that normally triggers release. Which current is affected?",
    "opts": [
      "Outward potassium current",
      "Inward sodium current",
      "Inward calcium current",
      "Inward chloride current"
    ],
    "ans": 2,
    "why": "Depolarization opens voltage-gated calcium channels in the terminal. Calcium entry triggers synaptic vesicle fusion and transmitter release. Sodium entry drives the action potential upstroke, which the stem describes as intact.",
    "ref": "Purves et al., Neuroscience, Chemical Synapses"
  },
  {
    "id": "gpt-091",
    "exam": 4,
    "d": "sci",
    "topic": "Cerebellar versus sensory ataxia",
    "stem": "At a neurologic follow-up, a patient walks with a broad base, overshoots the examiner’s finger and has difficulty alternating palm-up and palm-down movements. The patient sways with eyes open, and closing them makes little difference. Where do the findings localize best?",
    "opts": [
      "Cerebellum",
      "Posterior columns",
      "Basal ganglia",
      "Corticospinal tract"
    ],
    "ans": 0,
    "why": "Overshooting a target is dysmetria, and impaired rapid alternating movements are called dysdiadochokinesia. Both point to cerebellar dysfunction. A patient with posterior column sensory loss can often compensate visually and becomes much less stable on closing the eyes.",
    "ref": "Merck Manual Professional, Cerebellar Disorders and Signs of Cerebellar Disorders"
  },
  {
    "id": "gpt-092",
    "exam": 4,
    "d": "sci",
    "topic": "Sleep architecture",
    "stem": "A sleep study shows brief bursts of 13-Hz activity that wax and wane, with occasional large biphasic waves. High-amplitude slow waves occupy 12% of this 30-second epoch. There are no rapid eye movements or arousals. Which stage best fits?",
    "opts": [
      "N1 sleep",
      "N2 sleep",
      "N3 sleep",
      "REM sleep"
    ],
    "ans": 1,
    "why": "Sleep spindles and K-complexes support N2 sleep. N3 requires qualifying slow waves during at least 20% of the epoch. The presence of some slow waves does not meet that threshold.",
    "ref": "StatPearls, Sleep Study"
  },
  {
    "id": "gpt-093",
    "exam": 4,
    "d": "sci",
    "topic": "Prefrontal dopamine signaling",
    "stem": "A patient with schizophrenia has few residual hallucinations but continues to struggle with working memory and initiating tasks. In the classic dopamine model, reduced signaling in which pathway is proposed to contribute to this pattern?",
    "opts": [
      "Mesolimbic",
      "Nigrostriatal",
      "Tuberoinfundibular",
      "Mesocortical"
    ],
    "ans": 3,
    "why": "The mesocortical pathway projects to prefrontal regions involved in working memory and motivation. The classic model links excessive mesolimbic signaling more closely to positive symptoms such as hallucinations. This model is a teaching aid, and an individual patient’s symptoms can have several causes.",
    "ref": "Negative Symptoms in Schizophrenia, A Review and Clinical Guide · PMC11951916"
  },
  {
    "id": "gpt-094",
    "exam": 4,
    "d": "sci",
    "topic": "Conditioned threat response",
    "stem": "A patient can accurately describe a past collision. In a safe setting, the sound of tires skidding still triggers an abrupt autonomic fear response. Which structure is most directly involved in linking that learned cue to the defensive response?",
    "opts": [
      "Amygdala",
      "Hippocampus",
      "Dorsolateral prefrontal cortex",
      "Nucleus accumbens"
    ],
    "ans": 0,
    "why": "Amygdala circuits link learned threat cues to autonomic and behavioral responses through downstream pathways. The hippocampus helps encode the event and its context. Being able to describe the collision and reacting automatically to the sound illustrate different functions.",
    "ref": "StatPearls, Neuroanatomy, Amygdala"
  },
  {
    "id": "gpt-095",
    "exam": 4,
    "d": "sci",
    "topic": "Ionotropic serotonin receptors",
    "stem": "A medication blocks a serotonin receptor on vagal afferents and relieves nausea. The receptor normally produces a rapid depolarization through a ligand-gated cation channel. Which serotonin receptor is the target?",
    "opts": [
      "5-HT1A",
      "5-HT2A",
      "5-HT3",
      "5-HT4"
    ],
    "ans": 2,
    "why": "The 5-HT3 receptor is an ion channel and is the target of ondansetron. The other listed serotonin receptors signal through G proteins. The 5-HT4 receptor also affects gastrointestinal function, but its signaling mechanism differs.",
    "ref": "IUPHAR/BPS, The Concise Guide to Pharmacology, Ion Channels, 5-HT3 Receptors"
  },
  {
    "id": "gpt-096",
    "exam": 4,
    "d": "sci",
    "topic": "Brainstem transmitter systems",
    "stem": "A PMHNP compares the brainstem projections affected by a serotonin reuptake inhibitor with those affected by a norepinephrine reuptake inhibitor. Which pair correctly identifies the principal forebrain sources of serotonin and norepinephrine, in that order?",
    "opts": [
      "Locus coeruleus and dorsal raphe",
      "Ventral tegmental area and locus coeruleus",
      "Dorsal raphe and substantia nigra",
      "Raphe nuclei and locus coeruleus"
    ],
    "ans": 3,
    "why": "The dorsal and median raphe supply much of the forebrain’s serotonin. The locus coeruleus supplies much of its norepinephrine. Reversing them gives two plausible structures but assigns the transmitters incorrectly.",
    "ref": "StatPearls, Neuroanatomy, Nucleus Raphe and Physiology, Noradrenergic Synapse"
  },
  {
    "id": "gpt-097",
    "exam": 4,
    "d": "sci",
    "topic": "Adolescent cortical maturation",
    "stem": "A parent is concerned that a report describing normal adolescence mentions declining synaptic density in parts of the cortex alongside more efficient communication between regions. Which developmental processes best account for these changes?",
    "opts": [
      "Diffuse neuronal loss and increasing axonal myelination",
      "Selective synaptic pruning and increasing axonal myelination",
      "Widespread synapse formation and declining axonal myelination",
      "Selective synaptic pruning and progressive axonal demyelination"
    ],
    "ans": 1,
    "why": "Pruning refines circuits by removing selected synaptic connections, while myelination improves the speed and coordination of transmission. Fewer synapses need not imply diffuse death of cortical neurons. Progressive demyelination would disrupt efficient signaling.",
    "ref": "The Last Stage of Development, Cortical Restructuring and Plasticity During Adolescence, PMC10868901"
  },
  {
    "id": "gpt-098",
    "exam": 4,
    "d": "sci",
    "topic": "Dopamine partial agonism",
    "stem": "In a receptor assay, aripiprazole produces less D2 signaling than dopamine even when it occupies nearly all receptors. Adding it in the presence of a high dopamine concentration reduces the response to dopamine. Which property accounts for both findings?",
    "opts": [
      "High receptor affinity with zero intrinsic activity",
      "Negative intrinsic activity that suppresses basal signaling",
      "Positive intrinsic activity equal to that of dopamine",
      "Positive intrinsic activity below that of a full agonist"
    ],
    "ans": 3,
    "why": "A partial agonist activates the receptor but has lower maximal efficacy than a full agonist in the same assay. By competing with dopamine it can reduce signaling when dopamine is abundant. A neutral antagonist can also compete, but it would have no activating effect on its own.",
    "ref": "Update on the Mechanism of Action of Aripiprazole, PMC4602118"
  },
  {
    "id": "gpt-099",
    "exam": 4,
    "d": "sci",
    "topic": "Facial motor examination",
    "stem": "During rehabilitation after a neurologic illness, a patient has an asymmetric smile. Which additional finding most strongly favors a peripheral left facial nerve lesion over a right cerebral hemisphere lesion?",
    "opts": [
      "Weak left lower face with symmetric forehead wrinkling",
      "Weak left eye closure and loss of left forehead wrinkling",
      "Left arm drift accompanied by left lower facial weakness",
      "Tongue deviation to the left with preserved eye closure"
    ],
    "ans": 1,
    "why": "A peripheral cranial nerve VII lesion can weaken the forehead, eyelid closure and mouth on the same side. A unilateral hemispheric lesion usually spares much of the upper face because it receives bilateral cortical input. New acute facial weakness still requires urgent evaluation.",
    "ref": "Merck Manual Professional, Facial Nerve Palsy"
  },
  {
    "id": "gpt-100",
    "exam": 4,
    "d": "adv",
    "topic": "Counseling about brain stimulation",
    "stem": "An outpatient with persistent major depression after several adequate medication trials asks how standard repetitive transcranial magnetic stimulation differs from electroconvulsive therapy. Which explanation is accurate?",
    "opts": [
      "“You remain awake while a scalp coil delivers pulses to a cortical target.”",
      "“You receive a short anesthetic so we can induce a controlled seizure.”",
      "“You remain awake while an implanted generator stimulates a nerve in your neck.”",
      "“You receive sedation before electrodes are placed in deep brain structures.”"
    ],
    "ans": 0,
    "why": "Standard rTMS uses an external magnetic coil while the patient is awake. Treatment does not require an induced seizure, although a seizure is a rare adverse event. ECT uses anesthesia and electrical stimulation to produce a therapeutic seizure.",
    "ref": "NIMH, Brain Stimulation Therapies"
  },
  {
    "id": "gpt-101",
    "exam": 4,
    "d": "sci",
    "topic": "Visual extinction and spatial attention",
    "stem": "A patient recovering from a right hemispheric stroke eats from only the right side of the tray. With gaze fixed centrally, the patient detects a moving finger on either side when each is tested alone. When both move together, the patient reports only the right one. Which finding is present?",
    "opts": [
      "Left homonymous hemianopia",
      "Right homonymous hemianopia",
      "Left visual extinction",
      "Left monocular vision loss"
    ],
    "ans": 2,
    "why": "Failure to attend to the left stimulus only during simultaneous stimulation is left visual extinction, a sign of impaired spatial attention. Right hemisphere attention networks are often involved. With a complete left homonymous hemianopia, an isolated stimulus in the affected field would also be missed.",
    "ref": "Hemispace–Visual Field Interactions in Visual Extinction, PMC1032341"
  },
  {
    "id": "gpt-102",
    "exam": 4,
    "d": "sci",
    "topic": "Interpreting heritability",
    "stem": "A patient reads that the estimated heritability of a psychiatric trait is 70% and asks what the figure means for a child. Which interpretation should guide counseling?",
    "opts": [
      "Genetic differences explain about 70% of variation in the trait in the population studied.",
      "A child with an affected parent has a 70% chance of developing the trait.",
      "Genetic factors account for about 70% of each affected person’s symptoms.",
      "Removing environmental risks would prevent 30% of cases in the population."
    ],
    "ans": 0,
    "why": "Heritability estimates the share of variation in a population associated with genetic differences under the conditions studied. It can change across populations and environments. A child’s recurrence risk requires separate family and clinical information.",
    "ref": "MedlinePlus Genetics, What Is Heritability?"
  },
  {
    "id": "gpt-103",
    "exam": 4,
    "d": "dx",
    "topic": "Functional brain imaging",
    "stem": "A memory clinic has already obtained structural imaging for a patient with progressive behavioral change. The neurologist now wants to compare regional patterns of cerebral glucose use to help distinguish two neurodegenerative syndromes. Which study answers that question most directly?",
    "opts": [
      "Amyloid positron emission tomography",
      "Diffusion-weighted magnetic resonance imaging",
      "Routine electroencephalography",
      "FDG positron emission tomography"
    ],
    "ans": 3,
    "why": "FDG-PET uses a radiolabeled glucose analog to show regional metabolic activity. Amyloid PET uses a different tracer to assess amyloid deposits. MRI and EEG answer other questions about tissue characteristics and electrical activity.",
    "ref": "ACR and RSNA, RadiologyInfo, Appropriateness Criteria for Dementia"
  },
  {
    "id": "gpt-104",
    "exam": 4,
    "d": "sci",
    "topic": "Neuronal repolarization",
    "stem": "A drug prolongs the falling phase of a typical axonal action potential while leaving the initial rapid upstroke largely intact. Which current is most likely reduced?",
    "opts": [
      "Inward sodium current through voltage-gated channels",
      "Outward potassium current through voltage-gated channels",
      "Inward calcium current through terminal calcium channels",
      "Inward chloride current through GABA-gated channels"
    ],
    "ans": 1,
    "why": "Voltage-gated potassium channels open after a short delay and let potassium leave the axon, helping repolarize the membrane as sodium channels inactivate. Reducing that outward current prolongs the falling phase. Reducing the rapid inward sodium current would affect the upstroke.",
    "ref": "StatPearls, Neuroanatomy, Neuron Action Potential"
  },
  {
    "id": "gpt-105",
    "exam": 4,
    "d": "sci",
    "topic": "Circadian entrainment",
    "stem": "A night-shift worker asks why light exposure can change the timing of melatonin secretion even with normal pineal function. Which sequence best describes the order of the major structures involved, with intermediate relays omitted?",
    "opts": [
      "Retina → pineal gland → suprachiasmatic nucleus",
      "Retina → lateral geniculate nucleus → pineal gland",
      "Retina → suprachiasmatic nucleus → pineal gland",
      "Retina → ventrolateral preoptic nucleus → pineal gland"
    ],
    "ans": 2,
    "why": "Light information travels from the retina to the suprachiasmatic nucleus, the hypothalamic circadian clock. This clock influences pineal melatonin release through a multisynaptic pathway. The ventrolateral preoptic area promotes sleep but is not the main retinal clock relay.",
    "ref": "NINDS, Brain Basics, Understanding Sleep · Endotext, Physiology of the Pineal Gland and Melatonin"
  },
  {
    "id": "gpt-106",
    "exam": 5,
    "d": "dx",
    "topic": "Alcohol exposure and routine laboratory findings",
    "stem": "A patient reports heavy alcohol use over several years. AST is 96 U/L and ALT is 45 U/L. Hemoglobin, vitamin B12 and folate are normal. Which pair of additional findings would show two abnormalities associated with this exposure?",
    "opts": [
      "MCV 74 fL and fasting triglycerides 95 mg/dL",
      "MCV 74 fL and fasting triglycerides 265 mg/dL",
      "MCV 105 fL and fasting triglycerides 95 mg/dL",
      "MCV 105 fL and fasting triglycerides 265 mg/dL"
    ],
    "ans": 3,
    "why": "An MCV of 105 fL and fasting triglycerides of 265 mg/dL are both elevated. Heavy drinking can cause macrocytosis without anemia or folate deficiency and can raise triglycerides. An MCV of 74 fL indicates microcytosis, and 95 mg/dL is a normal fasting triglyceride level. Neither finding establishes alcohol use disorder.",
    "ref": "Ballard, The Hematological Complications of Alcoholism · NHLBI, High Blood Triglycerides"
  },
  {
    "id": "gpt-107",
    "exam": 5,
    "d": "dx",
    "topic": "Iron studies in a patient with fatigue",
    "stem": "A patient with well-controlled depression reports fatigue and poor concentration without anhedonia. Menstrual bleeding has been heavy, hemoglobin is 10.1 g/dL, MCV is 73 fL and serum iron is low. Which pattern most strongly favors iron deficiency over anemia of inflammation?",
    "opts": [
      "High ferritin and low total iron-binding capacity",
      "Low ferritin and high total iron-binding capacity",
      "High ferritin and high transferrin saturation",
      "Normal ferritin and low total iron-binding capacity"
    ],
    "ans": 1,
    "why": "A low ferritin suggests depleted iron stores, and transferrin production rises, increasing total iron-binding capacity. Inflammation can also lower serum iron, but ferritin is often normal or high and iron-binding capacity tends to be low. The bleeding history warrants evaluation alongside the anemia.",
    "ref": "Merck Manual Professional, Iron Deficiency Anemia and Anemia of Chronic Disease"
  },
  {
    "id": "gpt-108",
    "exam": 5,
    "d": "dx",
    "topic": "Adrenal insufficiency versus SIADH",
    "stem": "A patient taking escitalopram reports worsening fatigue, weight loss and nausea. During urgent medical evaluation, blood pressure falls on standing, sodium is 127 mEq/L and potassium is 5.7 mEq/L. The examiner notes darkening of the buccal mucosa. Which diagnosis best unifies these findings?",
    "opts": [
      "Primary adrenal insufficiency",
      "SSRI-associated SIADH",
      "Secondary adrenal insufficiency",
      "Primary hypothyroidism"
    ],
    "ans": 0,
    "why": "Loss of aldosterone in primary adrenal insufficiency promotes salt loss, orthostasis and hyperkalemia. Elevated ACTH contributes to hyperpigmentation. SIADH can explain low sodium, but typically produces euvolemia without hyperkalemia, while secondary adrenal insufficiency usually preserves aldosterone.",
    "ref": "Merck Manual Professional, Primary Adrenal Insufficiency (Addison Disease)"
  },
  {
    "id": "gpt-109",
    "exam": 5,
    "d": "dx",
    "topic": "Palpitations before panic",
    "stem": "A 34-year-old referred for panic attacks describes a regular racing pulse at rest that begins before any fear and stops abruptly. Spells last 10 minutes and occur two or three times a month. A resting ECG and thyroid studies are normal. The patient can activate a recorder during symptoms. Which test is most likely to capture the rhythm during a typical spell?",
    "opts": [
      "Continuous 24-hour Holter recording with a symptom diary",
      "Exercise stress testing with continuous ECG monitoring",
      "A 30-day ambulatory event monitor with symptom activation",
      "A repeat resting 12-lead ECG at a visit in two weeks"
    ],
    "ans": 2,
    "why": "The recording window should match symptom frequency. A month-long monitor offers a better chance of recording intermittent symptoms than a single day of continuous monitoring. A Holter is more useful for daily symptoms, and exercise testing is a better match for exertional spells.",
    "ref": "American Family Physician, Palpitations, Evaluation in the Primary Care Setting"
  },
  {
    "id": "gpt-110",
    "exam": 5,
    "d": "adv",
    "topic": "Metabolic emergency during antipsychotic therapy",
    "stem": "Six weeks after starting olanzapine, a patient arrives at the clinic saying, “I’m having another panic attack.” The PMHNP observes deep, rapid respirations and learns of several days of thirst, frequent urination and new vomiting. Point-of-care glucose is 368 mg/dL. What is the priority?",
    "opts": [
      "Obtain fasting glucose and hemoglobin A1c the next morning.",
      "Arrange emergency assessment for ketoacidosis and volume depletion.",
      "Arrange a same-day outpatient visit to change the antipsychotic.",
      "Observe for improvement with paced breathing and oral fluids."
    ],
    "ans": 1,
    "why": "Polyuria, vomiting and deep rapid breathing with marked hyperglycemia raise concern for diabetic ketoacidosis. Olanzapine has been associated with severe hyperglycemia, including ketoacidosis. Urgent assessment of ketones, electrolytes and acid-base status takes priority over confirming chronic diabetes with an A1c.",
    "ref": "CDC, Diabetic Ketoacidosis · FDA prescribing information, olanzapine, Metabolic Changes"
  },
  {
    "id": "gpt-111",
    "exam": 5,
    "d": "dx",
    "topic": "Liver injury versus synthetic function",
    "stem": "A patient with chronic liver disease has lower AST and ALT values than at the last visit. The patient takes no anticoagulant. Which pair of trends most directly raises concern that hepatic protein synthesis has worsened despite the falling aminotransferases?",
    "opts": [
      "Rising alkaline phosphatase and rising GGT",
      "Rising direct bilirubin and falling AST",
      "Falling albumin and rising INR",
      "Falling platelet count and rising MCV"
    ],
    "ans": 2,
    "why": "Albumin and many clotting factors are synthesized in the liver. Falling albumin with a rising INR can indicate impaired synthesis, although nutrition and vitamin K status also matter. AST and ALT reflect injury, while alkaline phosphatase and GGT are more informative about cholestasis.",
    "ref": "Merck Manual Professional, Laboratory Tests of the Liver and Gallbladder"
  },
  {
    "id": "gpt-112",
    "exam": 5,
    "d": "dx",
    "topic": "New mania after medical treatment",
    "stem": "A 48-year-old with an asthma exacerbation develops expansive mood, grandiose plans, pressured speech and markedly reduced need for sleep four days after starting high-dose prednisone. Attention and orientation remain intact. A prior episode occurred only during another steroid course and resolved after it ended. Which working diagnosis fits best?",
    "opts": [
      "Bipolar I disorder, current episode manic",
      "Delirium due to a medication",
      "Bipolar and related disorder due to asthma",
      "Medication-induced bipolar and related disorder"
    ],
    "ans": 3,
    "why": "The reproducible association with systemic corticosteroid exposure strongly supports a medication-induced manic syndrome. Preserved attention argues against delirium, and independent episodes would strengthen the case for primary bipolar disorder. Assess safety and coordinate steroid management with the medical prescriber.",
    "ref": "DSM-5-TR, Substance/Medication-Induced Bipolar and Related Disorder · MHRA, Corticosteroids and Early Psychiatric Side Effects"
  },
  {
    "id": "gpt-113",
    "exam": 5,
    "d": "dx",
    "topic": "Rapidly evolving first-episode psychosis",
    "stem": "A previously healthy 20-year-old develops paranoia and disorganized speech over 10 days. Before receiving any antipsychotic, the patient becomes intermittently mute, develops repetitive lip and tongue movements, has a seizure and shows wide fluctuations in heart rate. During emergency evaluation, which disorder deserves particular consideration?",
    "opts": [
      "Anti-NMDA receptor encephalitis",
      "Brief psychotic disorder with catatonia",
      "Neuroleptic malignant syndrome",
      "Temporal lobe epilepsy with postictal psychosis"
    ],
    "ans": 0,
    "why": "Rapid progression from psychiatric symptoms to speech reduction, dyskinesias, seizures and autonomic instability is characteristic of anti-NMDA receptor encephalitis. The psychosis began before the seizure, which weakens a postictal explanation. The neurologic findings warrant urgent medical workup even when the presentation initially appears psychiatric.",
    "ref": "CMAJ, A Young Adult With First-Episode Psychosis, PMC9987224"
  },
  {
    "id": "gpt-114",
    "exam": 5,
    "d": "dx",
    "topic": "Hypercalcemia during lithium maintenance",
    "stem": "An adult on lithium has fatigue and constipation. Two albumin-adjusted calcium results are 11.1 and 11.2 mg/dL (reference 8.6–10.2). Intact PTH measured with the second sample is 54 pg/mL (reference 15–65). The lithium trough is 0.7 mEq/L and renal function is normal. Which interpretation should guide follow-up?",
    "opts": [
      "PTH is inappropriately unsuppressed at this calcium level, warranting evaluation for a PTH-mediated cause.",
      "PTH is within the laboratory range, making a PTH-independent source of excess calcium more likely.",
      "The therapeutic lithium concentration makes an effect of lithium on calcium regulation unlikely.",
      "The combination is typical of secondary hyperparathyroidism from reduced renal clearance of phosphate."
    ],
    "ans": 0,
    "why": "Elevated calcium should suppress PTH, so even a value within its reference interval can be abnormal in context. Lithium can alter calcium sensing at therapeutic concentrations. The pattern warrants medical evaluation for PTH-mediated hypercalcemia and does not by itself identify lithium as the cause.",
    "ref": "Lithium Induced Hypercalcemia, An Expert Opinion and Management Algorithm · Endotext, Approach to Hypercalcemia"
  },
  {
    "id": "gpt-115",
    "exam": 5,
    "d": "dx",
    "topic": "Unilateral tinnitus and social withdrawal",
    "stem": "A 51-year-old referred for social withdrawal reports avoiding groups because conversation has become difficult to follow. There is gradually progressive left-sided hearing loss, persistent left tinnitus and mild imbalance without discrete attacks of vertigo. Otoscopy is normal, and audiometry confirms asymmetric sensorineural loss. Which condition should the PMHNP specifically ask the referral team to exclude?",
    "opts": [
      "Age-related hearing loss",
      "Ménière disease",
      "Vestibular schwannoma",
      "Cerumen impaction"
    ],
    "ans": 2,
    "why": "A vestibular schwannoma can produce slowly progressive unilateral sensorineural hearing loss, tinnitus and imbalance. Ménière disease more often involves episodic vertigo and fluctuating hearing, while age-related loss is typically bilateral. Hearing impairment can masquerade as disengagement.",
    "ref": "NIDCD, Vestibular Schwannoma (Acoustic Neuroma) and Neurofibromatosis"
  },
  {
    "id": "gpt-116",
    "exam": 5,
    "d": "dx",
    "topic": "Interpreting alkaline phosphatase during puberty",
    "stem": "A healthy 14-year-old boy has grown 9 cm over the past year. Before medication initiation, an outside laboratory flags an isolated alkaline phosphatase of 310 U/L using an adult upper limit of 130 U/L. Bilirubin, AST, ALT, GGT, calcium and phosphate are normal. Which step is most useful before deciding that the result is abnormal?",
    "opts": [
      "Order alkaline phosphatase isoenzymes to distinguish bone from liver activity.",
      "Check the laboratory’s reference interval for a boy of his age and stage of growth.",
      "Repeat a fasting liver panel to determine whether the adult cutoff is still exceeded.",
      "Obtain a 25-hydroxyvitamin D level to investigate an occult mineralization disorder."
    ],
    "ans": 1,
    "why": "Bone formation during the pubertal growth spurt can raise alkaline phosphatase well above the adult range. For example, Mayo Clinic Laboratories lists 116–468 U/L for boys ages 13 to under 15, though the reporting laboratory’s own interval should be used. Normal GGT lowers concern for a hepatobiliary source. Fractionation can help when an elevation is confirmed and its source remains uncertain.",
    "ref": "Mayo Clinic Laboratories, Alkaline Phosphatase, Serum · MedlinePlus, GGT Test"
  },
  {
    "id": "gpt-117",
    "exam": 5,
    "d": "dx",
    "topic": "Delirium with a positive urine culture",
    "stem": "An 81-year-old with mild dementia develops fluctuating inattention after starting diphenhydramine for sleep. A urine culture obtained because of confusion grows E. coli. There is no dysuria, new frequency, flank pain, fever or hemodynamic instability. Which approach is most consistent with current guidance?",
    "opts": [
      "Treat cystitis because the culture identifies a single urinary pathogen.",
      "Repeat the culture and treat if the same organism grows a second time.",
      "Use the presence of pyuria to decide whether antibiotics are indicated.",
      "Evaluate other causes of delirium, review medications and observe closely."
    ],
    "ans": 3,
    "why": "Bacteriuria alone does not establish a symptomatic urinary infection in an older adult with delirium. IDSA recommends looking for other causes and monitoring closely in this setting, including reviewing the new anticholinergic exposure. Pyuria can accompany asymptomatic bacteriuria and does not settle the diagnosis.",
    "ref": "IDSA, 2019 Guideline for Asymptomatic Bacteriuria, section V"
  },
  {
    "id": "gpt-118",
    "exam": 5,
    "d": "dx",
    "topic": "Sleep-disordered breathing and inattention",
    "stem": "An 8-year-old is fidgety at school and often falls asleep on the ride home. A parent reports nightly snoring, repeated pauses followed by gasps and restless sleep. Tonsils are enlarged. Which study is most appropriate to establish whether sleep-disordered breathing is contributing?",
    "opts": [
      "Home sleep apnea testing with a portable recorder",
      "Daytime multiple sleep latency testing",
      "Two weeks of wrist actigraphy",
      "Attended overnight polysomnography"
    ],
    "ans": 3,
    "why": "Pediatric obstructive sleep apnea can present with hyperactivity or inattention. In-laboratory polysomnography evaluates airflow, respiratory effort, oxygenation and sleep stages. Home apnea testing used for selected adults is not recommended for diagnosing obstructive sleep apnea in children.",
    "ref": "American Family Physician, Common Sleep Disorders in Children · AASM position paper on pediatric home sleep apnea testing"
  },
  {
    "id": "gpt-119",
    "exam": 5,
    "d": "adv",
    "topic": "Acute ocular symptoms after topiramate",
    "stem": "Nine days after starting topiramate for migraine prevention, a patient reports new pain in both eyes, redness and rapidly blurred distance vision. The patient has a history of panic attacks and asks if the symptoms can wait. Which response is safest?",
    "opts": [
      "Seek emergency eye evaluation now and coordinate rapid discontinuation of topiramate.",
      "Arrange a refraction within the week and continue the current dose until then.",
      "Return to the previous dose and reassess visual acuity by phone tomorrow.",
      "Use the prescribed migraine rescue plan and reassess when the headache subsides."
    ],
    "ans": 0,
    "why": "Acute myopia with secondary angle-closure glaucoma can occur early in topiramate treatment and threaten vision. Emergency evaluation and discontinuation as rapidly as medically appropriate are indicated. A routine refraction would delay care for a potentially reversible cause of permanent visual loss.",
    "ref": "FDA prescribing information, topiramate, Acute Myopia and Secondary Angle Closure Glaucoma"
  },
  {
    "id": "gpt-120",
    "exam": 5,
    "d": "dx",
    "topic": "Postpartum pituitary dysfunction",
    "stem": "Three months after a delivery complicated by massive hemorrhage and hypotension, a patient is referred for depression, profound fatigue and cold intolerance. Milk production never began. Free T4 is low, TSH is 1.2 mIU/L and sodium is 130 mEq/L. Which condition best explains this combination?",
    "opts": [
      "Primary hypothyroidism from postpartum thyroiditis",
      "Postpartum hypopituitarism from ischemic injury",
      "Major depression with peripartum onset",
      "Isolated autoimmune primary adrenal insufficiency"
    ],
    "ans": 1,
    "why": "Severe obstetric hemorrhage followed by failure of lactation suggests Sheehan syndrome. A normal-range TSH is inappropriately low for the depressed free T4, pointing to central hypothyroidism. Primary hypothyroidism usually raises TSH. Promptly assess adrenal function as well, because cortisol deficiency needs attention before thyroid replacement.",
    "ref": "StatPearls, Sheehan Syndrome · Endocrine Society, Hormone Replacement in Hypopituitarism"
  },
  {
    "id": "gpt-121",
    "exam": 5,
    "d": "sci",
    "topic": "Energy deficiency and bone health",
    "stem": "A 19-year-old distance runner with a BMI of 21 has increased training without increasing food intake. Menses stopped seven months ago, and a second bone stress injury has occurred. Pregnancy testing, prolactin and TSH are normal. Which mechanism best connects the menstrual and skeletal findings?",
    "opts": [
      "Accelerated hypothalamic GnRH pulsatility with increased androgen production",
      "Premature ovarian follicle depletion with increased pituitary FSH secretion",
      "Suppressed hypothalamic GnRH pulsatility with reduced estrogen exposure",
      "Excess pituitary prolactin secretion with reduced gonadotropin release"
    ],
    "ans": 2,
    "why": "An energy deficit can suppress pulsatile GnRH release and reduce ovarian estrogen production even at a normal BMI. Energy deficiency and hypoestrogenism both compromise bone health. Primary ovarian insufficiency can also lower estrogen, but would typically feature elevated FSH and is less consistent with the training history.",
    "ref": "Female Athlete Triad Coalition Consensus Statement, 2025 update · Endocrine Society, Functional Hypothalamic Amenorrhea"
  },
  {
    "id": "gpt-122",
    "exam": 5,
    "d": "dx",
    "topic": "Hypercapnia and mental status change",
    "stem": "A patient with COPD is brought to the emergency department for new confusion and drowsiness. Arterial blood gas results show pH 7.26, PaCO₂ 68 mm Hg and bicarbonate 30 mEq/L. Which primary disturbance should guide the immediate medical assessment?",
    "opts": [
      "Metabolic acidosis with compensatory hyperventilation",
      "Respiratory acidosis from inadequate ventilation",
      "Respiratory alkalosis from anxiety-driven overbreathing",
      "Metabolic alkalosis with compensatory hypoventilation"
    ],
    "ans": 1,
    "why": "The low pH establishes acidemia, and the elevated PaCO₂ points to inadequate ventilation as the primary problem. Bicarbonate is elevated in the compensatory direction. Panic-related hyperventilation lowers PaCO₂, while substantial CO₂ retention can cause confusion and somnolence and requires urgent attention.",
    "ref": "Merck Manual Professional, Respiratory Acidosis"
  },
  {
    "id": "gpt-123",
    "exam": 5,
    "d": "adv",
    "topic": "Screening for systemic disease in a psychiatric visit",
    "stem": "A young adult referred for fatigue has a photosensitive facial rash, painful swollen finger joints and new ankle edema. The PMHNP arranges evaluation for a systemic autoimmune illness. Serum creatinine is still within range. Which finding most directly supports possible glomerular involvement?",
    "opts": [
      "Persistent proteinuria with red blood cell casts",
      "A positive antinuclear antibody with a high titer",
      "Low serum complement with an elevated sedimentation rate",
      "Leukopenia with a mild normocytic anemia"
    ],
    "ans": 0,
    "why": "Urinary protein and red blood cell casts suggest glomerular injury, which warrants prompt evaluation even when creatinine is still normal. Positive ANA and low complement can support a systemic autoimmune process, but they do not establish the site of injury. Urine findings alone cannot determine the cause or class of nephritis.",
    "ref": "NIDDK, Lupus and Kidney Disease · Merck Manual Professional, Lupus Nephritis"
  },
  {
    "id": "gpt-124",
    "exam": 5,
    "d": "dx",
    "topic": "Skeletal muscle as a source of AST",
    "stem": "An outpatient’s AST is 148 U/L and ALT is 54 U/L after an unusually intense resistance workout. The patient has diffuse muscle soreness, normal bilirubin and normal GGT. Before attributing the AST elevation to alcohol or medication-related liver injury, which test would best assess a muscle source?",
    "opts": [
      "Serum alkaline phosphatase",
      "Serum carbohydrate-deficient transferrin",
      "Serum creatine kinase",
      "Prothrombin time and INR"
    ],
    "ans": 2,
    "why": "Skeletal muscle contains AST, and strenuous exercise can raise AST along with creatine kinase. An elevated CK would support muscle injury and prompt assessment of its severity. An AST-to-ALT ratio alone cannot establish alcohol exposure, and INR assesses hepatic synthesis rather than muscle injury.",
    "ref": "Beware the Muscle, Exercise-Induced Aminotransferase Elevation · AAST consensus on rhabdomyolysis"
  },
  {
    "id": "gpt-125",
    "exam": 5,
    "d": "sci",
    "topic": "Renal clearance and drug accumulation",
    "stem": "An older adult taking the same gabapentin dose for months develops somnolence and ataxia during acute kidney injury. Estimated creatinine clearance has fallen from 76 to 24 mL/min. Liver tests and albumin are unchanged. Which pharmacokinetic change most likely contributed?",
    "opts": [
      "Reduced hepatic conversion of gabapentin to inactive metabolites",
      "Increased unbound gabapentin from loss of albumin binding",
      "Increased formation of an active gabapentin metabolite",
      "Prolonged elimination of unchanged gabapentin"
    ],
    "ans": 3,
    "why": "Gabapentin is excreted unchanged by the kidneys, so a fall in renal clearance prolongs its half-life and can increase exposure. Sedation and ataxia warrant prompt clinical and dose review, especially during acute kidney injury. Gabapentin undergoes little metabolism and has minimal protein binding.",
    "ref": "FDA prescribing information, gabapentin, Renal Dosing and Clinical Pharmacology"
  },
  {
    "id": "gpt-126",
    "exam": 6,
    "d": "adv",
    "topic": "Measuring the patient experience",
    "stem": "A community clinic shortened its intake visits. Wait times improved and chart audits show unchanged education rates, yet patients call back saying they do not know what to do next. Which measure would best show whether patients experience a communication problem during intake?",
    "opts": [
      "The proportion of charts with a signed treatment plan and written instructions",
      "The proportion of new patients who call within seven days to clarify the plan",
      "The proportion of new patients who report that staff explained next steps clearly",
      "The proportion of new patients who rate the overall visit as good or excellent"
    ],
    "ans": 2,
    "why": "A targeted patient experience item measures the communication problem directly. An overall satisfaction score can stay high despite unclear explanations. Callback rates reflect both confusion and willingness to call, while documentation alone cannot establish what patients understood.",
    "ref": "CMS, Consumer Assessment of Healthcare Providers and Systems (CAHPS)"
  },
  {
    "id": "gpt-127",
    "exam": 6,
    "d": "adv",
    "topic": "Setting a measurable improvement aim",
    "stem": "A rural clinic completes an intake within 14 days for 38% of all new referrals. It wants to improve that same measure without obscuring referrals lost before scheduling. Which aim best matches the goal?",
    "opts": [
      "Raise the share of all new referrals completing intake within 14 days to 65% by June 30.",
      "Raise the share of booked patients completing intake within 14 days to 65% by June 30.",
      "Raise the share of all new referrals offered a visit within 14 days to 65% by June 30.",
      "Raise the share of referrals contacted within 14 days of receipt to 65% by June 30."
    ],
    "ans": 0,
    "why": "The aim needs a target, a deadline and the same population and outcome used at baseline. Restricting the denominator to booked patients could hide people who never obtain an appointment. Contacting a patient or offering a visit is a step toward completed intake.",
    "ref": "IHI, Model for Improvement, Setting Aims"
  },
  {
    "id": "gpt-128",
    "exam": 6,
    "d": "adv",
    "topic": "Detecting unintended consequences",
    "stem": "To shorten waits for urgent referrals, a clinic converts two routine appointments per day into same-day slots. The median wait for urgent visits falls. Which measure would best detect whether the change displaced care for established patients?",
    "opts": [
      "Percentage of established patients who complete visits within the scheduled visit length",
      "Percentage of same-day slots used by patients already enrolled in the clinic",
      "Percentage of established patients who attend the follow-up visits they booked",
      "Percentage of routine follow-ups delayed beyond the clinician’s requested interval"
    ],
    "ans": 3,
    "why": "A balancing measure looks for a cost of the improvement elsewhere in care. Delayed routine follow-up tests the suspected tradeoff directly. Attendance can remain high among those who get appointments even as access worsens for others.",
    "ref": "IHI, Model for Improvement, Establishing Measures"
  },
  {
    "id": "gpt-129",
    "exam": 6,
    "d": "adv",
    "topic": "Mapping potential causes",
    "stem": "Referrals to psychotherapy are frequently incomplete. Intake staff, therapists and patients suggest possible causes involving form design, language access, training and unclear responsibilities. Before collecting counts, the team wants to group these hypotheses visually around the problem. Which tool best fits?",
    "opts": [
      "Cause-and-effect diagram",
      "Pareto chart",
      "Process flowchart",
      "Statistical control chart"
    ],
    "ans": 0,
    "why": "A cause-and-effect or fishbone diagram organizes possible contributors into categories for investigation. A Pareto chart requires data to rank categories by frequency or impact. Brainstorming a possible cause does not establish that it caused the delays.",
    "ref": "IHI, QI Essentials Toolkit, Cause and Effect Diagram"
  },
  {
    "id": "gpt-130",
    "exam": 6,
    "d": "adv",
    "topic": "Defining a quality measure denominator",
    "stem": "A clinic measures completed outreach within 48 hours of discharge. The written definition excludes transfers to another inpatient facility. Of 120 discharges, 20 were transfers. Among the remaining patients, 75 completed outreach, 15 did not answer and 10 had no documented attempt. What rate should the PMHNP report?",
    "opts": [
      "62.5%",
      "75%",
      "83.3%",
      "90%"
    ],
    "ans": 1,
    "why": "The 20 transfers are excluded, leaving 100 eligible discharges. Only 75 completed contacts enter the numerator. Dividing by the 90 attempted contacts would hide the patients the team never tried to reach, while using all 120 would ignore the stated exclusion.",
    "ref": "CMS Measures Management System, Denominator Exclusions · IHI, Establishing Measures"
  },
  {
    "id": "gpt-131",
    "exam": 6,
    "d": "adv",
    "topic": "Reading a run chart",
    "stem": "The baseline median on a clinic’s run chart is 12 days. After a scheduling change, weekly waits are 10, 8, 12, 11, 9, 10 and 7 days. The team uses a six-point shift rule. Which interpretation is correct?",
    "opts": [
      "There is a downward trend because the last observation is the lowest.",
      "The observation at 12 days resets the count, leaving four points below the median.",
      "The pattern cannot be interpreted until upper and lower control limits are calculated.",
      "There is a downward shift because the observation on the median is skipped."
    ],
    "ans": 3,
    "why": "For this run-chart rule, a point on the median neither counts toward nor interrupts a shift. Six qualifying points lie below the baseline median even though the waits do not decline every week. This is a signal to investigate and does not prove the intervention caused the change.",
    "ref": "How to Measure and Interpret Quality Improvement Data, PMC4858492"
  },
  {
    "id": "gpt-132",
    "exam": 6,
    "d": "eth",
    "topic": "Safety reports and actual harm",
    "stem": "After a clinic simplifies its voluntary reporting form and begins giving feedback to staff, the number of medication near-miss reports doubles. Visit volume is unchanged. Which interpretation should the PMHNP present to leadership?",
    "opts": [
      "Near misses have become twice as frequent because visit volume was stable.",
      "Medication injuries have declined because more errors were caught early.",
      "Reporting may have improved, so compare with independent measures of harm.",
      "The report count now estimates the incidence of all medication errors."
    ],
    "ans": 2,
    "why": "Voluntary reports depend on recognition and willingness to report. More reports can reflect improved reporting, more events or both. Stable visit volume cannot correct for changes in reporting, so pair the reports with information such as structured chart review.",
    "ref": "AHRQ PSNet, Reporting Patient Safety Events"
  },
  {
    "id": "gpt-133",
    "exam": 6,
    "d": "eth",
    "topic": "Equity in improvement data",
    "stem": "A clinic’s overall telepsychiatry completion rate rises from 68% to 82% after a platform change. Patient advocates report more difficulty joining visits for people who need interpreters. Which analysis best tests whether the access gap widened?",
    "opts": [
      "Compare the number of interpreters booked each month before and after the change.",
      "Compare pre- and post-change completion rates by interpreter need using all scheduled visits.",
      "Compare postvisit satisfaction scores among patients who connected to the platform.",
      "Compare the clinic’s overall completion rate with the regional telehealth benchmark."
    ],
    "ans": 1,
    "why": "Stratifying the same measure before and after the change shows whether the difference between groups widened. The denominator must include unsuccessful visits in each group. A survey of completed visits omits the very patients who may have been unable to connect.",
    "ref": "IHI, Model for Improvement, Establishing Measures"
  },
  {
    "id": "gpt-134",
    "exam": 6,
    "d": "adv",
    "topic": "Using the Act step of PDSA",
    "stem": "A team predicted that a new check-in script would improve understanding without lengthening visits. The pilot improved understanding but added five minutes. The team has analyzed the results and traced the delay to one duplicated question. Which action best applies the Act step?",
    "opts": [
      "Compare the observed visit length and understanding scores with the original predictions.",
      "Adapt the script to remove the duplication and carry that revision into the next test.",
      "Specify who will record visit length and how understanding will be scored in the next test.",
      "Have a second clinician use the script during one session and record any unexpected delays."
    ],
    "ans": 1,
    "why": "The Act step uses what was learned to adopt, adapt or abandon a change. Removing the duplication responds to both the benefit and the cost observed in the pilot. Comparison belongs to Study, specifying a data collection plan belongs to Plan, and carrying out a test belongs to Do.",
    "ref": "IHI, Model for Improvement, Testing Changes"
  },
  {
    "id": "gpt-135",
    "exam": 6,
    "d": "adv",
    "topic": "HEDIS follow-up after hospitalization",
    "stem": "A health plan reviews its HEDIS Follow-Up After Hospitalization for Mental Illness measure. Which data pair should the PMHNP request to assess the two standard follow-up intervals?",
    "opts": [
      "Eligible discharges with outpatient appointments booked within 7 and 30 days",
      "Unique patients with qualifying follow-up within 14 and 30 days",
      "Eligible discharges without psychiatric readmission within 7 and 30 days",
      "Eligible discharges with qualifying follow-up within 7 and 30 days"
    ],
    "ans": 3,
    "why": "The measure reports the percentage of eligible discharges with qualifying follow-up within 7 days and within 30 days after discharge. Scheduling a visit alone does not establish that a qualifying encounter occurred. Readmission is a separate outcome.",
    "ref": "NCQA, HEDIS Follow-Up After Hospitalization for Mental Illness (FUH)"
  },
  {
    "id": "gpt-136",
    "exam": 6,
    "d": "eth",
    "topic": "Local quality improvement and research",
    "stem": "A clinic implements an established screening recommendation using routine care data to improve its own completion rate. No experimental comparison is planned. The team may write about its experience. Which interpretation best follows federal human-subjects guidance?",
    "opts": [
      "The local purpose supports QI, and plans to publish alone do not settle research status.",
      "The plan to publish makes the activity research as soon as data collection starts.",
      "The use of routine records makes an activity QI regardless of its intended purpose.",
      "The absence of randomization makes any project a nonresearch activity."
    ],
    "ans": 0,
    "why": "The stated purpose is to improve local delivery of an established practice. Whether a project is designed to contribute to generalizable knowledge matters more than intent to publish or use of randomization. QI and research can overlap, so follow local review procedures when classification is uncertain.",
    "ref": "HHS Office for Human Research Protections, Quality Improvement Activities FAQs"
  },
  {
    "id": "gpt-137",
    "exam": 6,
    "d": "adv",
    "topic": "Prioritizing frequent causes of missed care",
    "stem": "Staff classify 160 delayed long-acting injection visits by the main reason for each delay. They want to see the reasons in descending order and the cumulative share explained by the most frequent categories. Which display best answers the question?",
    "opts": [
      "Run chart",
      "Scatter diagram",
      "Pareto chart",
      "Cause-and-effect diagram"
    ],
    "ans": 2,
    "why": "A Pareto chart orders categories by frequency or impact and can show the cumulative percentage. A fishbone diagram helps generate hypotheses about causes without ranking observed counts. Frequency is useful here because the team asked about volume, although rare problems can still carry high risk.",
    "ref": "IHI, QI Essentials Toolkit, Pareto Chart"
  },
  {
    "id": "gpt-138",
    "exam": 6,
    "d": "adv",
    "topic": "Assessing structural capacity",
    "stem": "A county wants to compare the infrastructure that clinics have available to support care for patients with limited English proficiency. In Donabedian’s model, which indicator measures structure?",
    "opts": [
      "Proportion of eligible visits in which a qualified interpreter participated",
      "Proportion of patients who understood the medication plan after a visit",
      "Proportion of patients who completed treatment in their preferred language",
      "Proportion of clinics with on-demand qualified interpreter services"
    ],
    "ans": 3,
    "why": "Structure describes resources and capacity available for care. Having access to an interpreter service measures capacity, while actual use at eligible encounters measures process. Understanding a medication plan reflects a patient-level result.",
    "ref": "AHRQ, Types of Health Care Quality Measures"
  },
  {
    "id": "gpt-139",
    "exam": 6,
    "d": "adv",
    "topic": "Distinguishing outcomes from care processes",
    "stem": "A clinic introduces measurement-based depression care. The team wants to learn whether patients’ symptoms are improving, even when clinicians already follow the new protocol closely. Which measure best addresses that aim?",
    "opts": [
      "Percentage of patients with a 50% or greater PHQ-9 decrease at 12 weeks",
      "Percentage of visits with a PHQ-9 documented before the clinician enters",
      "Percentage of elevated scores that prompt a documented treatment review",
      "Percentage of clinicians trained to interpret a change in PHQ-9 score"
    ],
    "ans": 0,
    "why": "A change in symptom burden is a patient outcome. Completing the scale or acting on an elevated score measures a step in care, while training reflects capacity. Track missing follow-up scores as well, since patients who return may differ from those lost to follow-up.",
    "ref": "IHI, Model for Improvement, Establishing Measures · AHRQ, Types of Health Care Quality Measures"
  },
  {
    "id": "gpt-140",
    "exam": 6,
    "d": "adv",
    "topic": "Interpreting a control chart signal",
    "stem": "On a stable control chart of weekly medication reconciliation delays, one week falls above the upper control limit after months of values near the center line. The service target is lower than the center line. What should the team do first?",
    "opts": [
      "Recalculate the limits immediately to include the high observation.",
      "Verify the data and investigate what differed during that week.",
      "Treat every week above the service target as a special cause.",
      "Replace the current workflow across all units based on that observation."
    ],
    "ans": 1,
    "why": "A point outside a control limit signals possible special-cause variation. Check data quality and events specific to that week before changing the entire system. A performance target describes what the clinic wants, while control limits describe how the process has been behaving.",
    "ref": "NHS, A Guide to Creating and Interpreting Run and Control Charts"
  },
  {
    "id": "gpt-141",
    "exam": 6,
    "d": "adv",
    "topic": "Finding delays between teams",
    "stem": "A clinic and a community pharmacy disagree about when a prescription clarification becomes the other team’s responsibility. The written policy differs from daily practice. Which first step would best reveal where requests wait or return for rework?",
    "opts": [
      "Graph monthly turnaround times against the clinic’s target for responses.",
      "Rank the most frequent medication classes involved in delayed requests.",
      "Trace actual requests with both teams and map every handoff and decision.",
      "Interview each supervisor separately about the intended policy."
    ],
    "ans": 2,
    "why": "A current-state flowchart makes the actual sequence of work, handoffs, decisions and loops visible. Including people who do the work helps reveal differences between policy and practice. A time series can show whether delays changed without identifying where they occurred.",
    "ref": "IHI, QI Essentials Toolkit, Flowchart"
  },
  {
    "id": "gpt-142",
    "exam": 6,
    "d": "adv",
    "topic": "Who gets heard in a survey",
    "stem": "Eighty-five percent of invited patients respond to a patient experience survey, yet few responses come from people with unstable housing. Only portal users were eligible for an invitation. Which change best addresses the primary source of bias?",
    "opts": [
      "Randomly sample a larger proportion of active portal users in each age group.",
      "Telephone the portal users who have not responded after two electronic reminders.",
      "Weight completed surveys to match the age distribution of the entire patient panel.",
      "Draw from the full eligible patient roster and offer accessible ways to respond."
    ],
    "ans": 3,
    "why": "Patients outside the portal list have zero probability of invitation. A high response rate among those invited cannot correct this coverage gap. Reminders improve response within the existing list, and age weighting alone cannot recover the experience of people systematically omitted.",
    "ref": "AHRQ, Recommended Data Collection Procedures for CAHPS Surveys · CAHPS administration modes, PMC6505419"
  },
  {
    "id": "gpt-143",
    "exam": 6,
    "d": "adv",
    "topic": "Comparing clinics fairly",
    "stem": "Two clinics use the same patient experience instrument, collection method and reporting period. The clinics serve populations that differ substantially in age and self-rated health, both associated with survey scores. Before ranking clinics against a network benchmark, what should the PMHNP request?",
    "opts": [
      "Scores using the survey’s recommended case-mix adjustment",
      "Raw counts of the most favorable ratings from each clinic",
      "The unadjusted average after pooling both clinics’ responses",
      "Rankings limited to the clinic with the higher response rate"
    ],
    "ans": 0,
    "why": "Recommended case-mix adjustment can improve comparisons when respondent characteristics systematically influence ratings. Raw counts also depend on clinic size, while pooling conceals differences between clinics. Review subgroup results separately to look for disparities that averages can miss.",
    "ref": "AHRQ, Instructions for Analyzing Data From CAHPS Surveys"
  },
  {
    "id": "gpt-144",
    "exam": 6,
    "d": "eth",
    "topic": "The Quintuple Aim",
    "stem": "A behavioral health network tracks population outcomes, patient experience, per-person cost and clinician well-being. Which additional indicator most directly addresses the remaining dimension of the Quintuple Aim?",
    "opts": [
      "Network-wide rate of emergency visits for depression",
      "Average patient rating of communication with the care team",
      "Difference in timely treatment access between language groups",
      "Annual turnover among psychiatric nurses and social workers"
    ],
    "ans": 2,
    "why": "The fifth dimension is advancing health equity. Comparing access across language groups can uncover a disparity that a network average hides and direct further investigation of barriers. Staff turnover is relevant to workforce well-being, already represented in this dashboard.",
    "ref": "IHI, Quintuple Aim"
  },
  {
    "id": "gpt-145",
    "exam": 6,
    "d": "adv",
    "topic": "Testing a change before spreading it",
    "stem": "A follow-up reminder works reliably for one clinician on weekday mornings. Evening visits have different staffing and more caregiver involvement. Before making the reminder standard across the clinic, which next test best addresses the remaining uncertainty?",
    "opts": [
      "Repeat the pilot with three more morning clinicians using identical staffing.",
      "Predict the evening results and test the reminder with one evening team.",
      "Extend the original pilot for a month and compare successive weekly averages.",
      "Ask the evening team to review the morning data and estimate likely barriers."
    ],
    "ans": 1,
    "why": "Testing under different operating conditions reveals problems a repeat of the morning pilot would miss. A small test with evening staff provides observations before broader implementation. Asking the evening team for predictions helps planning, but the team also needs to test those predictions.",
    "ref": "IHI, Model for Improvement, Testing Changes"
  },
  {
    "id": "gpt-146",
    "exam": 7,
    "d": "dx",
    "topic": "Starting treatment for severe irritability in autism",
    "stem": "An 8-year-old who weighs 28 kg and has autism spectrum disorder continues to have prolonged tantrums with self-injury despite a behavioral plan. Medical triggers have been addressed, a safety plan is in place and the family agrees to add medication. There are no interacting medications. Which order pairs an FDA-approved treatment for the target symptom with its labeled starting dose?",
    "opts": [
      "Risperidone 1 mg by mouth daily",
      "Aripiprazole 2 mg by mouth daily",
      "Aripiprazole 10 mg by mouth daily",
      "Quetiapine 25 mg by mouth nightly"
    ],
    "ans": 1,
    "why": "Aripiprazole starts at 2 mg daily for irritability associated with autism in patients ages 6–17. Risperidone is also approved, but at 28 kg its labeled starting dose is 0.5 mg daily, and 1 mg is a later target. Track self-injury, weight, metabolic parameters and movement symptoms while continuing behavioral support.",
    "ref": "FDA prescribing information, Abilify §2.4 and risperidone §2.3"
  },
  {
    "id": "gpt-147",
    "exam": 7,
    "d": "dx",
    "topic": "Adding an SSRI for childhood OCD",
    "stem": "A 10-year-old continues to miss school because of contamination rituals despite a well-delivered course of exposure and response prevention. The family agrees to continue therapy and add an SSRI. Bipolar screening is negative. Which prescription follows the labeled sertraline starting dose and minimum interval between increases for this age?",
    "opts": [
      "Sertraline 25 mg daily, allowing three days between increases",
      "Sertraline 50 mg daily, allowing three days between increases",
      "Sertraline 50 mg daily, allowing at least one week between increases",
      "Sertraline 25 mg daily, allowing at least one week between increases"
    ],
    "ans": 3,
    "why": "For OCD, sertraline starts at 25 mg daily at ages 6–12 and 50 mg daily at ages 13–17. Dose increases should be at least a week apart and depend on response and tolerability. Arrange close monitoring for activation, worsening mood and suicidal thoughts during initiation and dose changes.",
    "ref": "FDA prescribing information, Zoloft §§2.1 and 5.1"
  },
  {
    "id": "gpt-148",
    "exam": 7,
    "d": "dx",
    "topic": "Mania during antidepressant monotherapy",
    "stem": "A 32-year-old admitted for mania is taking sertraline alone. Records confirm a previous manic episode before any antidepressant exposure. Medical and substance-related causes have been assessed. The patient previously responded well to risperidone and has normal kidney and liver function. Which initial medication plan is most appropriate?",
    "opts": [
      "Discontinue sertraline and start oral risperidone 2 mg daily.",
      "Continue sertraline and add oral risperidone 2 mg daily.",
      "Discontinue sertraline and start lamotrigine 25 mg daily alone.",
      "Continue sertraline and add bedtime trazodone 50 mg for sleep."
    ],
    "ans": 0,
    "why": "Acute mania calls for discontinuing the antidepressant and starting an effective antimanic treatment. Risperidone is a first-line option, and 2 mg is within its labeled adult starting range. Lamotrigine can have a maintenance role but is ineffective for controlling acute mania.",
    "ref": "CANMAT/ISBD bipolar disorder guidelines, 2023 evidence update · FDA prescribing information, risperidone §2.2"
  },
  {
    "id": "gpt-149",
    "exam": 7,
    "d": "dx",
    "topic": "Restarting clozapine safely",
    "stem": "A patient stable on clozapine 300 mg nightly missed five consecutive days because of a pharmacy delay. The patient has no new medical illness or interacting medications, and the current ANC permits treatment. After confirming the interruption, what first-day restart order best follows the U.S. label?",
    "opts": [
      "Restart 150 mg once and assess for orthostatic symptoms.",
      "Restart 75 mg once and check seated and standing pressure.",
      "Restart 12.5 mg once or twice and monitor blood pressure.",
      "Restart 100 mg twice and monitor for sedation and dizziness."
    ],
    "ans": 2,
    "why": "After a gap longer than two days, restart at 12.5 mg once or twice daily because cardiovascular tolerance can be lost. At this maintenance dose, 75 mg would correspond to the approximate quarter-dose restart after two missed days. A five-day interruption requires the lower restart dose even with a reassuring ANC.",
    "ref": "FDA prescribing information, clozapine, Restarting Treatment After Interrupting Dosing"
  },
  {
    "id": "gpt-150",
    "exam": 7,
    "d": "dx",
    "topic": "Atomoxetine with a strong CYP2D6 inhibitor",
    "stem": "A 13-year-old weighing 50 kg takes fluoxetine for OCD and needs a nonstimulant for ADHD. The family and PMHNP choose atomoxetine. If the initial dose is tolerated but symptoms persist, which plan accounts for the interaction with fluoxetine?",
    "opts": [
      "Start 25 mg daily and consider 60 mg daily after three days.",
      "Start 40 mg daily and consider 80 mg daily after three days.",
      "Start 40 mg daily and consider 80 mg daily after four weeks.",
      "Start 25 mg daily and consider 60 mg daily after four weeks."
    ],
    "ans": 3,
    "why": "Fluoxetine strongly inhibits CYP2D6, increasing atomoxetine exposure. At 50 kg the initial 0.5 mg/kg dose is 25 mg daily. If symptoms persist after four weeks and tolerability is good, the 1.2 mg/kg target is 60 mg daily. The usual three-day minimum for increasing the dose does not apply with this inhibitor.",
    "ref": "FDA prescribing information, atomoxetine, Dosing in Specific Populations"
  },
  {
    "id": "gpt-151",
    "exam": 7,
    "d": "dx",
    "topic": "Resuming lamotrigine after an interruption",
    "stem": "A euthymic adult with bipolar I disorder stopped taking maintenance lamotrigine 200 mg daily three weeks ago while traveling. There was no rash. Kidney and liver function are normal, and the patient takes no valproate or drugs that alter lamotrigine clearance. How should the PMHNP restart treatment?",
    "opts": [
      "Give 25 mg every other day for two weeks, then increase to 25 mg daily.",
      "Give 25 mg daily for two weeks, then follow the initial titration schedule.",
      "Give 100 mg daily for one week, then return to 200 mg daily.",
      "Give 200 mg daily now because the patient tolerated it previously."
    ],
    "ans": 1,
    "why": "Three weeks exceeds five usual lamotrigine half-lives in this setting, so the initial titration applies again to reduce serious rash risk. Without valproate or relevant inducers, the adult bipolar schedule begins at 25 mg daily for two weeks. Every-other-day initiation is used with valproate.",
    "ref": "FDA prescribing information, Lamictal, Restarting Therapy and Bipolar Disorder Dosage"
  },
  {
    "id": "gpt-152",
    "exam": 7,
    "d": "dx",
    "topic": "Switching to a long-acting risperidone formulation",
    "stem": "A patient with schizophrenia responds to oral risperidone but often misses tablets. The patient receives a first 25 mg injection of Risperdal Consta and returns on day 14 for the next injection. Oral coverage has continued at the prior dose with good tolerability. What oral coverage is still needed under this product’s initiation schedule?",
    "opts": [
      "Stop oral treatment today when the second injection is given.",
      "Continue oral treatment for another two weeks, through injection three.",
      "Continue oral treatment for one more week, then discontinue it.",
      "Continue oral treatment for another three weeks, then discontinue it."
    ],
    "ans": 2,
    "why": "Risperdal Consta requires oral antipsychotic coverage for the first three weeks after the initial injection because the main drug release is delayed. Two weeks have elapsed, leaving one more week of oral coverage. The second injection does not restart the overlap period.",
    "ref": "FDA prescribing information, Risperdal Consta, Dosage and Administration"
  },
  {
    "id": "gpt-153",
    "exam": 7,
    "d": "dx",
    "topic": "Starting extended-release naltrexone",
    "stem": "An adult requests extended-release naltrexone for alcohol use disorder after completing alcohol withdrawal management. Daily short-acting oxycodone use with physical dependence ended three days ago. The patient has no current signs of withdrawal, a negative urine screen and normal liver tests. Which plan best addresses the remaining risk?",
    "opts": [
      "Defer injection and reassess after an adequate opioid-free interval while discussing opioid treatment options.",
      "Give the injection today because both the withdrawal examination and urine screen are negative.",
      "Give a standard oral naltrexone treatment dose today to establish tolerance before tomorrow’s injection.",
      "Repeat the urine screen in 24 hours and give the injection if both screens have been negative."
    ],
    "ans": 0,
    "why": "An opioid antagonist can precipitate severe withdrawal despite a negative urine test or few current symptoms. The label recommends at least 7–10 opioid-free days after dependence on short-acting opioids. An oral treatment dose can also precipitate withdrawal, so changing formulations does not solve the timing problem.",
    "ref": "FDA prescribing information, Vivitrol, Prevention of Precipitated Opioid Withdrawal"
  },
  {
    "id": "gpt-154",
    "exam": 7,
    "d": "dx",
    "topic": "Antidepressant selection in advanced kidney disease",
    "stem": "A 45-year-old with major depression and painful diabetic neuropathy has stable chronic kidney disease. GFR and calculated creatinine clearance are both approximately 22 mL/min. Liver function is normal. Which proposed initial prescription follows U.S. renal dosing guidance?",
    "opts": [
      "Duloxetine 30 mg once daily",
      "Duloxetine 60 mg once daily",
      "Desvenlafaxine 50 mg once daily",
      "Sertraline 50 mg once daily"
    ],
    "ans": 3,
    "why": "Sertraline has a labeled adult depression starting dose of 50 mg daily and requires no renal adjustment. Duloxetine is attractive for neuropathic pain, but its label advises avoiding use at a GFR below 30 mL/min. At this creatinine clearance, desvenlafaxine is limited to 25 mg daily or 50 mg every other day.",
    "ref": "FDA prescribing information, Zoloft, duloxetine and desvenlafaxine, Renal Impairment"
  },
  {
    "id": "gpt-155",
    "exam": 7,
    "d": "dx",
    "topic": "Optimizing medication for bulimia nervosa",
    "stem": "An adult with bulimia nervosa continues to binge and purge despite eating disorder–focused CBT. Medical status and electrolytes are stable. Fluoxetine 20 mg each morning has improved mood and is well tolerated, but binge and purge frequency is unchanged. Which medication plan targets the eating disorder most directly?",
    "opts": [
      "Continue fluoxetine at 20 mg because the mood symptoms improved.",
      "Switch to lisdexamfetamine 30 mg daily to target the binge episodes.",
      "Titrate fluoxetine toward 60 mg daily while continuing CBT.",
      "Switch to bupropion XL 150 mg daily to limit weight-related effects."
    ],
    "ans": 2,
    "why": "The recommended fluoxetine dose for adult bulimia nervosa is 60 mg daily as tolerated. A dose that improves depression may be inadequate for bingeing and purging. Lisdexamfetamine is approved for adult moderate to severe binge-eating disorder, and bupropion is contraindicated with current or prior bulimia because of seizure risk.",
    "ref": "APA, Practice Guideline for the Treatment of Patients With Eating Disorders · FDA prescribing information, fluoxetine, Vyvanse and Wellbutrin XL"
  },
  {
    "id": "gpt-156",
    "exam": 7,
    "d": "dx",
    "topic": "Changing methylphenidate formulations",
    "stem": "An 11-year-old with ADHD responds well to immediate-release methylphenidate 5 mg at breakfast, lunch and midafternoon. The family wants to eliminate school dosing. Which morning dose matches the labeled conversion to Concerta for the current regimen?",
    "opts": [
      "Concerta 18 mg",
      "Concerta 27 mg",
      "Concerta 36 mg",
      "Concerta 54 mg"
    ],
    "ans": 0,
    "why": "The Concerta conversion table maps 5 mg of immediate-release methylphenidate two or three times daily to 18 mg each morning. The 36 mg starting conversion corresponds to 10 mg per immediate-release dose. Verify the specific extended-release product and reassess duration of benefit, appetite, growth and vital signs.",
    "ref": "FDA prescribing information, Concerta, Recommended Dose Conversion"
  },
  {
    "id": "gpt-157",
    "exam": 7,
    "d": "dx",
    "topic": "Pharmacotherapy for core PTSD symptoms",
    "stem": "An adult with PTSD has intrusive memories, avoidance, hypervigilance and recurrent nightmares. After discussing trauma-focused therapy, the patient prefers to start with medication targeting the full syndrome. Which initial prescription pairs a VA/DoD-recommended treatment for overall PTSD with its U.S. labeled starting dose?",
    "opts": [
      "Prazosin 1 mg at bedtime",
      "Sertraline 25 mg daily",
      "Clonazepam 0.5 mg twice daily",
      "Sertraline 100 mg daily"
    ],
    "ans": 1,
    "why": "Sertraline is recommended for overall PTSD symptoms and starts at 25 mg daily for this indication. Prazosin has a narrower role for PTSD-associated nightmares. The VA/DoD guideline recommends against benzodiazepines for PTSD.",
    "ref": "VA/DoD PTSD Clinical Practice Guideline, 2023 · FDA prescribing information, Zoloft §2.1"
  },
  {
    "id": "gpt-158",
    "exam": 7,
    "d": "dx",
    "topic": "Initiating varenicline",
    "stem": "An adult with tobacco use disorder chooses varenicline after counseling and sets a quit date one week away. Renal function is normal. Which schedule follows the standard first-week titration before the usual maintenance dose?",
    "opts": [
      "0.5 mg daily on days 1–7, then 0.5 mg twice daily starting day 8",
      "0.5 mg daily on days 1–3, then 0.5 mg twice daily on days 4–7",
      "0.5 mg twice daily on days 1–3, then 1 mg twice daily on days 4–7",
      "1 mg daily on days 1–3, then 1 mg twice daily on days 4–7"
    ],
    "ans": 1,
    "why": "The standard schedule is 0.5 mg once daily for three days, then 0.5 mg twice daily for four days, then 1 mg twice daily beginning on day 8. Taking 0.5 mg twice daily from day 1 skips the initial titration. Lower doses may be appropriate for intolerance or significant renal impairment.",
    "ref": "FDA prescribing information, varenicline, Usual Dosage for Adults"
  },
  {
    "id": "gpt-159",
    "exam": 7,
    "d": "dx",
    "topic": "Continuity of depression treatment during lactation",
    "stem": "A patient with recurrent severe depression remained well on fluoxetine throughout pregnancy after other agents failed. The patient wants to breastfeed a healthy term infant who is feeding and gaining weight normally. After reviewing risks and preferences, which plan best preserves the established response?",
    "opts": [
      "Continue fluoxetine and coordinate monitoring of infant feeding, behavior and weight.",
      "Switch to sertraline now because its concentration in breast milk is usually lower.",
      "Reduce fluoxetine by half throughout lactation and reassess after weaning.",
      "Stop fluoxetine and resume the previous dose if depressive symptoms return."
    ],
    "ans": 0,
    "why": "Prior response, illness severity and exposure during pregnancy favor continuing the effective medication with infant monitoring. Sertraline is often considered for a new start in lactation, but switching a stable patient solely for lower milk transfer risks relapse. Coordinate follow-up with the infant’s clinician.",
    "ref": "NIH LactMed, Fluoxetine, Summary of Use During Lactation"
  },
  {
    "id": "gpt-160",
    "exam": 7,
    "d": "dx",
    "topic": "Changing antipsychotics for metabolic risk",
    "stem": "A patient with stable schizophrenia has gained 13 kg on olanzapine and has rising non-HDL cholesterol despite lifestyle treatment. The patient asks what to expect from a monitored switch to aripiprazole. Which counseling statement best reflects the evidence?",
    "opts": [
      "“People who switched lost weight but had similar cholesterol levels and were more likely to stay on treatment.”",
      "“People who switched had better cholesterol levels and were less likely to lose control of their symptoms.”",
      "“People who switched saw metabolic benefits, but more stopped the new treatment. We’d follow you closely.”",
      "“People who stayed on their medication had similar lipid improvements and fewer relapses with lifestyle support.”"
    ],
    "ans": 2,
    "why": "In CAMP, switching improved non-HDL cholesterol, triglycerides and weight compared with staying on the original antipsychotic. Efficacy failure rates were similar, while discontinuation of the assigned treatment was more frequent with switching. That distinction supports a monitored switch when aligned with patient priorities.",
    "ref": "Stroup et al., Comparison of Antipsychotics for Metabolic Problems (CAMP), PMID 21768610"
  },
  {
    "id": "gpt-161",
    "exam": 7,
    "d": "dx",
    "topic": "Planning a course of zuranolone",
    "stem": "A patient with postpartum depression has chosen zuranolone after appropriate assessment. Kidney and liver function are normal and there are no interacting drugs. The patient plans to take each dose at 8 p.m. with dinner and usually drives at 6 a.m. Which plan follows the labeled regimen and addresses driving safety?",
    "opts": [
      "Take 50 mg with a fat-containing evening meal for 14 days and drive if fully alert at 6 a.m.",
      "Take 50 mg on an empty stomach at 8 p.m. for 14 days and arrange a ride at 6 a.m.",
      "Take 30 mg with dinner for 14 days to allow driving ten hours after a lower dose.",
      "Take 50 mg with a fat-containing evening meal for 14 days and arrange a ride at 6 a.m."
    ],
    "ans": 3,
    "why": "The standard course is 50 mg each evening with fat-containing food for 14 days. Patients must avoid driving for at least 12 hours after every dose, even if they feel alert. A 6 a.m. drive is only ten hours after an 8 p.m. dose, and reducing the dose does not remove the restriction.",
    "ref": "FDA prescribing information, Zurzuvae, Boxed Warning and Dosage and Administration"
  },
  {
    "id": "gpt-162",
    "exam": 2,
    "d": "psy",
    "topic": "Object constancy",
    "stem": "A patient who was upset when the therapist set a limit returns after a two-week break. “I was angry and missed you, but I could still draw on how you’ve helped me. I wanted to come back and work out what happened.” In object relations theory, which capacity best accounts for this change?",
    "opts": [
      "Object permanence",
      "Identification with the therapist",
      "Object constancy",
      "Differentiation of self"
    ],
    "ans": 2,
    "why": "Object constancy lets a person sustain an emotional bond through absence or frustration while holding both positive and negative feelings about the same person. Object permanence is the cognitive understanding that someone still exists when out of sight. Identification involves taking on another’s attributes. Seeing the therapist as entirely good or entirely bad would suggest splitting.",
    "ref": "APA Dictionary of Psychology, Object Constancy, Object Permanence, Identification and Splitting"
  },
  {
    "id": "gpt-163",
    "exam": 7,
    "d": "dx",
    "topic": "Choosing a long-acting injectable",
    "stem": "An adult with schizophrenia has responded well to oral aripiprazole. Refills are consistent and there has been no relapse. The patient dislikes taking a tablet at work and asks about a long-acting injectable (LAI). Which response best reflects the APA guideline?",
    "opts": [
      "Continue the tablets until there is evidence of missed doses or an increase in positive symptoms.",
      "Reserve an injectable for persistent symptoms after two adequate oral antipsychotic trials.",
      "Discuss a switch now, including the patient’s preference, prior tolerability and visit schedule.",
      "First arrange supervised oral administration to document adherence before discussing a switch."
    ],
    "ans": 2,
    "why": "Patient preference is an independent reason to consider a long-acting injectable. A history of poor or uncertain adherence is another reason, but the patient does not have to relapse first. Two unsuccessful medication trials raise a different question about treatment resistance.",
    "ref": "APA Practice Guideline for the Treatment of Patients With Schizophrenia, 3rd ed., Long-Acting Injectable Antipsychotics"
  },
  {
    "id": "gpt-164",
    "exam": 7,
    "d": "dx",
    "topic": "Renal function and once-monthly paliperidone",
    "stem": "An adult with schizophrenia tolerates oral risperidone and elects to start once-monthly paliperidone palmitate (Invega Sustenna). Cockcroft–Gault creatinine clearance is stable at 64 mL/min. Which initiation orders match the U.S. label?",
    "opts": [
      "156 mg on day 1 and 117 mg on day 8, both in the deltoid",
      "234 mg on day 1 and 156 mg on day 8, both in the deltoid",
      "156 mg on day 1 and 117 mg on day 8, both in the gluteal muscle",
      "117 mg on day 1 and 78 mg on day 8, both in the deltoid"
    ],
    "ans": 0,
    "why": "A creatinine clearance of 50 to less than 80 mL/min calls for reduced initiation doses of 156 mg and 117 mg, both deltoid. The 234 mg and 156 mg sequence is used with normal renal function. The recommended monthly maintenance starting dose here is 78 mg. This formulation is not recommended below 50 mL/min.",
    "ref": "FDA prescribing information, Invega Sustenna §§2.2 and 2.5"
  },
  {
    "id": "gpt-165",
    "exam": 7,
    "d": "dx",
    "topic": "Initiating aripiprazole monohydrate",
    "stem": "An adult with schizophrenia doing well on oral aripiprazole 15 mg daily will receive a single 400 mg injection of Abilify Maintena today. The patient takes no interacting medications. Which oral aripiprazole order completes this initiation regimen?",
    "opts": [
      "Give 20 mg once on injection day, then discontinue.",
      "Continue 15 mg daily for 7 consecutive days.",
      "Continue 15 mg daily for 21 consecutive days.",
      "Continue 15 mg daily for 14 consecutive days."
    ],
    "ans": 3,
    "why": "With a single first injection of Abilify Maintena, oral aripiprazole 10–20 mg daily continues for 14 consecutive days to provide coverage. The alternative one-day start requires two separate 400 mg injections and one oral 20 mg dose. A single injection with only one oral dose combines parts of two different regimens.",
    "ref": "FDA prescribing information, Abilify Maintena §2.2"
  },
  {
    "id": "gpt-166",
    "exam": 7,
    "d": "dx",
    "topic": "Missed paliperidone maintenance injection",
    "stem": "A patient with normal renal function was stable for a year on Invega Sustenna 234 mg monthly. The last maintenance injection was nine weeks ago, and no other antipsychotic was started. After reassessment, the PMHNP plans to resume treatment. Which reinitiation schedule follows the U.S. label?",
    "opts": [
      "Give 234 mg once now, then resume 234 mg monthly.",
      "Give 156 mg deltoid now and in one week, then 234 mg one month after the second dose.",
      "Give 234 mg deltoid now and in one week, then 234 mg one month after the second dose.",
      "Give 234 mg deltoid now and 156 mg deltoid in one week, then resume monthly dosing."
    ],
    "ans": 1,
    "why": "For a gap over six weeks and up to six months, give two deltoid doses a week apart. Patients previously stabilized on 234 mg are the exception to using the previous dose for both injections. They receive 156 mg for each of the two doses and resume 234 mg one month after the second. A gap over six months calls for the full initiation regimen.",
    "ref": "FDA prescribing information, Invega Sustenna, Table 3, Management of a Missed Maintenance Dose"
  },
  {
    "id": "gpt-167",
    "exam": 7,
    "d": "dx",
    "topic": "Similar generic names in ADHD treatment",
    "stem": "Which drug is FDA-approved as a nonstimulant for ADHD?",
    "opts": [
      "Vilazodone",
      "Vortioxetine",
      "Viloxazine",
      "Valbenazine"
    ],
    "ans": 2,
    "why": "Extended-release viloxazine (Qelbree) is a nonstimulant ADHD medication. Vilazodone (Viibryd) and vortioxetine (Trintellix) are antidepressants. Valbenazine (Ingrezza) is a VMAT2 inhibitor used for tardive dyskinesia.",
    "ref": "FDA prescribing information, Qelbree, Viibryd, Trintellix and Ingrezza"
  },
  {
    "id": "gpt-168",
    "exam": 7,
    "d": "sci",
    "topic": "Similar brand names in psychopharmacology",
    "stem": "Which drug is a dopamine D3 and D2 partial agonist?",
    "opts": [
      "Vraylar",
      "Vivitrol",
      "Vistaril",
      "Vyvanse"
    ],
    "ans": 0,
    "why": "Vraylar is cariprazine, an antipsychotic with partial agonist activity at D3 and D2 receptors. Vyvanse is the stimulant lisdexamfetamine. Vivitrol is extended-release injectable naltrexone, and Vistaril is hydroxyzine pamoate.",
    "ref": "FDA prescribing information, Vraylar, Vivitrol, Vistaril and Vyvanse"
  },
  {
    "id": "gpt-169",
    "exam": 7,
    "d": "sci",
    "topic": "Distinguishing serotonergic antidepressants",
    "stem": "Which antidepressant antagonizes 5-HT3 receptors?",
    "opts": [
      "Venlafaxine",
      "Vilazodone",
      "Viloxazine",
      "Vortioxetine"
    ],
    "ans": 3,
    "why": "Vortioxetine (Trintellix) inhibits serotonin reuptake and antagonizes 5-HT3 receptors. Vilazodone (Viibryd) combines serotonin reuptake inhibition with partial agonism at 5-HT1A receptors. Venlafaxine is an SNRI, and viloxazine is used for ADHD.",
    "ref": "FDA prescribing information, Trintellix and Viibryd §12.2, venlafaxine and Qelbree"
  }
]);
