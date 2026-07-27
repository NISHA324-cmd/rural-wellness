import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/site/AuthForm";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign Up — RuralCare" },
      { name: "description", content: "Create a free RuralCare account to consult doctors, store health records and explore government health schemes." },
      { property: "og:title", content: "Sign Up — RuralCare" },
      { property: "og:description", content: "Join RuralCare and bring healthcare closer to your village." },
    ],
  }),
  component: () => <AuthForm mode="signup" />,
});
