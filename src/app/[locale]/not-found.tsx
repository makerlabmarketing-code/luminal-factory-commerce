import { getTranslator } from "@/lib/i18n/server";
import { RouteRecovery } from "@/components/ui/route-recovery";

export default async function NotFound() {
  const tr = await getTranslator();
  return (
    <RouteRecovery status="404" title={tr("Không tìm thấy trang")}
      description={tr("Không gian này chưa tồn tại hoặc đã được di chuyển.")}
      homeLabel={tr("Trở về xưởng")} archiveLabel={tr("Explore Archive")} />
  );
}
