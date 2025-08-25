import { AvaliableLanguagesMovieDetails } from "./AvaliableLanguagesMovieDetails";
import { DirectorMovieDetails } from "./DirectorMovieDetails";
import { GenresMovieDetails } from "./GenresMovieDetails";
import { MusicMovieDetails } from "./MusicMovieDetails";
import { RatingsMovieDetails } from "./RatingsMovieDetails";
import { ReleasedYearMovieDetails } from "./ReleasedYearMovieDetails"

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

type MovieDetails = {
    releasedYear: number;
    avaliableLanguages: string[];
    ratings: Rating[];
    genres: string[];
    director: Director;
    music: Music;
};

interface MovieDetailsContentProps  {
    detailsMovie: MovieDetails;
  };
  

export const MovieDetailsContent = ({ detailsMovie }: MovieDetailsContentProps) => {
    return (
        <article className="bg-[#1A1A1A] border paddingContainer border-[#262626] rounded-[12px] p-[1.5rem] xl:p-[3.125rem] flex flex-col gap-[24px]">
            <ReleasedYearMovieDetails releasedYear={detailsMovie.releasedYear}/>

            <AvaliableLanguagesMovieDetails avaliableLanguages={detailsMovie.avaliableLanguages}/>

            <RatingsMovieDetails ratings={detailsMovie.ratings}/>

            <GenresMovieDetails genres={detailsMovie.genres} />

            <DirectorMovieDetails director={detailsMovie.director} />

            <MusicMovieDetails music={detailsMovie.music}/>
        </article>
    )
}