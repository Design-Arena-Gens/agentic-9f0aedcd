import { Shell } from "@/components/layout/Shell";
import { PageHeader } from "@/components/layout/PageHeader";
import { FavoritesView } from "@/components/favorites/FavoritesView";

export default function FavoritesPage() {
  return (
    <Shell>
      <PageHeader
        title="Favorites & Collections"
        description="Save your go-to prompts, organize them into collections, and share curated sets with teammates or clients."
      />
      <FavoritesView />
    </Shell>
  );
}
