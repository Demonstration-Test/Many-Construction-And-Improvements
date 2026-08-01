import { business } from "../data/business";
import { PhoneIcon } from "./icons";

type CallLinkProps = {
  compact?: boolean;
  className?: string;
};

export function CallLink({ compact = false, className = "" }: CallLinkProps) {
  return (
    <a className={`call-link ${compact ? "call-link--compact" : ""} ${className}`} href={business.phone.href}>
      <PhoneIcon />
      <span>{compact ? "Call now" : `Call ${business.phone.display}`}</span>
    </a>
  );
}

