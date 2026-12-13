import { GuideArticle } from "@/components/guide/guide-article";
import { guideMetadata } from "@/components/guide/guide-seo";
import { mlouk } from "@/content/comprendre";

export const metadata = guideMetadata(mlouk);

export default function Page() {
  return <GuideArticle page={mlouk} kicker="Comprendre le gnawa · III" />;
}
