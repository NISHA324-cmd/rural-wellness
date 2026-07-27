import { createFileRoute } from "@tanstack/react-router";
import { Download, Search, FileText, Pill, FlaskConical, Syringe } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { healthRecords } from "@/data/mock";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Health Reports — RuralCare" },
      {
        name: "description",
        content:
          "Search consultations, prescriptions, lab reports and vaccination records in one place, with filters and download options.",
      },
      { property: "og:title", content: "Health Reports — RuralCare" },
      { property: "og:description", content: "All your medical records, organised." },
    ],
  }),
  component: Reports,
});

const categories = ["All", "Consultation", "Prescription", "Lab Report", "Vaccination"] as const;

const categoryIcon = {
  Consultation: FileText,
  Prescription: Pill,
  "Lab Report": FlaskConical,
  Vaccination: Syringe,
} as const;

function Reports() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () =>
      healthRecords.filter(
        (r) =>
          (category === "All" || r.category === category) &&
          (r.title.toLowerCase().includes(query.toLowerCase()) ||
            r.doctor.toLowerCase().includes(query.toLowerCase())),
      ),
    [query, category],
  );

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Health Reports"
        title="Your medical records"
        description="Consultations, prescriptions, lab reports and vaccinations — sample records for demonstration."
      />

      <Section>
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search
              className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search records or doctor"
              aria-label="Search records"
              className="h-12 pl-11"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter records">
            {categories.map((c) => (
              <Button
                key={c}
                size="sm"
                variant={category === c ? "default" : "outline"}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {filtered.map((r) => {
            const Icon = categoryIcon[r.category];
            return (
              <article key={r.id} className="card-surface p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-medical-soft">
                      <Icon className="h-5 w-5 text-medical" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-semibold">{r.title}</h2>
                      <p className="text-sm text-muted-foreground">
                        {r.doctor} · {r.date}
                      </p>
                      <p className="mt-2 text-sm">{r.summary}</p>
                      <Badge variant="secondary" className="mt-3">
                        {r.category}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toast.success("Download started (demo)", { description: r.title })
                    }
                  >
                    <Download className="mr-1.5 h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Download</span>
                  </Button>
                </div>
              </article>
            );
          })}
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-muted-foreground">No records found.</p>
          ) : null}
        </div>
      </Section>
    </SiteLayout>
  );
}
