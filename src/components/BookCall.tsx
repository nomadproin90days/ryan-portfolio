import type { ReactNode } from "react";
import { BOOKING_URL } from "../lib/site";

interface BookCallProps {
  children?: ReactNode;
  className?: string;
}

export default function BookCall({
  children = "Book a discovery call",
  className = "btn-ember",
}: BookCallProps) {
  return (
    <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
