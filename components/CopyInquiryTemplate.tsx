"use client";

import { useState } from "react";

const inquiryTemplate = `Hi Lyra,

Here are a few details about what I'm working on:
- What I'm building / launching:
- Needed deliverables:
- Timeline / deadline:
- Preferred tools or Drive / brand links:
- Preferred communication channel:

Looking forward to connecting!`;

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
      <button type="button" onClick={copy} className="btn btn-ghost w-[12.5rem] cursor-pointer whitespace-nowrap !px-3 !py-2 text-center text-sm">
        {status === "copied" ? "Template copied!" : "Copy inquiry template"}
      </button>
      {status === "error" && <span role="status" aria-live="polite" className="text-xs text-orange">Couldn't copy the template. Please try again or copy it manually.</span>}
    </div>
  );
}
