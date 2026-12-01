// Review-of-systems catalogue and backwards-compatible record helpers.
// The legacy positive-symptom arrays remain the source for older consumers.
// Explicit Yes/No responses and group notes are stored separately; unanswered
// symptoms are never represented as negative.
export const ROS_GROUPS = [
  {
    "id": "general",
    "title": "General",
    "items": [
      {
        "key": "Fever",
        "label": "Fever",
        "tri": false
      },
      {
        "key": "Chills, Rigors",
        "label": "Chills, Rigors",
        "tri": false
      },
      {
        "key": "Weight Loss",
        "label": "Weight Loss",
        "tri": false
      },
      {
        "key": "Night Sweats",
        "label": "Night Sweats",
        "tri": false
      },
      {
        "key": "Fatigue",
        "label": "Fatigue",
        "tri": false
      },
      {
        "key": "Malaise",
        "label": "Malaise",
        "tri": false
      },
      {
        "key": "Weight gain",
        "label": "Weight gain",
        "tri": false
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
        "label": "Headache",
        "tri": false
      },
      {
        "key": "Weakness",
        "label": "Weakness",
        "tri": false
      },
      {
        "key": "Parasthesia",
        "label": "Paresthesia",
        "tri": false
      },
      {
        "key": "LOC",
        "label": "Loss of consciousness",
        "tri": true
      },
      {
        "key": "Seizure",
        "label": "Seizure",
        "tri": false
      },
      {
        "key": "Vertigo",
        "label": "Vertigo",
        "tri": false
      },
      {
        "key": "Tremor",
        "label": "Tremor",
        "tri": false
      },
      {
        "key": "Gait disturbance",
        "label": "Gait disturbance",
        "tri": false
      },
      {
        "key": "Imbalance",
        "label": "Imbalance",
        "tri": false
      },
      {
        "key": "Dysarthria",
        "label": "Dysarthria",
        "tri": false
      },
      {
        "key": "Memory impairment",
        "label": "Memory impairment",
        "tri": false
      },
      {
        "key": "Confusion",
        "label": "Confusion",
        "tri": false
      },
      {
        "key": "Presyncope",
        "label": "Presyncope",
        "tri": false
      },
      {
        "key": "Involuntary movements",
        "label": "Involuntary movements",
        "tri": false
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
        "label": "Chest Pain",
        "tri": false
      },
      {
        "key": "Palpitation",
        "label": "Palpitations",
        "tri": false
      },
      {
        "key": "Dyspnea",
        "label": "Dyspnea",
        "tri": false
      },
      {
        "key": "Orthopnea",
        "label": "Orthopnea",
        "tri": false
      },
      {
        "key": "P.N.D.",
        "label": "Paroxysmal nocturnal dyspnea",
        "tri": false
      },
      {
        "key": "Syncope",
        "label": "Syncope",
        "tri": false
      },
      {
        "key": "Edema",
        "label": "Edema",
        "tri": false
      },
      {
        "key": "Claudication",
        "label": "Claudication",
        "tri": false
      },
      {
        "key": "Reduced exercise tolerance",
        "label": "Reduced exercise tolerance",
        "tri": false
      },
      {
        "key": "Unilateral leg swelling",
        "label": "Unilateral leg swelling",
        "tri": false
      },
      {
        "key": "Postural dizziness",
        "label": "Postural dizziness",
        "tri": false
      },
      {
        "key": "Resting limb pain",
        "label": "Resting limb pain",
        "tri": false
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
        "label": "Cough",
        "tri": false
      },
      {
        "key": "Sputum",
        "label": "Sputum",
        "tri": false
      },
      {
        "key": "Hemoptysis",
        "label": "Hemoptysis",
        "tri": false
      },
      {
        "key": "Wheeze",
        "label": "Wheeze",
        "tri": false
      },
      {
        "key": "Hoarseness",
        "label": "Hoarseness",
        "tri": false
      },
      {
        "key": "Pleuritic chest pain",
        "label": "Pleuritic chest pain",
        "tri": false
      },
      {
        "key": "Stridor",
        "label": "Stridor",
        "tri": false
      },
      {
        "key": "Snoring",
        "label": "Snoring",
        "tri": false
      },
      {
        "key": "Witnessed apnea",
        "label": "Witnessed apnea",
        "tri": false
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
        "label": "Anorexia (loss of appetite)",
        "tri": false
      },
      {
        "key": "Nausea",
        "label": "Nausea",
        "tri": false
      },
      {
        "key": "Vomiting",
        "label": "Vomiting",
        "tri": false
      },
      {
        "key": "Hematemesis",
        "label": "Hematemesis",
        "tri": false
      },
      {
        "key": "Dysphagia",
        "label": "Dysphagia",
        "tri": false
      },
      {
        "key": "Heartburn",
        "label": "Heartburn",
        "tri": false
      },
      {
        "key": "Abdominal Pain",
        "label": "Abdominal Pain",
        "tri": false
      },
      {
        "key": "Jaundice",
        "label": "Jaundice",
        "tri": false
      },
      {
        "key": "Diarrhea",
        "label": "Diarrhea",
        "tri": false
      },
      {
        "key": "Constipation",
        "label": "Constipation",
        "tri": false
      },
      {
        "key": "Melena",
        "label": "Melena",
        "tri": false
      },
      {
        "key": "Rectal Bleeding",
        "label": "Rectal Bleeding",
        "tri": false
      },
      {
        "key": "Early satiety",
        "label": "Early satiety",
        "tri": false
      },
      {
        "key": "Bloating",
        "label": "Bloating",
        "tri": false
      },
      {
        "key": "Abdominal distension",
        "label": "Abdominal distension",
        "tri": false
      },
      {
        "key": "Odynophagia",
        "label": "Odynophagia",
        "tri": false
      },
      {
        "key": "Regurgitation",
        "label": "Regurgitation",
        "tri": false
      },
      {
        "key": "Tenesmus",
        "label": "Tenesmus",
        "tri": false
      },
      {
        "key": "Steatorrhea",
        "label": "Steatorrhea",
        "tri": false
      },
      {
        "key": "Mucus in stool",
        "label": "Mucus in stool",
        "tri": false
      },
      {
        "key": "Pale stool",
        "label": "Pale stool",
        "tri": false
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
        "label": "Musculoskeletal pain",
        "tri": false
      },
      {
        "key": "Arthralgia",
        "label": "Arthralgia",
        "tri": false
      },
      {
        "key": "Myalgia",
        "label": "Myalgia",
        "tri": false
      },
      {
        "key": "Back Pain",
        "label": "Back Pain",
        "tri": false
      },
      {
        "key": "Stiffness",
        "label": "Stiffness",
        "tri": false
      },
      {
        "key": "Oral ulcers",
        "label": "Oral ulcers (current)",
        "tri": true
      },
      {
        "key": "Recurrent oral ulcers",
        "label": "Recurrent oral ulcers (history)",
        "tri": true
      },
      {
        "key": "Genital ulcers",
        "label": "Genital ulcers",
        "tri": true
      },
      {
        "key": "Nasal ulcers",
        "label": "Nasal ulcers",
        "tri": true
      },
      {
        "key": "Photosensitivity",
        "label": "Photosensitivity",
        "tri": true
      },
      {
        "key": "Raynaud's phenomenon",
        "label": "Raynaud's phenomenon",
        "tri": true
      },
      {
        "key": "Dry mouth",
        "label": "Dry mouth",
        "tri": true
      },
      {
        "key": "Joint swelling",
        "label": "Joint swelling",
        "tri": true
      },
      {
        "key": "Morning stiffness",
        "label": "Morning stiffness",
        "tri": true
      },
      {
        "key": "Inflammatory back pain",
        "label": "Inflammatory back pain",
        "tri": true
      },
      {
        "key": "Alternating buttock pain",
        "label": "Alternating buttock pain",
        "tri": true
      },
      {
        "key": "Heel pain (enthesitis)",
        "label": "Heel pain (enthesitis)",
        "tri": true
      },
      {
        "key": "Dactylitis",
        "label": "Dactylitis",
        "tri": true
      },
      {
        "key": "Proximal muscle weakness",
        "label": "Proximal muscle weakness",
        "tri": true
      },
      {
        "key": "Skin tightening",
        "label": "Skin tightening",
        "tri": true
      },
      {
        "key": "Digital ulcers",
        "label": "Digital ulcers",
        "tri": true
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
        "label": "Red eye",
        "tri": true
      },
      {
        "key": "Recurrent painful red eye",
        "label": "Recurrent painful red eye",
        "tri": true
      },
      {
        "key": "Ocular pain",
        "label": "Ocular pain",
        "tri": true
      },
      {
        "key": "Photophobia",
        "label": "Photophobia",
        "tri": true
      },
      {
        "key": "Dry eyes",
        "label": "Dry eyes",
        "tri": true
      },
      {
        "key": "Visual loss",
        "label": "Visual loss",
        "tri": true
      },
      {
        "key": "Blurred vision",
        "label": "Blurred vision",
        "tri": false
      },
      {
        "key": "Diplopia",
        "label": "Diplopia",
        "tri": false
      },
      {
        "key": "Flashes and floaters",
        "label": "Flashes and floaters",
        "tri": false
      },
      {
        "key": "Haloes",
        "label": "Haloes",
        "tri": false
      },
      {
        "key": "Oscillopsia",
        "label": "Oscillopsia",
        "tri": false
      },
      {
        "key": "Excessive tearing",
        "label": "Excessive tearing",
        "tri": false
      },
      {
        "key": "Eye discharge",
        "label": "Eye discharge",
        "tri": false
      },
      {
        "key": "Transient visual loss",
        "label": "Transient visual loss",
        "tri": false
      },
      {
        "key": "Visual field defects",
        "label": "Visual field defects",
        "tri": false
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
        "label": "Otalgia",
        "tri": false
      },
      {
        "key": "Otorrhea",
        "label": "Otorrhea",
        "tri": false
      },
      {
        "key": "Hearing loss",
        "label": "Hearing loss",
        "tri": false
      },
      {
        "key": "Tinnitus",
        "label": "Tinnitus",
        "tri": false
      },
      {
        "key": "Vertigo",
        "label": "Vertigo",
        "tri": false
      },
      {
        "key": "Epistaxis",
        "label": "Epistaxis",
        "tri": false
      },
      {
        "key": "Rhinorrhea",
        "label": "Rhinorrhea",
        "tri": false
      },
      {
        "key": "Anosmia/Cacosmia",
        "label": "Anosmia / cacosmia",
        "tri": false
      },
      {
        "key": "Nasal obstruction",
        "label": "Nasal obstruction",
        "tri": false
      },
      {
        "key": "Nasal crusting",
        "label": "Nasal crusting",
        "tri": false
      },
      {
        "key": "Sore throat",
        "label": "Sore throat",
        "tri": false
      },
      {
        "key": "Recurrent sinus symptoms",
        "label": "Recurrent sinus symptoms",
        "tri": false
      }
    ]
  },
  {
    "id": "renal",
    "title": "Renal & Urological",
    "items": [
      {
        "key": "Frequency",
        "label": "Urinary frequency",
        "tri": false
      },
      {
        "key": "Urgency",
        "label": "Urinary urgency",
        "tri": false
      },
      {
        "key": "Dysuria",
        "label": "Dysuria",
        "tri": false
      },
      {
        "key": "Hematuria",
        "label": "Hematuria",
        "tri": false
      },
      {
        "key": "Loin Pain",
        "label": "Loin Pain",
        "tri": false
      },
      {
        "key": "Polyuria",
        "label": "Polyuria",
        "tri": false
      },
      {
        "key": "Oligouria",
        "label": "Oliguria",
        "tri": false
      },
      {
        "key": "Nocturia",
        "label": "Nocturia",
        "tri": false
      },
      {
        "key": "Urinary incontinence",
        "label": "Urinary incontinence",
        "tri": true
      },
      {
        "key": "Hesitancy",
        "label": "Hesitancy",
        "tri": false
      },
      {
        "key": "Weak urinary stream",
        "label": "Weak urinary stream",
        "tri": false
      },
      {
        "key": "Incomplete emptying",
        "label": "Incomplete emptying",
        "tri": false
      },
      {
        "key": "Urinary retention",
        "label": "Urinary retention",
        "tri": false
      },
      {
        "key": "Frothy urine",
        "label": "Frothy urine",
        "tri": false
      },
      {
        "key": "Dark urine",
        "label": "Dark urine",
        "tri": false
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
        "label": "Heat Intolerance",
        "tri": false
      },
      {
        "key": "Cold Intolerance",
        "label": "Cold Intolerance",
        "tri": false
      },
      {
        "key": "Neck Swelling",
        "label": "Neck Swelling",
        "tri": false
      },
      {
        "key": "Thirst",
        "label": "Excessive thirst (polydipsia)",
        "tri": false
      },
      {
        "key": "Hirsutism",
        "label": "Hirsutism",
        "tri": false
      },
      {
        "key": "Excessive sweating",
        "label": "Excessive sweating",
        "tri": false
      },
      {
        "key": "Increased appetite",
        "label": "Increased appetite",
        "tri": false
      },
      {
        "key": "Reduced libido",
        "label": "Reduced libido",
        "tri": false
      },
      {
        "key": "Galactorrhea",
        "label": "Galactorrhea",
        "tri": false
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
        "label": "History of anemia",
        "tri": false
      },
      {
        "key": "Bleeding",
        "label": "Bleeding",
        "tri": false
      },
      {
        "key": "Thrombosis",
        "label": "History of thrombosis",
        "tri": false
      },
      {
        "key": "Transfusion Hx",
        "label": "History of transfusion",
        "tri": false
      },
      {
        "key": "Easy bruising",
        "label": "Easy bruising",
        "tri": false
      },
      {
        "key": "Petechiae",
        "label": "Petechiae",
        "tri": false
      },
      {
        "key": "Gum bleeding",
        "label": "Gum bleeding",
        "tri": false
      },
      {
        "key": "Lymph node swelling",
        "label": "Lymph node swelling",
        "tri": false
      },
      {
        "key": "Recurrent infections",
        "label": "Recurrent infections",
        "tri": false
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
        "label": "Skin Rash",
        "tri": false
      },
      {
        "key": "Itching",
        "label": "Itching",
        "tri": false
      },
      {
        "key": "Hair Loss",
        "label": "Hair Loss",
        "tri": false
      },
      {
        "key": "Nail Changes",
        "label": "Nail Changes",
        "tri": false
      },
      {
        "key": "Ulceration",
        "label": "Ulceration",
        "tri": false
      },
      {
        "key": "Hyperpigmentation",
        "label": "Hyperpigmentation",
        "tri": false
      },
      {
        "key": "Hypopigmentation",
        "label": "Hypopigmentation",
        "tri": false
      },
      {
        "key": "Purpura",
        "label": "Purpura",
        "tri": false
      },
      {
        "key": "Urticaria",
        "label": "Urticaria",
        "tri": false
      },
      {
        "key": "Scaly rash",
        "label": "Scaly rash",
        "tri": false
      },
      {
        "key": "Skin nodules",
        "label": "Skin nodules",
        "tri": false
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
        "label": "Postmenopausal bleeding",
        "tri": true
      },
      {
        "key": "Amenorrhea",
        "label": "Amenorrhea",
        "tri": false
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
        "label": "Anxiety",
        "tri": false
      },
      {
        "key": "Panic attacks",
        "label": "Panic attacks",
        "tri": false
      },
      {
        "key": "Low mood",
        "label": "Low mood",
        "tri": false
      },
      {
        "key": "Anhedonia",
        "label": "Anhedonia",
        "tri": false
      },
      {
        "key": "Insomnia",
        "label": "Insomnia",
        "tri": false
      },
      {
        "key": "Excessive daytime sleepiness",
        "label": "Excessive daytime sleepiness",
        "tri": false
      },
      {
        "key": "Irritability",
        "label": "Irritability",
        "tri": false
      },
      {
        "key": "Poor concentration",
        "label": "Poor concentration",
        "tri": false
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
            if(!item.tri)return `<label class="ros-check checkbox-label"><input type="checkbox" id="${id}" data-ros-key="${esc(item.key)}"><span>${esc(item.label)}</span></label>`;
            return `<fieldset class="ros-tri" data-ros-key="${esc(item.key)}" aria-label="${esc(item.label)}"><legend class="ros-visually-hidden">${esc(item.label)}</legend><span aria-hidden="true" class="ros-tri-label">${esc(item.label)}</span><div class="ros-segments">${[['unknown','Not asked'],['no','No'],['yes','Yes']].map(([value,label])=>`<label class="ros-state"><input type="radio" name="${id}" value="${value}"${value==='unknown'?' checked':''} aria-label="${esc(item.label+' — '+label)}"><span>${label}</span></label>`).join('')}</div></fieldset>`;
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
    function restore(history) {
        oldHistory=asObject(history);
        for(const {g,items,notes} of controls) {
            const detail=asObject(asObject(oldHistory.systemicReviewDetails)[g.id]);
            notes.value=typeof detail.notes==='string'?detail.notes:'';
            g.items.forEach((item,index)=>{
                const state=statusOf(oldHistory,g,item),node=items[index];
                if(item.tri)node.querySelectorAll('input[type=radio]').forEach(input=>{input.checked=input.value===state;});
                else node.checked=state==='yes';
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
                const value=item.tri?node.querySelector('input[type=radio]:checked')?.value:node.checked?'yes':'unknown';
                if(value==='yes')result[g.storage].push(item.key);
                if(item.tri&&(value==='yes'||value==='no'))responses[item.key]=value;
                // Preserve an explicit negative from a different catalogue version
                // unless the user checks the symptom as present.
                if(!item.tri&&value!=='yes'&&prevResponses[item.key]==='no')responses[item.key]='no';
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
