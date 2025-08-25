import { useParams } from "react-router-dom";
import { HeaderDetailsMovieShow } from "../components/Header/HeaderDetailsMovieShow"
import { Layout } from "../Layout"
import { shows } from "../data/shows";
import { useEffect, useState } from "react";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { HeaderBackgroundMovieShow } from "../components/Header/HeaderBackgroundMovieShow";
import { DetailsShowWrapper } from "../components/ShowDetails/DetailsShowWrapper";

export const ShowDetails = () => {
    const { id } = useParams<{ id: string }>();

    const show = shows.find((show) => show.id === id);

    if (!show) {
        return <div>Show not found!</div>;
    }

    const [poster, setPoster] = useState(show.poster);

    const updatePoster = () => {
        const mobilePoster = show.posterMobile;

        if (window.innerWidth <= 768) {
            setPoster(mobilePoster);
        } else {
            setPoster(show.poster);
        }
    };

    useEffect(() => {
        updatePoster();

        window.addEventListener("resize", updatePoster);

        return () => {
            window.removeEventListener("resize", updatePoster);
        };
    }, [show]);

    const showDetailsHeader = {
        title: show.title,
        poster,
        description: show.description
    };

    const { title, posterMobile, ...rest } = show;

    useDocumentMeta({
        title: show.title,
        description: show.description,
        ogTitle: show.title,
        ogDescription: show.description
    });
    
    return (
        <Layout isHeaderBackground={false} childrenHeader={<HeaderDetailsMovieShow children={<HeaderBackgroundMovieShow mediaType={showDetailsHeader} />} />}>
            <DetailsShowWrapper show={[rest]}/>
            
        </Layout>
    )
}