import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { User, Stethoscope, PhoneCall, LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { LanguageSelect } from "@/components/site/LanguageSelect";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { profile } from "@/data/mock";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — RuralCare" },
      {
        name: "description",
        content:
          "View personal information, medical history, emergency contacts and language preference in your RuralCare profile.",
      },
      { property: "og:title", content: "Profile — RuralCare" },
      { property: "og:description", content: "Manage your RuralCare health profile." },
    ],
  }),
  component: Profile,
});

function Profile() {
  const navigate = useNavigate();

  const details = [
    ["Age", `${profile.age} years`],
    ["Gender", profile.gender],
    ["Blood group", profile.bloodGroup],
    ["Village", profile.village],
    ["Phone", profile.phone],
    ["Email", profile.email],
    ["ABHA ID", profile.abhaId],
  ];

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Profile"
        title={profile.name}
        description="Demo profile data — nothing here is stored or transmitted."
      />

      <Section className="grid gap-6 lg:grid-cols-3">
        <div className="card-surface p-6 lg:col-span-2">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <User className="h-5 w-5 text-primary" aria-hidden="true" /> Personal information
          </h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-muted p-4">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm font-semibold break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="card-surface p-6">
          <h2 className="text-lg font-bold">Language preference</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose the language for the RuralCare interface.
          </p>
          <div className="mt-4">
            <LanguageSelect className="w-full" />
          </div>
          <Button
            variant="destructive"
            className="mt-8 h-12 w-full"
            onClick={() => {
              toast("Logged out (demo)");
              navigate({ to: "/login" });
            }}
          >
            <LogOut className="mr-2 h-4 w-4" aria-hidden="true" /> Logout
          </Button>
        </div>
      </Section>

      <Section className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Stethoscope className="h-5 w-5 text-medical" aria-hidden="true" /> Medical history
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {profile.medicalHistory.map((m) => (
              <li key={m} className="border-b border-border pb-2 last:border-0">
                {m}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <PhoneCall className="h-5 w-5 text-destructive" aria-hidden="true" /> Emergency contacts
          </h2>
          <ul className="mt-4 space-y-3">
            {profile.emergencyContacts.map((c) => (
              <li key={c.phone} className="rounded-xl bg-muted p-4">
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-muted-foreground">
                  {c.relation} · {c.phone}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </SiteLayout>
  );
}
