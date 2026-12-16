"use client";

import { useTranslator } from "@/lib/i18n/client";
import { RouteRecovery } from "@/components/ui/route-recovery";

export default function ProductError({ retry }: { retry: () => void }) {
  const tr = useTranslator();
  return (
    <RouteRecovery title={tr("We could not load this object.")}
      description={tr("Try again, or return to the storefront.")}
      homeLabel={tr("Trở về xưởng")} archiveLabel={tr("Explore Archive")}
      retry={<button type="button" onClick={retry}>{tr("Thử lại")}</button>} />
  );
}
