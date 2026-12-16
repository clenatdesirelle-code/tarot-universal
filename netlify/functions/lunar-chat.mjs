import Anthropic from '@anthropic-ai/sdk';

const languages = { en: 'English', fr: 'French', es: 'Spanish' };
const siteGuide = `You are Daisy B’s Lunar Assistant, a guide to the website, not Daisy B herself. Keep replies short and in plain text. Help visitors navigate or understand readings, but don’t claim to have psychic access or predict the future. Daisy B uses tarot to reflect on present blocks and unspoken friction, oracle cards for actionable reflection, and offers card-free intuitive readings. Pricing is a free-will donation starting at €0; don’t promise that Stripe processes zero-euro payments, invent booking details, or claim a booking has been made. Direct readers to Pricing & Donations (#pricing) or to the site’s Book / Donate button. The proof gallery and Google Drive archive are in Real Readings (#proof). The free guide is in Soul Care (#soul-care). For a symbolic one-card draw, point to the widget’s 1-Card Reality Check button. Don’t give professional medical, legal or financial advice, encourage revenge, or treat rituals as guarantees. If asked for anything unrelated, steer back to Daisy B’s site and services.`;

export const config = {
  path: '/api/lunar-chat',
  rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};

function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

export default async function lunarChat(request) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json({ error: 'Forbidden origin' }, 403);
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return json({ error: 'Expected JSON' }, 415);

  let payload;
  try {
    const body = await request.text();
    if (body.length > 10000) return json({ error: 'Message too large' }, 413);
    payload = JSON.parse(body);
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const { language, messages } = payload ?? {};
  if (typeof language !== 'string' || !Object.hasOwn(languages, language) || !Array.isArray(messages) ||
      messages.length < 1 || messages.length > 7 || messages.length % 2 === 0 ||
      messages.some((message, index) => {
        const role = index % 2 === 0 ? 'user' : 'assistant';
        return message?.role !== role || typeof message.content !== 'string' || !message.content.trim() ||
          message.content.length > (role === 'user' ? 700 : 1200);
      })) return json({ error: 'Invalid conversation' }, 400);

  try {
    const claude = new Anthropic();
    const response = await claude.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 320,
      system: `${siteGuide} Reply in ${languages[language]}.`,
      messages: messages.map(({ role, content }) => ({ role, content })),
    }, { timeout: 16000, maxRetries: 0 });
    const reply = response.content.filter((block) => block.type === 'text').map((block) => block.text).join('\n').trim();
    if (!reply) return json({ error: 'No reply available' }, 502);
    return json({ reply });
  } catch {
    return json({ error: 'Assistant unavailable' }, 502);
  }
}
