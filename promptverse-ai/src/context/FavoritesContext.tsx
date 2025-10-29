"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
} from "react";
import { PROMPT_INDEX } from "@/data/promptLibrary";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Prompt, PromptCollection } from "@/types/prompt";

type FavoritesState = {
  favoriteIds: string[];
  collections: PromptCollection[];
};

const DEFAULT_STATE: FavoritesState = {
  favoriteIds: [],
  collections: [],
};

type FavoritesContextValue = {
  favoriteIds: string[];
  favorites: Prompt[];
  collections: PromptCollection[];
  toggleFavorite: (id: string) => void;
  createCollection: (name: string) => PromptCollection;
  renameCollection: (id: string, name: string) => void;
  removeCollection: (id: string) => void;
  addToCollection: (collectionId: string, promptId: string) => void;
  removeFromCollection: (collectionId: string, promptId: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export const FavoritesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { value, setValue } = useLocalStorage<FavoritesState>(
    "promptverse:favorites",
    DEFAULT_STATE,
  );

  const toggleFavorite = useCallback((id: string) => {
    setValue((current) => {
      const exists = current.favoriteIds.includes(id);
      const favoriteIds = exists
        ? current.favoriteIds.filter((item) => item !== id)
        : [...current.favoriteIds, id];

      const collections = current.collections.map((collection) => ({
        ...collection,
        promptIds: exists
          ? collection.promptIds.filter((promptId) => promptId !== id)
          : collection.promptIds,
      }));

      return { favoriteIds, collections };
    });
  }, [setValue]);

  const createCollection = useCallback((name: string) => {
    const collection: PromptCollection = {
      id: `collection_${Date.now()}`,
      name,
      promptIds: [],
      createdAt: new Date().toISOString(),
    };

    setValue((current) => ({
      ...current,
      collections: [...current.collections, collection],
    }));

    return collection;
  }, [setValue]);

  const renameCollection = useCallback((id: string, name: string) => {
    setValue((current) => ({
      ...current,
      collections: current.collections.map((collection) =>
        collection.id === id ? { ...collection, name } : collection,
      ),
    }));
  }, [setValue]);

  const removeCollection = useCallback((id: string) => {
    setValue((current) => ({
      ...current,
      collections: current.collections.filter(
        (collection) => collection.id !== id,
      ),
    }));
  }, [setValue]);

  const addToCollection = useCallback((collectionId: string, promptId: string) => {
    setValue((current) => ({
      ...current,
      collections: current.collections.map((collection) =>
        collection.id === collectionId &&
        !collection.promptIds.includes(promptId)
          ? { ...collection, promptIds: [...collection.promptIds, promptId] }
          : collection,
      ),
    }));
  }, [setValue]);

  const removeFromCollection = useCallback((collectionId: string, promptId: string) => {
    setValue((current) => ({
      ...current,
      collections: current.collections.map((collection) =>
        collection.id === collectionId
          ? {
              ...collection,
              promptIds: collection.promptIds.filter(
                (item) => item !== promptId,
              ),
            }
          : collection,
      ),
    }));
  }, [setValue]);

  const favorites = useMemo(
    () =>
      value.favoriteIds
        .map((id) => PROMPT_INDEX[id])
        .filter((prompt): prompt is Prompt => Boolean(prompt)),
    [value.favoriteIds],
  );

  const contextValue = useMemo<FavoritesContextValue>(
    () => ({
      favoriteIds: value.favoriteIds,
      favorites,
      collections: value.collections,
      toggleFavorite,
      createCollection,
      renameCollection,
      removeCollection,
      addToCollection,
      removeFromCollection,
    }),
    [value.favoriteIds, value.collections, favorites, toggleFavorite, createCollection, renameCollection, removeCollection, addToCollection, removeFromCollection],
  );

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }

  return context;
};
