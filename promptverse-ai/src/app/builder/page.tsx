import { Shell } from "@/components/layout/Shell";
import { PageHeader } from "@/components/layout/PageHeader";
import { PromptBuilderForm } from "@/components/builder/PromptBuilderForm";
import Link from "next/link";

export default function PromptBuilderPage() {
  return (
    <Shell>
      <PageHeader
        title="AI Prompt Builder"
        description="Generate optimized prompts tailored to your industry, role, tone, and target model. No data stored. Perfect for jump-starting any AI workflow."
        actions={
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500/20"
          >
            Upgrade for unlimited AI runs
          </Link>
        }
      />
      <PromptBuilderForm />
    </Shell>
  );
}
