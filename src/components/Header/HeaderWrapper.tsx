import { useRef, useState, useEffect } from "react";
import { HeaderBackground } from "./HeaderBackground";
import abstractPlayDesign from '../../assets/images/abstract-play-design.png';
import IconPlay from '../../assets/images/icons/play.svg?react';
import { Header } from "./Header";

export const HeaderWrapper = () => {
    const headerRef = useRef<HTMLDivElement | null>(null);
    const [headerHeight, setHeaderHeight] = useState<number>(0);

    const [isWideScreen, setIsWideScreen] = useState(window.innerWidth > 600);

    useEffect(() => {
        const handleResize = () => {
            setIsWideScreen(window.innerWidth > 600);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        if (headerRef.current) {
            setHeaderHeight(headerRef.current.clientHeight);
        }
    }, []);

    return (
        <div className="relative overflow-hidden flex flex-col justify-between" ref={headerRef}>
            <HeaderBackground parentHeight={headerHeight} />

            <div className="z-[50] flex flex-col justify-between xl:gap-20 gap-45 w-full h-full">
                <Header isHeaderWrapper={false}/>
                
                <div className="flex justify-center items-center z-[50] w-full">
                    <img src={abstractPlayDesign} alt="Play" className="w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] xl:w-[470px] xl:h-[470px]" />
                </div>

                <div className="flex flex-col justify-between items-center text-center space-y-5 w-full px-[1rem] xl:px-[5rem]">
                    <p className="font-bold text-[28px] sm:text-[48px] xl:text-[58px] text-[#FFFFFF]">The Best Streaming Experience</p>
                    <p className="xl:text-[18px] sm:text-[16px] text-[14px] text-[#999999] !w-[100%] !xl:w-[1092px]">
                        {isWideScreen ? (
                            `StreamVibe is the best streaming experience for watching your favorite movies and shows on demand, anytime, 
                            anywhere. With StreamVibe, you can enjoy a wide variety of content, including the latest blockbusters, classic movies, popular TV shows, 
                            and more. You can also create your own watchlists, so you can easily find the content you want to watch.`
                        ) :
                            `StreamVibe is the best streaming experience for watching your favorite movies and shows on demand, anytime, anywhere.`
                        }
                    </p>
                    <div className="pt-[2rem]">
                        <button className="cursor-pointer flex items-center justify-center space-x-1 bg-[#E50000] rounded-[8px] w-[251px] h-[64px]">
                            <IconPlay />
                            <span className="font-semibold text-[18px] text-[#FFFFFF]">Start Watching Now</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
