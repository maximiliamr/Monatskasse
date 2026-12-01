import ApplePayPage from "@/components/ApplePayPage";
import { defaultLanguage } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("applePay", defaultLanguage);

export default function Page() {
  return <ApplePayPage lang={defaultLanguage} />;
}
