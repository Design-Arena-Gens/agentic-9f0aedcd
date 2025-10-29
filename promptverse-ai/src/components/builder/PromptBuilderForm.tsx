"use client";

import { useMemo, useState } from "react";
import { INDUSTRIES } from "@/data/promptLibrary";
import { PromptModel, PromptTone } from "@/types/prompt";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "react-hot-toast";

type BuilderResponse = {
  prompts: string[];
  inspiration: string[];
};

const defaultTone: PromptTone = "Professional";
const defaultModel: PromptModel = "openai/gpt-4o-mini";

const toneOptions: PromptTone[] = [
  "Professional",
  "Conversational",
  "Analytical",
  "Inspirational",
  "Persuasive",
  "Concise",
];

const modelOptions: PromptModel[] = [
  "openai/gpt-4o-mini",
  "openai/o3-mini",
  "anthropic/claude-3.5-sonnet",
  "google/gemini-pro",
  "meta/llama-3.1-70b",
  "mistral/mistral-large",
  "minimax/minimax-01",
];

export const PromptBuilderForm = () => {
  const [industry, setIndustry] = useState(INDUSTRIES[0]?.name ?? "");
  const [role, setRole] = useState(INDUSTRIES[0]?.roles[0] ?? "");
  const [goal, setGoal] = useState(
    INDUSTRIES[0]?.categories[0]?.goals[0] ?? "",
  );
  const [tone, setTone] = useState<PromptTone>(defaultTone);
  const [model, setModel] = useState<PromptModel>(defaultModel);
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<BuilderResponse | null>(null);

  const industryBlueprint = useMemo(
    () => INDUSTRIES.find((item) => item.name === industry) ?? INDUSTRIES[0],
    [industry],
  );

  const goals = useMemo(() => {
    if (!industryBlueprint) return [];
    const items = new Set<string>();
    industryBlueprint.categories.forEach((category) =>
      category.goals.forEach((item) => items.add(item)),
    );
    return Array.from(items);
  }, [industryBlueprint]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/build-prompts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          industry,
          role,
          goal,
          tone,
          model,
          context,
        }),
      });

      if (!res.ok) {
        throw new Error(`Builder failed with status ${res.status}`);
      }

      const data = (await res.json()) as BuilderResponse;
      setResponse(data);
    } catch (error) {
      console.error(error);
      toast.error("Unable to generate prompts. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast.success("Prompt copied");
    } catch (error) {
      console.error(error);
      toast.error("Copy failed");
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">
              Industry
            </label>
            <select
              value={industry}
              onChange={(event) => {
                const value = event.target.value;
                setIndustry(value);
                const nextIndustry =
                  INDUSTRIES.find((item) => item.name === value) ??
                  INDUSTRIES[0];
                setRole(nextIndustry.roles[0]);
                setGoal(nextIndustry.categories[0]?.goals[0] ?? "");
              }}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            >
              {INDUSTRIES.map((item) => (
                <option key={item.name}>{item.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Role</label>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            >
              {industryBlueprint?.roles.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Goal</label>
            <select
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            >
              {goals.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">Tone</label>
            <select
              value={tone}
              onChange={(event) => setTone(event.target.value as PromptTone)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            >
              {toneOptions.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70">
              Preferred Model
            </label>
            <select
              value={model}
              onChange={(event) => setModel(event.target.value as PromptModel)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            >
              {modelOptions.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-white/70">
              Optional context
            </label>
            <textarea
              value={context}
              onChange={(event) => setContext(event.target.value)}
              rows={4}
              placeholder="Add audience details, constraints, or reference material…"
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="text-sm text-white/50">
            Generates 3–5 optimized prompts tuned to your goal, tone, and AI
            model. No data stored.
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-gradient-to-r from-purple-500/30 via-indigo-500/30 to-blue-500/30 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-0.5 hover:shadow-purple-500/40 disabled:opacity-40"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate prompts
              </>
            )}
          </button>
        </div>
      </form>

      {response && (
        <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold">Your optimized prompts</h3>
          <div className="space-y-4">
            {response.prompts.map((prompt, index) => (
              <div
                key={prompt}
                className="rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-relaxed text-white/80"
              >
                <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-white/50">
                  <span>Prompt {index + 1}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(prompt)}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/60 transition hover:bg-white/10 hover:text-white"
                  >
                    Copy
                  </button>
                </div>
                {prompt}
              </div>
            ))}
          </div>

          {response.inspiration.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
              <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Bonus improvement tips
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/70">
                {response.inspiration.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
