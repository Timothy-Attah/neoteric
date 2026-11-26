import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label="Neoteric Home"
    >
      <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-primary">
        <Image
          src="/images/logo.jpg"
          alt="Neoteric"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="hidden sm:block">
        <p className="font-heading text-lg font-bold leading-none text-cyan-800">
          Neoteric
        </p>

        <span className="text-xs text-muted-foreground">
          Engineering Excellence
        </span>
      </div>
    </Link>
  );
}
