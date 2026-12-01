import assert from 'node:assert/strict';
import start from '../netlify/functions/clinical-ai-start.mjs';
import status from '../netlify/functions/clinical-ai-status.mjs';
const FAKE_KEY='mock-key-for-tests-only';
process.env.OPENAI_API_KEY=FAKE_KEY;
const validToken='a'.repeat(56), otherToken='b'.repeat(56);
const fixture={
  case_summary:'A fictional adult with cough and fever.',
  most_likely_diagnosis:{diagnosis:'Fictional example for test only',supporting_findings:['Fever'],against_or_missing:['No exam recorded']},
  differential_diagnoses:[{diagnosis:'Alternative',supporting_findings:[],against_or_missing:[]}],
  best_next_step:{action:'Review vitals',rationale:'Check severity',urgency:'Today',additional_tests:[]},
  best_treatment:{recommendation:'Insufficient data for treatment',pharmacological_options:[],non_pharmacological_options:[],contraindications_and_checks:['Review allergies'],follow_up:[]},
  reports_reviewed:['Report 1: test image'],red_flags:[],uncertainty_and_missing_data:[],evidence_verification:['Check applicable guideline']
};
let calls=[],phase='pending',disabled=false,actualRole='doctor',speciality='Cardiology',creditError=false;
globalThis.fetch=async (url,options={})=>{
    calls.push({url,options});
    if(url.includes('accounts:lookup')){
        const token=JSON.parse(options.body).idToken;
        if(![validToken,otherToken].includes(token))return Response.json({error:'invalid'},{status:400});
        return Response.json({users:[{localId:token===validToken?'mock-doctor':'other-doctor',disabled}]});
    }
    if(url.includes('firestore.googleapis.com')){
        return Response.json({fields:{role:{stringValue:actualRole},speciality:{stringValue:speciality},deactivated:{booleanValue:disabled}}});
    }
    assert.ok(url.startsWith('https://api.openai.com/v1/responses'));
    assert.equal(options.headers.Authorization,'Bearer '+FAKE_KEY);
    if(creditError)return Response.json({error:{code:'insufficient_quota'}},{status:429});
    if(url.endsWith('/cancel'))return Response.json({id:'resp_demo',status:'cancelled'});
    if(options.method==='POST'){
        const body=JSON.parse(options.body);
        assert.equal(body.store,false);
        assert.equal(body.background,true);
        assert.equal(body.service_tier,'default');
        assert.equal(body.text.format.strict,true);
        assert.equal(body.model,expectedMode==='quick'?'gpt-5.4-mini':'gpt-5.4');
        assert.equal(body.max_output_tokens,expectedMode==='quick'?4500:8500);
        // Both models must be instructed to rank a named working diagnosis,
        // rather than confuse provisional likelihood with definitive confirmation.
        assert.match(body.instructions,/select exactly ONE leading working diagnosis/);
        assert.match(body.instructions,/even when confidence is low or confirmation is pending/);
        assert.match(body.instructions,/Put its disease name in most_likely_diagnosis\.diagnosis/);
        assert.match(body.instructions,/Lack of a confirmatory test is not a reason to withhold a working diagnosis/);
        assert.match(body.instructions,/differential diagnoses in descending estimated likelihood/);
        assert.match(body.instructions,/Make the reasoning consistent with the diagnostic ranking/);
        assert.match(body.instructions,/treatment plan explicitly linked to the leading working diagnosis/);
        assert.doesNotMatch(body.instructions,/choose a most likely diagnosis only if evidence supports one/);
        assert.ok(body.input[0].content.some(c=>c.type==='input_image'&&c.image_url===sample.images[0].data));
        assert.ok(!JSON.stringify(body).includes(validToken));
        return Response.json({id:'resp_demo',status:'queued'});
    }
    if(phase==='pending')return Response.json({id:'resp_demo',status:'in_progress'});
    if(phase==='incomplete')return Response.json({id:'resp_demo',status:'incomplete'});
    return Response.json({id:'resp_demo',status:'completed',usage:{input_tokens:7000,output_tokens:2500},output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(fixture)}]}]});
};
const sample={mode:'quick',caseText:'Completely synthetic test case. No patient data.',confirmed:true,totalImages:1,images:[{number:1,data:'data:image/png;base64,AAAA'}]};
let expectedMode='quick';
function req(body,token=validToken,origin='https://psmsiq.netlify.app') {
    return new Request('https://psmsiq.netlify.app/.netlify/functions/clinical-ai-start',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin,...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
}
const modelCalls=()=>calls.filter(c=>c.url.includes('api.openai.com')).length;
assert.equal((await start(req(sample,null))).status,401);
assert.equal((await start(req(sample,'x'.repeat(56)))).status,401);
assert.equal((await start(req(sample,validToken,'https://untrusted.example'))).status,403);
actualRole='nurse';assert.equal((await start(req(sample))).status,403);
actualRole='doctor';disabled=true;assert.equal((await start(req(sample))).status,401);
disabled=false;
assert.equal((await start(req({...sample,confirmed:false}))).status,400);
assert.equal((await start(req({...sample,mode:'expensive-model'}))).status,400);
assert.equal((await start(req({...sample,images:[{number:1,data:'https://example.com/file.png'}]}))).status,400);
assert.equal(modelCalls(),0,'invalid or unauthorized requests must not spend any OpenAI usage');
let r=await start(req(sample));assert.equal(r.status,202);let job=(await r.json()).job;assert.ok(job);
assert.equal(modelCalls(),1);
let authCalls=modelCalls();
assert.equal((await status(req({action:'status',job},otherToken))).status,403);
assert.equal((await status(req({action:'status',job:job.slice(0,-2)+'xx'}))).status,403);
assert.equal(modelCalls(),authCalls);
let wait=await status(req({action:'status',job}));assert.equal((await wait.json()).state,'pending');
phase='completed';r=await status(req({action:'status',job}));let out=await r.json();
assert.equal(out.state,'completed');assert.deepEqual(out.analysis,fixture);assert.ok(Math.abs(out.usage.estimatedUsd-.0165)<1e-8);
assert.ok(!JSON.stringify(out).includes(FAKE_KEY));assert.ok(!JSON.stringify(out).includes('resp_demo'));
expectedMode='deep';r=await start(req({...sample,mode:'deep'}));assert.equal(r.status,202);
job=(await r.json()).job;
r=await status(req({action:'status',job}));out=await r.json();assert.ok(Math.abs(out.usage.estimatedUsd-.055)<1e-8);
r=await status(req({action:'cancel',job}));assert.equal((await r.json()).state,'cancelled');
phase='incomplete';assert.equal((await status(req({action:'status',job}))).status,422);
creditError=true;assert.equal((await start(req({...sample,mode:'deep'}))).status,402);creditError=false;
delete process.env.OPENAI_API_KEY;assert.equal((await start(req(sample))).status,503);
console.log('PASS authenticated start/poll/cancel, unauthorized requests cause zero OpenAI calls, both models, included images, strict JSON, quota/error, output usage, ownership and tamper protection.');
