import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { HeaderBackgroundMovieShow } from "../components/Header/HeaderBackgroundMovieShow";
import { HeaderDetailsMovieShow } from "../components/Header/HeaderDetailsMovieShow";
import { Layout } from "../Layout";
import { movies } from "../data/movies";
import { DetailsMovieWrapper } from "../components/MovieDetails/DetailsMovieWrapper";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export const MovieDetails = () => {
    const { id } = useParams<{ id: string }>();

    const movie = movies.find((movie) => movie.id === id);

    if (!movie) {
        return <div>Movie not found!</div>;
    }

    const [poster, setPoster] = useState(movie.poster);

    const updatePoster = () => {
        const mobilePoster = movie.posterMobile;

        if (window.innerWidth <= 768) {
            setPoster(mobilePoster);
        } else {
            setPoster(movie.poster);
        }
    };

    useEffect(() => {
        updatePoster(); 

        window.addEventListener("resize", updatePoster);

        return () => {
            window.removeEventListener("resize", updatePoster);
        };
    }, [movie]);

    const movieDetailsHeader = {
        title: movie.title,
        poster,
        description: movie.description
    };

    const { title, posterMobile,  ...rest} = movie;

    useDocumentMeta({
        title: movie.title,
        description: movie.description,
        ogTitle: movie.title,
        ogDescription: movie.description
    });

    return (
        <Layout isHeaderBackground={false} childrenHeader={<HeaderDetailsMovieShow children={<HeaderBackgroundMovieShow mediaType={movieDetailsHeader} />} />}>
            <DetailsMovieWrapper movie={[rest]}/>
        </Layout>
    );
};
