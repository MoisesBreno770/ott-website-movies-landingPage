import { ReactNode } from "react";
import { HeaderWrapper } from "./components/Header/HeaderWrapper";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { FreeTrial } from "./components/Utils/FreeTrial";

interface LayoutProps {
    children: ReactNode;
    isHeaderBackground: boolean;
    childrenHeader: ReactNode;
}

export const Layout = ({ children, isHeaderBackground, childrenHeader }: LayoutProps) => {
    return (
        <>
            {isHeaderBackground ? (
                <HeaderWrapper />

            ) : <Header isHeaderWrapper children={childrenHeader} />}

            <main className="xl:px-[10.125rem] paddingX px-[1rem] sm:px-[2rem] mt-[3rem] xl:mt-[10rem] w-full flex flex-col gap-[100px] xl:gap-[160px]">
                {children}
                <FreeTrial />
            </main>

            <Footer />
        </>
    );
}