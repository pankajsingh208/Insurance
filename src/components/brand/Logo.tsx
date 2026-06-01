import { Link } from "@tanstack/react-router";
import logoSrc from "@/assets/logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      className={`flex items-center transition hover:opacity-90 ${className}`}
      aria-label="insureit home"
    >
      <img src={logoSrc} alt="insureit — Your safety, our promise" className="h-10 w-auto" />
    </Link>
  );
}
