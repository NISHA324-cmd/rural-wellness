import { Link } from "@tanstack/react-router";
import { HeartPulse } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

type Mode = "login" | "signup";

type Errors = Partial<Record<"name" | "email" | "password" | "confirm", string>>;

export function AuthForm({ mode }: { mode: Mode }) {
  const isSignup = mode === "signup";
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const confirm = String(data.get("confirm") ?? "");
    const next: Errors = {};

    if (isSignup && name.length < 3) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 6) next.password = "Password must be at least 6 characters.";
    if (isSignup && confirm !== password) next.confirm = "Passwords do not match.";

    setErrors(next);
    if (Object.keys(next).length === 0) {
      toast.success(isSignup ? "Demo account created" : "Signed in (demo)", {
        description: "This is a frontend demo — no data is sent anywhere.",
      });
      event.currentTarget.reset();
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-hero px-4 py-12">
      <div className="card-surface w-full max-w-md p-7">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary">
            <HeartPulse className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
          </span>
          <span className="text-lg font-extrabold">RuralCare</span>
        </Link>

        <h1 className="mt-6 text-2xl font-extrabold">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isSignup
            ? "Sign up to reach doctors and keep your health records safe."
            : "Log in to continue to your health dashboard."}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {isSignup ? (
            <Field
              id="name"
              label="Full name"
              type="text"
              placeholder="Lakshmi Gowda"
              error={errors.name}
            />
          ) : null}
          <Field
            id="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email}
          />
          <Field
            id="password"
            label="Password"
            type="password"
            placeholder="At least 6 characters"
            error={errors.password}
          />
          {isSignup ? (
            <Field
              id="confirm"
              label="Confirm password"
              type="password"
              placeholder="Re-enter password"
              error={errors.confirm}
            />
          ) : (
            <div className="text-right">
              <button
                type="button"
                onClick={() =>
                  toast("Password reset link sent (demo)", {
                    description: "Check your email in a real deployment.",
                  })
                }
                className="text-sm font-medium text-medical hover:underline"
              >
                Forgot password?
              </button>
            </div>
          )}

          <Button type="submit" className="h-12 w-full text-base">
            {isSignup ? "Sign Up" : "Login"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isSignup ? "Already have an account? " : "New to RuralCare? "}
          <Link
            to={isSignup ? "/login" : "/signup"}
            className="font-semibold text-primary hover:underline"
          >
            {isSignup ? "Login" : "Create one"}
          </Link>
        </p>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Demo only — no real authentication is performed.
        </p>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  type,
  placeholder,
  error,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className="h-12"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
