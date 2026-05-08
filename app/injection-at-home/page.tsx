import CarePageTemplate, { buildCarePageMetadata } from "../components/CarePageTemplate";
import { ROOT_CARE_PAGE_BY_SLUG } from "@/lib/root-care-pages";

const page = ROOT_CARE_PAGE_BY_SLUG.get("injection-at-home")!;

export const metadata = buildCarePageMetadata(page);

export default function InjectionAtHomePage() {
  return <CarePageTemplate page={page} />;
}
