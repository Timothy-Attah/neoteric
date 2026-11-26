import Image from "next/image";

export default function WhyImage() {
  return (
    <div className="relative overflow-hidden rounded-[32px]">
      <Image
        src="/images/why-us.jpg"
        alt="Engineering Team"
        width={900}
        height={1100}
        className="
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          hover:scale-105
        "
      />
    </div>
  );
}
