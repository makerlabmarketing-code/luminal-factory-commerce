import { getTranslator } from "@/lib/i18n/server";
import { LuminalLoadingMark } from "./luminal-loading-mark";

export function RouteLoadingStatus({ label }: { label: string }) {
  return (
    <div className="data-route-loading-status" role="status" aria-live="polite">
      <LuminalLoadingMark />
      <span className="data-route-loading-label">{label}</span>
    </div>
  );
}

export async function DataRouteLoading() {
  const tr = await getTranslator();
  return (
    <main id="main-content" className="data-route-loading" aria-busy="true">
      <RouteLoadingStatus label={tr("Đang tải nội dung")} />
    </main>
  );
}
