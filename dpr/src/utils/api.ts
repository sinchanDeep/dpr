import { detailPageModel } from "@/helpers/detailPageModel";
import { fetchDetailsSections, fetchHomePage } from "@/services/tmdb";

export const getData = (pageParam: number) => fetchHomePage(pageParam);

export const getDetailsPageData = async (contentId: string) => {
  const sections = await fetchDetailsSections(contentId);
  return detailPageModel.normalize(sections);
};
