"use client";

import { ChangeEvent, useMemo, useState } from "react";
import { Filter, Loader, Search, SlidersHorizontal } from "lucide-react";
import { INDUSTRIES, PROMPT_LIBRARY } from "@/data/promptLibrary";
import { Prompt } from "@/types/prompt";
import { PromptCard } from "@/components/prompts/PromptCard";

const ITEMS_PER_PAGE = 24;

type SortKey = "relevance" | "newest" | "difficulty" | "industry";

const matchSearch = (prompt: Prompt, query: string) => {
  if (!query.trim()) return true;
  const normalized = query.toLowerCase();
  return (
    prompt.title.toLowerCase().includes(normalized) ||
    prompt.content.toLowerCase().includes(normalized) ||
    prompt.tags.some((tag) => tag.toLowerCase().includes(normalized)) ||
    prompt.goal.toLowerCase().includes(normalized) ||
    prompt.role.toLowerCase().includes(normalized)
  );
};

const sortByKey = (prompts: Prompt[], key: SortKey) => {
  switch (key) {
    case "difficulty":
      const difficultyOrder: Record<string, number> = {
        Starter: 1,
        Advanced: 2,
        Expert: 3,
      };
      return [...prompts].sort(
        (a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty],
      );
    case "industry":
      return [...prompts].sort((a, b) =>
        a.industry.localeCompare(b.industry),
      );
    case "newest":
      return [...prompts].sort((a, b) => b.id.localeCompare(a.id));
    case "relevance":
    default:
      return prompts;
  }
};

const toneOptions = [
  "All tones",
  "Professional",
  "Conversational",
  "Analytical",
  "Inspirational",
  "Persuasive",
  "Concise",
];

const difficultyOptions = ["All levels", "Starter", "Advanced", "Expert"];

const modelOptions = [
  "All models",
  "openai/gpt-4o-mini",
  "openai/o3-mini",
  "anthropic/claude-3.5-sonnet",
  "google/gemini-pro",
  "meta/llama-3.1-70b",
  "mistral/mistral-large",
  "minimax/minimax-01",
];

const paginate = (items: Prompt[], page: number, perPage: number) => {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
};

export const PromptLibraryView = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All industries");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [selectedGoal, setSelectedGoal] = useState("All goals");
  const [selectedTone, setSelectedTone] = useState(toneOptions[0]);
  const [selectedModel, setSelectedModel] = useState(modelOptions[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState(
    difficultyOptions[0],
  );
  const [sortKey, setSortKey] = useState<SortKey>("relevance");
  const [page, setPage] = useState(1);

  const industryBlueprint = useMemo(
    () =>
      INDUSTRIES.find(
        (industry) => industry.name === selectedIndustry,
      ) ?? null,
    [selectedIndustry],
  );

  const categoryOptions = useMemo(() => {
    if (!industryBlueprint) return ["All categories"];
    const categories = industryBlueprint.categories.map((item) => item.name);
    return ["All categories", ...categories];
  }, [industryBlueprint]);

  const goalOptions = useMemo(() => {
    if (!industryBlueprint) return ["All goals"];
    if (selectedCategory === "All categories") {
      const uniqueGoals = new Set<string>();
      industryBlueprint.categories.forEach((category) =>
        category.goals.forEach((goal) => uniqueGoals.add(goal)),
      );
      return ["All goals", ...Array.from(uniqueGoals)];
    }
    const category = industryBlueprint.categories.find(
      (item) => item.name === selectedCategory,
    );
    return category ? ["All goals", ...category.goals] : ["All goals"];
  }, [industryBlueprint, selectedCategory]);

  const filteredPrompts = useMemo(() => {
    const data = PROMPT_LIBRARY.filter((prompt) => {
      if (!matchSearch(prompt, searchQuery)) return false;
      if (
        selectedIndustry !== "All industries" &&
        prompt.industry !== selectedIndustry
      ) {
        return false;
      }
      if (
        selectedCategory !== "All categories" &&
        prompt.category !== selectedCategory
      ) {
        return false;
      }
      if (selectedGoal !== "All goals" && prompt.goal !== selectedGoal) {
        return false;
      }
      if (
        selectedTone !== toneOptions[0] &&
        prompt.tone.toLowerCase() !== selectedTone.toLowerCase()
      ) {
        return false;
      }
      if (
        selectedModel !== modelOptions[0] &&
        !prompt.models.includes(selectedModel as Prompt["models"][number])
      ) {
        return false;
      }
      if (
        selectedDifficulty !== difficultyOptions[0] &&
        prompt.difficulty !== selectedDifficulty
      ) {
        return false;
      }
      return true;
    });

    return sortByKey(data, sortKey);
  }, [
    searchQuery,
    selectedIndustry,
    selectedCategory,
    selectedGoal,
    selectedTone,
    selectedModel,
    selectedDifficulty,
    sortKey,
  ]);

  const totalPages = Math.ceil(filteredPrompts.length / ITEMS_PER_PAGE) || 1;
  const currentPage = Math.min(page, totalPages);
  const paginatedPrompts = paginate(
    filteredPrompts,
    currentPage,
    ITEMS_PER_PAGE,
  );

  const handleSelectChange =
    (setter: (value: string) => void) => (event: ChangeEvent<HTMLSelectElement>) => {
      setter(event.target.value);
      setPage(1);
    };

  const clearFilters = () => {
    setSelectedIndustry("All industries");
    setSelectedCategory("All categories");
    setSelectedGoal("All goals");
    setSelectedTone(toneOptions[0]);
    setSelectedModel(modelOptions[0]);
    setSelectedDifficulty(difficultyOptions[0]);
    setSortKey("relevance");
    setPage(1);
  };

  const activeFilters = [
    selectedIndustry !== "All industries" && selectedIndustry,
    selectedCategory !== "All categories" && selectedCategory,
    selectedGoal !== "All goals" && selectedGoal,
    selectedTone !== toneOptions[0] && selectedTone,
    selectedModel !== modelOptions[0] && selectedModel,
    selectedDifficulty !== difficultyOptions[0] && selectedDifficulty,
  ].filter(Boolean) as string[];

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="grid gap-4 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/60">
              <Search className="h-4 w-4" />
              Smart search
            </label>
            <input
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search prompts by task, keyword, channel, or audience…"
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/60">
              <Filter className="h-4 w-4" />
              Industry
            </label>
            <select
              value={selectedIndustry}
              onChange={handleSelectChange(setSelectedIndustry)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              <option>All industries</option>
              {INDUSTRIES.map((industry) => (
                <option key={industry.name}>{industry.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/60">
              <SlidersHorizontal className="h-4 w-4" />
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={handleSelectChange(setSelectedCategory)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              {categoryOptions.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/60">
              Goal
            </label>
            <select
              value={selectedGoal}
              onChange={handleSelectChange(setSelectedGoal)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              {goalOptions.map((goal) => (
                <option key={goal}>{goal}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white/60">
              Tone
            </label>
            <select
              value={selectedTone}
              onChange={handleSelectChange(setSelectedTone)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              {toneOptions.map((tone) => (
                <option key={tone}>{tone}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white/60">
              Model
            </label>
            <select
              value={selectedModel}
              onChange={handleSelectChange(setSelectedModel)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              {modelOptions.map((model) => (
                <option key={model}>{model}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/60">
              Difficulty
            </label>
            <select
              value={selectedDifficulty}
              onChange={handleSelectChange(setSelectedDifficulty)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              {difficultyOptions.map((difficulty) => (
                <option key={difficulty}>{difficulty}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white/60">
              Sort by
            </label>
            <select
              value={sortKey}
              onChange={(event) => {
                setSortKey(event.target.value as SortKey);
                setPage(1);
              }}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              <option value="relevance">Most relevant</option>
              <option value="newest">Newest additions</option>
              <option value="difficulty">Difficulty</option>
              <option value="industry">Industry</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {activeFilters.length > 0 ? (
            activeFilters.map((filter) => (
              <span
                key={filter}
                className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-wider text-white/60"
              >
                {filter}
              </span>
            ))
          ) : (
            <div className="inline-flex items-center gap-2 text-sm text-white/50">
              <Loader className="h-4 w-4 animate-spin" />
              Tailoring over 20k prompts to your filters…
            </div>
          )}

          <button
            type="button"
            onClick={clearFilters}
            className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Reset filters
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-white/60">
        <p>
          Showing{" "}
          <span className="text-white">
            {paginatedPrompts.length.toLocaleString()}
          </span>{" "}
          of{" "}
          <span className="text-white">
            {filteredPrompts.length.toLocaleString()}
          </span>{" "}
          prompts
        </p>
        <p>
          Page {currentPage} of {totalPages}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {paginatedPrompts.map((prompt, index) => (
          <PromptCard
            key={prompt.id}
            prompt={prompt}
            index={index}
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 pt-6 text-sm text-white/70">
        <button
          type="button"
          onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span>
          Page {currentPage} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
};
