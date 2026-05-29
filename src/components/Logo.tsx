import logo from "@/assets/logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`inline-flex items-center ${className}`}>
      <img
        src={logo}
        alt="Innovative Academy"
        className="h-10 md:h-12 w-auto"
      />
    </a>
  );
}
