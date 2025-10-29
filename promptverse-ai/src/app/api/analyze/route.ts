import { NextResponse } from "next/server";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

type AnalyzerRequestBody = {
  prompt: string;
};

const fallbackAnalysis = (prompt: string) => {
  const lengthScore = Math.min(100, Math.max(40, prompt.length));
  const clarityScore = prompt.includes("?") ? 75 : 60;
  const hasStructure = /[\d\)\-•]/.test(prompt) ? 80 : 55;
  const specificity = /specific|exact|metric|deadline|persona/i.test(prompt)
    ? 82
    : 58;

  return {
    overallScore: Math.round((lengthScore + clarityScore + hasStructure + specificity) / 4),
    clarityScore,
    structureScore: hasStructure,
    specificityScore: specificity,
    summary:
      "Provide explicit audience details, desired output format, and success metrics so the model knows what great looks like.",
    suggestions: [
      "Add context about the audience or stakeholders benefiting from the output.",
      "Specify format expectations (bullet list, table, script) and length limits.",
      "Include a frame for the tone, examples to mirror, or brand guardrails.",
    ],
    followUps: [
      "What assumptions should the AI ask me to clarify before generating?",
      "How can I iterate this prompt to target a different channel or persona?",
      "Generate a checklist to evaluate whether the AI's response meets my goal.",
    ],
  };
};

export async function POST(request: Request) {
  const body = (await request.json()) as AnalyzerRequestBody;
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!body?.prompt) {
    return NextResponse.json(
      { error: "Prompt is required" },
      { status: 400 },
    );
  }

  if (!apiKey) {
    return NextResponse.json(fallbackAnalysis(body.prompt));
  }

  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://promptverse.ai",
      "X-Title": "PromptVerse Analyzer",
    };

    const systemPrompt = [
      "You are PromptVerse AI's prompt analyst.",
      "Score prompts for overall quality, clarity, structure, and specificity from 0-100.",
      "Return a JSON object with keys: overallScore, clarityScore, structureScore, specificityScore, summary, suggestions (array), followUps (array).",
      "Provide actionable, concise suggestions.",
    ].join(" ");

    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Analyze this prompt:\n${body.prompt}` },
        ],
        max_tokens: 600,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      console.error("Analyzer OpenRouter error:", await response.text());
      return NextResponse.json(fallbackAnalysis(body.prompt));
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return NextResponse.json(fallbackAnalysis(body.prompt));
    }

    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Analyzer error:", error);
    return NextResponse.json(fallbackAnalysis(body.prompt));
  }
}
