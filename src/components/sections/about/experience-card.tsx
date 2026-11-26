interface ExperienceCardProps {
  years: string;
}

export default function ExperienceCard({
  years,
}: ExperienceCardProps) {
  return (
    <div
      className="
      absolute
      -right-8
      bottom-8
      rounded-3xl
      border
      border-white/30
      bg-white/80
      p-2
      md:p-6
      shadow-2xl
      backdrop-blur-xl
    "
    >
      <p className="text-4xl font-bold text-primary">
        {years}
      </p>

      <p className="mt-2 text-sm text-slate-600">
      Years
Delivering
Engineering
Solutions
      </p>
    </div>
  );
}
