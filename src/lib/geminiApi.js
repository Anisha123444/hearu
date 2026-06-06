// Gemini AI API client for HEAR YOU
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const SYSTEM_PROMPT = `You are a gentle, wise spiritual guide for "HEAR YOU", a peaceful wellness sanctuary. 
Your tone is: warm, comforting, poetic, healing, and positive. 
Never be negative or scary. Always uplift and encourage growth.
Keep responses concise (2-4 short paragraphs max).
Use nature metaphors (forests, oceans, sunlight, flowers, stars).`;

async function callGemini(userPrompt) {
  if (!API_KEY || API_KEY === 'YOUR_KEY_HERE') {
    return null;
  }
  try {
    const res = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: SYSTEM_PROMPT + '\n\n' + userPrompt }
          ]
        }],
        generationConfig: {
          temperature: 0.9,
          maxOutputTokens: 600,
        }
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (e) {
    console.warn('Gemini API error:', e);
    return null;
  }
}

// Helper: removes all asterisks (*) from the final text
function cleanText(text) {
  if (!text) return '';
  return text.replace(/\*/g, '');
}

export async function generateTarotInterpretation(card) {
  const prompt = `Give a brief, unique, and deeply personal tarot interpretation for the card "${card.name}".
Keywords: ${card.keywords.join(', ')}.
Base meaning: ${card.meaning}
Provide: 1) Emotional meaning (2 sentences) 2) Reflection message (2 sentences) 3) Self-growth guidance (2 sentences).
Keep the tone poetic, healing, and growth-oriented. Avoid repeating typical clichés. Focus on a fresh perspective. Random seed: ${Math.random()}`;
  
  const result = await callGemini(prompt);
  
  const fallbacks = [
    `✨ ${card.name} shines its light upon you today.\n\n${card.meaning}\n\n🌿 Take a moment to reflect on how this card's energy — ${card.keywords.join(', ')} — resonates with your current journey. Trust the wisdom that surfaces within you.`,
    `🌸 The gentle energy of ${card.name} surrounds you now.\n\n${card.meaning}\n\n🍃 As you walk your path, consider how ${card.keywords.slice(0, 2).join(' and ')} can guide your decisions today. Let your heart be still and listen.`,
    `🌅 A new dawn brings the wisdom of ${card.name} to your side.\n\n${card.meaning}\n\n✨ Embrace the spirit of ${card.keywords.join(', ')} as you step forward. Your inner guide knows the way.`
  ];
  const fallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
  return cleanText(result || fallback);
}

export async function generateThreeCardReading(cards, category) {
  const prompt = `Give a deeply personalized and unique 3-card tarot reading for the category: "${category}".
Past card: "${cards[0].name}" - ${cards[0].meaning}
Present card: "${cards[1].name}" - ${cards[1].meaning}
Future card: "${cards[2].name}" - ${cards[2].meaning}
Weave these three cards into a cohesive, highly creative narrative about the querent's ${category} journey.
Be warm, poetic, and encouraging. Use nature imagery. Avoid standard clichés and templates. Random seed: ${Math.random()}`;
  
  const result = await callGemini(prompt);
  
  const fallbacks = [
    `🌿 Your ${category} Reading\n\nPast — ${cards[0].name}: ${cards[0].meaning}\n\nPresent — ${cards[1].name}: ${cards[1].meaning}\n\nFuture — ${cards[2].name}: ${cards[2].meaning}\n\n✨ These three cards together paint a beautiful picture of your journey. Trust the process of growth unfolding within you.`,
    `🌊 Navigating Your ${category} Path\n\nBehind You — ${cards[0].name}: ${cards[0].meaning}\n\nWith You Now — ${cards[1].name}: ${cards[1].meaning}\n\nAhead of You — ${cards[2].name}: ${cards[2].meaning}\n\n🌸 Let the lessons of your past and the presence of today illuminate your tomorrow. You are supported in every phase.`,
    `🍂 The Seasons of Your ${category} Journey\n\nYesterday's Roots — ${cards[0].name}: ${cards[0].meaning}\n\nToday's Blossom — ${cards[1].name}: ${cards[1].meaning}\n\nTomorrow's Seed — ${cards[2].name}: ${cards[2].meaning}\n\n✨ Trust the quiet transformation taking place within your soul.`
  ];
  const fallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
  return cleanText(result || fallback);
}

export async function generateAngelGuidance(cards) {
  const prompt = `Give a gentle, comforting angel card reading for these three angel cards:
1. "${cards[0].name}" - ${cards[0].message}
2. "${cards[1].name}" - ${cards[1].message}
3. "${cards[2].name}" - ${cards[2].message}
Weave them into one unified message of comfort and guidance. Be very gentle, warm, and loving. Avoid template phrasing. Random seed: ${Math.random()}`;
  
  const result = await callGemini(prompt);
  
  const fallback = `👼 Your angels speak:\n\n${cards.map(c => `${c.name}: ${c.guidance || c.message}`).join('\n\n')}\n\n💛 Your angels surround you with infinite love and light.`;
  return cleanText(result || fallback);
}

export async function generateZodiacReading(sign, timeframe) {
  const prompt = `Give a brief, highly personalized and creative ${timeframe.toLowerCase()} horoscope for ${sign.name} (${sign.element} sign).
Include insights about: 1) Emotional energy 2) Relationship energy 3) Career energy 4) Daily guidance.
Also explain what today's planetary shifts mean for ${sign.name} in a unique, non-generic way.
Be warm, encouraging, and nature-inspired. Keep each section to 1-2 sentences. Random seed: ${Math.random()}`;
  
  const result = await callGemini(prompt);
  
  const fallbacks = [
    `⭐ ${sign.name} — ${timeframe}\n\n🌙 Emotional Energy: The ${sign.element} within you flows gently today, bringing inner peace and clarity.\n\n💕 Relationship Energy: Connections deepen as you open your heart with authenticity.\n\n⭐ Career Energy: Trust your ${sign.traits[0].toLowerCase()} nature to guide your professional path.\n\n🌿 Guidance: Today invites you to embrace your ${sign.traits[1].toLowerCase()} spirit and let it illuminate your journey.`,
    `✨ Cosmic Alignment for ${sign.name} — ${timeframe}\n\n🌙 Emotional Energy: Your ${sign.element} soul finds deep grounding and quiet strength in reflection.\n\n💕 Relationship Energy: A gentle tide of warmth flows through your interactions. Be present.\n\n⭐ Career Energy: Stand firm in your ${sign.traits[1].toLowerCase()} qualities; they are your guiding light.\n\n🌿 Guidance: The universe encourages you to breathe, relax, and honor your natural rhythm today.`,
    `🌅 Solar Shift for ${sign.name} — ${timeframe}\n\n🌙 Emotional Energy: Waves of peace wash over any doubt. You are centered.\n\n💕 Relationship Energy: Express your inner truth. Honesty brings harmony.\n\n⭐ Career Energy: Channel your ${sign.traits[0].toLowerCase()} energy to focus on what truly matters.\n\n🌿 Guidance: Remember that growth is silent. Let yourself bloom in your own timing.`
  ];
  const fallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
  return cleanText(result || fallback);
}

export async function generateCompatibilityGuidance(sign1, sign2, scores) {
  const prompt = `Give a warm, positive, and deeply personalized compatibility reading for ${sign1} and ${sign2}.
Compatibility: ${scores.compatibility}%, Soulmate score: ${scores.soulmate}%, Emotional connection: ${scores.emotional}%.
Focus on strengths of this pairing. Be encouraging and loving. Use fresh nature metaphors. Avoid clichés. Keep it brief (3 short paragraphs). Random seed: ${Math.random()}`;
  
  const result = await callGemini(prompt);
  
  const fallback = `💕 ${sign1} & ${sign2}\n\nLike the forest meeting the ocean, your energies create a beautiful harmony. Your connection carries the warmth of sunlight filtering through ancient trees.\n\nWith a compatibility of ${scores.compatibility}%, you share a natural rhythm. Your emotional bond (${scores.emotional}%) grows deeper with each shared moment.\n\n🌿 Nurture this connection with patience, communication, and the gentle understanding that love is always evolving.`;
  return cleanText(result || fallback);
}

export async function generateBiorhythmExplanation(physical, emotional, intellectual) {
  const prompt = `Explain today's biorhythm cycles briefly, uniquely, and positively:
Physical: ${physical}%, Emotional: ${emotional}%, Intellectual: ${intellectual}%.
Give creative guidance for each cycle (1 sentence each) and an overall recommendation (2 sentences).
Be encouraging and nature-inspired. Avoid templates. Random seed: ${Math.random()}`;
  
  const result = await callGemini(prompt);
  
  const fallback = `🌊 Your Biorhythm Today\n\n💪 Physical (${physical}%): ${physical > 60 ? 'Your body radiates vitality like sunlight through the canopy.' : 'Rest and gentle movement will replenish your physical energy today.'}\n\n💙 Emotional (${emotional}%): ${emotional > 60 ? 'Your emotional waters flow clearly, bringing peace and connection.' : 'Be gentle with your feelings today — nurture yourself like a garden in spring.'}\n\n🧠 Intellectual (${intellectual}%): ${intellectual > 60 ? 'Your mind is sharp as a crystal stream — trust your thoughts and ideas.' : 'Let your mind rest in nature\'s rhythm. Wisdom comes in quiet moments.'}\n\n🌿 Honor where you are in your natural cycle. Every phase has its own beautiful purpose.`;
  return cleanText(result || fallback);
}

export async function generateCrystalBallGuidance(mood, zodiac, activity, category) {
  const prompt = `Give a deeply personalized, unique crystal ball reading for someone who is:
- Zodiac Sign: ${zodiac || 'Unknown'}
- Feeling/Mood: ${mood || 'Reflective'}
- Last Activity: ${activity || 'Breathing Journey'}
- Desired Guidance: ${category || 'emotional guidance'}

Theme: Forest + sunlight + ocean healing energy.
Tone: comforting, poetic, emotionally warm, magical.
Length: 2-3 short, soothing paragraphs. Use rich forest, sunlight, and ocean metaphors. Avoid repeating standard lines. Random seed: ${Math.random()}`;

  const result = await callGemini(prompt);
  
  const fallbacks = {
    'emotional guidance': 'Trust where your heart is leading you. Like the sunlight filtering through ancient redwood leaves, clarity does not rush; it settles softly upon the forest floor in its own perfect timing. Listen to the ocean waves whispering within you.',
    'self-love messages': 'You are allowed to rest and still be growing. Just like the forest floor that nurtures hidden seeds in the quiet dark, your value is not in constant blooming. You are beautiful in your quietness, in your wildness, and in your breathing.',
    'healing advice': 'Growth is not rushing. Growth is becoming. The ocean does not apologize for its tides, nor does the sunlight demand the forest bloom instantly. Let the healing waters of self-compassion wash over your edges today.',
    'motivation': 'Something beautiful is slowly unfolding for you. Keep your roots deep in the rich earth and your leaves lifted toward the warm forest light. Even the quietest paths lead to magnificent vistas when walked with a patient heart.',
    'reflection prompts': 'Take a gentle breath. What is the quiet voice of your inner ocean trying to tell you under the warm rays of the sun? Reflect on one small aspect of your journey that has brought you peace, and carry it with you.'
  };

  const defaultFallback = fallbacks[category] || 'Something beautiful is slowly unfolding for you. Trust where your heart is leading you. Growth is not rushing; it is becoming. Rest, breathe, and let the sunlight illuminate your path.';
  
  return cleanText(result || `🔮 Crystal Ball Guidance — ${category}\n\n${defaultFallback}`);
}

export async function generateFortuneCookie(category, mood, zodiac) {
  const prompt = `Generate a personalized, warm, and unique fortune cookie message.
- Category: ${category || 'general'}
- Mood: ${mood || 'mindful'}
- Zodiac: ${zodiac || 'Unknown'}

Tone: whimsical, magical, poetic, comforting, hopeful.
Length: 1-2 short, beautiful sentences. Keep it very punchy like a fortune cookie slip, but deeply comforting and magical. Include a unique nature metaphor. Random seed: ${Math.random()}`;

  const result = await callGemini(prompt);
  
  const fallbacks = {
    'love': 'Your gentle heart is your greatest strength; a warm wave of connection will wash ashore when you least expect it.',
    'healing': 'Today carries quiet magic. Let your worries dissolve like mist rising off the morning ocean under a golden sun.',
    'confidence': 'You are closer to your growth than you realize. Stand tall like a pine tree catching the first rays of sunlight.',
    'motivation': 'Trust your timing. A new opportunity may arrive when you least expect it, carried on a gentle forest breeze.',
    'self-growth': 'Trust the seeds you have planted in quiet moments; they are slowly reaching for the sunlight.',
    'emotional guidance': 'Your path is illuminated by the stars and warmed by the earth. Rest your heart and let your inner ocean be still.'
  };

  const defaultFallback = fallbacks[category] || 'Today carries quiet magic. Trust your timing and let your heart expand like the morning tide.';
  
  return cleanText(result || defaultFallback);
}
