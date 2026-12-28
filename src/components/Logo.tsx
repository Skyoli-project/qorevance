import corevanceLogo from "@/assets/corevance-global-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={corevanceLogo}
      alt="Corevance Global"
      width={1170}
      height={250}
      className={`h-9 w-auto sm:h-10 lg:h-12 ${className}`}
    />
  );
}
