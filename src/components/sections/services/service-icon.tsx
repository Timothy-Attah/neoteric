import { LucideIcon } from "lucide-react";

interface ServiceIconProps {
  icon: LucideIcon;
}

export default function ServiceIcon({
  icon: Icon,
}: ServiceIconProps) {
  return (
    <div
      className="
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-2xl
        bg-primary/10
        text-primary
        transition-all
        duration-500
        group-hover:rotate-6
        group-hover:bg-primary
        group-hover:text-white
      "
    >
      <Icon size={30} strokeWidth={1.8} />
    </div>
  );
}
