import { useState } from "react";
import { HeaderContent } from "../components/Header/HeaderContent";
import { MorphCarousel } from "../components/Carousels/MorphCarousel";
import { MustWatchCarousel } from "../components/Carousels/MustWatchCarousel";
import { NewReleasesCarousel } from "../components/Carousels/NewReleasesCarousel";
import { OurGenresCarousel } from "../components/Carousels/OurGenresCarousel";
import { PopularTop10GenresCarousel } from "../components/Carousels/PopularTop10GenresCarousel";
import { TrendingNowCarousel } from "../components/Carousels/TrendingNowCarousel";
import { popularTop10GenresMoviesItems } from "../data/moviesTop10Genres";
import { newReleasedShowItems } from "../data/newReleasedShows";
import { popularTop10GenresShowsItems } from "../data/showsTop10Genres";
import { topRatedMoviesItems } from "../data/topRatedMovies";
import { topRatedShowItems } from "../data/topRatedShows";
import { trendigNowShowItems } from "../data/trendingShowsNowItems";

import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Layout } from "../Layout"

export const MoviesShows = () => {
    useDocumentMeta({
        title: 'Movies & Shows',
        description: 'Movies e Shows',
        ogTitle: 'Movies & Shows',
        ogDescription: 'Movies e Shows.',
    });

    const [showFirst, setShowFirst] = useState<boolean>(true);

    const handleToggle = () => {
        setShowFirst(prev => !prev);
    };

    return (
        <Layout isHeaderBackground={false} childrenHeader={<HeaderContent />}>
            <div className="flex xl:hidden items-center justify-center px-2 py-2 bg-[#0F0F0F] rounded-[10px] border border-[#262626]">
                <button
                    className={`cursor-pointer w-[100%] h-[45px] rounded-[10px] text-[14px] xl:text-[18px] font-medium transition ${showFirst ? 'bg-[#1F1F1F] text-[#FFFFFF]' : 'text-[#999999]'
                        }`}
                    onClick={handleToggle}
                >
                    Movies
                </button>
                <button
                    className={`cursor-pointer w-[100%] h-[45px] rounded-[10px] text-[18px] font-medium transition ${!showFirst ? 'bg-[#1F1F1F] text-[#FFFFFF]' : 'text-[#999999]'
                        }`}
                    onClick={handleToggle}
                >
                    Shows
                </button>
            </div>

            {showFirst ? (
                <div className="relative border-0 xl:border-1 xl:border-[#262626] w-full flex flex-col gap-[110px] px-0 xl:px-[2.5rem] pb-[3rem]">
                    <button className="absolute -top-6 left-10 z-[10000] cursor-pointer w-[112px] h-[50px] rounded-[8px] hidden xl:flex items-center justify-center bg-[#E50000] font-semibold text-[20px] text-[#FFFFFF]">Movies</button>
                    <OurGenresCarousel />
                    <PopularTop10GenresCarousel title="Popular Top 10 In Genres" popularTop10GenresItems={popularTop10GenresMoviesItems} />
                    <TrendingNowCarousel />
                    <NewReleasesCarousel />
                    <MustWatchCarousel title="Must - Watch Movies" topRatedItems={topRatedMoviesItems} />
                </div>
            ) : (
                <div className="relative border-0 xl:border-1 xl:border-[#262626] w-full flex flex-col gap-[110px] px-0 xl:px-[2.5rem] pb-[3rem]">
                    <button className="absolute -top-6 left-10 z-[10000] cursor-pointer w-[112px] h-[50px] rounded-[8px] hidden xl:flex items-center justify-center bg-[#E50000] font-semibold text-[20px] text-[#FFFFFF]">Shows</button>
                    <OurGenresCarousel />
                    <PopularTop10GenresCarousel title="Popular Top 10 In Genres" popularTop10GenresItems={popularTop10GenresShowsItems} />
                    <MorphCarousel title="Trending Shows Now" trendingNowItems={trendigNowShowItems} />
                    <MorphCarousel title="New Released Shows" trendingNowItems={newReleasedShowItems} />
                    <MustWatchCarousel title="Must - Watch Shows" topRatedItems={topRatedShowItems} />
                </div>
            )}
        </Layout>
    )
}