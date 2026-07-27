import { createFileRoute } from "@tanstack/react-router";
import { Landmark, CheckCircle2, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { schemes } from "@/data/mock";

export const Route = createFileRoute("/schemes")({
  head: () => ({
    meta: [
      { title: "Government Health Schemes — RuralCare" },
      {
        name: "description",
        content:
          "Understand Ayushman Bharat, PM Jan Arogya Yojana, Jan Aushadhi and the National Health Mission — benefits and eligibility explained simply.",
      },
      { property: "og:title", content: "Government Health Schemes — RuralCare" },
      { property: "og:description", content: "Know the health benefits your family can claim." },
    ],
  }),
  component: Schemes,
});

function Schemes() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Government Schemes"
        title="Health benefits you can claim"
        description="Plain-language summaries of major public health schemes for rural families."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {schemes.map((s) => (
            <article key={s.name} className="card-surface flex flex-col p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-soft">
                  <Landmark className="h-6 w-6 text-primary" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold">{s.name}</h2>
                  <p className="text-sm text-muted-foreground">{s.tagline}</p>
                </div>
              </div>

              <p className="mt-4 text-sm">{s.description}</p>

              <h3 className="mt-5 text-sm font-semibold">Benefits</h3>
              <ul className="mt-2 space-y-2">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {b}
                  </li>
                ))}
              </ul>

              <h3 className="mt-5 text-sm font-semibold">Eligibility</h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-medical" aria-hidden="true" />
                {s.eligibility}
              </p>

              <Button
                variant="outline"
                className="mt-6 h-11 w-full"
                onClick={() =>
                  toast(`${s.name}`, {
                    description: "Full scheme details would open here in a live deployment.",
                  })
                }
              >
                Learn More
              </Button>
            </article>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
