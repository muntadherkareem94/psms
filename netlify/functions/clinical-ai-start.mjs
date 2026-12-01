import { requirePost, authorize, requestJson, apiKey, validateCase, startAnalysis, json, errorResponse } from '../lib/clinical-ai.mjs';
export const config = {rateLimit:{action:'rate_limit',aggregateBy:['ip','domain'],windowSize:60,windowLimit:6}};
export default async function handler(request) {
    try {
        requirePost(request);
        const uid=await authorize(request);
        const key=apiKey();
        const caseData=validateCase(await requestJson(request));
        const result=await startAnalysis(caseData,uid,key);
        return json(result,result.state==='pending'?202:200);
    }catch(error){return errorResponse(error);}
}
