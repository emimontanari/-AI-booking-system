"use client";

import { useState } from "react";
import { ArrowRight, Building2, HeartPulse, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  listSupportedVerticalOptions,
  type VerticalId,
} from "@/lib/vertical-options";

const VERTICAL_ICONS: Partial<Record<VerticalId, LucideIcon>> = {
  generic: Building2,
  "health-aesthetics": HeartPulse,
  "professional-services": Sparkles,
};

/**
 * One-time onboarding step shown after a Clerk organization exists but its
 * matching Convex organization has not been bootstrapped yet. Options are
 * rendered straight from the vertical registry (via
 * `listSupportedVerticalOptions`, filtered by `SUPPORTED_BOOKING_MODELS`) —
 * adding a vertical needs no changes here.
 */
export function VerticalOnboarding({
  organizationName,
  isSubmitting,
  onContinue,
}: {
  organizationName?: string;
  isSubmitting: boolean;
  onContinue: (industry: VerticalId) => void;
}) {
  const options = listSupportedVerticalOptions();
  const [selected, setSelected] = useState<VerticalId | null>(null);

  function handleContinue() {
    if (!selected || isSubmitting) return;
    onContinue(selected);
  }

  return (
    <main className="grid min-h-svh place-items-center bg-[#f3f0e8] px-4 py-12 text-foreground">
      <section className="w-full max-w-5xl overflow-hidden rounded-2xl border border-black/10 bg-[#faf9f5] shadow-[0_24px_70px_rgba(44,36,24,0.12)]">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex min-h-72 flex-col justify-between border-b border-black/10 bg-[#1c1c1a] p-7 text-white lg:min-h-[560px] lg:border-r lg:border-b-0 lg:p-10">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="size-4" />
              </span>
              <span className="font-heading text-xl font-semibold tracking-tight">
                Switchboard
              </span>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/45 uppercase">
                One last step
              </p>
              <h1 className="mt-4 max-w-sm font-heading text-4xl leading-[0.98] font-semibold tracking-[-0.035em] sm:text-5xl">
                What does {organizationName ?? "your workspace"} do?
              </h1>
              <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">
                We&apos;ll tailor the receptionist&apos;s language and starter
                content to your industry. You can change this anytime in
                Settings.
              </p>
            </div>

            <div className="hidden items-center gap-3 text-xs text-white/45 lg:flex">
              <Building2 className="size-4" />
              Applied once, changeable later
              <ArrowRight className="ml-auto size-4" />
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6 p-6 sm:p-10">
            <div>
              <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Choose the closest match
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {options.map((option) => {
                  const Icon = VERTICAL_ICONS[option.id] ?? Building2;
                  const isSelected = selected === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={isSubmitting}
                      aria-pressed={isSelected}
                      onClick={() => setSelected(option.id)}
                      className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-black/10 bg-white hover:border-black/20"
                      }`}
                    >
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-lg ${
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground">
                          {option.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              type="button"
              size="lg"
              disabled={!selected || isSubmitting}
              onClick={handleContinue}
              className="w-full sm:w-auto sm:self-start"
            >
              {isSubmitting ? "Setting up your workspace…" : "Continue"}
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
