import CarePageTemplate, { buildCarePageMetadata } from "../components/CarePageTemplate";
import { ROOT_CARE_PAGE_BY_SLUG } from "@/lib/root-care-pages";

const page = ROOT_CARE_PAGE_BY_SLUG.get("stroke-paralysis-care")!;

export const metadata = buildCarePageMetadata(page);

export default function StrokeParalysisCarePage() {
  return <CarePageTemplate page={page} />;
}
