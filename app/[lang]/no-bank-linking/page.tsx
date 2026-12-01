import FreePage from "@/components/FreePage";
import { language } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata("free", language((await params).lang));
}

export default async function Page({ params }: Props) {
  return <FreePage lang={language((await params).lang)} />;
}
