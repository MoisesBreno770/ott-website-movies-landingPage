import { ChoosePlansCards } from "../components/Cards/ChoosePlansCards"
import { ExploreCategoriesCarousel } from "../components/Carousels/ExploreCategoriesCarousel"
import { FrequentlyAskedQuestions } from "../components/FAQ/FrequentlyAskedQuestions"
import { ProvideStreamingCards } from "../components/Cards/ProvideStreamingCards"
import { useDocumentMeta } from "../hooks/useDocumentMeta"
import { Layout } from "../Layout"

export const Home = () => {
    useDocumentMeta({
        title: 'Home',
        description: 'Página inicial do nosso site',
        ogTitle: 'Home',
        ogDescription: 'Página inicial do nosso site',
    });

    return (
        <Layout isHeaderBackground={true} childrenHeader={false}>
            <ExploreCategoriesCarousel />
            <ProvideStreamingCards />
            <FrequentlyAskedQuestions />
            <ChoosePlansCards />
        </Layout>
    )
}