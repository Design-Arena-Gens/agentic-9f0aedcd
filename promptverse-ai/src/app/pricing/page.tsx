import { Shell } from "@/components/layout/Shell";
import { PageHeader } from "@/components/layout/PageHeader";
import { PricingPlans } from "@/components/pricing/PricingPlans";

export default function PricingPage() {
  return (
    <Shell>
      <PageHeader
        title="Plans for every prompt workflow"
        description="Start free, then scale to Pro for unlimited prompt generation, exports, and custom voice packs. Teams unlock shared workspaces, analytics, and white-label licensing."
      />
      <PricingPlans />
    </Shell>
  );
}
