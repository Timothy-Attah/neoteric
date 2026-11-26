import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-3xl
      border
      border-slate-200
      bg-white
      p-8
      shadow-sm
      transition-all
      duration-500
      hover:-translate-y-2
      hover:border-cyan-200
      hover:shadow-2xl
    "
    >
      {/* Glow */}

      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-100 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
          {icon}
        </div>

        <h3 className="text-2xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-4 text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}
