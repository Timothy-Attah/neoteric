import Image from "next/image";

interface ProjectImageProps {
  src: string;
  alt: string;
}

export default function ProjectImage({ src, alt }: ProjectImageProps) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-[30px]
      "
    >
      <Image
        src={src}
        alt={alt}
        width={1400}
        height={900}
        className="
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-110
        "
      />

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#071C36]/80
          via-[#071C36]/20
          to-transparent
        "
      />
    </div>
  );
}
