"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Compass,
  Grid,
  Heart,
  Layers,
  Menu,
  Settings2,
  Sparkles,
  Star,
} from "lucide-react";
import { useState } from "react";
import { INDUSTRY_NAMES } from "@/data/promptLibrary";

const navItems = [
  {
    href: "/",
    label: "Prompt Library",
    icon: Grid,
  },
  {
    href: "/builder",
    label: "Prompt Builder",
    icon: Sparkles,
  },
  {
    href: "/analyzer",
    label: "Prompt Analyzer",
    icon: Settings2,
  },
  {
    href: "/favorites",
    label: "Favorites & Collections",
    icon: Heart,
  },
  {
    href: "/pricing",
    label: "Plans & Pricing",
    icon: Star,
  },
];

const tonePalette = [
  "from-blue-500/20 via-indigo-500/20 to-purple-500/20",
  "from-cyan-500/20 via-sky-500/20 to-blue-500/20",
  "from-violet-500/20 via-purple-500/20 to-fuchsia-500/20",
  "from-emerald-500/20 via-teal-500/20 to-cyan-500/20",
];

const industryIcon = (name: string) => {
  switch (name) {
    case "Education":
      return "📚";
    case "Marketing":
      return "📈";
    case "Finance":
      return "💹";
    case "Healthcare":
      return "🩺";
    case "Software":
      return "💻";
    case "Legal":
      return "⚖️";
    case "Real Estate":
      return "🏡";
    case "Human Resources":
      return "🤝";
    case "Sales":
      return "🛠️";
    case "Creative":
      return "🎨";
    case "Writing":
      return "✍️";
    default:
      return "✨";
  }
};

export const Sidebar = () => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex h-full flex-col border-r border-white/5 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-72"
      }`}
    >
      <button
        type="button"
        className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
        onClick={() => setIsCollapsed((prev) => !prev)}
      >
        <Menu className="h-4 w-4" />
      </button>

      <Link
        href="/"
        className="flex items-center gap-2 px-6 pt-10 text-white"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-purple-500 text-xl font-semibold shadow-lg shadow-blue-500/20">
          <Bot className="h-5 w-5" />
        </div>
        {!isCollapsed && (
          <div>
            <p className="text-lg font-semibold">PromptVerse AI</p>
            <p className="text-sm text-white/60">
              Find Your Perfect Prompt — for Anything.
            </p>
          </div>
        )}
      </Link>

      <nav className="mt-10 flex flex-1 flex-col gap-2 px-4">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                isActive
                  ? "bg-white/10 text-white shadow-lg shadow-blue-500/20"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {!isCollapsed && (
                <span className="flex-1 truncate">{label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {!isCollapsed && (
        <div className="mt-auto space-y-4 px-6 pb-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-white/80">
              <Layers className="h-4 w-4" />
              <p className="text-xs uppercase tracking-widest text-white/60">
                Industries
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {INDUSTRY_NAMES.map((industry, index) => (
                <Link
                  key={industry}
                  href={`/?industry=${encodeURIComponent(industry)}`}
                  className={`group flex items-center gap-2 rounded-xl border border-white/5 bg-gradient-to-tr p-3 text-xs font-medium text-white/70 transition-all hover:text-white ${tonePalette[index % tonePalette.length]}`}
                >
                  <span className="text-lg leading-none">
                    {industryIcon(industry)}
                  </span>
                  <span>{industry}</span>
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/pricing"
            className="group flex items-center justify-between rounded-2xl border border-purple-600/20 bg-gradient-to-tr from-purple-600/30 via-indigo-600/30 to-blue-600/30 p-4 text-white shadow-lg shadow-purple-500/10 transition hover:-translate-y-1"
          >
            <div>
              <p className="text-sm font-semibold">Upgrade to Pro</p>
              <p className="text-xs text-white/70">
                Unlock unlimited prompts, exports, and team workspaces.
              </p>
            </div>
            <Compass className="h-5 w-5" />
          </Link>
        </div>
      )}
    </aside>
  );
};
