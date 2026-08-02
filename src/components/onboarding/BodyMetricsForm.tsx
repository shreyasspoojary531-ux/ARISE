"use client";

import { useState, useTransition } from "react";
import { submitBodyMetrics } from "@/app/auth/actions";
import { OnboardingInput } from "./OnboardingInput";
import { FormErrorAlert } from "@/components/ui/form-error-alert";
import { AsyncButton } from "@/components/ui/async-button";
import { MIN_HEIGHT, MAX_HEIGHT, MIN_WEIGHT, MAX_WEIGHT } from "@/constants/onboarding";

export function BodyMetricsForm() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [errors, setErrors] = useState<{ height?: string; weight?: string }>({});
  const [formError, setFormError] = useState("");
  const [isPending, startTransition] = useTransition();

  const validate = () => {
    const errs: typeof errors = {};
    if (!height.trim()) errs.height = "Height is required.";
    else {
      const h = Number(height);
      if (!Number.isFinite(h) || h < MIN_HEIGHT || h > MAX_HEIGHT)
        errs.height = `Enter a valid height (${MIN_HEIGHT}–${MAX_HEIGHT} cm).`;
    }
    if (!weight.trim()) errs.weight = "Weight is required.";
    else {
      const w = Number(weight);
      if (!Number.isFinite(w) || w < MIN_WEIGHT || w > MAX_WEIGHT)
        errs.weight = `Enter a valid weight (${MIN_WEIGHT}–${MAX_WEIGHT} kg).`;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;

    startTransition(async () => {
      const fd = new FormData();
      fd.set("height", height);
      fd.set("weight", weight);
      const result = await submitBodyMetrics(fd);
      if (result?.error) {
        setFormError(result.error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormErrorAlert message={formError} />

      <OnboardingInput
        id="height"
        label="Height (cm)"
        value={height}
        onChange={(v) => {
          setHeight(v);
          setErrors((e) => ({ ...e, height: undefined }));
        }}
        placeholder="e.g. 175"
        type="number"
        inputMode="decimal"
        error={errors.height}
        autoComplete="off"
      />

      <OnboardingInput
        id="weight"
        label="Weight (kg)"
        value={weight}
        onChange={(v) => {
          setWeight(v);
          setErrors((e) => ({ ...e, weight: undefined }));
        }}
        placeholder="e.g. 70"
        type="number"
        inputMode="decimal"
        error={errors.weight}
        autoComplete="off"
      />

      <p className="font-mono text-[9px] text-neutral-700 tracking-wider">
        METRIC UNITS ONLY // SI STANDARD
      </p>

      <AsyncButton
        type="submit"
        isPending={isPending}
        loadingText="Initializing..."
        variant="cyan"
        className="w-full h-12 mt-2"
      >
        ▶  COMPLETE INITIALIZATION
      </AsyncButton>
    </form>
  );
}
