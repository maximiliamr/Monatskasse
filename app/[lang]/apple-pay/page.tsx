import ApplePayPage from "@/components/ApplePayPage";
import { language } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata("applePay", language((await params).lang));
}

export default async function Page({ params }: Props) {
  return <ApplePayPage lang={language((await params).lang)} />;
}
