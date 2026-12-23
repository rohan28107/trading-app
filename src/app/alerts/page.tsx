import AlertsPage from "@/components/alerts/AlertsPage";
import { AppHeader } from "@/components/common/AppHeader";
import MobileBottomNav from "@/components/common/MobileBottomNav";

export default function Page() {
  return (
    <>
      <AppHeader />

      <main className="pb-20 lg:pb-0">
        <AlertsPage />
      </main>

      <MobileBottomNav />
    </>
  );
}
