import ReportsPage from "@/components/ReportsPage";
import { language } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata("reports", language((await params).lang));
}

export default async function Page({ params }: Props) {
  return <ReportsPage lang={language((await params).lang)} />;
}
