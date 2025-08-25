import { ReactNode } from "react";

interface HeaderDetailsMovieShowProps {
    children: ReactNode;
}

export const HeaderDetailsMovieShow = ({ children }: HeaderDetailsMovieShowProps) => {
    return (
        <div className="w-full h-full flex flex-col pb-[2rem] overflow-x-hidden">
            {children}
        </div>
    )
}