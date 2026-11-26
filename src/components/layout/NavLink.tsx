// "use client";

// import Link from "next/link";

// interface NavLinkProps {
//   href: string;
//   children: React.ReactNode;
// }

// export default function NavLink({
//   href,
//   children,
// }: NavLinkProps) {
//   return (
//     <Link
//       href={href}
//       className="
//         group
//         relative
//         text-sm
//         font-medium
//         text-slate-700
//         transition-colors
//         duration-300
//         hover:text-primary
//       "
//     >
//       {children}

//       <span
//         className="
//           absolute
//           -bottom-2
//           left-1/2
//           h-[2px]
//           w-0
//           -translate-x-1/2
//           rounded-full
//           bg-primary
//           transition-all
//           duration-300
//           group-hover:w-full
//         "
//       />
//     </Link>
//   );
// }

"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}

export default function NavLink({
  href,
  children,
  active = false,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center py-2 text-sm font-medium transition-all duration-300",
        active ? "text-primary" : "text-slate-700 hover:text-primary"
      )}
    >
      <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
        {children}
      </span>

      <span
        className={cn(
          "absolute -bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-primary transition-all duration-300",
          active ? "w-full" : "w-0 group-hover:w-full"
        )}
      />
    </Link>
  );
}
