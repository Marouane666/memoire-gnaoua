import { GuideArticle } from "@/components/guide/guide-article";
import { guideMetadata } from "@/components/guide/guide-seo";
import { unesco } from "@/content/comprendre";

export const metadata = guideMetadata(unesco);

export default function Page() {
  return <GuideArticle page={unesco} kicker="Comprendre le gnawa · V" />;
}
