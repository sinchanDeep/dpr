import {
  Details_Page_Section_Types,
  type DetailsPageItem,
  type DetailsPageSection,
  type DetailsPageSectionType,
  type ctaType,
  type castType,
  type moreLikeThisType,
} from "@/Types/page";

function isSectionType(value: unknown): value is DetailsPageSectionType {
  return typeof value === "string" && (Details_Page_Section_Types as readonly string[]).includes(value);
}

function normalizeCta(value: unknown): ctaType[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item): item is Record<string, unknown> => !!item && typeof item === "object")
    .map((item) => {
      const { id, btnText } = item;
      return {
        id: typeof id === "string" ? id : "",
        btnText: typeof btnText === "string" ? btnText : "",
      };
    })
    .filter((item) => item.id.length > 0 || item.btnText.length > 0);
}

function normalizeCast(value: unknown): castType[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item): item is Record<string, unknown> => !!item && typeof item === "object")
    .map((item) => {
      const { id, name, character, imageUrl } = item;
      return {
        id: typeof id === "string" ? id : "",
        name: typeof name === "string" ? name : "",
        character: typeof character === "string" ? character : "",
        imageUrl: typeof imageUrl === "string" ? imageUrl : "",
      };
    })
    .filter((item) => item.id.length > 0 || item.name.length > 0 || item.character.length > 0 || item.imageUrl.length > 0);
}

function normalizeMlt(value: unknown): moreLikeThisType[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item): item is Record<string, unknown> => !!item && typeof item === "object")
    .map((item) => {
      const { id, title, subtitle, imageUrl } = item;
      return {
        id: typeof id === "string" ? id : "",
        title: typeof title === "string" ? title : "",
        subtitle: typeof subtitle === "string" ? subtitle : "",
        imageUrl: typeof imageUrl === "string" ? imageUrl : "",
      };
    })
    .filter((item) => item.id.length > 0 || item.title.length > 0 || item.subtitle.length > 0 || item.imageUrl.length > 0);
}

function normalizeData(data: unknown): DetailsPageItem | null {
  if (!data || typeof data !== "object") {
    return null;
  }

  const payload = data as Record<string, unknown>;
  const normalized: DetailsPageItem = {};

  if (typeof payload.heroBanner === "string") {
    normalized.heroBanner = payload.heroBanner;
  }

  if (typeof payload.releaseDate === "string") {
    normalized.releaseDate = payload.releaseDate;
  }

  if (typeof payload.duration === "string") {
    normalized.duration = payload.duration;
  }

  if (typeof payload.ratings === "string") {
    normalized.ratings = payload.ratings;
  }

  if (typeof payload.overview === "string") {
    normalized.overview = payload.overview;
  }

  if (typeof payload.movieTitle === "string") {
    normalized.movieTitle = payload.movieTitle;
  }

  if (typeof payload.contentRating === "string") {
    normalized.contentRating = payload.contentRating;
  }

  if (Array.isArray(payload.genre)) {
    normalized.genre = payload.genre.filter((item): item is string => typeof item === "string");
  }

  const cta = normalizeCta(payload.cta);
  if (cta.length > 0) {
    normalized.cta = cta;
  }

  const cast = normalizeCast(payload.cast);
  if (cast.length > 0) {
    normalized.cast = cast;
  }

  const mlt = normalizeMlt(payload.mlt);
  if (mlt.length > 0) {
    normalized.mlt = mlt;
  }

  return Object.keys(normalized).length > 0 ? normalized : null;
}

function normalizeSection(raw: unknown, index: number, idPrefix?: string): DetailsPageSection | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const section = raw as Record<string, unknown>;

  if (!isSectionType(section.type)) {
    return null;
  }

  const data = normalizeData(section.data);
  if (!data) {
    return null;
  }

  const title = typeof section.title === "string" ? section.title : "";
  const fallbackId = idPrefix ? `${idPrefix}-${section.type}-${index}` : `${section.type}-${index}`;
  const id = typeof section.id === "string" && section.id.length > 0 ? section.id : fallbackId;

  return {
    id,
    type: section.type,
    title,
    data,
  };
}

export const detailPageModel = {
  normalize(payload: unknown, options?: { pageNumber?: number }): DetailsPageSection[] {
    if (!Array.isArray(payload)) {
      return [];
    }

    const idPrefix = options?.pageNumber != null ? String(options.pageNumber) : undefined;

    return payload
      .map((section, index) => normalizeSection(section, index, idPrefix))
      .filter((section): section is DetailsPageSection => section !== null);
  },
};
