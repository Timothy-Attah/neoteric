import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Innovative engineering solutions",
  "Facility management expertise",
  "Reliable project execution",
  "Commitment to safety and quality",
];

export default function AboutHighlights() {
  return (
    <div className="mt-10 space-y-5">
      {highlights.map((item) => (
        <div
          key={item}
          className="flex items-center gap-4"
        >
          <CheckCircle2
            className="text-primary"
            size={22}
          />

          <p className="text-slate-700">
            {item}
          </p>
        </div>
      ))}
    </div>
  );
}
