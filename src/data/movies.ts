import bgKantara from '../assets/images/movies/bgKantara.png';
import bgKantaraMobile from '../assets/images/movies/bgKantaraMobile.png';
import imgDirector from '../assets/images/movies/imgDirector.png';
import imgMusic from '../assets/images/movies/imgMusic.png';
import caster1 from '../assets/images/movies/cast/Image.png'
import caster2 from '../assets/images/movies/cast/Image-1.png';
import caster3 from '../assets/images/movies/cast/Image-2.png';
import caster4 from '../assets/images/movies/cast/Image-3.png';
import caster5 from '../assets/images/movies/cast/Image-4.png';
import caster6 from '../assets/images/movies/cast/Image-5.png';
import caster7 from '../assets/images/movies/cast/Image-6.png';
import caster8 from '../assets/images/movies/cast/Image-7.png';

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
    id: string;
    title: string;
    poster: string;
    posterMobile: string;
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

export const movies: Movie[] = [
    {
        id: '1',
        title: "Kantara",
        poster: bgKantara,
        posterMobile: bgKantaraMobile,
        synopsis: "A fiery young man clashes with an unflinching forest officer in a south Indian village where spirituality, fate and folklore rule the lands.",
        description: "A fiery young man clashes with an unflinching forest officer in a south Indian village where spirituality, fate and folklore rule the lands.",
        releasedYear: 2022,
        availableLanguages: ["English", "Hindi", "Tamil", "Telegu", "Kannada"],
        cast: [
            { name: "Um indiano qualquer", imageUrl: caster1 },
            { name: "Um indiano qualquer", imageUrl: caster2 },
            { name: "Um indiano qualquer", imageUrl: caster3 },
            { name: "Um indiano qualquer", imageUrl: caster4 },
            { name: "Um indiano qualquer", imageUrl: caster5 },
            { name: "Um indiano qualquer", imageUrl: caster6 },
            { name: "Um indiano qualquer", imageUrl: caster7 },
            { name: "Um indiano qualquer", imageUrl: caster8 },
            { name: "Um indiano qualquer", imageUrl: caster8 },
            { name: "Um indiano qualquer", imageUrl: caster8 },
            { name: "Um indiano qualquer", imageUrl: caster8 },
            { name: "Um indiano qualquer", imageUrl: caster8 },
        ],
        ratings: [
            { source: "IMDb", stars: 4.5 },
            { source: "Streamvibe", stars: 4 }
        ],
        genres: ["Action", "Adventure",],
        director: { name: "Rishab Shetty", country: "India", imgDirector: imgDirector },
        music: { name: "B. Ajaneesh Loknath", country: "India", imgMusic: imgMusic },
        reviews: [
            {
                reviewerName: "Aniket Roy",
                reviewerCountry: "India",
                stars: 4.5,
                feedback: "This movie was recommended to me by a very dear friend who went for the movie by herself. I went to the cinemas to watch but had a houseful board so couldn’t watch it."
            },
            {
                reviewerName: "Swaraj",
                reviewerCountry: "India",
                stars: 5,
                feedback: "A restless king promises his lands to the local tribals in exchange of a stone (Panjurli, a deity of Keradi Village) wherein he finds solace and peace of mind."
            },

            {
                reviewerName: "Aniket Roy",
                reviewerCountry: "India",
                stars: 4.5,
                feedback: "This movie was recommended to me by a very dear friend who went for the movie by herself. I went to the cinemas to watch but had a houseful board so couldn’t watch it."
            },

            {
                reviewerName: "Swaraj",
                reviewerCountry: "India",
                stars: 5,
                feedback: "A restless king promises his lands to the local tribals in exchange of a stone (Panjurli, a deity of Keradi Village) wherein he finds solace and peace of mind."
            },

            {
                reviewerName: "Aniket Roy",
                reviewerCountry: "India",
                stars: 4.5,
                feedback: "This movie was recommended to me by a very dear friend who went for the movie by herself. I went to the cinemas to watch but had a houseful board so couldn’t watch it."
            },
        ]
    },

];
