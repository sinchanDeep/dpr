const API_ROOT = "https://api.themoviedb.org/3";
const IMAGE_ROOT = "https://image.tmdb.org/t/p";

type TmdbMovie = {
  id: number;
  title?: string;
  name?: string;
  release_date?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
};

type TmdbList = {
  page: number;
  total_pages: number;
  results: TmdbMovie[];
};

type TmdbCastMember = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};

type TmdbReleaseDates = {
  results: {
    iso_3166_1: string;
    release_dates: { certification: string }[];
  }[];
};

type TmdbDetails = TmdbMovie & {
  overview?: string;
  runtime?: number | null;
  vote_average?: number;
  genres?: { name: string }[];
  credits?: { cast: TmdbCastMember[] };
  recommendations?: { results: TmdbMovie[] };
  release_dates?: TmdbReleaseDates;
};

export type HomeRail = {
  title: string;
  type: "carousel" | "horiz" | "vert";
  data: { id: number; title: string; subtitle: string; image: string }[];
};

export type HomePagePayload = {
  page: number;
  hasNextPage: boolean;
  nextPage: number | null;
  data: HomeRail[];
};

function apiKey() {
  const key = process.env.EXPO_PUBLIC_TMDB_API_KEY;
  if (!key) {
    throw new Error(
      "Add EXPO_PUBLIC_TMDB_API_KEY to a .env file in the project root, then reload the app.",
    );
  }
  return key;
}

function imageUrl(path: string | null | undefined, size: "w185" | "w780" | "w1280") {
  if (!path) {
    return "";
  }
  return `${IMAGE_ROOT}/${size}${path}`;
}

function yearFrom(date: string | undefined) {
  return date && date.length >= 4 ? date.slice(0, 4) : "";
}

function formatRuntime(minutes: number | null | undefined) {
  if (!minutes || minutes <= 0) {
    return "";
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) {
    return `${mins} mins`;
  }
  if (mins === 0) {
    return `${hours} hr`;
  }
  return `${hours} hr ${mins} mins`;
}

function pickCertification(releaseDates: TmdbReleaseDates | undefined) {
  const regions = releaseDates?.results ?? [];
  for (const code of ["IN", "US"]) {
    const match = regions
      .find((region) => region.iso_3166_1 === code)
      ?.release_dates.find((entry) => entry.certification.length > 0);
    if (match) {
      return match.certification;
    }
  }
  for (const region of regions) {
    const match = region.release_dates.find((entry) => entry.certification.length > 0);
    if (match) {
      return match.certification;
    }
  }
  return "";
}

function toCard(movie: TmdbMovie, preferred: "poster" | "backdrop") {
  const preferredPath = preferred === "backdrop" ? movie.backdrop_path : movie.poster_path;
  const fallbackPath = preferred === "backdrop" ? movie.poster_path : movie.backdrop_path;
  const path = preferredPath ?? fallbackPath;
  const title = movie.title ?? movie.name ?? "";
  if (!path || !title || typeof movie.id !== "number") {
    return null;
  }
  const size = preferred === "backdrop" && preferredPath ? "w1280" : "w780";
  return {
    id: movie.id,
    title,
    subtitle: yearFrom(movie.release_date),
    image: imageUrl(path, size),
  };
}

function toRail(
  title: string,
  type: HomeRail["type"],
  movies: TmdbMovie[],
  preferred: "poster" | "backdrop",
): HomeRail | null {
  const data = movies
    .map((movie) => toCard(movie, preferred))
    .filter((item): item is NonNullable<typeof item> => item !== null);
  if (data.length === 0) {
    return null;
  }
  return { title, type, data };
}

async function tmdb<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${API_ROOT}${path}`);
  url.searchParams.set("api_key", apiKey());
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  const response = await fetch(url.toString());
  if (!response.ok) {
    let detail = "";
    try {
      const body = (await response.json()) as { status_message?: string };
      if (typeof body.status_message === "string") {
        detail = `: ${body.status_message}`;
        console.log(detail)
      }
    } catch {
      detail = "";
    }
    throw new Error(`TMDB request failed (${response.status})${detail}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchHomePage(pageParam: number): Promise<HomePagePayload> {
  const page = String(pageParam);
  const [carousel, forYou, trending,discover] = await Promise.all([
    tmdb<TmdbList>("/trending/movie/week", { page }),
    tmdb<TmdbList>("/movie/popular", { page }),
    tmdb<TmdbList>("/trending/movie/day", { page }),
    tmdb<TmdbList>("/discover/movie", { page, with_genres: "28" })
  ]);
  const totalPages = Math.min(
    carousel.total_pages || 1,
    forYou.total_pages || 1,
    trending.total_pages || 1,
  );
  const hasNextPage = pageParam < totalPages;

  return {
    page: pageParam,
    hasNextPage,
    nextPage: hasNextPage ? pageParam + 1 : null,
    data: [
      toRail("carousel", "carousel", carousel.results ?? [], "backdrop"),
      toRail("For You", "horiz", forYou.results ?? [], "poster"),
      toRail("Trending", "vert", trending.results ?? [], "poster"),
      toRail("Discover", "vert", discover.results ?? [], "poster"),
    ].filter((rail): rail is HomeRail => rail !== null),
  };
}

export async function fetchDetailsSections(contentId: string) {
  if (!contentId) {
    throw new Error("Missing movie id.");
  }

  const movie = await tmdb<TmdbDetails>(`/movie/${encodeURIComponent(contentId)}`, {
    append_to_response: "credits,recommendations,release_dates",
  });

  const heroImage = imageUrl(movie.backdrop_path, "w1280") || imageUrl(movie.poster_path, "w780");
  const recommendations = movie.recommendations?.results ?? [];

  return [
    {
      id: "1",
      type: "HeroBanner",
      title: "Hero Image",
      data: {
        heroBanner: heroImage,
        movieTitle: movie.title ?? movie.name ?? "",
        releaseDate: yearFrom(movie.release_date),
        duration: formatRuntime(movie.runtime),
        ratings: typeof movie.vote_average === "number" ? movie.vote_average.toFixed(1) : "",
        contentRating: pickCertification(movie.release_dates),
        genre: (movie.genres ?? []).map((genre) => genre.name),
      },
    },
    {
      id: "2",
      type: "CTA",
      title: "buttons",
      data: {
        cta: [
          { id: "WatchNow", btnText: "Watch Now" },
          { id: "WatchLater", btnText: "Watch later." },
        ],
      },
    },
    {
      id: "3",
      type: "OverView",
      title: "overview",
      data: {
        movieTitle: "Overview",
        overview: movie.overview ?? "",
      },
    },
    {
      id: "4",
      type: "Cast",
      title: "Cast",
      data: {
        movieTitle: "Cast",
        cast: (movie.credits?.cast ?? []).slice(0, 15).map((person) => ({
          id: String(person.id),
          name: person.name,
          character: person.character,
          imageUrl: imageUrl(person.profile_path, "w185"),
        })),
      },
    },
    {
      id: "5",
      type: "MLT",
      title: "More Like This",
      data: {
        movieTitle: "More Like This",
        mlt: recommendations.slice(0, 12).flatMap((item) => {
          const card = toCard(item, "poster");
          if (!card) {
            return [];
          }
          return [
            {
              id: String(card.id),
              title: card.title,
              subtitle: card.subtitle,
              imageUrl: card.image,
            },
          ];
        }),
      },
    },
  ];
}
