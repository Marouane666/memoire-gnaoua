import { GuideArticle } from "@/components/guide/guide-article";
import { guideMetadata } from "@/components/guide/guide-seo";
import { instruments } from "@/content/comprendre";

export const metadata = guideMetadata(instruments);

export default function Page() {
  return <GuideArticle page={instruments} kicker="Comprendre le gnawa · II" />;
}
