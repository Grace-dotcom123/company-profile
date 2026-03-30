import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

interface BackNavigationProps {
  to?: string;
  text?: string;
  className?: string;
}

const BackNavigation = ({
  to = "/",
  text = "Back to Home",
  className = "",
}: BackNavigationProps) => (
  <Link
    to={to}
    className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#D5CEA3] transition hover:text-[#E5E5CB] ${className}`}
  >
    <ArrowLeft className="h-4 w-4" />
    <span>{text}</span>
  </Link>
);

export default BackNavigation;