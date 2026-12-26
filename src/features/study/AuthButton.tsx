"use client";

import { signIn, signOut } from "next-auth/react";

/** Goes to Google to sign in, or signs out again */
export default function AuthButton({ action }: { action: "in" | "out" }) {
  const go = () => (action === "in" ? signIn("google", { callbackUrl: "/study" }, { prompt: "select_account" }) : signOut({ callbackUrl: "/study" }));
  return (
    <button type="button" onClick={go} className={`min-h-[46px] rounded-lg border px-6 font-semibold ${action === "in" ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-ink"}`}>
      {action === "in" ? "Sign in with Google" : "Sign out"}
    </button>
  );
}
