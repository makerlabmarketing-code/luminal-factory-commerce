"use client";

import { RouteRecovery } from "@/components/ui/route-recovery";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <title>Unable to load the page | Luminal Factory</title>
        <RouteRecovery title="We couldn't load the page." description="Try again, or return to the storefront."
          homeLabel="Back to Luminal" archiveLabel="Explore Archive"
          retry={<button type="button" onClick={retry}>Try again</button>} />
      </body>
    </html>
  );
}
