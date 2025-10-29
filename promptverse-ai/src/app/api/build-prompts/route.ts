import { NextResponse } from "next/server";
import { INDUSTRIES } from "@/data/promptLibrary";
import { PromptModel, PromptTone } from "@/types/prompt";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

type BuilderRequestBody = {
  industry: string;
  role: string;
  goal: string;
  tone: PromptTone;
  model: PromptModel;
  context?: string;
};

const fallbackGenerator = (payload: BuilderRequestBody) => {
  const industryBlueprint = INDUSTRIES.find(
    (item) => item.name === payload.industry,
  );

  const inspiration = [
    "Layer in constraints like target metrics, audience niche, and desired storytelling format.",
    "Explicitly request follow-up questions so the model can clarify missing details.",
    "Include success criteria so you can evaluate outputs quickly.",
  ];

  const prompts = [
    `You are ${payload.role} in ${payload.industry}. Your goal: ${payload.goal}. Tone: ${payload.tone}. Model: ${payload.model}. Provide a structured response with: Context setup, 3 strategic angles, execution checklist, and 2 follow-up prompts.`,
    `Act as a seasoned ${payload.role}. Craft a prompt to ${payload.goal.toLowerCase()} within ${payload.industry}. Include assumptions, dataset needs, brand guardrails, and how to iterate.`,
    `Design a ${payload.tone.toLowerCase()} AI workflow for ${payload.goal}. Detail sections: insights to gather, instructions for the model, evaluation criteria, and a call-to-action. Role focus: ${payload.role}.`,
  ];

  if (industryBlueprint) {
    prompts.push(
      `You advise ${payload.industry} teams. Build a high-impact prompt to ${payload.goal.toLowerCase()}. Add references from ${industryBlueprint.categories[0]?.name}, highlight compliance or ethical considerations, and propose variations for alternative AI models.`,
    );
  }

  return { prompts, inspiration };
};

export async function POST(request: Request) {
  const body = (await request.json()) as BuilderRequestBody;
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!body?.industry || !body?.role || !body?.goal) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  if (!apiKey) {
    return NextResponse.json(fallbackGenerator(body));
  }

  try {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://promptverse.ai",
      "X-Title": "PromptVerse AI Builder",
    };

    const systemPrompt = [
      "You are PromptVerse AI, an expert prompt engineer.",
      "You build high-performing prompts tailored to the user's industry, role, goal, tone, and desired model.",
      "Return a JSON object with keys: prompts (array of strings) and inspiration (array of strings).",
      "Each prompt should provide structured instructions, contextual setup, variables the user should define, and a follow-up question.",
      "Keep prompts under 120 words. Use bullet lists where helpful.",
    ].join(" ");

    const userPrompt = `
Industry: ${body.industry}
Role: ${body.role}
Goal: ${body.goal}
Tone: ${body.tone}
Preferred model: ${body.model}
Additional context: ${body.context ?? "None provided"}
`;

    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: body.model ?? "openai/gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        max_tokens: 900,
        temperature: 0.6,
      }),
    });

    if (!response.ok) {
      console.error("OpenRouter error:", await response.text());
      return NextResponse.json(fallbackGenerator(body));
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(fallbackGenerator(body));
    }

    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Builder error:", error);
    return NextResponse.json(fallbackGenerator(body));
  }
}
