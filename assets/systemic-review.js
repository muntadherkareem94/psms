// Review-of-systems catalogue and backwards-compatible record helpers.
// The legacy positive-symptom arrays remain the source for older consumers.
// All symptoms use positive-only checkboxes. Retain historical explicit
// responses and group notes, without treating unchecked boxes as negatives.
export const ROS_GROUPS = [
  {
    "id": "general",
    "title": "General",
    "items": [
      {
        "key": "Fever",
        "label": "Fever"
      },
      {
        "key": "Chills, Rigors",
        "label": "Chills, Rigors"
      },
      {
        "key": "Weight Loss",
        "label": "Weight Loss"
      },
      {
        "key": "Night Sweats",
        "label": "Night Sweats"
      },
      {
        "key": "Fatigue",
        "label": "Fatigue"
      },
      {
        "key": "Malaise",
        "label": "Malaise"
      },
      {
        "key": "Weight gain",
        "label": "Weight gain"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "neurological",
    "title": "Neurological",
    "items": [
      {
        "key": "Headache",
        "label": "Headache"
      },
      {
        "key": "Weakness",
        "label": "Weakness"
      },
      {
        "key": "Parasthesia",
        "label": "Paresthesia"
      },
      {
        "key": "LOC",
        "label": "Loss of consciousness"
      },
      {
        "key": "Seizure",
        "label": "Seizure"
      },
      {
        "key": "Vertigo",
        "label": "Vertigo"
      },
      {
        "key": "Tremor",
        "label": "Tremor"
      },
      {
        "key": "Gait disturbance",
        "label": "Gait disturbance"
      },
      {
        "key": "Imbalance",
        "label": "Imbalance"
      },
      {
        "key": "Dysarthria",
        "label": "Dysarthria"
      },
      {
        "key": "Memory impairment",
        "label": "Memory impairment"
      },
      {
        "key": "Confusion",
        "label": "Confusion"
      },
      {
        "key": "Presyncope",
        "label": "Presyncope"
      },
      {
        "key": "Involuntary movements",
        "label": "Involuntary movements"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "cardiovascular",
    "title": "Cardiovascular (CVS)",
    "items": [
      {
        "key": "Chest Pain",
        "label": "Chest Pain"
      },
      {
        "key": "Palpitation",
        "label": "Palpitations"
      },
      {
        "key": "Dyspnea",
        "label": "Dyspnea"
      },
      {
        "key": "Orthopnea",
        "label": "Orthopnea"
      },
      {
        "key": "P.N.D.",
        "label": "Paroxysmal nocturnal dyspnea"
      },
      {
        "key": "Syncope",
        "label": "Syncope"
      },
      {
        "key": "Edema",
        "label": "Edema"
      },
      {
        "key": "Claudication",
        "label": "Claudication"
      },
      {
        "key": "Reduced exercise tolerance",
        "label": "Reduced exercise tolerance"
      },
      {
        "key": "Unilateral leg swelling",
        "label": "Unilateral leg swelling"
      },
      {
        "key": "Postural dizziness",
        "label": "Postural dizziness"
      },
      {
        "key": "Resting limb pain",
        "label": "Resting limb pain"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "respiratory",
    "title": "Respiratory",
    "items": [
      {
        "key": "Cough",
        "label": "Cough"
      },
      {
        "key": "Sputum",
        "label": "Sputum"
      },
      {
        "key": "Hemoptysis",
        "label": "Hemoptysis"
      },
      {
        "key": "Wheeze",
        "label": "Wheeze"
      },
      {
        "key": "Hoarseness",
        "label": "Hoarseness"
      },
      {
        "key": "Pleuritic chest pain",
        "label": "Pleuritic chest pain"
      },
      {
        "key": "Stridor",
        "label": "Stridor"
      },
      {
        "key": "Snoring",
        "label": "Snoring"
      },
      {
        "key": "Witnessed apnea",
        "label": "Witnessed apnea"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "gastrointestinal",
    "title": "Gastrointestinal (GIT)",
    "items": [
      {
        "key": "Anorexia",
        "label": "Anorexia (loss of appetite)"
      },
      {
        "key": "Nausea",
        "label": "Nausea"
      },
      {
        "key": "Vomiting",
        "label": "Vomiting"
      },
      {
        "key": "Hematemesis",
        "label": "Hematemesis"
      },
      {
        "key": "Dysphagia",
        "label": "Dysphagia"
      },
      {
        "key": "Heartburn",
        "label": "Heartburn"
      },
      {
        "key": "Abdominal Pain",
        "label": "Abdominal Pain"
      },
      {
        "key": "Jaundice",
        "label": "Jaundice"
      },
      {
        "key": "Diarrhea",
        "label": "Diarrhea"
      },
      {
        "key": "Constipation",
        "label": "Constipation"
      },
      {
        "key": "Melena",
        "label": "Melena"
      },
      {
        "key": "Rectal Bleeding",
        "label": "Rectal Bleeding"
      },
      {
        "key": "Early satiety",
        "label": "Early satiety"
      },
      {
        "key": "Bloating",
        "label": "Bloating"
      },
      {
        "key": "Abdominal distension",
        "label": "Abdominal distension"
      },
      {
        "key": "Odynophagia",
        "label": "Odynophagia"
      },
      {
        "key": "Regurgitation",
        "label": "Regurgitation"
      },
      {
        "key": "Tenesmus",
        "label": "Tenesmus"
      },
      {
        "key": "Steatorrhea",
        "label": "Steatorrhea"
      },
      {
        "key": "Mucus in stool",
        "label": "Mucus in stool"
      },
      {
        "key": "Pale stool",
        "label": "Pale stool"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "rheumatology",
    "title": "Rheumatology & Musculoskeletal",
    "hint": "Sicca and uveitis symptoms: see the adjacent Ophthalmological section.",
    "items": [
      {
        "key": "Pain",
        "label": "Musculoskeletal pain"
      },
      {
        "key": "Arthralgia",
        "label": "Arthralgia"
      },
      {
        "key": "Myalgia",
        "label": "Myalgia"
      },
      {
        "key": "Back Pain",
        "label": "Back Pain"
      },
      {
        "key": "Stiffness",
        "label": "Stiffness"
      },
      {
        "key": "Oral ulcers",
        "label": "Oral ulcers (current)"
      },
      {
        "key": "Recurrent oral ulcers",
        "label": "Recurrent oral ulcers (history)"
      },
      {
        "key": "Genital ulcers",
        "label": "Genital ulcers"
      },
      {
        "key": "Nasal ulcers",
        "label": "Nasal ulcers"
      },
      {
        "key": "Photosensitivity",
        "label": "Photosensitivity"
      },
      {
        "key": "Raynaud's phenomenon",
        "label": "Raynaud's phenomenon"
      },
      {
        "key": "Dry mouth",
        "label": "Dry mouth"
      },
      {
        "key": "Joint swelling",
        "label": "Joint swelling"
      },
      {
        "key": "Morning stiffness",
        "label": "Morning stiffness"
      },
      {
        "key": "Inflammatory back pain",
        "label": "Inflammatory back pain"
      },
      {
        "key": "Alternating buttock pain",
        "label": "Alternating buttock pain"
      },
      {
        "key": "Heel pain (enthesitis)",
        "label": "Heel pain (enthesitis)"
      },
      {
        "key": "Dactylitis",
        "label": "Dactylitis"
      },
      {
        "key": "Proximal muscle weakness",
        "label": "Proximal muscle weakness"
      },
      {
        "key": "Skin tightening",
        "label": "Skin tightening"
      },
      {
        "key": "Digital ulcers",
        "label": "Digital ulcers"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "ophthalmological",
    "title": "Ophthalmological",
    "storage": "visual",
    "domId": "visualHistorySection",
    "items": [
      {
        "key": "Red eye",
        "label": "Red eye"
      },
      {
        "key": "Recurrent painful red eye",
        "label": "Recurrent painful red eye"
      },
      {
        "key": "Ocular pain",
        "label": "Ocular pain"
      },
      {
        "key": "Photophobia",
        "label": "Photophobia"
      },
      {
        "key": "Dry eyes",
        "label": "Dry eyes"
      },
      {
        "key": "Visual loss",
        "label": "Visual loss"
      },
      {
        "key": "Blurred vision",
        "label": "Blurred vision"
      },
      {
        "key": "Diplopia",
        "label": "Diplopia"
      },
      {
        "key": "Flashes and floaters",
        "label": "Flashes and floaters"
      },
      {
        "key": "Haloes",
        "label": "Haloes"
      },
      {
        "key": "Oscillopsia",
        "label": "Oscillopsia"
      },
      {
        "key": "Excessive tearing",
        "label": "Excessive tearing"
      },
      {
        "key": "Eye discharge",
        "label": "Eye discharge"
      },
      {
        "key": "Transient visual loss",
        "label": "Transient visual loss"
      },
      {
        "key": "Visual field defects",
        "label": "Visual field defects"
      }
    ]
  },
  {
    "id": "ent",
    "title": "ENT",
    "storage": "ent",
    "domId": "entHistorySection",
    "items": [
      {
        "key": "Otalgia",
        "label": "Otalgia"
      },
      {
        "key": "Otorrhea",
        "label": "Otorrhea"
      },
      {
        "key": "Hearing loss",
        "label": "Hearing loss"
      },
      {
        "key": "Tinnitus",
        "label": "Tinnitus"
      },
      {
        "key": "Vertigo",
        "label": "Vertigo"
      },
      {
        "key": "Epistaxis",
        "label": "Epistaxis"
      },
      {
        "key": "Rhinorrhea",
        "label": "Rhinorrhea"
      },
      {
        "key": "Anosmia/Cacosmia",
        "label": "Anosmia / cacosmia"
      },
      {
        "key": "Nasal obstruction",
        "label": "Nasal obstruction"
      },
      {
        "key": "Nasal crusting",
        "label": "Nasal crusting"
      },
      {
        "key": "Sore throat",
        "label": "Sore throat"
      },
      {
        "key": "Recurrent sinus symptoms",
        "label": "Recurrent sinus symptoms"
      }
    ]
  },
  {
    "id": "renal",
    "title": "Renal & Urological",
    "items": [
      {
        "key": "Frequency",
        "label": "Urinary frequency"
      },
      {
        "key": "Urgency",
        "label": "Urinary urgency"
      },
      {
        "key": "Dysuria",
        "label": "Dysuria"
      },
      {
        "key": "Hematuria",
        "label": "Hematuria"
      },
      {
        "key": "Loin Pain",
        "label": "Loin Pain"
      },
      {
        "key": "Polyuria",
        "label": "Polyuria"
      },
      {
        "key": "Oligouria",
        "label": "Oliguria"
      },
      {
        "key": "Nocturia",
        "label": "Nocturia"
      },
      {
        "key": "Urinary incontinence",
        "label": "Urinary incontinence"
      },
      {
        "key": "Hesitancy",
        "label": "Hesitancy"
      },
      {
        "key": "Weak urinary stream",
        "label": "Weak urinary stream"
      },
      {
        "key": "Incomplete emptying",
        "label": "Incomplete emptying"
      },
      {
        "key": "Urinary retention",
        "label": "Urinary retention"
      },
      {
        "key": "Frothy urine",
        "label": "Frothy urine"
      },
      {
        "key": "Dark urine",
        "label": "Dark urine"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "endocrine",
    "title": "Endocrine",
    "items": [
      {
        "key": "Heat Intolerance",
        "label": "Heat Intolerance"
      },
      {
        "key": "Cold Intolerance",
        "label": "Cold Intolerance"
      },
      {
        "key": "Neck Swelling",
        "label": "Neck Swelling"
      },
      {
        "key": "Thirst",
        "label": "Excessive thirst (polydipsia)"
      },
      {
        "key": "Hirsutism",
        "label": "Hirsutism"
      },
      {
        "key": "Excessive sweating",
        "label": "Excessive sweating"
      },
      {
        "key": "Increased appetite",
        "label": "Increased appetite"
      },
      {
        "key": "Reduced libido",
        "label": "Reduced libido"
      },
      {
        "key": "Galactorrhea",
        "label": "Galactorrhea"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "hematological",
    "title": "Hematological",
    "items": [
      {
        "key": "Anemia",
        "label": "History of anemia"
      },
      {
        "key": "Bleeding",
        "label": "Bleeding"
      },
      {
        "key": "Thrombosis",
        "label": "History of thrombosis"
      },
      {
        "key": "Transfusion Hx",
        "label": "History of transfusion"
      },
      {
        "key": "Easy bruising",
        "label": "Easy bruising"
      },
      {
        "key": "Petechiae",
        "label": "Petechiae"
      },
      {
        "key": "Gum bleeding",
        "label": "Gum bleeding"
      },
      {
        "key": "Lymph node swelling",
        "label": "Lymph node swelling"
      },
      {
        "key": "Recurrent infections",
        "label": "Recurrent infections"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "dermatological",
    "title": "Dermatological",
    "items": [
      {
        "key": "Skin Rash",
        "label": "Skin Rash"
      },
      {
        "key": "Itching",
        "label": "Itching"
      },
      {
        "key": "Hair Loss",
        "label": "Hair Loss"
      },
      {
        "key": "Nail Changes",
        "label": "Nail Changes"
      },
      {
        "key": "Ulceration",
        "label": "Ulceration"
      },
      {
        "key": "Hyperpigmentation",
        "label": "Hyperpigmentation"
      },
      {
        "key": "Hypopigmentation",
        "label": "Hypopigmentation"
      },
      {
        "key": "Purpura",
        "label": "Purpura"
      },
      {
        "key": "Urticaria",
        "label": "Urticaria"
      },
      {
        "key": "Scaly rash",
        "label": "Scaly rash"
      },
      {
        "key": "Skin nodules",
        "label": "Skin nodules"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "gynecological",
    "title": "Gynecological",
    "hint": "Genital ulcers are recorded under Rheumatology; detailed menstrual and obstetric history remains below.",
    "items": [
      {
        "key": "Postmenopausal bleeding",
        "label": "Postmenopausal bleeding"
      },
      {
        "key": "Amenorrhea",
        "label": "Amenorrhea"
      }
    ],
    "storage": "systemicReview"
  },
  {
    "id": "psychiatric",
    "title": "Psychiatric & Sleep",
    "items": [
      {
        "key": "Anxiety",
        "label": "Anxiety"
      },
      {
        "key": "Panic attacks",
        "label": "Panic attacks"
      },
      {
        "key": "Low mood",
        "label": "Low mood"
      },
      {
        "key": "Anhedonia",
        "label": "Anhedonia"
      },
      {
        "key": "Insomnia",
        "label": "Insomnia"
      },
      {
        "key": "Excessive daytime sleepiness",
        "label": "Excessive daytime sleepiness"
      },
      {
        "key": "Irritability",
        "label": "Irritability"
      },
      {
        "key": "Poor concentration",
        "label": "Poor concentration"
      }
    ],
    "storage": "systemicReview"
  }
];

const STORES=['systemicReview','ent','visual'];
const safeKey=k=>!['__proto__','constructor','prototype'].includes(k);
const asObject=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const strings=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'):[];
const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const knownByStore=Object.fromEntries(STORES.map(key=>[key,new Set(ROS_GROUPS.filter(g=>g.storage===key).flatMap(g=>g.items.map(i=>i.key)))]));
const groupById=new Map(ROS_GROUPS.map(g=>[g.id,g]));

function statusOf(h,g,item) {
    const detail=asObject(asObject(h.systemicReviewDetails)[g.id]);
    const responses=asObject(detail.responses);
    const explicit=own(responses,item.key)?responses[item.key]:undefined;
    if(explicit==='yes'||explicit==='no')return explicit;
    return strings(h[g.storage]).includes(item.key)?'yes':'unknown';
}

// Convert all record versions into a compact, grouped, read-only view.
// Include only documented positives, explicit negatives, and non-empty notes.
export function describeSystemicReview(history) {
    const h=asObject(history),details=asObject(h.systemicReviewDetails),rows=[];
    for(const g of ROS_GROUPS) {
        const present=[],absent=[];
        const detail=asObject(details[g.id]);
        for(const item of g.items) {
            const v=statusOf(h,g,item);
            if(v==='yes')present.push(item.label);
            if(v==='no')absent.push(item.label);
        }
        // Retain previously recorded values even if an older/newer UI used a
        // symptom not known to this catalogue.
        for(const [key,value] of Object.entries(asObject(detail.responses))) {
            if(!g.items.some(i=>i.key===key)&&safeKey(key)) {
                if(value==='yes')present.push(key);
                else if(value==='no')absent.push(key);
            }
        }
        const notes=typeof detail.notes==='string'?detail.notes.trim():'';
        if(present.length||absent.length||notes)rows.push({title:g.title,present,absent,notes});
    }
    for(const key of STORES) {
        const extra=strings(h[key]).filter(v=>!knownByStore[key].has(v));
        if(extra.length)rows.push({title:'Other recorded '+(key==='visual'?'eye':key==='ent'?'ENT':'systemic')+' symptoms',present:[...new Set(extra)],absent:[],notes:''});
    }
    for(const [id,value] of Object.entries(details)) {
        if(groupById.has(id)||!safeKey(id))continue;
        const detail=asObject(value), present=[],absent=[];
        for(const [key,state] of Object.entries(asObject(detail.responses))) {
            if(state==='yes')present.push(key);
            if(state==='no')absent.push(key);
        }
        const notes=typeof detail.notes==='string'?detail.notes.trim():'';
        if(present.length||absent.length||notes)rows.push({title:id,present,absent,notes});
    }
    return rows;
}

export function reviewMarkup() {
    return ROS_GROUPS.map(g=>`<section class="ros-group"${g.domId?' id="'+esc(g.domId)+'"':''} data-ros-group="${esc(g.id)}" aria-labelledby="ros-title-${esc(g.id)}">
        <h3 id="ros-title-${esc(g.id)}">${esc(g.title)}</h3>
        ${g.hint?'<p class="ros-hint">'+esc(g.hint)+'</p>':''}
        <div class="ros-symptoms">
        ${g.items.map((item,index)=>{
            const id='ros-'+g.id+'-'+index;
            return `<label class="ros-check checkbox-label"><input type="checkbox" id="${id}" data-ros-key="${esc(item.key)}"><span>${esc(item.label)}</span></label>`;
        }).join('')}
        </div>
        <label class="ros-notes-label" for="ros-notes-${g.id}">Other symptoms / Notes</label>
        <textarea id="ros-notes-${g.id}" class="form-textarea ros-notes" rows="2" placeholder="Other symptoms, onset, duration, laterality…"></textarea>
    </section>`).join('');
}

export function mountSystemicReview(root) {
    if(!root)throw new Error('Systemic Review container missing.');
    root.innerHTML=reviewMarkup();
    const controls=ROS_GROUPS.map(g=>{
        const node=root.querySelector('[data-ros-group="'+g.id+'"]');
        const items=Array.from(node.querySelectorAll('[data-ros-key]'));
        return {g,items,notes:node.querySelector('textarea')};
    });
    let oldHistory={};
    // A historical No stays documented until that checkbox is deliberately
    // changed. Checking then clearing it must not resurrect the old negative.
    const touched=new Set();
    for(const {items} of controls) for(const node of items) {
        node.addEventListener('change',()=>touched.add(node));
    }
    function restore(history) {
        touched.clear();
        oldHistory=asObject(history);
        for(const {g,items,notes} of controls) {
            const detail=asObject(asObject(oldHistory.systemicReviewDetails)[g.id]);
            notes.value=typeof detail.notes==='string'?detail.notes:'';
            g.items.forEach((item,index)=>{
                const state=statusOf(oldHistory,g,item),node=items[index];
                node.checked=state==='yes';
            });
        }
    }
    function collect() {
        const result=Object.fromEntries(STORES.map(key=>[key,strings(oldHistory[key]).filter(v=>!knownByStore[key].has(v))]));
        const previousDetails=asObject(oldHistory.systemicReviewDetails);
        const details=Object.fromEntries(Object.entries(previousDetails).filter(([key])=>safeKey(key)&&!groupById.has(key)));
        for(const {g,items,notes} of controls) {
            const previous=asObject(previousDetails[g.id]),prevResponses=asObject(previous.responses);
            const responses=Object.fromEntries(Object.entries(prevResponses).filter(([key])=>safeKey(key)&&!g.items.some(item=>item.key===key)));
            g.items.forEach((item,index)=>{
                const node=items[index];
                if(node.checked) {
                    result[g.storage].push(item.key);
                    // Preserve the old explicit yes until cleared so autosave's
                    // path delta actually removes it when the box is unchecked.
                    if(prevResponses[item.key]==='yes')responses[item.key]='yes';
                } else if(prevResponses[item.key]==='no'&&!touched.has(node)) {
                    responses[item.key]='no';
                }
            });
            const detail=Object.fromEntries(Object.entries(previous).filter(([key])=>safeKey(key)&&key!=='responses'&&key!=='notes'));
            if(Object.keys(responses).length)detail.responses=responses;
            if(notes.value.trim())detail.notes=notes.value;
            if(Object.keys(detail).length)details[g.id]=detail;
        }
        for(const key of STORES)result[key]=[...new Set(result[key])];
        return {...result,systemicReviewDetails:details};
    }
    return {restore,collect};
}
