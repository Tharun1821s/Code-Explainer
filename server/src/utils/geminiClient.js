const DEFAULT_ENDPOINTS = [
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
];

async function callEndpoint(endpoint, apiKey, prompt) {
  const body = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });
  const url = `${endpoint}?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  if (!res.ok) {
    const err = await res.text();
    const error = new Error(`Gemini API error ${res.status}: ${err}`);
    error.status = res.status;
    throw error;
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini API returned an empty response.');
  }
  return text.trim();
}

async function generateExplanation(prompt) {
  const rawKey = process.env.GEMINI_API_KEY || '';
  const apiKey = rawKey.trim().replace(/^["']|["']$/g, '');
  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
    throw new Error('GEMINI_API_KEY is not configured. Please set a valid key in server/.env.');
  }

  const endpoints = process.env.GEMINI_ENDPOINT
    ? [process.env.GEMINI_ENDPOINT]
    : DEFAULT_ENDPOINTS;

  let lastError;
  for (const endpoint of endpoints) {
    try {
      return await callEndpoint(endpoint, apiKey, prompt);
    } catch (err) {
      lastError = err;
      // Retry with fallback model if the primary model is temporarily overloaded
      if (err.status === 503 || err.status === 429) {
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

module.exports = { generateExplanation };
