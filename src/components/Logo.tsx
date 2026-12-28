import corevanceLogo from "@/assets/corevance-global-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={corevanceLogo}
      alt="Corevance Global"
      width={1260}
      height={264}
      className={`h-10 w-auto sm:h-11 lg:h-[52px] ${className}`}
    />
  );
}
