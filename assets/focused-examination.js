// Compact physical-examination view. Old structured findings are projected into
// editable notes, never deleted. A saved compact field (including an empty one)
// takes precedence over its old equivalent so clearing a note really clears it.
// Field-by-field fallback is intentional: autosave writes only changed fields.
const obj = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
const labels = {
    cvSigns:'Cardiovascular signs', generalFindings:'General findings', jvp:'JVP',
    abiResult:'Ankle-brachial index (ABI)', apexBeatLocation:'Apex beat location',
    murmurPresent:'Murmur present', radialR:'Right radial',radialL:'Left radial',
    brachialR:'Right brachial',brachialL:'Left brachial',femoralR:'Right femoral',femoralL:'Left femoral',
    poplitealR:'Right popliteal',poplitealL:'Left popliteal',dorsalisPedisR:'Right dorsalis pedis',
    dorsalisPedisL:'Left dorsalis pedis',posteriorTibialR:'Right posterior tibial',posteriorTibialL:'Left posterior tibial',
    liverSpan:'Liver span (cm)', right:'Right',left:'Left'
};
const label = key => labels[key] || key.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/[_-]+/g,' ').replace(/^./, c=>c.toUpperCase());
function documented(value) {
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value !== 'string' && typeof value !== 'number') return '';
    const text = String(value).trim();
    return /^(not examined|--)?$/i.test(text) ? '' : text;
}
function describe(value) {
    if (Array.isArray(value)) return value.map(describe).filter(Boolean).join(', ');
    if (value && typeof value === 'object') {
        return Object.entries(value).map(([key,item]) => {
            const text = describe(item);
            return text ? label(key)+': '+text : '';
        }).filter(Boolean).join('; ');
    }
    return documented(value);
}
const heading = (title,value) => {
    const text = describe(value);
    return text ? title+': '+text : '';
};
const join = (...values) => values.filter(Boolean).join('\n');
function withNotes(title,value,notes) {
    return join(heading(title,value),heading(title+' notes',notes));
}

export function projectFocusedExam(exam) {
    const e = obj(exam), n = obj(e.sectionNotes), cv = obj(e.cardiovascularExam), resp = obj(e.respiratoryBrief), abdomen = obj(e.abdominalExam);
    const nodes = {...obj(e.lymphNodes)};
    if (nodes.palpable !== 'Local LAP') delete nodes.group;
    if (!nodes.palpable || /^no/i.test(nodes.palpable)) delete nodes.consistency;
    const auscultation = {...obj(cv.auscultation)};
    if (auscultation.murmurPresent !== 'Yes') delete auscultation.murmur;
    const cardiacNotes = auscultation.notes;
    delete auscultation.notes;
    const defaults = {
        peripheralNotes:join(
            withNotes('Hands',e.hand,n.hand), withNotes('Mouth',e.mouth,n.mouth),
            withNotes('JVP',e.jvp,n.jvp), withNotes('Eyes',e.eyes,n.eyes),
            withNotes('Leg edema',e.legEdema,n.legEdema), withNotes('Lymph nodes',nodes,n.lymphNodes)
        ),
        cardiacAuscultation:join(describe(auscultation),documented(cardiacNotes)),
        respiratoryAuscultation:documented(resp.auscultationNotes),
        tracheaPosition:documented(resp.tracheaPosition) || 'Not examined',
        chestExpansion:documented(resp.chestExpansion) || 'Not examined',
        cardiorespiratoryNotes:join(
            heading('Cardiac inspection',cv.inspection), heading('Cardiac palpation',cv.palpation),
            heading('Cardiovascular notes',n.cardiovascularExam),
            withNotes('Peripheral vascular examination',e.peripheralVascularExam,n.peripheralVascularExam),
            heading('Respiratory notes',n.respiratoryBrief)
        ),
        abdominalInspection:describe(abdomen.inspection),
        abdominalPalpation:join(heading('Palpation',abdomen.palpation),heading('Organ palpation',abdomen.organs)),
        abdominalPercussion:describe(abdomen.percussion),
        abdominalAuscultation:describe(abdomen.auscultation),
        abdominalNotes:join(heading('Special signs / other findings',abdomen.specialSigns),documented(n.abdominalExam))
    };
    const saved = obj(e.focusedExam);
    for (const key of Object.keys(defaults)) {
        // Do not fall back to old data if the physician explicitly cleared a field.
        if (Object.hasOwn(saved,key) && typeof saved[key] === 'string') defaults[key] = saved[key];
    }
    return defaults;
}
