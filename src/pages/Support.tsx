import { FrequentlyAskedQuestions } from "../components/FAQ/FrequentlyAskedQuestions";
import { WelcomeSupportForm } from "../components/SupportForm/WelcomeSupportForm";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { Layout } from "../Layout";

export const Support = () => {
    useDocumentMeta({
        title: 'Support',
        description: `Welcome to our support page! We're here to help you with any problems you may be having with our product.`,
        ogTitle: 'Support',
        ogDescription: `Welcome to our support page! We're here to help you with any problems you may be having with our product.`,
    });

    return (
        <Layout isHeaderBackground={false} childrenHeader={false}>
            <WelcomeSupportForm />
            <FrequentlyAskedQuestions />
        </Layout>
    )
}