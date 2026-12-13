import { GuideArticle } from "@/components/guide/guide-article";
import { guideMetadata } from "@/components/guide/guide-seo";
import { lila } from "@/content/comprendre";

export const metadata = guideMetadata(lila);

export default function Page() {
  return <GuideArticle page={lila} kicker="Comprendre le gnawa · I" />;
}
