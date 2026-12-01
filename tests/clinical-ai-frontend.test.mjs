import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../assets/clinical-ai.js',import.meta.url),'utf8');
const {mountClinicalAI}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
class Node {
    constructor(tag='div'){this.tag=tag;this.children=[];this.events={};this.value='';this.checked=false;this.hidden=false;this.open=false;this.textContent='';this.dataset={};this.disabled=false;}
    addEventListener(name,fn){(this.events[name]??=[]).push(fn);}
    async emit(name){for(const fn of this.events[name]||[])await fn({target:this});}
    append(...children){this.children.push(...children);}
    replaceChildren(...children){this.children=children;}
    showModal(){this.open=true;}
    close(){this.open=false;void this.emit('close');}
    get innerText(){return this.textContent+'\n'+this.children.map(c=>c.innerText).join('\n');}
}
globalThis.document={createElement:tag=>new Node(tag)};
const root=new Node(),selectors={};root.querySelector=k=>selectors[k]??=(new Node());root.querySelectorAll=()=>buttons;
const buttons=['quick','deep'].map(mode=>{const n=new Node('button');n.dataset.aiMode=mode;return n;});
let current={user:{uid:'sample-doctor',getIdToken:async()=>('a'.repeat(56))},record:{name:'Synthetic姓名',history:{demographics:{name:'Synthetic姓名',phoneNumber:'0000000000'}}}};
let sent=[];
const diagnosis={diagnosis:'<img onerror=alert(1)> Fictional test',supporting_findings:['Recorded symptom'],against_or_missing:[]};
const assessment={case_summary:'Mock summary',most_likely_diagnosis:diagnosis,differential_diagnoses:[],best_next_step:{action:'Mock step',rationale:'No actual recommendation',urgency:'Routine',additional_tests:[]},best_treatment:{recommendation:'Mock treatment',pharmacological_options:[],non_pharmacological_options:[],contraindications_and_checks:[],follow_up:[]},reports_reviewed:['Mock report'],red_flags:[],uncertainty_and_missing_data:[],evidence_verification:[]};
globalThis.fetch=async(url,options)=>{sent.push({url,body:JSON.parse(options.body),headers:options.headers});return Response.json({state:'completed',analysis:assessment,model:'gpt-5.4-mini',usage:{inputTokens:1000,outputTokens:500,estimatedUsd:.003}})};
const control=mountClinicalAI(root,{getContext:()=>current,buildText:()=> 'Case notes: Synthetic姓名; 0000000000; fever',collectReports:()=>[{label:'Report 1 — CBC',data:'data:image/png;base64,AAAA'},{label:'Report 2 — Report',data:'data:image/png;base64,BBBB'}]});
control.show();
await buttons[0].emit('click');
assert.equal(selectors['.ai-dialog'].open,true);
assert.equal(selectors['.ai-submit'].disabled,true);
assert.ok(!selectors['.ai-case-text'].value.includes('Synthetic姓名')&&!selectors['.ai-case-text'].value.includes('0000000000'));
assert.equal(sent.length,0);
const rows=selectors['.ai-report-list'].children;
assert.equal(rows.length,2);
rows[1].children[0].children[0].checked=false;
await rows[1].children[0].children[0].emit('change');
selectors['.ai-confirm'].checked=true;await selectors['.ai-confirm'].emit('change');
assert.equal(selectors['.ai-submit'].disabled,false);
await selectors['.ai-submit'].emit('click');
assert.equal(sent.length,1);assert.equal(sent[0].body.mode,'quick');assert.equal(sent[0].body.images.length,1);assert.equal(sent[0].body.totalImages,2);assert.equal(sent[0].body.confirmed,true);
assert.ok(selectors['.ai-results'].innerText.includes('Most likely diagnosis')&&selectors['.ai-results'].innerText.includes('Mock step')&&selectors['.ai-results'].innerText.includes('Mock treatment'));
assert.ok(selectors['.ai-results'].innerText.includes('<img onerror=alert(1)>')); // text node, not innerHTML
assert.equal(selectors['.ai-meta'].hidden,false);
control.reset();assert.equal(root.hidden,true);assert.equal(selectors['.ai-results'].children.length,0);
console.log('PASS front-end consent flow, de-identification, image filtering, one submission, text-safe result, cost and session reset.');
