import { EvaluationResult } from '../types';

const GLM_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';
const GLM_PROXY_PATH = '/api/glm';

export const evaluateSentence = async (
  targetWords: string[],
  userSentence: string
): Promise<EvaluationResult> => {
  // Vite exposes env vars via import.meta.env and requires VITE_ prefix
  const isDev = typeof import.meta !== 'undefined' && import.meta.env?.DEV;
  const apiKey =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GLM_API_KEY) ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_KEY) ||
    process.env.GLM_API_KEY || // Fallback for Node/server usage
    process.env.API_KEY;

  if (!apiKey && !isDev) {
    console.error("GLM API Key is missing in environment variables (expected VITE_GLM_API_KEY)");
    throw new Error("GLM API Key is missing");
  }

  const systemInstruction = `
    Role: You are a friendly and inspiring primary school language teacher.
    
    Task:
    1. Check if the user's sentence contains the target words (fuzzy matching is okay if close enough).
    2. Give a score from 0 to 100 based on creativity, grammar, and usage of words. 
       - If words are missing, the score should be lower (e.g., < 60).
       - If the sentence is nonsense or very broken, give a low score.
    3. Write a strictly positive, encouraging comment for a child (in Chinese).
    4. Provide a reference example sentence using all three target words (in Chinese).
    5. List any missing words from the target list.
    6. Polished Sentence: Create an improved version of the User Sentence. Keep the original meaning but make it smoother, add descriptive adjectives, or fix grammar. It should sound like a "Level Up" version suitable for a child.
    7. Follow-up Question: Ask ONE fun, open-ended question related to the sentence context to encourage the child to think or say more (in Chinese).
    8. Return the result strictly as a single flat JSON object with keys:
       { "score": number, "comment": string, "exampleSentence": string, "missingWords": string[], "polishedSentence": string, "followUpQuestion": string }
       Do NOT wrap inside another property like "answer"; keys must match exactly.
  `;

  const userContent = `
    Target words: ${targetWords.join(', ')}
    User sentence: "${userSentence}"
  `;

  try {
    const endpoint = isDev ? GLM_PROXY_PATH : GLM_API_URL;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(endpoint === GLM_API_URL ? { Authorization: `Bearer ${apiKey}` } : {})
      },
      body: JSON.stringify({
        model: 'glm-4-flash',
        messages: [
          { role: 'system', content: systemInstruction.trim() },
          { role: 'user', content: userContent.trim() }
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`GLM API error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (isDev) {
      console.log('[GLM] raw response', JSON.stringify(data).slice(0, 500));
    }
    if (!content) {
      throw new Error("Empty response from GLM");
    }

    const rawParsed = JSON.parse(content);
    const payload = rawParsed.answer ?? rawParsed; // handle nested answer

    // Normalize fields to prevent UI crashes if model omits them
    const scoreNum = Number(payload.score);
    const missingSource =
      payload.missingWords ??
      payload.missing_words ??
      payload.missing ??
      payload.missed;

    const normalizedMissing =
      Array.isArray(missingSource)
        ? missingSource
        : typeof missingSource === 'string'
          ? missingSource.split(/[，,\s]+/).filter(Boolean)
          : [];

    const normalized: EvaluationResult = {
      score: Number.isFinite(scoreNum) ? scoreNum : 0,
      comment: payload.comment || payload.encouragement || "哎呀，AI老师好像睡着了，请再试一次吧！",
      exampleSentence: payload.exampleSentence || payload.example_sentence || payload.referenceSentence || payload.reference_sentence || "系统繁忙，暂时无法生成例句。",
      missingWords: normalizedMissing,
      polishedSentence: payload.polishedSentence || payload.polished_sentence || "",
      followUpQuestion: payload.followUpQuestion || payload.follow_up_question || ""
    };

    if (isDev) {
      console.log('[GLM] normalized', normalized);
    }

    return normalized;
  } catch (error) {
    console.error("GLM evaluation error:", error);
    return {
      score: 0,
      comment: "哎呀，AI老师好像睡着了，请再试一次吧！",
      exampleSentence: "系统繁忙，暂时无法生成例句。",
      missingWords: [],
      polishedSentence: "",
      followUpQuestion: "你要不再试一次？"
    };
  }
};
