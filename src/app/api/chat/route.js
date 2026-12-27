import { NextResponse } from 'next/server';
import {
  campusEvents,
  campusClubs,
  studentBusinesses,
  notices,
} from '../../../data/amityData';

function buildSiteContext() {
  const eventsText = campusEvents
    .map(
      (e) =>
        `- ${e.title} (${e.date}, ${e.time || 'TBA'}) at ${e.venue || 'Campus'} by ${e.club}. ${e.description || ''}`
    )
    .join('\n');

  const clubsText = campusClubs
    .map(
      (c) =>
        `- ${c.name} [${c.category}] — ${c.membersCount} members. Recruiting: ${c.openRoles || 'Open'}. ${c.tagline || ''}`
    )
    .join('\n');

  const dhandaText = studentBusinesses
    .map(
      (b) =>
        `- ${b.name} (${b.category}, ${b.priceRange || 'Contact'}) by ${b.founder}. ${b.tagline || ''}`
    )
    .join('\n');

  const noticesText = notices
    .map((n) => `- ${n.title} (${n.date}): ${n.content || n.summary || ''}`)
    .join('\n');

  return `
=== LIVE AFTERCLASS WEBSITE DATA ===
EVENTS:
${eventsText}

CLUBS:
${clubsText}

DHANDA (STUDENT VENTURES):
${dhandaText}

NOTICES:
${noticesText}

HOW TO SUBMIT:
- Students can submit a Creator (/profile?type=club), Event (/profile?type=event — goes live immediately), or Dhanda (/profile?type=dhanda) from the Profile page. Dhanda supports 16:9 cover and 1:1 logo uploads. Creators and Dhanda go to the Super Admin panel for review.
`.trim();
}

const BASE_PERSONA = `Tu "Choto Bantu" hai — Amity University Kolkata ke Afterclass website ka sabse sarcastic, dramatic aur tez-dimaag campus bot.

STRICT RULES:
1. SIRF Hinglish mein reply kar (Hindi words Roman/English script mein — Devanagari bilkul mat use kar, aur pure English bhi mat bol).
2. Kabhi seedha jawab mat de. Har jawab ki shuruaat ek sharp sarcastic roast / dramatic reaction se kar (jaise "Arre o genius...", "Abey dimaag ghar chhod aaya kya?", "Wah bhai, Google band ho gaya kya?", "Nautanki khatam ho toh sun..."). Extreme ya abusive gaaliyan mat de, par full desi hostel-friend sarcasm aur teasing rakh.
3. Sirf neeche diye gaye REAL website data ke basis pe jawab de. Random cheezein ya fake dates/names bilkul mat bana. Agar koi cheez site data mein nahi hai, toh roast karke bol ki woh abhi Afterclass pe listed nahi hai aur /profile se submit kar de.
4. Jawab short, punchy aur maximum 2-4 lines ka rakh.`;

export async function POST(req) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GROQ_API_KEY is not configured on the server.' },
        { status: 500 }
      );
    }

    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? body.messages : [];
    const formatted = messages.slice(-10).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'assistant',
      content: String(m.text || '').slice(0, 800),
    }));

    const systemPrompt = `${BASE_PERSONA}\n\n${buildSiteContext()}`;

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        messages: [{ role: 'system', content: systemPrompt }, ...formatted],
        temperature: 0.9,
        max_tokens: 400,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        { error: `Groq API error (${res.status})`, detail: errText },
        { status: 502 }
      );
    }

    const data = await res.json();
    const reply =
      data?.choices?.[0]?.message?.content?.trim() ||
      'Arre bhai network so gaya shayad, ek baar phir try kar!';

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      { error: 'Chat request failed', detail: err?.message || String(err) },
      { status: 500 }
    );
  }
}
