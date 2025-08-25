import { ChoosePlansCards } from "../components/Cards/ChoosePlansCards";
import { ComparePlanTable } from "../components/Table/ComparePlanTable";
import { useDocumentMeta } from "../hooks/useDocumentMeta"
import { Layout } from "../Layout";

export const Subscriptions = () => {
    useDocumentMeta({
        title: 'Subscriptions',
        description: `StreamVibe offers three different plans to fit your needs: Basic, Standard, and Premium. Compare the 
        features of each plan and choose the one that's right for you.`,
        ogTitle: 'Subscriptions',
        ogDescription: `StreamVibe offers three different plans to fit your needs: Basic, Standard, and Premium. Compare the 
        features of each plan and choose the one that's right for you.`
    });

    return (
        <Layout isHeaderBackground={false} childrenHeader={false}>
            <ChoosePlansCards />
            <ComparePlanTable />
        </Layout>
    )
}