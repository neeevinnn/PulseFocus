import { Sparkles } from "lucide-react";

export function Brand() {
  return (
    <div className="brand" aria-label="PulseFocus">
      <div className="brand-mark">
        <Sparkles size={18} aria-hidden="true" />
      </div>
      <div>
        <strong>PulseFocus</strong>
        <span>Screen time control</span>
      </div>
    </div>
  );
}
