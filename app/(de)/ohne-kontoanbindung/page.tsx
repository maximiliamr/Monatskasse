import FreePage from "@/components/FreePage";
import { defaultLanguage } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("free", defaultLanguage);

export default function Page() {
  return <FreePage lang={defaultLanguage} />;
}
