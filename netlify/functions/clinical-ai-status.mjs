import { requirePost, authorize, requestJson, apiKey, pollAnalysis, json, errorResponse } from '../lib/clinical-ai.mjs';
export const config = {rateLimit:{action:'rate_limit',aggregateBy:['ip','domain'],windowSize:60,windowLimit:40}};
export default async function handler(request) {
    try {
        requirePost(request);
        const uid=await authorize(request);
        const key=apiKey();
        const {job,action}=await requestJson(request,4096);
        if(action!=='status'&&action!=='cancel')return json({error:'Invalid analysis action.'},400);
        return json(await pollAnalysis(job,uid,key,action==='cancel'));
    }catch(error){return errorResponse(error);}
}
