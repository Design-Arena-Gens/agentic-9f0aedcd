import { Shell } from "@/components/layout/Shell";
import { PageHeader } from "@/components/layout/PageHeader";
import { PromptLibraryView } from "@/components/prompts/PromptLibraryView";

export default function Home() {
  return (
    <Shell>
      <PageHeader
        title="Prompt Library"
        description="Browse 20,000+ ready-made prompts tuned for every industry, role, and goal. Filter by tone, model, and difficulty to find the perfect AI workflow in seconds."
      />
      <PromptLibraryView />
    </Shell>
  );
}
