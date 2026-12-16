import type { Metadata } from "next";
import { RouteRecovery } from "@/components/ui/route-recovery";

export const metadata: Metadata = {
  title: "Page not found | Luminal Factory",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <RouteRecovery status="404" title="Page not found" description="This page does not exist or has moved."
          homeLabel="Back to Luminal" archiveLabel="Explore Archive" />
      </body>
    </html>
  );
}
