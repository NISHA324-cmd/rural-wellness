import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Stethoscope,
  Ambulance,
  Activity,
  FileText,
  Landmark,
  GraduationCap,
  Bot,
  ShieldCheck,
  Languages,
  Wifi,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SiteLayout } from "@/components/site/SiteLayout";
import { stats } from "@/data/mock";
import heroImage from "@/assets/hero-ruralcare.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RuralCare — Smart Healthcare Platform for Rural Communities" },
      {
        name: "description",
        content:
          "RuralCare brings telemedicine, emergency help, health records, monitoring and government scheme information to rural families in one simple website.",
      },
      { property: "og:title", content: "RuralCare — Healthcare for Rural Communities" },
      {
        property: "og:description",
        content:
          "Telemedicine, emergency support, health monitoring and scheme guidance designed for villages.",
      },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: Stethoscope,
    title: "Telemedicine",
    text: "Consult verified doctors in your own language without travelling to the city.",
  },
  {
    icon: Ambulance,
    title: "Emergency Support",
    text: "One-tap SOS, ambulance numbers, nearby hospitals and first aid guidance.",
  },
  {
    icon: Activity,
    title: "Health Monitoring",
    text: "Track heart rate, blood pressure, sugar and SpO₂ with clear status indicators.",
  },
  {
    icon: FileText,
    title: "Health Reports",
    text: "Consultations, prescriptions, lab results and vaccinations in one record.",
  },
  {
    icon: Landmark,
    title: "Government Schemes",
    text: "Understand Ayushman Bharat, PM-JAY, Jan Aushadhi and NHM benefits.",
  },
  {
    icon: GraduationCap,
    title: "Health Education",
    text: "Simple articles on nutrition, child care, maternal health and more.",
  },
  {
    icon: Bot,
    title: "AI Health Assistant",
    text: "Ask everyday health questions and get easy, general guidance.",
  },
  {
    icon: Languages,
    title: "Local Languages",
    text: "English, Kannada and Hindi interface with large, readable buttons.",
  },
];

function Landing() {
  return (
    <SiteLayout>
      <section className="bg-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Trusted rural health companion
            </span>
            <h1 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">
              Quality healthcare, <span className="text-primary">closer to your village</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
              RuralCare connects families in remote areas with doctors, emergency help, health
              records and government schemes — from any phone or computer.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-6 text-base">
                <Link to="/dashboard">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <Link to="/telemedicine">Book a Doctor</Link>
              </Button>
              <Button asChild size="lg" variant="destructive" className="h-12 px-6 text-base">
                <Link to="/emergency">Emergency</Link>
              </Button>
            </div>
          </div>
          <div className="card-surface overflow-hidden p-2">
            <img
              src={heroImage}
              alt="Doctor providing a video consultation to a rural family outside a village clinic"
              width={1280}
              height={960}
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card-surface p-5 text-center">
              <p className="text-2xl font-extrabold text-primary sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold">About RuralCare</h2>
          <p className="mt-4 text-muted-foreground">
            Nearly two-thirds of India lives in villages, but most specialists practise in cities. A
            simple fever check can mean a full day of lost wages and a long bus ride.
          </p>
          <p className="mt-3 text-muted-foreground">
            RuralCare is a lightweight, mobile-friendly platform built for low bandwidth and shared
            devices. It brings consultations, medical records, emergency contacts and scheme
            information together so a family, an ASHA worker or a village health volunteer can act
            quickly and confidently.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              { icon: Wifi, text: "Works on low bandwidth and older phones" },
              { icon: Languages, text: "English, Kannada and Hindi interface" },
              { icon: ShieldCheck, text: "Records stay organised and easy to share" },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft">
                  <item.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.slice(0, 4).map((f) => (
            <div key={f.title} className="card-surface p-5">
              <f.icon className="h-6 w-6 text-medical" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-3xl font-extrabold">Key Features</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Everything a rural household needs for day-to-day health, in one place.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="card-surface p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-medical-soft">
                <f.icon className="h-5 w-5 text-medical" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="card-surface bg-gradient-primary p-8 text-center sm:p-12">
          <h2 className="text-2xl font-extrabold text-primary-foreground sm:text-3xl">
            Start caring for your family today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
            Create a free RuralCare account and reach a doctor in minutes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary" className="h-12 px-6 text-base">
              <Link to="/signup">Create Account</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-card px-6 text-base">
              <Link to="/assistant">Ask the AI Assistant</Link>
            </Button>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
