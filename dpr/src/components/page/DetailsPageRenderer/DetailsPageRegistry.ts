import type { ComponentType } from "react";
import type { DetailsPageItem, DetailsPageSectionType } from "@/Types/page";
import HeroBanner from "@/components/HeroBanner/HeroBanner";
import CtaComponent from "@/components/CtaComponent/CtaComponent";
import OverView from "@/components/OverView/OverView";
import ListComponent from "@/components/ListComponent/ListComponent";

export type SectionComponent = ComponentType<{ section: DetailsPageItem }>;

export const detailsPageRegistry: Record<DetailsPageSectionType, SectionComponent> = {
    HeroBanner : HeroBanner,
    CTA :  CtaComponent,
    OverView : OverView,
    Cast : ListComponent,
    MLT : ListComponent,
};

