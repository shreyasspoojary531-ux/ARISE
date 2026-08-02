"use client";

import { useState, useTransition } from "react";
import { submitPlayerRegistration } from "@/app/auth/actions";
import { OnboardingInput } from "./OnboardingInput";
import { FormErrorAlert } from "@/components/ui/form-error-alert";
import { AsyncButton } from "@/components/ui/async-button";
import { SUGGESTED_GOALS, MIN_AGE, MAX_AGE } from "@/constants/onboarding";
import { cn } from "@/lib/utils";

export function PlayerRegistrationForm() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [goal, setGoal] = useState("");
  const [errors, setErrors] = useState<{ name?: string; age?: string; goal?: string }>({});
  const [formError, setFormError] = useState("");
  const [isPending, startTransition] = useTransition();

  const validate = () => {
    const errs: typeof errors = {};
    if (!name.trim()) errs.name = "Full name is required.";
    if (!age.trim()) errs.age = "Age is required.";
    else {
      const ageNum = Number(age);
      if (!Number.isInteger(ageNum) || ageNum < MIN_AGE || ageNum > MAX_AGE)
        errs.age = `Enter a valid age (${MIN_AGE}–${MAX_AGE}).`;
    }
    if (!goal.trim()) errs.goal = "Primary goal is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;

    startTransition(async () => {
      const fd = new FormData();
      fd.set("name", name);
      fd.set("age", age);
      fd.set("goal", goal);
      const result = await submitPlayerRegistration(fd);
      if (result?.error) {
        setFormError(result.error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormErrorAlert message={formError} />

      <OnboardingInput
        id="name"
        label="Full Name"
        value={name}
        onChange={(v) => {
          setName(v);
          setErrors((e) => ({ ...e, name: undefined }));
        }}
        placeholder="Enter your full name"
        error={errors.name}
        autoComplete="name"
      />

      <OnboardingInput
        id="age"
        label="Age"
        value={age}
        onChange={(v) => {
          setAge(v);
          setErrors((e) => ({ ...e, age: undefined }));
        }}
        placeholder="e.g. 25"
        type="number"
        inputMode="numeric"
        error={errors.age}
        autoComplete="off"
      />

      <div className="space-y-2">
        <OnboardingInput
          id="goal"
          label="Primary Goal"
          value={goal}
          onChange={(v) => {
            setGoal(v);
            setErrors((e) => ({ ...e, goal: undefined }));
          }}
          placeholder="Enter your primary goal"
          error={errors.goal}
          autoComplete="off"
        />
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_GOALS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGoal(g);
                setErrors((e) => ({ ...e, goal: undefined }));
              }}
              className={cn(
                "font-orbitron text-[8px] tracking-widest uppercase px-2 py-1 transition-all duration-150 cursor-pointer border",
                "[clip-path:polygon(0_2px,2px_0,100%_0,100%_calc(100%-2px),calc(100%-2px)_100%,0_100%)]",
                goal === g
                  ? "bg-cyan-500/20 border-cyan-500/30 text-cyan-400"
                  : "bg-neutral-900/60 border-neutral-800 text-neutral-500 hover:text-neutral-300 hover:border-neutral-700"
              )}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <AsyncButton
        type="submit"
        isPending={isPending}
        loadingText="Processing..."
        variant="cyan"
        className="w-full h-12 mt-2"
      >
        ▶  CONTINUE
      </AsyncButton>
    </form>
  );
}
