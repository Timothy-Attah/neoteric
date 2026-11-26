import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export default function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  className,
  titleClassName,
  descriptionClassName
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {badge && (
        <span className="mb-5 inline-flex rounded-full border border-cyan-300/10 bg-primary/5 px-4 py-1.5 text-sm font-medium text-cyan-300">
          {badge}
        </span>
      )}

      {/* <h2 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
        {title}
      </h2> */}

      <h2
        className={cn(
          "text-4xl font-bold leading-tight tracking-tight md:text-5xl",
          titleClassName,
        )}
      >
        {title}
      </h2>

      {/* {description && (
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {description}
        </p>
      )} */}

      {description && (
        <p className={cn("mt-5 text-lg leading-8", descriptionClassName)}>
          {description}
        </p>
      )}
    </div>
  );
}
