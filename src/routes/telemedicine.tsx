import { createFileRoute } from "@tanstack/react-router";
import { Search, Star, Video, Languages } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { doctors, specialties, appointmentHistory } from "@/data/mock";

export const Route = createFileRoute("/telemedicine")({
  head: () => ({
    meta: [
      { title: "Telemedicine — RuralCare" },
      {
        name: "description",
        content:
          "Browse verified doctors by specialty and language, and view your consultation history. Demo booking experience for rural telemedicine.",
      },
      { property: "og:title", content: "Telemedicine — RuralCare" },
      {
        property: "og:description",
        content: "Find and book doctors without travelling to the city.",
      },
    ],
  }),
  component: Telemedicine,
});

function Telemedicine() {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");

  const filtered = useMemo(
    () =>
      doctors.filter(
        (d) =>
          (specialty === "All" || d.specialty === specialty) &&
          (d.name.toLowerCase().includes(query.toLowerCase()) ||
            d.specialty.toLowerCase().includes(query.toLowerCase())),
      ),
    [query, specialty],
  );

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Telemedicine"
        title="Consult a doctor from home"
        description="Verified doctors who speak your language. This is a demo — no real bookings or video calls happen."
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
              placeholder="Search doctor or specialty"
              aria-label="Search doctors"
              className="h-12 pl-11"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by specialty">
            {specialties.map((s) => (
              <Button
                key={s}
                size="sm"
                variant={specialty === s ? "default" : "outline"}
                onClick={() => setSpecialty(s)}
                aria-pressed={specialty === s}
              >
                {s}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <article key={d.id} className="card-surface flex flex-col p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-medical-soft text-base font-bold text-medical">
                  {d.name.split(" ")[1]?.[0] ?? "D"}
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-semibold">{d.name}</h2>
                  <p className="truncate text-sm text-muted-foreground">{d.specialty}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-warning" aria-hidden="true" /> {d.rating}
                </span>
                <span>{d.experience} yrs exp.</span>
                <span>₹{d.fee}</span>
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Languages className="h-4 w-4" aria-hidden="true" /> {d.languages.join(", ")}
              </p>
              <Badge variant="secondary" className="mt-3 w-fit">
                <Video className="mr-1 h-3.5 w-3.5" aria-hidden="true" /> {d.available}
              </Badge>
              <Button
                className="mt-5 h-11"
                onClick={() =>
                  toast.success(`Appointment requested with ${d.name}`, {
                    description: `${d.available} · demo booking only`,
                  })
                }
              >
                Book Appointment
              </Button>
            </article>
          ))}
        </div>
        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-muted-foreground">
            No doctors match your search. Try a different specialty.
          </p>
        ) : null}
      </Section>

      <Section>
        <h2 className="text-2xl font-extrabold">Appointment history</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {appointmentHistory.map((a) => (
            <div key={a.id} className="card-surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{a.doctor}</p>
                  <p className="truncate text-sm text-muted-foreground">{a.specialty}</p>
                </div>
                <Badge variant={a.status === "Upcoming" ? "default" : "secondary"}>
                  {a.status}
                </Badge>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {a.date} · {a.mode}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
