/* ======================================================================
   PRACTICE EXAM SETUP: domains, exams, and the shared question pool.
   Questions are NOT written here. Each author has its own file:
     bank-claude.js  (ids cl-001, cl-002, …)
     bank-chatgpt.js (ids gpt-001, …)
     bank-grok.js    (ids grok-001, …)
   See WRITING-GUIDE.md. Run check_bank.py after any author edits.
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

const AUTHORS={claude:"cl-", chatgpt:"gpt-", grok:"grok-"};
const BANK=[];
/* ans is the index of the right choice. For a select-all-that-apply question it is a list
   of the right choices instead: 2 or more, with at least one choice left wrong. */
function validAns(q){const n=q.opts.length,ok=k=>Number.isInteger(k)&&k>=0&&k<n;
  return Array.isArray(q.ans)?q.ans.length>=2&&q.ans.length<n&&q.ans.every(ok)&&new Set(q.ans).size===q.ans.length:ok(q.ans)}
/* Each author file calls this once. A broken author file fails on its own
   and does not stop the other files from loading. */
function addQuestions(author,list){
  const pre=AUTHORS[author];
  if(!pre||!Array.isArray(list)){console.warn("Skipped questions from",author);return}
  const seen=new Set(BANK.map(q=>q.id));
  for(const q of list){
    const ok=q&&typeof q.id==="string"&&q.id.startsWith(pre)&&!seen.has(q.id)&&DOMAINS[q.d]&&typeof q.stem==="string"
      &&Array.isArray(q.opts)&&q.opts.length>=2&&validAns(q)&&typeof q.why==="string";
    if(!ok){console.warn("Skipped a malformed question from",author,q&&q.id);continue}
    seen.add(q.id);BANK.push({...q,by:author});
  }
}

/* Each author's first two exams are full practice exams. Later numbers are mini exams.
   from: [author, that author's exam number]. The app fills q from the bank, in id order.
   To hand-pick instead, list question ids in q (that overrides from). */
const EXAMS=[
  {id:1, title:"Practice Exam 1", from:["claude",1],  q:[]},
  {id:2, title:"Practice Exam 2", from:["chatgpt",1], q:[]},
  {id:3, title:"Practice Exam 3", from:["grok",1],    q:[]},
  {id:4, title:"Practice Exam 4: Psychotherapy, Psychosis & Older Adults", from:["claude",2], q:[]},
  {id:5, title:"Practice Exam 5", from:["chatgpt",2], q:[]},
  {id:6, title:"Practice Exam 6: Pharmacology", from:["grok",2], q:[]},
  {id:7, title:"Mini Exam 7: Numbers, Ranges & Lab Values", from:["claude",3], q:[]},
  {id:8, title:"Mini Exam 8: Professional Role", from:["claude",4], q:[]},
  {id:9, title:"Mini Exam 9: Children & Teens", from:["claude",5], q:[]},
  {id:10, title:"Mini Exam 10: DSM-5-TR Criteria (Select All)", from:["claude",6], q:[]},
  {id:11, title:"Mini Exam 11: Group Therapy & Yalom", from:["claude",7], q:[]},
  {id:12, title:"Mini Exam 12: Safety Prioritization", from:["chatgpt",3], q:[]},
  {id:13, title:"Mini Exam 13: Neuroscience", from:["chatgpt",4], q:[]},
  {id:14, title:"Mini Exam 14: Medical Knowledge & Lab Interpretation", from:["chatgpt",5], q:[]},
  {id:15, title:"Mini Exam 15: Quality Improvement", from:["chatgpt",6], q:[]},
  {id:16, title:"Mini Exam 16: Medication Starts & Changes", from:["chatgpt",7], q:[]},
];
function examIds(e){return e.q.length?e.q:e.from?BANK.filter(q=>q.by===e.from[0]&&q.exam===e.from[1]).map(q=>q.id):[]}
