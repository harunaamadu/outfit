"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// ─── Schema ───────────────────────────────────────────────────────────────────
// fix: was importing LoginInput + loginSchema (full login shape).
// Forgot-password only needs an email field.

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

// ─── Component ────────────────────────────────────────────────────────────────

const ForgotPasswordForm = () => {
  // fix: collapsed `state` + `error` + `serverError` into one state machine.
  // Previously `serverError` was set but never rendered, and `state` was
  // never set to "loading" inside onSubmit so the button never disabled.
  type FormState =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "sent"; email: string }
    | { status: "error"; message: string };

  const [formState, setFormState] = React.useState<FormState>({ status: "idle" });

  const {
    control,
    handleSubmit,
    getValues,
    formState: { isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema as any),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    // fix: was calling signIn("credentials") — completely wrong for a reset flow.
    // Now calls the actual reset endpoint. Swap the fetch URL to your API route.
    setFormState({ status: "loading" });

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ email: data.email }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message ?? "Something went wrong. Please try again.");
      }

      setFormState({ status: "sent", email: data.email });
    } catch (err) {
      setFormState({
        status:  "error",
        message: err instanceof Error ? err.message : "Something went wrong.",
      });
    }
  };

  // ── Success state ──────────────────────────────────────────────────────────

  if (formState.status === "sent") {
    return (
      <Card className="w-full sm:max-w-sm bg-card/70 py-10 shadow-lg supports-backdrop-filter:backdrop-blur-2xl">
        <CardContent className="py-6 text-center">
          {/* fix: added text-green-600 so the checkmark is visible on green-50 bg */}
          <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center bg-green-50">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-green-600"
            >
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="mb-1 text-sm font-medium">Reset link sent!</p>
          <p className="text-sm text-muted-foreground">
            Check <span className="font-medium">{formState.email}</span> for
            your reset link. It expires in 1 hour.
          </p>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Back to{" "}
            <Link
              href="/login"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    );
  }

  // ── Form state ─────────────────────────────────────────────────────────────
  const isLoading = formState.status === "loading" || isSubmitting;

  return (
    <Card className="w-full sm:max-w-sm bg-card/70 py-10 shadow-lg supports-backdrop-filter:backdrop-blur-2xl">
      <CardHeader className="space-y-1">
        {/* Icon */}
          <div className="w-12 h-12 rounded-full bg-neutral-200 flex items-center justify-center mb-6">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="m2 7 8.586 6.586a2 2 0 0 0 2.828 0L22 7"/>
            </svg>
          </div>
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Reset password
        </CardTitle>
        
        <CardDescription className="text-sm text-muted-foreground">
          Enter the email address associated with your account and we'll send
          you a link to reset your password.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        
        {formState.status === "error" && (
          <p className="border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
            {formState.message}
          </p>
        )}

        <form id="forgot-password-form" onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="flex flex-col gap-1.5">
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email">Email address</FieldLabel>
                  <Input
                    {...field}               // fix: spreads field.onChange so RHF tracks the value.
                    id="email"              // Previously `onChange` was replaced with a local setter,
                    type="email"            // breaking react-hook-form's own change tracking.
                    aria-invalid={fieldState.invalid}
                    placeholder="johndoe@email.com"
                    autoComplete="email"
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-3">
        <Button
          type="submit"
          form="forgot-password-form"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? "Sending…" : "Send reset link"}
        </Button>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Back to{" "}
          <Link
            href="/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default ForgotPasswordForm;