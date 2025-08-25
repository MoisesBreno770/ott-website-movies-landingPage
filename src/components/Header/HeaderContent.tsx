import { HeaderMoviesCarousel } from "./HeaderMoviesCarousel"

export const HeaderContent = () => {
    return (
        <div className="w-full h-full flex flex-col pb-[2rem] overflow-x-hidden">
            <HeaderMoviesCarousel/>
        </div>
    )
}