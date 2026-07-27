import { createFileRoute } from "@tanstack/react-router";
import { Phone, Hospital, Droplet, Siren, BriefcaseMedical } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { emergencyContacts, hospitals, firstAidTips, bloodBanks } from "@/data/mock";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency Help — RuralCare" },
      {
        name: "description",
        content:
          "SOS alerts, ambulance and helpline numbers, nearby hospitals, first aid steps and blood bank stock for rural emergencies.",
      },
      { property: "og:title", content: "Emergency Help — RuralCare" },
      { property: "og:description", content: "Fast access to help when every minute matters." },
    ],
  }),
  component: Emergency,
});

function Emergency() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Emergency"
        title="Get help fast"
        description="Demo emergency centre — numbers and hospitals shown here are sample data."
      />

      <Section>
        <div className="card-surface flex flex-col items-center gap-4 p-8 text-center">
          <Button
            variant="destructive"
            className="h-40 w-40 rounded-full text-2xl font-extrabold shadow-lg sm:h-48 sm:w-48"
            onClick={() =>
              toast.error("SOS alert sent (demo)", {
                description: "Your emergency contacts and nearest PHC would be notified.",
              })
            }
          >
            <span className="flex flex-col items-center gap-2">
              <Siren className="h-9 w-9" aria-hidden="true" />
              SOS
            </span>
          </Button>
          <p className="max-w-md text-sm text-muted-foreground">
            Press and hold in a real emergency to alert your family, ASHA worker and the nearest
            health centre with your location.
          </p>
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-extrabold">Emergency contacts</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {emergencyContacts.map((c) => (
            <a key={c.name} href={`tel:${c.number.replace(/\s/g, "")}`} className="card-surface block p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-destructive/10">
                  <Phone className="h-5 w-5 text-destructive" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.note}</p>
                </div>
              </div>
              <p className="mt-3 text-2xl font-extrabold text-destructive">{c.number}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-extrabold">Nearby hospitals</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {hospitals.map((h) => (
            <div key={h.name} className="card-surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-medical-soft">
                    <Hospital className="h-5 w-5 text-medical" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{h.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {h.distance} · {h.beds} beds
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">{h.type}</Badge>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">Phone: {h.phone}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold">First aid tips</h2>
          <div className="mt-5 space-y-4">
            {firstAidTips.map((t) => (
              <div key={t.title} className="card-surface p-5">
                <p className="flex items-center gap-2 font-semibold">
                  <BriefcaseMedical className="h-4 w-4 text-primary" aria-hidden="true" />
                  {t.title}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">{t.steps}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold">Blood banks</h2>
          <div className="mt-5 space-y-4">
            {bloodBanks.map((b) => (
              <div key={b.name} className="card-surface p-5">
                <p className="flex items-center gap-2 font-semibold">
                  <Droplet className="h-4 w-4 text-destructive" aria-hidden="true" />
                  {b.name}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Phone: {b.phone}</p>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  {Object.entries(b.stock).map(([group, units]) => (
                    <div key={group} className="rounded-lg bg-muted p-2">
                      <p className="text-sm font-bold">{group}</p>
                      <p className="text-xs text-muted-foreground">{units} units</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
