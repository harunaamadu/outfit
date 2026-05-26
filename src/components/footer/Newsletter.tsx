"use client";

import React, { useState } from "react";
import { FaEnvelope, FaArrowRight, FaCheckCircle } from "react-icons/fa";

type NewsletterStatus = "idle" | "loading" | "success" | "error";

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<NewsletterStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const validateEmail = (value: string): boolean =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setErrorMessage("");

    if (!validateEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    // Simulate API call — replace with your actual endpoint
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus("success");
  };

  return (
    <section className="relative w-full border-b border-border bg-foreground text-background">
      <div className="max-w-300 mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: copy */}
        <div className="relative z-1 flex flex-col gap-2 md:max-w-sm">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-background/50 font-medium">
            <FaEnvelope className="size-3" aria-hidden="true" />
            <span>Newsletter</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light leading-snug tracking-tight font-heading">
            The edit, delivered.
          </h2>
          <p className="text-sm text-background/60 leading-relaxed">
            New arrivals, exclusive stories, and curated drops — straight to
            your inbox. No noise.
          </p>
        </div>

        {/* Right: form */}
        <div className="relative z-1 w-full md:max-w-md">
          {status === "success" ? (
            <div className="flex items-center gap-3 text-background/80 animate-in fade-in duration-500">
              <FaCheckCircle className="size-5 text-emerald-400 shrink-0" />
              <p className="text-sm">
                You&apos;re in. Expect something beautiful in your inbox soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Newsletter signup"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    autoComplete="email"
                    disabled={status === "loading"}
                    aria-describedby={
                      errorMessage ? "newsletter-error" : undefined
                    }
                    aria-invalid={!!errorMessage}
                    className={[
                      "w-full bg-transparent border-b border-background/30 py-3 pr-4 text-sm placeholder:text-background/30",
                      "focus:outline-none focus:border-background transition-colors duration-200",
                      "disabled:opacity-50",
                      errorMessage ? "border-rose-400" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                  {errorMessage && (
                    <p
                      id="newsletter-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errorMessage}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={[
                    "group flex items-center justify-center gap-2 px-6 py-3",
                    "bg-background text-foreground text-xs uppercase tracking-widest font-medium",
                    "hover:bg-background/90 active:scale-95 transition-all duration-200",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-background",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {status === "loading" ? (
                    <span
                      className="size-4 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin"
                      role="status"
                      aria-label="Subscribing…"
                    />
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <FaArrowRight
                        className="size-3 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 text-xs text-background/40 leading-relaxed">
                By subscribing you agree to our{" "}
                <a
                  href="/privacy"
                  className="underline underline-offset-2 hover:text-background/60 transition-colors"
                >
                  Privacy Policy
                </a>
                . Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>

        {/* overlay icon */}
        <FaEnvelope className="size-68 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none z-0" aria-hidden="true" />
      </div>
    </section>
  );
};

export default Newsletter;