import { createFileRoute } from "@tanstack/react-router";
import { Apple, Baby, HeartHandshake, Droplets, Brain, Syringe, Lightbulb } from "lucide-react";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { educationCategories } from "@/data/mock";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Health Education — RuralCare" },
      {
        name: "description",
        content:
          "Simple health articles and daily tips on nutrition, child care, maternal care, diabetes, mental health and vaccination for rural families.",
      },
      { property: "og:title", content: "Health Education — RuralCare" },
      { property: "og:description", content: "Learn everyday health in simple language." },
    ],
  }),
  component: Education,
});

const icons = {
  Nutrition: Apple,
  "Child Care": Baby,
  "Maternal Care": HeartHandshake,
  Diabetes: Droplets,
  "Mental Health": Brain,
  Vaccination: Syringe,
} as const;

function Education() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Health Education"
        title="Learn to stay healthy"
        description="Short, practical reading for families, ASHA workers and volunteers."
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {educationCategories.map((c) => {
            const Icon = icons[c.name as keyof typeof icons];
            return (
              <article key={c.name} className="card-surface flex flex-col p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-medical-soft">
                  <Icon className="h-6 w-6 text-medical" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-lg font-bold">{c.name}</h2>
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-primary-soft p-3 text-sm text-accent-foreground">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {c.tip}
                </p>
                <h3 className="mt-5 text-sm font-semibold">Articles</h3>
                <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                  {c.articles.map((a) => (
                    <li key={a} className="border-b border-border pb-2 last:border-0">
                      {a}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Section>
    </SiteLayout>
  );
}
