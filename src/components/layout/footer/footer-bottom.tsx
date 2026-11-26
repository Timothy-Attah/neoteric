export default function FooterBottom() {
  return (
    <div
      className="
        mt-20
        flex
        flex-col
        items-center
        justify-between
        gap-6
        border-t
        border-white/10
        pt-8
        text-sm
        text-slate-400
        md:flex-row
      "
    >
      <p>
        © {new Date().getFullYear()} Neoteric Engineering. All rights reserved.
      </p>

      <p>Designed & Developed with excellence.</p>
    </div>
  );
}
