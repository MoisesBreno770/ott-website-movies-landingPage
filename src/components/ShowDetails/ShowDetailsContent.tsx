import { AvaliableLanguagesShowDetails } from "./AvaliableLanguagesShowDetails";
import { DirectorShowDetails } from "./DirectorShowDetails";
import { GenresShowDetails } from "./GenresShowDetails";
import { MusicShowDetails } from "./MusicShowDetails";
import { RatingsShowDetails } from "./RatingsShowDetails";
import { ReleasedYearShowDetails } from "./ReleasedYearShowDetails";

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

type ShowDetails = {
    releasedYear: number;
    avaliableLanguages: string[];
    ratings: Rating[];
    genres: string[];
    director: Director;
    music: Music;
};

interface ShowDetailsContentProps  {
    detailsShow: ShowDetails;
  };
  

export const ShowDetailsContent = ({ detailsShow }: ShowDetailsContentProps) => {
    return (
        <article className="bg-[#1A1A1A] border paddingContainer border-[#262626] rounded-[12px] p-[1.5rem] xl:p-[3.125rem] flex flex-col gap-[24px]">
            <ReleasedYearShowDetails releasedYear={detailsShow.releasedYear}/>

            <AvaliableLanguagesShowDetails avaliableLanguages={detailsShow.avaliableLanguages}/>

            <RatingsShowDetails ratings={detailsShow.ratings}/>

            <GenresShowDetails genres={detailsShow.genres} />

            <DirectorShowDetails director={detailsShow.director} />

            <MusicShowDetails music={detailsShow.music}/>
        </article>
    )
}