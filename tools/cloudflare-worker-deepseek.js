/**
 * Cloudflare Worker Proxy (Free Tier: 100,000 req/day)
 * Keeps your DeepSeek / OpenRouter API key 100% hidden from the browser.
 *
 * Setup (2 minutes):
 * 1. Go to https://dash.cloudflare.com/ -> Workers & Pages -> Create Worker
 * 2. Paste this file -> Deploy
 * 3. Settings -> Variables and Secrets -> Add Secret:
 *    - Name: OPENROUTER_API_KEY (get free key at https://openrouter.ai/keys for deepseek:free models)
 *    - Or DEEPSEEK_API_KEY (if using api.deepseek.com directly)
 * 4. Copy your Worker URL into WORKER_PROXY_URL in tools/tools.js
 */
export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': 'https://duykhanh.cv',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: cors });

    const body = await request.json();
    const useDeepSeek = Boolean(env.DEEPSEEK_API_KEY && !env.OPENROUTER_API_KEY);
    const url = useDeepSeek
      ? 'https://api.deepseek.com/chat/completions'
      : 'https://openrouter.ai/api/v1/chat/completions';

    const upstream = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${useDeepSeek ? env.DEEPSEEK_API_KEY : env.OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://duykhanh.cv/tools/',
        'X-Title': 'duykhanh.cv Student Hub'
      },
      body: JSON.stringify({
        model: useDeepSeek ? 'deepseek-chat' : 'deepseek/deepseek-chat-v3-0324:free',
        messages: (body.messages || []).slice(-8),
        temperature: 0.6,
        max_tokens: 550
      })
    });

    const data = await upstream.text();
    return new Response(data, {
      status: upstream.status,
      headers: { ...cors, 'Content-Type': 'application/json' }
    });
  }
};
