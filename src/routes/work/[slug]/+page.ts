import { error } from "@sveltejs/kit";
import { caseStudies, getCaseStudyBySlug } from "$lib/data/work";
import type { PageLoad } from "./$types";

export const load: PageLoad = ({ params }) => {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    throw error(404, "Case study not found");
  }

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const prevStudy = index > 0 ? caseStudies[index - 1] : null;
  const nextStudy =
    index < caseStudies.length - 1 ? caseStudies[index + 1] : null;

  return {
    study,
    prevStudy,
    nextStudy
  };
};
