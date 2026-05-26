"use client";
import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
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
import { InputGroup } from "@/components/ui/input-group";
import { WEBSITE_NAME } from "@/data/navigation";
import { useRouter } from "next/navigation";
import { LoginInput, loginSchema } from "@/lib/schemas/auth";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";

interface LoginFormProps {
  callbackUrl?: string;
  registered?: boolean;
}

const LoginForm = ({ callbackUrl, registered }: LoginFormProps) => {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [serverError, setServerError] = React.useState("");

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema as any),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setServerError("");

    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      setServerError("Invalid email or password. Please try again.");
      return;
    }

    router.push(callbackUrl ?? "/");
    router.refresh();
  };

  const formContent = {
    title: "Sign In",
    subtitle: `Sign in to your ${WEBSITE_NAME} account`,
    email: "Email",
    emailPlaceholder: "johndoe@email.com",
    password: "Password",
    passwordPlaceholder: "••••••••",
    buttonText: "Sign in",
  };

  return (
   <Card className="w-full sm:max-w-sm shadow-lg py-10 bg-card/70 supports-backdrop-filter:backdrop-blur-2xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          {formContent.title}
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {formContent.subtitle}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Google OAuth */}
        <Button variant="outline" size="lg" className="w-full gap-2">
          <GoogleIcon />
          Continue with Google
        </Button>

        <div className="relative flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground shrink-0">
            or continue with email
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Success banner */}
        {registered && (
          <p className=" bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-600">
            Account created! Sign in to continue.
          </p>
        )}

        {/* Error banner */}
        {serverError && (
          <p className=" bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-600">
            {serverError}
          </p>
        )}

        <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="space-y-4">
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email">{formContent.email}</FieldLabel>
                  <Input
                    {...field}
                    id="email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder={formContent.emailPlaceholder}
                    autoComplete="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="password">
                      {formContent.password}
                    </FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="text-[10px] hover:underline underline-offset-4"
                      tabIndex={-1}
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <InputGroup className="relative">
                    <Input
                      {...field}
                      id="password"
                      type={showPassword ? "text" : "password"}
                      aria-invalid={fieldState.invalid}
                      placeholder={formContent.passwordPlaceholder}
                      autoComplete="current-password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <HugeiconsIcon
                          icon={ViewOffIcon}
                          size={18}
                          color="currentColor"
                          strokeWidth={1}
                        />
                      ) : (
                        <HugeiconsIcon
                          icon={ViewIcon}
                          size={18}
                          color="currentColor"
                          strokeWidth={1}
                        />
                      )}
                    </button>
                  </InputGroup>
                  {fieldState.invalid && (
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
          form="login-form"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing in…" : formContent.buttonText}
        </Button>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-primary font-medium hover:underline underline-offset-4"
          >
            Create one
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export default LoginForm;
