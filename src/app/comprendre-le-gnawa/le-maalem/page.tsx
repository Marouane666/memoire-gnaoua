import { GuideArticle } from "@/components/guide/guide-article";
import { guideMetadata } from "@/components/guide/guide-seo";
import { maalem } from "@/content/comprendre";

export const metadata = guideMetadata(maalem);

export default function Page() {
  return <GuideArticle page={maalem} kicker="Comprendre le gnawa · IV" />;
}
