import { Shell } from "@/components/layout/Shell";
import { PageHeader } from "@/components/layout/PageHeader";
import { PromptAnalyzer } from "@/components/analyzer/PromptAnalyzer";

export default function AnalyzerPage() {
  return (
    <Shell>
      <PageHeader
        title="Prompt Analyzer"
        description="Paste any prompt to score clarity, structure, and specificity. Get instant improvement tips and follow-up prompts tuned for GPT-4, Claude, Gemini, and more."
      />
      <PromptAnalyzer />
    </Shell>
  );
}
