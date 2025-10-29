import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/layout/Shell";
import { PageHeader } from "@/components/layout/PageHeader";

const decodePayload = (token: string) => {
  try {
    const normalized = token.replace(/-/g, "+").replace(/_/g, "/");
    const padded =
      normalized + "===".slice((normalized.length + 3) % 4);
    const buffer = Buffer.from(padded, "base64");
    const json = buffer.toString("utf-8");
    return JSON.parse(json) as {
      id: string;
      title: string;
      content: string;
      metadata: {
        industry: string;
        category: string;
        goal: string;
        tone: string;
      };
    };
  } catch (error) {
    console.error("Failed to decode shared prompt", error);
    return null;
  }
};

export default function SharedPromptPage({
  params,
}: {
  params: { token: string };
}) {
  const data = decodePayload(params.token);

  if (!data) {
    notFound();
  }

  return (
    <Shell>
      <PageHeader
        title="Shared Prompt"
        description="A prompt from PromptVerse AI. Copy and remix it for your own work."
        actions={
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Back to library
          </Link>
        }
      />

      <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
        <div>
          <p className="text-xs uppercase tracking-widest text-white/60">
            {data.metadata.industry} • {data.metadata.category}
          </p>
          <h2 className="mt-3 text-2xl font-semibold">{data.title}</h2>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-relaxed text-white/80">
          {data.content}
        </div>
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-widest text-white/60">
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
            Goal: {data.metadata.goal}
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
            Tone: {data.metadata.tone}
          </span>
        </div>
      </div>
    </Shell>
  );
}
