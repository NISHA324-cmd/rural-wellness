import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/site/AuthForm";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — RuralCare" },
      { name: "description", content: "Log in to your RuralCare account to reach doctors, view health records and manage appointments." },
      { property: "og:title", content: "Login — RuralCare" },
      { property: "og:description", content: "Access your RuralCare health dashboard." },
    ],
  }),
  component: () => <AuthForm mode="login" />,
});
