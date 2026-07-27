import { createFileRoute } from "@tanstack/react-router";
import { Lightbulb } from "lucide-react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { healthMetrics, trendData, recommendations } from "@/data/mock";

export const Route = createFileRoute("/monitoring")({
  head: () => ({
    meta: [
      { title: "Health Monitoring — RuralCare" },
      {
        name: "description",
        content:
          "Track heart rate, blood pressure, temperature, SpO₂, glucose and BMI with status indicators, weekly trends and health recommendations.",
      },
      { property: "og:title", content: "Health Monitoring — RuralCare" },
      { property: "og:description", content: "Understand your vitals at a glance." },
    ],
  }),
  component: Monitoring,
});

const statusVariant = {
  Normal: "default",
  Watch: "secondary",
  High: "destructive",
} as const;

function Monitoring() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Health Monitoring"
        title="Your vitals this week"
        description="Sample readings from a demo device. Always confirm concerning numbers with a doctor."
      />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {healthMetrics.map((m) => (
            <article key={m.key} className="card-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-medium text-muted-foreground">{m.label}</h2>
                  <p className="mt-1 text-2xl font-extrabold">
                    {m.value}
                    <span className="ml-1 text-sm font-medium text-muted-foreground">{m.unit}</span>
                  </p>
                </div>
                <Badge variant={statusVariant[m.status]}>{m.status}</Badge>
              </div>
              <Progress value={m.percent} className="mt-4" />
              <p className="mt-2 text-xs text-muted-foreground">Healthy range: {m.range}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <h2 className="text-lg font-bold">Heart rate & SpO₂ trend</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} domain={[60, 110]} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                  }}
                />
                <Line type="monotone" dataKey="heart" stroke="var(--chart-1)" strokeWidth={2.5} />
                <Line type="monotone" dataKey="spo2" stroke="var(--chart-2)" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface p-6">
          <h2 className="text-lg font-bold">Blood glucose trend</h2>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} domain={[100, 170]} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                  }}
                />
                <Line type="monotone" dataKey="glucose" stroke="var(--chart-4)" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-extrabold">Recommendations</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {recommendations.map((r) => (
            <div key={r} className="card-surface flex items-start gap-3 p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft">
                <Lightbulb className="h-4 w-4 text-primary" aria-hidden="true" />
              </span>
              <p className="text-sm">{r}</p>
            </div>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
