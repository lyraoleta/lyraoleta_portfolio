import type { ReactNode } from "react";

export default function CursorField({ children }: { children: ReactNode }) {
  return (
    <div className="cursor-field">
      <div className="cursor-field-content">{children}</div>
    </div>
  );
}
