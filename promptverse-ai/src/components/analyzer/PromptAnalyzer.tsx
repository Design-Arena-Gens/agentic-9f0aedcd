"use client";

import { useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "react-hot-toast";

type AnalyzerResponse = {
  overallScore: number;
  clarityScore: number;
  structureScore: number;
  specificityScore: number;
  summary: string;
  suggestions: string[];
  followUps: string[];
};

const getScoreColor = (score: number) => {
  if (score >= 85) return "text-emerald-300";
  if (score >= 60) return "text-blue-300";
  return "text-amber-300";
};

export const PromptAnalyzer = () => {
  const [promptText, setPromptText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzerResponse | null>(null);

  const handleAnalyze = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!promptText.trim()) {
      toast.error("Enter a prompt to analyze");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: promptText }),
      });

      if (!response.ok) {
        throw new Error(`Analyzer failed with status ${response.status}`);
      }

      const data = (await response.json()) as AnalyzerResponse;
      setResult(data);
    } catch (error) {
      console.error(error);
      toast.error("Unable to analyze prompt. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAnalyze}
        className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg"
      >
        <label className="mb-3 block text-sm font-medium uppercase tracking-wider text-white/60">
          Paste any AI prompt to see how to improve it
        </label>
        <textarea
          value={promptText}
          onChange={(event) => setPromptText(event.target.value)}
          rows={8}
          placeholder="Paste your prompt here…"
          className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        />

        <div className="mt-4 flex items-center justify-between gap-4 text-sm text-white/60">
          <p>No data stored. Results optimized for GPT-4, Claude, Gemini, and more.</p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-gradient-to-r from-emerald-500/30 via-teal-500/30 to-blue-500/30 px-5 py-2.5 font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:shadow-emerald-500/40 disabled:opacity-40"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Scoring…
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                Analyze prompt
              </>
            )}
          </button>
        </div>
      </form>

      {result && (
        <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">
                Overall score
              </p>
              <p
                className={`mt-2 text-4xl font-semibold ${getScoreColor(result.overallScore)}`}
              >
                {result.overallScore}/100
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">
                Clarity
              </p>
              <p
                className={`mt-2 text-2xl font-semibold ${getScoreColor(result.clarityScore)}`}
              >
                {result.clarityScore}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">
                Structure
              </p>
              <p
                className={`mt-2 text-2xl font-semibold ${getScoreColor(result.structureScore)}`}
              >
                {result.structureScore}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">
                Specificity
              </p>
              <p
                className={`mt-2 text-2xl font-semibold ${getScoreColor(result.specificityScore)}`}
              >
                {result.specificityScore}
              </p>
            </div>
          </div>

          <p className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/80">
            {result.summary}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Suggested improvements
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-white/70">
                {result.suggestions.map((suggestion) => (
                  <li key={suggestion}>{suggestion}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Follow-up prompts
              </p>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                {result.followUps.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/5 p-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
