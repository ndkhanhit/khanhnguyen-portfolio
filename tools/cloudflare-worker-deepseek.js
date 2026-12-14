/**
 * Cloudflare Worker Proxy — Google Gemini Free Tier (gemini-3.5-flash-lite)
 * Deployed at: https://duykhanh-student-ai.nthinh1510.workers.dev
 * Secret required in Cloudflare Worker Settings: GEMINI_API_KEY
 */
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = origin === 'https://duykhanh.cv' || origin === 'https://www.duykhanh.cv' || origin.startsWith('http://localhost');
    const cors = {
      'Access-Control-Allow-Origin': allowed ? origin : 'https://duykhanh.cv',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response('OK', { status: 200, headers: cors });
    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Missing GEMINI_API_KEY' }), { status: 500, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    try {
      const body = await request.json();
      const msgs = Array.isArray(body.messages) ? body.messages : [];
      const sysMsg = msgs.find(m => m.role === 'system')?.content || 'You are DK AI Mentor, a helpful university student advisor.';
      const contents = msgs
        .filter(m => m.role !== 'system')
        .slice(-8)
        .map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: String(m.content || '').slice(0, 1500) }]
        }));

      const models = ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3-flash-preview'];
      let lastError = 'Upstream error';
      let lastStatus = 502;

      for (const model of models) {
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
        const upstream = await fetch(geminiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sysMsg }] },
            contents,
            generationConfig: { temperature: 0.65, maxOutputTokens: 650 }
          })
        });

        const data = await upstream.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (upstream.ok && text) {
          return new Response(JSON.stringify({ model, choices: [{ message: { content: text } }] }), {
            status: 200,
            headers: { ...cors, 'Content-Type': 'application/json' }
          });
        }
        lastError = data?.error?.message || lastError;
        lastStatus = upstream.status || 502;
      }

      return new Response(JSON.stringify({ error: lastError }), {
        status: lastStatus,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: String(err) }), {
        status: 500,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }
  }
};
