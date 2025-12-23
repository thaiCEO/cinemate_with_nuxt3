export interface Movie {
    id: number;
    title: string;
    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;
    release_date: string;
    vote_average: number;
    popularity: number;
}

export interface Series {
    id: number;
    name: string;
    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;
    first_air_date: string;
    vote_average: number;
    popularity: number;
}

export interface MovieDetails extends Movie {
    genres: { id: number; name: string }[];
    runtime: number;
    tagline: string;
    status: string;
    vote_count: number;
    budget: number;
    revenue: number;
    videos?: {
        results: {
            key: string;
            site: string;
            type: string;
        }[];
    };
}

export interface SeriesDetails extends Series {
    genres: { id: number; name: string }[];
    status: string;
    tagline: string;
    number_of_episodes: number;
    number_of_seasons: number;
    vote_count: number;
    videos?: {
        results: {
            key: string;
            site: string;
            type: string;
        }[];
    };
}

export interface TmdbResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export interface TmdbSeriesResponse {
    page: number;
    results: Series[];
    total_pages: number;
    total_results: number;
}

export type TrendingItem = (Movie & { media_type: 'movie' }) | (Series & { media_type: 'tv' });

export interface TmdbTrendingResponse {
    page: number;
    results: TrendingItem[];
    total_pages: number;
    total_results: number;
}
