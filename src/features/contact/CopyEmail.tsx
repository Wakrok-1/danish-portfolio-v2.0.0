"use client";

import { useState } from "react";
import { email } from "@/data/contact";

/** The address as a link, with a button for people whose computer has no mail app. */
export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // no clipboard access: the address is still there to select
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a href={`mailto:${email}`} className="break-all font-body text-[clamp(1.25rem,2.2vw,1.9rem)] font-bold tracking-tight text-ink underline decoration-accent decoration-[3px] underline-offset-[6px] transition-colors hover:text-accent">
        {email}
      </a>
      <button type="button" onClick={copy} aria-live="polite" className="min-h-[44px] min-w-[84px] rounded-lg border border-line bg-surface px-4 font-semibold text-ink transition-transform hover:-translate-y-0.5">
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
