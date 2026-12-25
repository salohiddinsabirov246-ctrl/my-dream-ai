import { cn } from "@/lib/utils";

// Logotip: public/logo.png — yuborgan rasm aynan shu, o'zgartirilmaydi.
export function LogoMark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt=""
      className={cn("h-11 w-11 shrink-0 rounded-lg object-contain", className)}
    />
  );
}

export function Logo({
  dark = false,
  compact = false,
  stacked = false,
}: {
  dark?: boolean;
  compact?: boolean;
  stacked?: boolean;
}) {
  if (stacked) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/logo.png"
        alt="My Dream AI logotipi"
        className="w-28 max-w-full rounded-2xl shadow-float sm:w-32"
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="My Dream AI logotipi"
      className={cn("shrink-0 rounded-xl object-contain", compact ? "h-10 w-10" : "h-16 w-16")}
      data-dark={dark || undefined}
    />
  );
}
