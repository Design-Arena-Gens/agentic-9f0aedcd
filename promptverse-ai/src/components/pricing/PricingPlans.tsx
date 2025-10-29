import {
  BadgeCheck,
  Building2,
  Crown,
  Shield,
  Sparkles,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    icon: Shield,
    description:
      "Explore core industries and save up to 25 prompts. Perfect for students and solo creators.",
    features: [
      "Access to 12 industries & 3 categories each",
      "Daily AI builder runs: 5",
      "Prompt analyzer with clarity scoring",
      "Save prompts to favorites",
      "Share read-only prompt links",
    ],
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$9",
    cadence: "per month",
    icon: Crown,
    highlighted: true,
    description:
      "Unlock the entire PromptVerse, unlimited prompt building, exports, and custom tone packs.",
    features: [
      "Unlimited prompt library access (20k+ prompts)",
      "AI builder runs: unlimited",
      "Export prompts to PDF & Notion",
      "Private collections & nested folders",
      "Custom tones, models, and brand voice profiles",
      "Priority smart search",
    ],
    cta: "Upgrade to Pro",
  },
  {
    name: "Team",
    price: "$49",
    cadence: "per month",
    icon: Building2,
    description:
      "Purpose-built for agencies, startups, and enterprises running multi-seat AI workflows.",
    features: [
      "5 seats included (add seats for $8/mo)",
      "Shared team workspace & prompt analytics",
      "Approval flows & version history",
      "Private white-label portal + custom domain",
      "SOC2-ready access logs & single sign-on",
      "Dedicated success manager",
    ],
    cta: "Talk to sales",
  },
];

export const PricingPlans = () => {
  return (
    <div className="space-y-12">
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <div
              key={plan.name}
              className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/20 ${
                plan.highlighted
                  ? "border-purple-500/40 bg-gradient-to-br from-purple-500/20 via-indigo-500/20 to-blue-500/20 shadow-lg shadow-purple-500/20"
                  : ""
              }`}
            >
              {plan.highlighted && (
                <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs uppercase tracking-widest text-white/80">
                  Most popular
                </span>
              )}
              <Icon className="mb-4 h-8 w-8 text-white/80" />
              <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-2 text-sm text-white/70">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-2 text-white">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-sm uppercase tracking-widest text-white/50">
                  {plan.cadence}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-white/70">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <BadgeCheck className="mt-0.5 h-4 w-4 text-emerald-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`mt-8 w-full rounded-full border px-4 py-3 text-sm font-semibold transition ${
                  plan.highlighted
                    ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2">
        <div>
          <h3 className="text-xl font-semibold text-white">
            White-label & Licensing
          </h3>
          <p className="mt-2 text-sm text-white/70">
            Launch your own fully branded prompt hub in days. Repackage
            PromptVerse AI with custom domains, brand styles, and business model
            controls. Perfect for agencies, SaaS resellers, internal enablement
            teams, and accelerators.
          </p>
        </div>
        <div className="space-y-3 text-sm text-white/70">
          <p>
            Includes API access, license to resell, onboarding playbooks,
            analytics dashboard, and support channel with 24h SLA.
          </p>
          <p className="rounded-2xl border border-white/10 bg-black/20 p-4">
            One-time white-label license:{" "}
            <span className="font-semibold text-white">$1,499</span>. Enterprise
            rollout with SSO, audit logging, and private hosting available.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-blue-900/60 to-purple-900/40 p-6 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-semibold">Security & compliance</h3>
          <p className="mt-2 text-sm text-white/70">
            GDPR-ready. No customer data stored. SOC2 roadmap in progress. EU
            data residency supported for Enterprises.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-widest text-white/60">
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
            Zero data retention
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
            API isolation
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
            Audit trails
          </span>
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
            Classroom safe
          </span>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/70">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-sm uppercase tracking-widest text-white/60">
            <Sparkles className="h-4 w-4" />
            <span>Integrations roadmap</span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-white/50">
            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
              Notion
            </span>
            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
              Slack
            </span>
            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
              Zapier
            </span>
            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
              HubSpot
            </span>
            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">
              Salesforce
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
