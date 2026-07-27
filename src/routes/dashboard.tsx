import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Stethoscope,
  FileText,
  Ambulance,
  Activity,
  Hospital,
  Landmark,
  GraduationCap,
  User,
  Bot,
} from "lucide-react";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { healthMetrics, appointmentHistory, profile } from "@/data/mock";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — RuralCare" },
      {
        name: "description",
        content:
          "Your RuralCare dashboard: telemedicine, health reports, emergency services, monitoring, nearby hospitals, schemes and education.",
      },
      { property: "og:title", content: "Dashboard — RuralCare" },
      { property: "og:description", content: "All your rural health services in one place." },
    ],
  }),
  component: Dashboard,
});

const cards = [
  {
    to: "/telemedicine",
    icon: Stethoscope,
    title: "Telemedicine",
    text: "Consult a doctor by video or voice",
  },
  { to: "/reports", icon: FileText, title: "Health Reports", text: "Prescriptions and lab results" },
  { to: "/emergency", icon: Ambulance, title: "Emergency Services", text: "SOS, ambulance, first aid" },
  { to: "/monitoring", icon: Activity, title: "Health Monitoring", text: "Vitals and weekly trends" },
  { to: "/emergency", icon: Hospital, title: "Nearby Hospitals", text: "PHCs and hospitals near you" },
  { to: "/schemes", icon: Landmark, title: "Government Schemes", text: "Benefits you can claim" },
  { to: "/education", icon: GraduationCap, title: "Health Education", text: "Articles and daily tips" },
  { to: "/profile", icon: User, title: "User Profile", text: "Personal and medical details" },
] as const;

function Dashboard() {
  const upcoming = appointmentHistory.find((a) => a.status === "Upcoming");

  return (
    <SiteLayout>
      <PageHeader
        eyebrow={`Namaskara, ${profile.name.split(" ")[0]}`}
        title="Your health dashboard"
        description="Pick a service to get started. All information shown here is demo data."
      />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Link key={c.title} to={c.to} className="card-surface block p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft">
                <c.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-base font-semibold">{c.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="grid gap-6 lg:grid-cols-3">
        <div className="card-surface p-6 lg:col-span-2">
          <h2 className="text-lg font-bold">Today&apos;s vitals</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {healthMetrics.slice(0, 3).map((m) => (
              <div key={m.key} className="rounded-xl bg-muted p-4">
                <p className="text-xs text-muted-foreground">{m.label}</p>
                <p className="mt-1 text-xl font-extrabold">
                  {m.value}
                  <span className="ml-1 text-xs font-medium text-muted-foreground">{m.unit}</span>
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/monitoring"
            className="mt-4 inline-block text-sm font-semibold text-medical hover:underline"
          >
            View full monitoring →
          </Link>
        </div>

        <div className="card-surface p-6">
          <h2 className="text-lg font-bold">Next appointment</h2>
          {upcoming ? (
            <div className="mt-3 text-sm">
              <p className="font-semibold">{upcoming.doctor}</p>
              <p className="text-muted-foreground">{upcoming.specialty}</p>
              <p className="mt-2">
                {upcoming.date} · {upcoming.mode}
              </p>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">No upcoming appointments.</p>
          )}
          <Link
            to="/telemedicine"
            className="mt-4 inline-block text-sm font-semibold text-medical hover:underline"
          >
            Book another consult →
          </Link>
        </div>
      </Section>

      <Section>
        <Link to="/assistant" className="card-surface flex items-center gap-4 p-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-medical-soft">
            <Bot className="h-6 w-6 text-medical" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="font-semibold">Ask the AI Health Assistant</h2>
            <p className="text-sm text-muted-foreground">
              General guidance on symptoms, nutrition and schemes — in simple language.
            </p>
          </div>
        </Link>
      </Section>
    </SiteLayout>
  );
}
