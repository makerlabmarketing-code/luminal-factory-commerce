"use client";

import { useTranslator } from "@/lib/i18n/client";
import { RouteRecovery } from "@/components/ui/route-recovery";

export default function StorefrontError({ retry }: { retry: () => void }) {
  const tr = useTranslator();
  return (
    <RouteRecovery title={tr("We couldn't load the page.")}
      description={tr("Try again, or return to the storefront.")}
      homeLabel={tr("Trở về xưởng")} archiveLabel={tr("Explore Archive")}
      retry={<button type="button" onClick={retry}>{tr("Thử lại")}</button>} />
  );
}
