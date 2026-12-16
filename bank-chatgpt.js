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
  }
]);
