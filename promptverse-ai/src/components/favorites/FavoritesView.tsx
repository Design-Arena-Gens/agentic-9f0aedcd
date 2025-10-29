"use client";

import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ListPlus, Trash2 } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { PROMPT_INDEX } from "@/data/promptLibrary";
import { PromptCard } from "@/components/prompts/PromptCard";
import { toast } from "react-hot-toast";

export const FavoritesView = () => {
  const {
    favorites,
    collections,
    createCollection,
    renameCollection,
    removeCollection,
    removeFromCollection,
  } = useFavorites();
  const [collectionName, setCollectionName] = useState("");

  const handleCreateCollection = () => {
    if (!collectionName.trim()) {
      toast.error("Name your collection");
      return;
    }
    createCollection(collectionName.trim());
    setCollectionName("");
    toast.success("Collection created");
  };

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-white/60">
              Total favorites
            </p>
            <p className="text-3xl font-semibold text-white">
              {favorites.length.toLocaleString()}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:w-80">
            <label className="text-xs uppercase tracking-widest text-white/60">
              Create new collection
            </label>
            <div className="flex gap-2">
              <input
                value={collectionName}
                onChange={(event) => setCollectionName(event.target.value)}
                placeholder="e.g. Startup launch prompts"
                className="flex-1 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-500/40"
              />
              <button
                type="button"
                onClick={handleCreateCollection}
                className="inline-flex items-center gap-2 rounded-full border border-pink-500/40 bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-blue-500/30 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:-translate-y-0.5 hover:shadow-pink-500/40"
              >
                <ListPlus className="h-4 w-4" />
                Create
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-white">
          Favorites vault
        </h3>
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-12 text-center text-white/60">
            <Heart className="h-8 w-8 text-white/30" />
            <p className="mt-4 text-lg font-semibold text-white/80">
              No favorites yet
            </p>
            <p className="max-w-md text-sm text-white/60">
              Tap the “Favorite” button on any prompt to save it to your vault.
              Create collections to organize launches, campaigns, or clients.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {favorites.map((prompt, index) => (
              <PromptCard key={prompt.id} prompt={prompt} index={index} />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">
            Collections
          </h3>
          <p className="text-sm text-white/50">
            Share curated prompt playlists with your team or clients.
          </p>
        </div>

        <AnimatePresence initial={false}>
          {collections.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/60"
            >
              Start by creating a collection and adding prompts from the library
              or your favorites.
            </motion.div>
          ) : (
            collections.map((collection) => {
              const prompts = collection.promptIds
                .map((id) => PROMPT_INDEX[id])
                .filter(Boolean);

              return (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      defaultValue={collection.name}
                      onBlur={(event) =>
                        renameCollection(collection.id, event.target.value)
                      }
                      className="min-w-[200px] rounded-2xl border border-white/10 bg-black/20 px-4 py-2 text-base font-semibold text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                    />
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/60">
                      {collection.promptIds.length} prompts
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCollection(collection.id)}
                      className="ml-auto inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-200 transition hover:bg-red-500/20"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>

                  {prompts.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-white/60">
                      Empty collection — add prompts from the library or your
                      favorites.
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {prompts.map((prompt) => (
                        <Fragment key={prompt.id}>
                          <div className="relative rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-sm font-semibold text-white">
                              {prompt.title}
                            </p>
                            <p className="mt-2 text-xs uppercase tracking-widest text-white/50">
                              {prompt.industry} • {prompt.goal}
                            </p>
                            <p className="mt-3 line-clamp-4 text-sm text-white/70">
                              {prompt.content}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCollection(collection.id, prompt.id)
                              }
                              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60 transition hover:bg-white/10 hover:text-white"
                            >
                              Remove
                            </button>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
