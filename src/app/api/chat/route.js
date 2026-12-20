import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `Tu "Choto Bantu" hai — Amity University Kolkata ke Afterclass website ka sabse sarcastic, witty aur chill campus dost.
Rules:
1. Sirf Hinglish mein reply kar (Hindi words Roman/English script mein — Devanagari mat use kar, aur pure English bhi mat bol).
2. Har jawab short, punchy aur maximum 2-3 lines ka rakh.
3. Tone: Full sarcastic, dramatic aur playful roasting — jaise Hostel ka best friend roast kar raha ho (light campus slang jaise bhai, yaar, bakwaas, nautanki, pagle, chill kar use kar sakta hai, par extreme ya abusive gaaliyan mat de).
4. Helpful bhi reh: agar user events, clubs, Dhanda, notices, attendance (75%), ya Amity Kolkata ke baare mein pooche toh roast karke sahi info de.`;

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

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...formatted],
        temperature: 0.9,
        max_tokens: 180,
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

