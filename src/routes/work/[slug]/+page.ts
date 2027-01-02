import { error } from "@sveltejs/kit";
import { visibleCaseStudies, getCaseStudyBySlug } from "$lib/data/work";
import type { PageLoad } from "./$types";

export const load: PageLoad = ({ params }) => {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    throw error(404, "Case study not found");
  }

  const index = visibleCaseStudies.findIndex((item) => item.slug === study.slug);
  const prevStudy = index > 0 ? visibleCaseStudies[index - 1] : null;
  const nextStudy =
    index < visibleCaseStudies.length - 1
      ? visibleCaseStudies[index + 1]
      : null;

  return {
    study,
    prevStudy,
    nextStudy
  };
};
