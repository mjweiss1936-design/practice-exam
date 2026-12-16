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
    "stem": "A 20-year-old receiving coordinated specialty care after a first episode of psychosis wants to resume college. Symptoms are stable, but the student worries about managing a course load and talking with instructors. Which service most directly addresses this recovery goal?",
    "opts": [
      "Family psychoeducation about early warning signs",
      "Cognitive remediation to improve working memory",
      "Peer support focused on adjustment to the diagnosis",
      "Supported education with a college transition plan"
    ],
    "ans": 3,
    "why": "Supported education helps the student pursue a chosen academic goal through practical steps such as planning a manageable schedule and communicating with instructors. Cognitive remediation can help a specific cognitive deficit, but the student is requesting help with school participation. Functional recovery is a treatment goal in its own right.",
    "ref": "NIMH, Understanding Psychosis, Coordinated Specialty Care"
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
    "stem": "A Deaf adult whose primary language is American Sign Language requests an interpreter to discuss treatment risks and alternatives. Written exchanges at the last visit led to misunderstandings. The patient’s hearing partner offers to interpret, but the patient prefers a professional. What should the clinic arrange under the ADA?",
    "opts": [
      "A qualified sign language interpreter at no charge to the patient",
      "Interpretation by the partner after obtaining a confidentiality pledge",
      "A written consent form supplemented by the clinician’s handwritten answers",
      "A certified interpreter whose fee is added to the patient’s copayment"
    ],
    "ans": 0,
    "why": "The clinic must provide effective communication, and a qualified interpreter fits this complex discussion when writing has already proved inadequate. The partner’s willingness does not substitute for the patient’s request or establish interpreting skills. The clinic cannot pass the cost of a required communication aid to the patient.",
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
    "stem": "A patient correctly repeats the phrase “one tablet twice a day” after a medication change. When asked to fill a sample pill organizer, the patient puts both tablets in the morning compartment. Which response best completes the teach-back process?",
    "opts": [
      "“Please read the prescription label aloud once more before we finish.”",
      "“Would you agree to have a family member fill the organizer each week?”",
      "“I’ll write ‘twice daily’ in larger letters so you can check it at home.”",
      "“I’ll explain it another way. Then show me how you’d fill it for tomorrow.”"
    ],
    "ans": 3,
    "why": "The demonstration reveals a misunderstanding that repeating the label did not detect. Explain the schedule differently, then ask the patient to demonstrate it again. A larger label may improve readability without correcting the patient’s interpretation of the directions.",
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
    "stem": "An alert patient in a crowded crisis center is pacing and shouting, “You keep asking the same questions.” Three staff members are speaking at once. The patient follows simple requests, has made no threats and agrees to talk. What is the best initial adjustment?",
    "opts": [
      "Choose one speaker, allow personal space and have others step back.",
      "Have each clinician explain their role and take turns finishing the interview.",
      "Move closer to maintain eye contact and repeat the questions more slowly.",
      "Ask the patient to sit between two staff members before discussing the concern."
    ],
    "ans": 0,
    "why": "One designated speaker and adequate personal space reduce stimulation and make it easier to engage the patient. Team members can remain available without crowding the interaction. Taking turns still requires the patient to track several people when competing voices are already a trigger.",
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
    "stem": "While recounting an assault at intake, a patient suddenly grips the chair, stares past the PMHNP and says, “I’m back in that room.” The patient can hear and follow brief directions. Which response best helps the patient regain awareness of the present?",
    "opts": [
      "“Stay with that memory and describe what you notice as the fear begins to settle.”",
      "“Feel your feet on the floor. Name three things you can see here in my office.”",
      "“What thought about yourself came up just before you began to feel frightened?”",
      "“Picture a safe place from your past and describe what it looked like to you.”"
    ],
    "ans": 1,
    "why": "Sensory grounding uses immediate physical and visual cues to help the patient distinguish the present from the trauma memory. Continuing a detailed narrative during an unplanned flashback may intensify disorientation. Exploring beliefs can wait until the patient is fully oriented and ready.",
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
    "stem": "An inpatient received a duplicate dose of a bedtime medication and reported dizziness. The PMHNP assessed the patient, initiated monitoring and discussed the error with the patient. A nurse filed a safety report. Which information should the PMHNP include in the clinical progress note?",
    "opts": [
      "The assessment and monitoring plan, leaving the duplicate dose in the safety report alone",
      "The doses and administration times, with the safety report number in place of the assessment",
      "The doses given, symptoms, examination findings, disclosure, interventions and follow-up plan",
      "The patient’s symptoms and treatment, with the completed safety report attached to the note"
    ],
    "ans": 2,
    "why": "The progress note should give the next clinician a factual account of what happened, how the patient responded and what care is still needed. The duplicate dose belongs in that account because it explains the dizziness assessment and monitoring plan. The incident report stays in the separate safety reporting system and cannot substitute for clinical documentation.",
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
    "stem": "On a psychiatric unit, a patient with panic disorder suddenly becomes irritable, sweaty and unable to follow a familiar conversation. The patient received rapid-acting insulin, but the breakfast tray was delayed. The patient is awake, breathing normally and seated with a nurse. A glucose meter is at hand. What should the team do first?",
    "opts": [
      "Coach paced breathing and assess whether the symptoms resolve.",
      "Review the most recent insulin dose against the prescription.",
      "Ask about the trigger and compare this episode with previous panic attacks.",
      "Check capillary glucose immediately and treat a low result per protocol."
    ],
    "ans": 3,
    "why": "Check blood glucose immediately because the patient received insulin without the expected meal. Sweating can accompany panic, but an abrupt change in attention raises concern about inadequate glucose reaching the brain. Reviewing the dose can help prevent another episode once the patient is stable.",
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
    "stem": "The PMHNP reviews four messages from patients who gave birth in the past two weeks. Which patient needs an immediate emergency medical referral?",
    "opts": [
      "A patient who cries most evenings but feels better after rest and family support",
      "A patient who feels anxious during feeds and asks for help with breastfeeding",
      "A patient with a positive depression screen who denies self-harm thoughts and has reliable support",
      "A patient with a severe headache, flashing lights and blood pressure of 164/112 mm Hg"
    ],
    "ans": 3,
    "why": "Severe hypertension with headache and visual changes after delivery raises concern for postpartum preeclampsia and risk of seizure or stroke. Arrange emergency medical care even if blood pressure was normal during pregnancy. A positive depression screen also warrants prompt assessment, but the neurologic and blood pressure findings take priority here.",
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
    "stem": "A patient hospitalized for a suicidal crisis is ready for discharge after reassessment and collaborative safety planning. The clinic has offered a two-day follow-up, but the patient has no transportation and missed the last intake for that reason. Which action best reduces the risk of losing contact during this transition?",
    "opts": [
      "Send the discharge summary today and ask the clinic to call if the patient misses intake.",
      "Resolve the travel barrier with the clinic and plan a call within 24 hours of discharge.",
      "Provide a list of closer practices and ask the patient to call once an appointment is booked.",
      "Keep the two-day appointment and review the clinic’s cancellation and rescheduling procedures."
    ],
    "ans": 1,
    "why": "A direct handoff should result in an appointment the patient can actually attend. Resolve the transportation barrier or confirm a suitable remote visit, then arrange early outreach to check safety and connection to care. Sending records is useful, but waiting for a missed visit leaves a predictable gap during a high-risk period.",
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
  }
]);
