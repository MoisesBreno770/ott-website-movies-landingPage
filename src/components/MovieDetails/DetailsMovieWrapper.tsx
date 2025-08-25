import { useEffect, useState } from 'react';
import { CastCarouselMovieDetails } from './CastCarouselMovieDetails';
import { DescriptionMovieDetails } from './DescriptionMovieDetails';
import { MovieDetailsContent } from './MovieDetailsContent';
import { ReviewCarouselMovieDetails } from './ReviewCarouselMovieDetails';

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

interface Movie {
    synopsis: string;
    description: string;
    releasedYear: number;
    availableLanguages: string[];
    cast: Cast[];
    ratings: Rating[];
    genres: string[];
    director: Director;
    music: Music;
    reviews: Review[];
}

interface DetailsMovieWrapperProps {
    movie: Movie[];
}

export const DetailsMovieWrapper = ({ movie }: DetailsMovieWrapperProps) => {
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
        releasedYear: movie[0].releasedYear,
        avaliableLanguages: movie[0].availableLanguages,
        ratings: movie[0].ratings,
        genres: movie[0].genres,
        director: movie[0].director,
        music: movie[0].music,
    };

    return (
        <>
            {isDesktop ? (
                <>
                    {movie.map((movie, index) => (
                        <section key={index} className="flex flex-col justify-between gap-10 overflow-x-hidden w-full mt-[-120px]">
                            <div className='flex items-center gap-5 w-full'>
                                <div className='flex flex-col gap-10 w-[66%]'>
                                    <DescriptionMovieDetails description={movie.description} />

                                    <CastCarouselMovieDetails cast={movie.cast} />

                                    <ReviewCarouselMovieDetails reviews={movie.reviews} />
                                </div>

                                <div className='self-start w-[34%]'>
                                    <MovieDetailsContent detailsMovie={details} />

                                </div>
                            </div>
                        </section>
                    ))}
                </>

            ) : (
                <>
                    {movie.map((movie, index) => (
                        <section key={index} className="flex flex-col justify-between gap-5 overflow-x-hidden w-full mt-[-50px]">
                            <DescriptionMovieDetails description={movie.description} />

                            <MovieDetailsContent detailsMovie={details} />

                            <CastCarouselMovieDetails cast={movie.cast} />

                            <ReviewCarouselMovieDetails reviews={movie.reviews} />
                        </section>
                    ))}
                </>
            )}

        </>
    )
}