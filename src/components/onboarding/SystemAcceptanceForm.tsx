"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { acceptSystemContract, declineSystemContract } from "@/app/auth/actions";
import { FormErrorAlert } from "@/components/ui/form-error-alert";
import { AsyncButton } from "@/components/ui/async-button";

export function SystemAcceptanceForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const handleAccept = () => {
    setError("");
    startTransition(async () => {
      const result = await acceptSystemContract();
      if (result?.error) {
        setError(result.error);
      }
    });
  };

  const handleDecline = () => {
    startTransition(async () => {
      await declineSystemContract();
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h3 className="font-orbitron text-2xl sm:text-3xl font-black tracking-wider uppercase leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
          THE ARISE SYSTEM HAS SELECTED YOU
        </h3>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="space-y-3"
      >
        <p className="font-sans text-sm text-neutral-400 leading-relaxed">
          By accepting this contract, you begin your journey of growth, discipline, and evolution.
        </p>
        <p className="font-sans text-sm text-neutral-400 leading-relaxed">
          Your life will now be{" "}
          <span className="text-cyan-400">tracked</span>,{" "}
          <span className="text-cyan-400">measured</span>, and{" "}
          <span className="text-cyan-400">improved</span>.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="py-3 px-4 border border-cyan-500/20 bg-cyan-500/5 [clip-path:polygon(0_4px,4px_0,100%_0,100%_calc(100%-4px),calc(100%-4px)_100%,0_100%)]"
      >
        <p className="font-orbitron text-sm tracking-widest text-cyan-400 uppercase">
          Do you accept?
        </p>
      </motion.div>

      <FormErrorAlert message={error} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="flex flex-col sm:flex-row gap-3 pt-2"
      >
        <AsyncButton
          type="button"
          onClick={handleAccept}
          isPending={isPending}
          loadingText="Processing..."
          variant="cyan"
          className="flex-1 h-12"
        >
          ▶  ACCEPT
        </AsyncButton>

        <AsyncButton
          type="button"
          onClick={handleDecline}
          isPending={isPending}
          variant="secondary"
          className="flex-1 h-12"
        >
          DECLINE
        </AsyncButton>
      </motion.div>
    </div>
  );
}
