// Physician-triggered analysis: case data leaves the browser only after
// explicit review. No model credentials or results are stored in the browser.
const START='/.netlify/functions/clinical-ai-start';
const STATUS='/.netlify/functions/clinical-ai-status';
const MODES={quick:{label:'Quick Analysis',model:'GPT-5.4 mini'},deep:{label:'Deep Clinical Analysis',model:'GPT-5.4'}};
const MAX_WAIT=8*60*1000;
function el(tag,cls,text){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!==undefined)node.textContent=text;
    return node;
}
function anonymizeKnownText(text,record){
    const d=record?.history?.demographics||{};
    const direct=[d.name,record?.name,d.phoneNumber,record?.phone,d.dob,record?.dateOfBirth,d.address].filter(v=>typeof v==='string'&&v.trim().length>=4);
    for(const value of new Set(direct))text=text.split(value.trim()).join('[redacted]');
    return text;
}
function removeDirectIdentifiers(text,record){
    // This is a best-effort exact match, never a claim of complete de-identification.
    return anonymizeKnownText(text,record);
}
function addList(parent,title,values){
    if(!Array.isArray(values)||!values.length)return;
    parent.append(el('h4','ai-list-title',title));
    const list=el('ul','ai-list');
    values.forEach(value=>list.append(el('li','',value)));
    parent.append(list);
}
function addParagraph(parent,title,text){
    if(!text)return;
    if(title)parent.append(el('h4','ai-list-title',title));
    parent.append(el('p','ai-paragraph',text));
}
function card(parent,title,style=''){
    const section=el('section','ai-result-card '+style);
    section.append(el('h3','ai-result-title',title));parent.append(section);return section;
}
function renderAssessment(root,analysis){
    root.replaceChildren();
    if(analysis.red_flags.length)addList(card(root,'Urgent concerns / red flags','ai-danger'),'Review immediately',analysis.red_flags);
    addParagraph(card(root,'Clinical synthesis'),'',analysis.case_summary);
    const primary=card(root,'Most likely diagnosis','ai-primary');
    addParagraph(primary,'',analysis.most_likely_diagnosis.diagnosis);
    addList(primary,'Supporting findings',analysis.most_likely_diagnosis.supporting_findings);
    addList(primary,'Against / missing evidence',analysis.most_likely_diagnosis.against_or_missing);
    const next=card(root,'Best next step','ai-next');
    addParagraph(next,'Recommended action',analysis.best_next_step.action);
    addParagraph(next,'Why',analysis.best_next_step.rationale);
    addParagraph(next,'Urgency',analysis.best_next_step.urgency);
    addList(next,'Additional investigations if indicated',analysis.best_next_step.additional_tests);
    const treatment=card(root,'Best treatment','ai-treatment');
    addParagraph(treatment,'Provisional management',analysis.best_treatment.recommendation);
    addList(treatment,'Pharmacological options',analysis.best_treatment.pharmacological_options);
    addList(treatment,'Non-pharmacological options',analysis.best_treatment.non_pharmacological_options);
    addList(treatment,'Contraindications / safety checks',analysis.best_treatment.contraindications_and_checks);
    addList(treatment,'Monitoring & follow-up',analysis.best_treatment.follow_up);
    if(analysis.differential_diagnoses.length){
        const differential=card(root,'Differential diagnoses');
        analysis.differential_diagnoses.forEach((d,i)=>{
            const item=el('div','ai-differential');
            addParagraph(item,'',(i+1)+'. '+d.diagnosis);
            addList(item,'For',d.supporting_findings);
            addList(item,'Against / missing',d.against_or_missing);
            differential.append(item);
        });
    }
    if(analysis.reports_reviewed.length)addList(card(root,'Report image findings'),'Written findings extracted — verify against original',analysis.reports_reviewed);
    if(analysis.uncertainty_and_missing_data.length)addList(card(root,'Uncertainty & missing information'),'Before finalizing the diagnosis or plan',analysis.uncertainty_and_missing_data);
    if(analysis.evidence_verification.length)addList(card(root,'Evidence to verify'),'No live guideline retrieval performed',analysis.evidence_verification);
}
export function mountClinicalAI(root,{getContext,buildText,collectReports}){
    root.innerHTML=`<div class="ai-heading">
        <div><div class="ai-eyebrow">PHYSICIAN DECISION SUPPORT</div><h2>AI Clinical Assessment</h2><p>Review the complete clinical case and written investigation reports. Select a model to start.</p></div>
        <span class="ai-badge">AI-assisted · Review required</span>
    </div>
    <div class="ai-modes">
        <button type="button" class="ai-mode ai-quick" data-ai-mode="quick"><span class="ai-mode-title">⚡ Quick Analysis</span><span class="ai-mode-detail">GPT-5.4 mini · economical initial assessment</span></button>
        <button type="button" class="ai-mode ai-deep" data-ai-mode="deep"><span class="ai-mode-title">✦ Deep Clinical Analysis</span><span class="ai-mode-detail">GPT-5.4 · more detailed reasoning for complex cases</span></button>
    </div>
    <p class="ai-muted">Only runs after you review and confirm the case. Results are suggestions, not orders or a confirmed diagnosis. Verify all findings, doses, contraindications and guidelines.</p>
    <div class="ai-progress" role="status" aria-live="polite" hidden></div>
    <div class="ai-result-tools" hidden>
        <button type="button" class="btn btn-secondary ai-cancel" hidden>Cancel analysis</button>
        <button type="button" class="btn btn-secondary ai-check" hidden>Check result again</button>
        <button type="button" class="btn btn-secondary ai-copy-result" hidden>Copy assessment</button>
    </div>
    <div class="ai-results"></div>
    <p class="ai-meta" aria-live="polite" hidden></p>
    <dialog class="ai-dialog" aria-labelledby="ai-review-title">
        <div class="ai-dialog-body">
            <div class="ai-dialog-header"><div><h2 id="ai-review-title">Review case before sending</h2><p class="ai-mode-name"></p></div><button type="button" class="ai-review-close btn btn-secondary">Close</button></div>
            <div class="ai-privacy"><strong>Protect patient confidentiality.</strong> The selected text and images are sent to OpenAI for processing only when you confirm. Direct demographic fields are omitted, but free text and images may contain identifiers. Remove them or exclude the image. The API request disables normal response storage; temporary processing storage and default abuse-monitoring retention may still apply. Do not send data unless authorized under your clinic's privacy requirements. <a href="https://developers.openai.com/api/docs/guides/your-data" target="_blank" rel="noopener noreferrer">Data controls</a>.</div>
            <label class="ai-label" for="ai-case-text">Clinical case (editable copy only)</label>
            <textarea id="ai-case-text" class="ai-case-text" rows="12" autocomplete="off" spellcheck="false"></textarea>
            <div class="ai-report-heading"><h3>Investigation report images</h3><span class="ai-report-count"></span></div>
            <p class="ai-muted">Open each included image to inspect it for identifiers. Exclude any unsafe image. Raw CT/MRI, X-ray and ECG images require formal clinical interpretation; the AI will use legible written report findings.</p>
            <div class="ai-report-list"></div>
            <label class="ai-consent"><input type="checkbox" class="ai-confirm"><span>I have reviewed the complete text and included report images, removed patient identifiers, and am authorized to send them for clinical decision support.</span></label>
            <p class="ai-review-error" role="alert"></p>
            <div class="ai-dialog-actions"><button type="button" class="btn btn-secondary ai-review-back">Cancel</button><button type="button" class="btn btn-primary ai-submit" disabled>Analyze case</button></div>
        </div>
    </dialog>`;
    const $=selector=>root.querySelector(selector);
    const buttons=Array.from(root.querySelectorAll('[data-ai-mode]'));
    const dialog=$('.ai-dialog'),area=$('.ai-case-text'),reportList=$('.ai-report-list'),confirm=$('.ai-confirm'),submit=$('.ai-submit');
    const progress=$('.ai-progress'),tools=$('.ai-result-tools'),cancel=$('.ai-cancel'),check=$('.ai-check'),copy=$('.ai-copy-result'),results=$('.ai-results'),meta=$('.ai-meta');
    const reviewError=$('.ai-review-error'),count=$('.ai-report-count');
    let generation=0,mode=null,reviewRecord=null,reports=[],pending=null,controller=null,busy=false;
    function authorized(context){const current=getContext();return !!current&&!!context&&current.user.uid===context.user.uid&&current.record===context.record;}
    function updateUi(){
        buttons.forEach(b=>b.disabled=busy||!!pending);
        submit.disabled=!confirm.checked||!area.value.trim()||busy;
        tools.hidden=!(busy||pending||results.children.length);
        cancel.hidden=!pending;
        cancel.disabled=false;
        check.hidden=!pending||busy;
        copy.hidden=!results.children.length;
    }
    function setStatus(text,status=''){
        progress.textContent=text;progress.hidden=!text;
        progress.className='ai-progress'+(status?' ai-status-'+status:'');
    }
    function clearReview(){
        area.value='';reportList.replaceChildren();count.textContent='';
        reports=[];reviewRecord=null;confirm.checked=false;reviewError.textContent='';submit.disabled=true;
    }
    dialog.addEventListener('close',clearReview);
    const dismiss=()=>{if(dialog.open&&!busy)dialog.close();};
    $('.ai-review-close').addEventListener('click',dismiss);$('.ai-review-back').addEventListener('click',dismiss);
    function reportCount(){count.textContent=reports.filter(r=>r.checkbox.checked).length+' / '+reports.length+' included';}
    function prepareReview(context,selectedMode){
        clearReview();mode=selectedMode;reviewRecord=context.record;
        $('.ai-mode-name').textContent=MODES[mode].label+' · '+MODES[mode].model;
        const source=collectReports(context.record);
        let text=buildText(context.record);
        if(source.length)text+='\n\nREPORT INDEX (only checked images will be sent)\n'+source.map(r=>r.label).join('\n');
        area.value=removeDirectIdentifiers(text,context.record);
        reports=source.map((report,index)=>{
            const row=el('div','ai-report');
            const label=el('label','ai-report-toggle');
            const input=el('input');input.type='checkbox';input.checked=true;
            label.append(input,el('span','','Include report '+(index+1)));
            const detail=el('details','ai-report-detail');
            detail.append(el('summary','',removeDirectIdentifiers(report.label,context.record)));
            const img=el('img','ai-report-image');img.src=report.data;img.alt='Report '+(index+1);img.loading='lazy';img.referrerPolicy='no-referrer';
            detail.append(img);row.append(label,detail);reportList.append(row);
            input.addEventListener('change',()=>{confirm.checked=false;reportCount();updateUi();});
            return {number:index+1,data:report.data,checkbox:input};
        });
        if(!reports.length)reportList.append(el('p','ai-muted','No report images attached.'));
        reportCount();dialog.showModal();updateUi();
    }
    for(const button of buttons)button.addEventListener('click',()=>{
        const context=getContext();if(context&&!busy&&!pending)prepareReview(context,button.dataset.aiMode);
    });
    confirm.addEventListener('change',updateUi);
    area.addEventListener('input',()=>{confirm.checked=false;updateUi();});
    async function api(path,payload,context,signal){
        if(!authorized(context))throw new Error('Patient session changed. Reopen the record.');
        const token=await context.user.getIdToken();
        if(!authorized(context))throw new Error('Patient session changed. Reopen the record.');
        const r=await fetch(path,{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify(payload),signal});
        let data;
        try{data=await r.json();}catch{throw new Error('The AI endpoint is unavailable or not deployed. Please check Netlify.');}
        if(!r.ok){const error=new Error(typeof data.error==='string'?data.error:'Clinical assessment could not be completed.');error.httpStatus=r.status;throw error;}
        return data;
    }
    const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    function displayResult(data){
        if(data.state==='cancelled'){setStatus('Analysis cancelled. Partial token usage may still be billed.');return;}
        if(data.state!=='completed'||!data.analysis)throw new Error('The model did not return a complete assessment.');
        renderAssessment(results,data.analysis);
        setStatus('Assessment complete. Verify the recommendations before clinical use.','success');
        const usage=data.usage;
        meta.textContent=data.model+(usage?' · '+usage.inputTokens.toLocaleString()+' input / '+usage.outputTokens.toLocaleString()+' output tokens · estimated token charge $'+usage.estimatedUsd.toFixed(4):'')+' · AI result is not automatically saved or added to the treatment plan.';
        meta.hidden=false;
    }
    async function poll(context,run,signal){
        while(pending&&generation===run&&authorized(context)&&!signal.aborted){
            if(Date.now()>pending.exp){pending=null;throw new Error('Analysis wait expired. It may have incurred token usage; no new request was made.');}
            await sleep(4500);
            if(!pending||generation!==run||!authorized(context)||signal.aborted)return;
            let data;
            try{data=await api(STATUS,{action:'status',job:pending.job},context,signal);}
            catch(error){if([401,403,404,422].includes(error.httpStatus))pending=null;throw error;}
            if(generation!==run||!authorized(context)||signal.aborted)return;
            if(data.state==='pending')continue;
            pending=null;displayResult(data);return;
        }
    }
    async function start(){
        const context=getContext();
        if(!context||reviewRecord!==context.record||!confirm.checked||busy||pending)return;
        const payload={mode,caseText:area.value.trim(),images:reports.filter(r=>r.checkbox.checked).map(({number,data})=>({number,data})),totalImages:reports.length,confirmed:true};
        if(!payload.caseText)return;
        const run=++generation;
        controller=new AbortController();const signal=controller.signal;
        busy=true;results.replaceChildren();meta.hidden=true;meta.textContent='';
        // Snapshot payload before the modal closes and clears the review.
        dialog.close();clearReview();
        setStatus('Submitting reviewed case for '+MODES[mode].label+'…','working');updateUi();
        try{
            const data=await api(START,payload,context,signal);
            if(generation!==run||!authorized(context)||signal.aborted)return;
            if(data.state==='pending'){
                if(typeof data.job!=='string')throw new Error('Invalid analysis session.');
                pending={job:data.job,exp:Date.now()+MAX_WAIT};
                setStatus('Analysis in progress. Keep this page open; please do not submit again.','working');updateUi();
                await poll(context,run,signal);
            }else displayResult(data);
        }catch(error){
            if(generation===run&&authorized(context)&&!signal.aborted)setStatus(error.message+(pending?' Select Check result again to retrieve the same request without submitting a new analysis.':''),'error');
        }finally{
            if(generation===run){busy=false;controller=null;updateUi();}
        }
    }
    submit.addEventListener('click',start);
    check.addEventListener('click',async()=>{
        const context=getContext();if(!context||!pending||busy)return;
        const run=++generation;controller=new AbortController();const signal=controller.signal;
        busy=true;setStatus('Checking the existing analysis…','working');updateUi();
        try{await poll(context,run,signal);}catch(error){if(generation===run&&authorized(context))setStatus(error.message,'error');}
        finally{if(generation===run){busy=false;controller=null;updateUi();}}
    });
    cancel.addEventListener('click',async()=>{
        const context=getContext();if(!context||!pending)return;
        const job=pending.job,run=++generation;
        controller?.abort();controller=new AbortController();const signal=controller.signal;
        busy=true;pending=null;results.replaceChildren();meta.hidden=true;setStatus('Cancelling analysis…','working');updateUi();
        try{
            const data=await api(STATUS,{action:'cancel',job},context,signal);
            if(generation!==run||!authorized(context))return;
            if(data.state==='completed')displayResult(data);
            else if(data.state==='cancelled')setStatus('Analysis cancelled. Partial token usage may still be billed.');
            else setStatus('Cancellation requested. Partial token usage may still be billed.');
        }catch(error){if(generation===run&&authorized(context))setStatus('Could not confirm cancellation. The submitted request may still incur usage.','error');}
        finally{if(generation===run){busy=false;controller=null;updateUi();}}
    });
    copy.addEventListener('click',async()=>{
        if(!getContext()||!results.children.length)return;
        try{await navigator.clipboard.writeText('AI Clinical Assessment — physician review required\n\n'+results.innerText);setStatus('Assessment copied.');}
        catch{setStatus('Clipboard unavailable. Select and copy the assessment text manually.','error');}
    });
    function reset(){
        generation++;controller?.abort();controller=null;pending=null;busy=false;mode=null;
        if(dialog.open)dialog.close();clearReview();results.replaceChildren();meta.hidden=true;meta.textContent='';setStatus('');
        root.hidden=true;updateUi();
    }
    function show(){root.hidden=false;updateUi();}
    return {reset,show};
}
