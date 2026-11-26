import Image from "next/image";
import ExperienceCard from "./experience-card";

export default function AboutImage() {
  return (
    <div className="relative">
      <div
        className="
        aspect-[4/5]
        overflow-hidden
        rounded-[36px]
        bg-gradient-to-br
        from-primary
        via-secondary
        to-accent
      "
      >
        <div className=" relative h-full overflow-hidden">
          <Image
            src="/images/solution.png"
            alt="Engineering Solutions"
            fill
            priority
            className="
                   h-full
                   w-full
                   object-cover

                 "
          />
        </div>
      </div>

      <ExperienceCard years="20+" />
    </div>
  );
}
