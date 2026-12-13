/* Pocky AI connector — a tiny Cloudflare Worker that asks Claude about a German word.
   Your Anthropic API key is stored in Cloudflare as a secret (ANTHROPIC_API_KEY), never in the app. */
const MODEL_DEFAULT = 'claude-haiku-4-5';

const PROMPT = (word) => `You help English-speaking people who live in Germany learn German words they meet in daily life.
Word or phrase: "${word}"
Reply with ONLY a JSON object, no other text:
{"word": the word in correct German spelling (nouns capitalised, without article),
 "article": "der", "die" or "das" for nouns, "" otherwise,
 "meaning": short English meaning, max 6 words,
 "grammar": "masculine"/"feminine"/"neuter" for nouns, otherwise the part of speech,
 "pron": easy English-style pronunciation with the stressed part in capitals, e.g. "BRAY-tsel",
 "example": one short everyday German sentence using the word,
 "exampleEn": English translation of that sentence,
 "note": one short helpful tip for daily life in Germany (max 20 words), or ""}
If it is not a real German word, reply {"meaning": ""}.`;

function cors(origin, allowed) {
  const ok = !allowed || allowed.split(',').map(s => s.trim()).includes(origin);
  return {
    'Access-Control-Allow-Origin': ok ? (origin || '*') : 'null',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = { ...cors(origin, env.ALLOWED_ORIGIN), 'Content-Type': 'application/json' };
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') return new Response(JSON.stringify({ ok: true, hint: 'POST {"word": "Brezel"}' }), { headers });
    if (env.ALLOWED_ORIGIN && headers['Access-Control-Allow-Origin'] === 'null') return new Response('{"error":"origin"}', { status: 403, headers });

    let word = '';
    try { word = String((await request.json()).word || '').trim().slice(0, 60); } catch (e) {}
    if (!word) return new Response('{"error":"no word"}', { status: 400, headers });

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: env.MODEL || MODEL_DEFAULT, max_tokens: 300, messages: [{ role: 'user', content: PROMPT(word) }] }),
    });
    if (!res.ok) return new Response(JSON.stringify({ error: 'ai', status: res.status, detail: (await res.text()).slice(0, 300) }), { status: 502, headers });
    const data = await res.json();
    const text = (data.content || []).map(c => c.text || '').join('');
    const m = text.match(/\{[\s\S]*\}/);
    let out = {};
    try { out = m ? JSON.parse(m[0]) : {}; } catch (e) {}
    return new Response(JSON.stringify(out), { headers });
  },
};
