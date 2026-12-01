import ReportsPage from "@/components/ReportsPage";
import { defaultLanguage } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("reports", defaultLanguage);

export default function Page() {
  return <ReportsPage lang={defaultLanguage} />;
}
