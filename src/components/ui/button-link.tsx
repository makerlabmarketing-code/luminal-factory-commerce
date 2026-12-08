import { ArrowUpRight } from "lucide-react";
import Link from "@/lib/i18n/link";
import { cn } from "@/lib/utils";

export function ButtonLink({ href, children, variant = "primary" }: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link href={href} className={cn("button-link", variant === "secondary" && "button-secondary")}>
      {children}
      <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
    </Link>
  );
}
