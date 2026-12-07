"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"copied" | "error" | "">("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="flex flex-col items-start gap-2">
      <button type="button" onClick={copy} className="email-copy btn btn-ghost w-[14.5rem] cursor-pointer whitespace-nowrap text-center">
        {status === "copied" ? "Copied!" : "Copy my email instead"}
      </button>
      {status === "error" && <span role="status" aria-live="polite" className="text-base text-orange">Couldn't copy. Please select the address and copy it.</span>}
    </div>
  );
}
