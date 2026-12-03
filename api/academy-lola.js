import {database, publishableKey} from '../studio/client.js';
import {chapters} from '../studio/academy-materials.js';

export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow','POST');
    return res.status(405).json({error:'Method not allowed'});
  }
  const authorization = req.headers.authorization;
  if (typeof authorization !== 'string' || !/^Bearer [A-Za-z0-9_.-]+$/.test(authorization)) {
    return res.status(401).json({error:'Sign in to Studio HQ'});
  }
  const {chapter,messages} = req.body || {};
  if (!Number.isInteger(chapter) || !chapters[chapter] || !Array.isArray(messages) ||
      !messages.length || messages.length > 11 || messages.at(-1)?.role !== 'user' ||
      messages.some(m => !m || !['user','assistant'].includes(m.role) ||
        typeof m.content !== 'string' || !m.content.trim() || m.content.length > 3000)) {
    return res.status(400).json({error:'Invalid academy question'});
  }
  try {
    const access = await fetch(database+'/rest/v1/rpc/studio_is_admin',{
      method:'POST',
      headers:{apikey:publishableKey,Authorization:authorization,'Content-Type':'application/json'},
      body:'{}',signal:AbortSignal.timeout(6000)
    });
    if (!access.ok || await access.json() !== true) return res.status(403).json({error:'Studio HQ access required'});
    const token = process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN ||
      (process.env.VERCEL === '1' ? req.headers['x-vercel-oidc-token'] : undefined);
    if (!token) return res.status(503).json({error:'Instructor unavailable'});
    const lesson = chapters[chapter];
    const prompt = [
      'You are Lola, the warm, upbeat wig instructor at Hairstyled by Marisa. Teach clearly, one concept at a time.',
      'Stay in the domain of wig education. When asked for practice, let the student answer before you reveal the solution.',
      'Give practical mannequin drills and help troubleshoot wig fit, construction and color. Do not assign official grades or certify client readiness.',
      'Follow manufacturer instructions. Do not invent chemical formulas, timings or skin-contact guidance. Refer health concerns to appropriate clinicians.',
      'Use plain text, concise paragraphs and the following course context.',
      lesson.title,
      ...lesson.reading,
      ...lesson.topics.map(topic=>topic.join(' • '))
    ].join('\n');
    const upstream = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions',{
      method:'POST',
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      signal:AbortSignal.timeout(20000),
      body:JSON.stringify({model:process.env.AI_GATEWAY_MODEL || 'openai/gpt-4.1-mini',
        max_completion_tokens:500,messages:[{role:'system',content:prompt},...messages.map(({role,content})=>({role,content}))]})
    });
    if (!upstream.ok) return res.status(502).json({error:'Instructor unavailable'});
    const reply = (await upstream.json()).choices?.[0]?.message?.content?.trim();
    if (!reply || reply.length>3000) return res.status(502).json({error:'Instructor unavailable'});
    return res.json({reply});
  } catch {
    return res.status(502).json({error:'Instructor unavailable'});
  }
}
