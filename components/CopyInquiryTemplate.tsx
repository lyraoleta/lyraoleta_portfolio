"use client";

import { useState } from "react";

const inquiryTemplate = `Hi Lyra,

I'd love to connect about a project or some support I'm looking into:

- What I'm working on / need help with:
- Timeline or pace (flexible is fine):
- Any helpful links or context (optional):
- Best way to reach me:

Let me know what works best for next steps!`;

export default function CopyInquiryTemplate() {
  const [status, setStatus] = useState<"copied" | "error" | "">("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(inquiryTemplate);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button type="button" onClick={copy} className="btn btn-ghost w-[12.5rem] cursor-pointer whitespace-nowrap !px-3 !py-2 text-center text-base">
        {status === "copied" ? "Template copied!" : "Copy inquiry template"}
      </button>
      {status === "error" && <span role="status" aria-live="polite" className="text-base text-orange">Couldn't copy the template. Please try again or copy it manually.</span>}
    </div>
  );
}
