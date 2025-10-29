"use client";

import { motion } from "framer-motion";
import {
  BookmarkCheck,
  BookmarkPlus,
  Copy,
  FileDown,
  FolderPlus,
  Link2,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { useFavorites } from "@/context/FavoritesContext";
import { Prompt } from "@/types/prompt";
import { toast } from "react-hot-toast";

const gradients = [
  "from-blue-500/20 via-indigo-500/20 to-purple-500/20",
  "from-cyan-500/20 via-sky-500/20 to-blue-500/20",
  "from-emerald-500/20 via-teal-500/20 to-lime-500/20",
  "from-fuchsia-500/20 via-purple-500/20 to-blue-500/20",
];

const badgeStyles: Record<string, string> = {
  Starter: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  Advanced: "bg-blue-500/10 text-blue-300 border-blue-500/30",
  Expert: "bg-purple-500/10 text-purple-300 border-purple-500/30",
};

export const PromptCard = ({ prompt, index }: { prompt: Prompt; index: number }) => {
  const {
    favoriteIds,
    toggleFavorite,
    collections,
    createCollection,
    addToCollection,
  } = useFavorites();
  const [isExporting, setIsExporting] = useState(false);

  const isFavorite = favoriteIds.includes(prompt.id);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      toast.success("Prompt copied to clipboard");
    } catch (error) {
      toast.error("Unable to copy prompt");
      console.error(error);
    }
  };

  const toSlug = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

  const handleExportPdf = async () => {
    setIsExporting(true);
    try {
      const { jsPDF } = await import("jspdf");

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      const title = `${prompt.title}`;
      const margin = 48;
      const maxWidth = 515;
      const lineHeight = 18;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text(title, margin, margin);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      doc.text(
        `Industry: ${prompt.industry} • Category: ${prompt.category} • Goal: ${prompt.goal} • Tone: ${prompt.tone}`,
        margin,
        margin + 28,
        { maxWidth },
      );

      doc.text(
        `Models: ${prompt.models.join(", ")} • Difficulty: ${prompt.difficulty}`,
        margin,
        margin + 46,
        { maxWidth },
      );

      const contentLines = doc.splitTextToSize(prompt.content, maxWidth) as string[];
      contentLines.forEach((line: string, idx: number) => {
        doc.text(line, margin, margin + 74 + idx * lineHeight);
      });

      doc.save(`${toSlug(prompt.title)}.pdf`);
      toast.success("Exported prompt to PDF");
    } catch (error) {
      console.error(error);
      toast.error("PDF export failed");
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    try {
      const payload = {
        id: prompt.id,
        title: prompt.title,
        content: prompt.content,
        metadata: {
          industry: prompt.industry,
          category: prompt.category,
          goal: prompt.goal,
          tone: prompt.tone,
        },
      };

      const raw = JSON.stringify(payload);
      const encoded = typeof window !== "undefined"
        ? window.btoa(unescape(encodeURIComponent(raw)))
        : "";
      const urlSafe = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
      const shareUrl = `${window.location.origin}/share/${urlSafe}`;
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Share link copied");
    } catch (error) {
      console.error(error);
      toast.error("Unable to generate share link");
    }
  };

  const handleCollectionAdd = () => {
    let targetId: string | undefined;
    if (collections.length === 0) {
      const name = window.prompt("Name your collection");
      if (!name) {
        return;
      }
      const collection = createCollection(name);
      targetId = collection.id;
    } else {
      const menu = window.prompt(
        `Add to which collection?\n${collections
          .map((collection, idx) => `${idx + 1}. ${collection.name}`)
          .join("\n")}\n\nType the number or enter a new collection name.`,
      );

      if (!menu) {
        return;
      }

      const numericChoice = Number(menu);
      if (!Number.isNaN(numericChoice) && collections[numericChoice - 1]) {
        targetId = collections[numericChoice - 1].id;
      } else {
        const collection = createCollection(menu);
        targetId = collection.id;
      }
    }

    if (targetId) {
      addToCollection(targetId, prompt.id);
      toast.success("Prompt added to collection");
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br p-6 shadow-xl shadow-slate-950/40 backdrop-blur-lg transition hover:border-white/20 hover:shadow-blue-500/20 ${gradients[index % gradients.length]}`}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-white/60">
        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
          {prompt.industry}
        </span>
        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
          {prompt.category}
        </span>
        <span
          className={`rounded-full border px-3 py-1 ${badgeStyles[prompt.difficulty]}`}
        >
          {prompt.difficulty}
        </span>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-semibold text-white">{prompt.title}</h3>
        <p className="text-sm text-white/70">
          Goal: <span className="text-white">{prompt.goal}</span> • Tone:{" "}
          <span className="text-white">{prompt.tone}</span>
        </p>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-relaxed text-white/80">
          {prompt.content}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-white/70">
        {prompt.models.map((model) => (
          <span
            key={model}
            className="rounded-full border border-white/10 bg-white/10 px-3 py-1"
          >
            {model}
          </span>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/50">
        {prompt.tags.slice(0, 8).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/10 px-3 py-1"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2 text-sm">
        <button
          type="button"
          onClick={() => toggleFavorite(prompt.id)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 transition ${
            isFavorite
              ? "border-yellow-400/40 bg-yellow-400/10 text-yellow-200"
              : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
          }`}
        >
          {isFavorite ? (
            <>
              <BookmarkCheck className="h-4 w-4" />
              Saved
            </>
          ) : (
            <>
              <BookmarkPlus className="h-4 w-4" />
              Favorite
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <Copy className="h-4 w-4" />
          Copy
        </button>

        <button
          type="button"
          onClick={handleCollectionAdd}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <FolderPlus className="h-4 w-4" />
          Collections
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <Link2 className="h-4 w-4" />
          Share
        </button>

        <button
          type="button"
          onClick={handleExportPdf}
          disabled={isExporting}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
        >
          <FileDown className="h-4 w-4" />
          {isExporting ? "Exporting..." : "Export PDF"}
        </button>
      </div>

      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/20 blur-3xl md:h-48 md:w-48" />
      <Sparkles className="pointer-events-none absolute right-6 top-6 h-5 w-5 text-white/50 transition group-hover:rotate-12 group-hover:text-white" />
    </motion.article>
  );
};
