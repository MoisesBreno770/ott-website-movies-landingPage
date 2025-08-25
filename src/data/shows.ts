import bgStrangerThings from '../assets/images/shows/bgStrangerThings.png';
import bgStrangerThingsMobile from '../assets/images/shows/bgStrangerThingsMobile.png';
import thumbnailEp1 from '../assets/images/shows/thumbanils/firstSeason/ep1.png';
import thumbnailEp2 from '../assets/images/shows/thumbanils/firstSeason/ep2.png';
import thumbnailEp3 from '../assets/images/shows/thumbanils/firstSeason/ep3.png';
import thumbnailEp4 from '../assets/images/shows/thumbanils/firstSeason/ep4.png';
import thumbnailEp5 from '../assets/images/shows/thumbanils/firstSeason/ep5.png';
import imgDirector from '../assets/images/shows/imgDirector.png';
import imgMusic from '../assets/images/shows/imgMusic.png';
import caster1 from '../assets/images/shows/cast/Image.png'
import caster2 from '../assets/images/shows/cast/Image-1.png';
import caster3 from '../assets/images/shows/cast/Image-2.png';
import caster4 from '../assets/images/shows/cast/Image-3.png';
import caster5 from '../assets/images/shows/cast/Image-4.png';
import caster6 from '../assets/images/shows/cast/Image-5.png';
import caster7 from '../assets/images/shows/cast/Image-6.png';
import caster8 from '../assets/images/shows/cast/Image-7.png';

interface Episode {
    numberEp: number;
    titleEp: string;
    descriptionEp: string;
    posterEp: string;
    posterEpTablet: string;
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

interface Shows {
    id: string;
    title: string;
    poster: string;
    posterMobile: string;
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

export const shows: Shows[] = [
    {
        id: '1',
        title: "Stranger Things",
        poster: bgStrangerThings,
        posterMobile: bgStrangerThingsMobile,
        synopsis: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
        description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
        seasons: [
            {
                season: 1,
                episodes: [
                    {
                        numberEp: 1,
                        titleEp: "Chapter One: The Vanishing of Will Byers",
                        descriptionEp: "On his way from a friend’s house, young Will sees something terrifying . Nearby, a sinister secret lurks in the depths of a government lab.",
                        posterEp: thumbnailEp1,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 49
                    },
                    {
                        numberEp: 2,
                        titleEp: "Chapter Two: The Weirdo on Maple Street",
                        descriptionEp: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
                        posterEp: thumbnailEp2,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 56
                    },
                    {
                        numberEp: 3,
                        titleEp: "Chapter Three: Holly, Jolly",
                        descriptionEp: "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
                        posterEp: thumbnailEp3,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 52
                    },
                    {
                        numberEp: 4,
                        titleEp: "Chapter Four: The Body",
                        descriptionEp: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover..",
                        posterEp: thumbnailEp4,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 51
                    },
                    {
                        numberEp: 5,
                        titleEp: "Chapter Five: The Flea and the Acrobat",
                        descriptionEp: "Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.",
                        posterEp: thumbnailEp5,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 53
                    }
                ]
            },

            {
                season: 2,
                episodes: [
                    {
                        numberEp: 1,
                        titleEp: "The Vanishing of Will Byers",
                        descriptionEp: "On his way from a friend’s house, young Will sees something terrifying . Nearby, a sinister secret lurks in the depths of a government lab.",
                        posterEp: thumbnailEp1,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 49
                    },
                    {
                        numberEp: 2,
                        titleEp: "The Weirdo on Maple Street",
                        descriptionEp: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
                        posterEp: thumbnailEp2,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 56
                    },
                    {
                        numberEp: 3,
                        titleEp: "Holly, Jolly",
                        descriptionEp: "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
                        posterEp: thumbnailEp3,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 52
                    },
                    {
                        numberEp: 4,
                        titleEp: "The Body",
                        descriptionEp: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover..",
                        posterEp: thumbnailEp4,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 51
                    },
                    {
                        numberEp: 5,
                        titleEp: "The Flea and the Acrobat",
                        descriptionEp: "Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.",
                        posterEp: thumbnailEp5,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 53
                    }
                ]
            },

            {
                season: 3,
                episodes: [
                    {
                        numberEp: 1,
                        titleEp: "The Vanishing of Will Byers",
                        descriptionEp: "On his way from a friend’s house, young Will sees something terrifying . Nearby, a sinister secret lurks in the depths of a government lab.",
                        posterEp: thumbnailEp1,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 49
                    },
                    {
                        numberEp: 2,
                        titleEp: "The Weirdo on Maple Street",
                        descriptionEp: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
                        posterEp: thumbnailEp2,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 56
                    },
                    {
                        numberEp: 3,
                        titleEp: "Holly, Jolly",
                        descriptionEp: "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
                        posterEp: thumbnailEp3,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 52
                    },
                    {
                        numberEp: 4,
                        titleEp: "The Body",
                        descriptionEp: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover..",
                        posterEp: thumbnailEp4,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 51
                    },
                    {
                        numberEp: 5,
                        titleEp: "The Flea and the Acrobat",
                        descriptionEp: "Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.",
                        posterEp: thumbnailEp5,
                        posterEpTablet: bgStrangerThings,
                        durationEp: 53
                    }
                ]
            },
            
        ],
        releasedYear: 2022,
        availableLanguages: ["English", "Hindi", "Tamil", "Telegu", "Kannada"],
        cast: [
            { name: "Um americano qualquer", imageUrl: caster1 },
            { name: "Um americano qualquer", imageUrl: caster2 },
            { name: "Um americano qualquer", imageUrl: caster3 },
            { name: "Um americano qualquer", imageUrl: caster4 },
            { name: "Um americano qualquer", imageUrl: caster5 },
            { name: "Um americano qualquer", imageUrl: caster6 },
            { name: "Um americano qualquer", imageUrl: caster7 },
            { name: "Um americano qualquer", imageUrl: caster8 },
            { name: "Um americano qualquer", imageUrl: caster8 },
            { name: "Um americano qualquer", imageUrl: caster8 },
            { name: "Um americano qualquer", imageUrl: caster8 },
            { name: "Um americano qualquer", imageUrl: caster8 },
        ],
        ratings: [
            { source: "IMDb", stars: 4.5 },
            { source: "Streamvibe", stars: 4 }
        ],
        genres: ["Sci-Fi TV", "Teen TV Shows", "US TV Shows"],
        director: { name: "The Duffer Brothers", country: "USA", imgDirector: imgDirector },
        music: { name: "Kyle Dixon", country: "Usa", imgMusic: imgMusic },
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