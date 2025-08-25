import { useEffect, useState } from "react";
import { DescriptionShowDetails } from "./DescriptionShowDetails";
import { CastCarouselShowDetails } from "./CastCarouselShowDetails";
import { ReviewCarouselShowDetails } from "./ReviewCarouselShowDetails";
import { ShowDetailsContent } from "./ShowDetailsContent";
import { SeasonsEpisodesShowDetails } from "./SeasonsEpisodesShowDetails";

interface Episode {
    numberEp: number;
    titleEp: string;
    descriptionEp: string;
    posterEp: string;
    posterEpTablet: string
    durationEp: number;
}

interface Season {
    season: number;
    episodes: Episode[];
}

interface Cast {
    name: string;
    imageUrl: string;
}

interface Review {
    reviewerName: string;
    reviewerCountry: string;
    stars: number;
    feedback: string;
}

interface Rating {
    source: string;
    stars: number;
}

interface Director {
    name: string;
    country: string;
    imgDirector: string;
}

interface Music {
    name: string;
    country: string;
    imgMusic: string;
}

interface Show {
    synopsis: string;
    description: string;
    seasons: Season[];
    releasedYear: number;
    availableLanguages: string[];
    cast: Cast[];
    ratings: Rating[];
    genres: string[];
    director: Director;
    music: Music;
    reviews: Review[];
}

interface DetailsShowWrapperProps {
    show: Show[];
}
export const DetailsShowWrapper = ({ show }: DetailsShowWrapperProps) => {
    const [isDesktop, setIsDesktop] = useState<boolean>(window.innerWidth > 1280);

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 1280);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const details = {
        releasedYear: show[0].releasedYear,
        avaliableLanguages: show[0].availableLanguages,
        ratings: show[0].ratings,
        genres: show[0].genres,
        director: show[0].director,
        music: show[0].music,
    };

    return (
        <>
            {isDesktop ? (
                <>
                    {show.map((show, index) => (
                        <section key={index} className="flex flex-col justify-between gap-10 overflow-x-hidden w-full mt-[-120px]">
                            <div className='flex items-center gap-5 w-full'>
                                <div className='flex flex-col gap-10 w-[66%]'>
                                    <SeasonsEpisodesShowDetails seasons={show.seasons}/>

                                    <DescriptionShowDetails description={show.description} />

                                    <CastCarouselShowDetails cast={show.cast} />

                                    <ReviewCarouselShowDetails reviews={show.reviews} />
                                </div>

                                <div className='self-start w-[34%]'>
                                    <ShowDetailsContent detailsShow={details} />

                                </div>
                            </div>
                        </section>
                    ))}
                </>

            ) : (
                <>
                    {show.map((show, index) => (
                        <section key={index} className="flex flex-col justify-between gap-5 overflow-x-hidden w-full mt-[-50px]">
                            <SeasonsEpisodesShowDetails seasons={show.seasons}/>
                            
                            <DescriptionShowDetails description={show.description} />

                            <ShowDetailsContent detailsShow={details} />

                            <CastCarouselShowDetails cast={show.cast} />

                            <ReviewCarouselShowDetails reviews={show.reviews} />
                        </section>
                    ))}
                </>
            )}

        </>
    )
}