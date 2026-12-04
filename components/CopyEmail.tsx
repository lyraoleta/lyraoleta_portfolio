"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
    } catch {
      setStatus("Couldn't copy. Please select the address and copy it.");
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className="email-copy cursor-pointer border-2 border-paper px-7 py-3.5 font-bold hover:bg-paper hover:text-ink">
        {status === "Email copied." ? "Email copied ✓" : "Copy my email instead"}
      </button>
      <span role="status" aria-live="polite" className="basis-full text-xs text-orange">{status}</span>
    </div>
  );
}
