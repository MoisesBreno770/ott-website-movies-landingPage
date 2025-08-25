import IconArrowTop from '../../assets/images/icons/arrowTop.svg?react';
import IconArrowDownShows from '../../assets/images/icons/arrowDownShows.svg?react';
import IconPlayShow from '../../assets/images/icons/playShow.svg?react';
import IconClockShows from '../../assets/images/icons/clockShows.svg?react';
import { useEffect, useState } from 'react';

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

interface SeasonsEpisodesShowDetailsProps {
    seasons: Season[];
}

export const SeasonsEpisodesShowDetails = ({ seasons }: SeasonsEpisodesShowDetailsProps) => {
    const [isDesktop, setIsDesktop] = useState<boolean>(window.innerWidth > 1280);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            setIsDesktop(width > 1280);
        };

        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);


    const toggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <article className="bg-[#1A1A1A] border border-[#262626] rounded-[12px] p-[1.5rem] xl:p-[3.2rem] flex flex-col gap-10">
            <p className="text-[18px] sm:text-[20px] xl:text-[24px] font-semibold text-[#FFFFFF]">Seasons and Episodes</p>


            {isDesktop ? (
                <div className="flex flex-col w-full gap-[1rem]">
                    {seasons.map((season, index) => (
                        <div key={index} className="bg-[#0F0F0F] rounded-[10px] border border-[#262626] px-[20px] py-[16px] sm:px-[40px] sm:py-[20px] xl:px-[20px] xl:py-[24px] flex flex-col gap-5">
                            <div onClick={() => toggle(index)} className='cursor-pointer flex items-center justify-between'>
                                <div className="flex space-x-3 items-center">
                                    <p className="text-[18px] sm:text-[20px] xl:text-[24px] font-semibold text-[#FFFFFF]">Season {season.season < 10 ? `0${season.season}` : season.season}</p>
                                    <p className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">{season.episodes.length} Episodes</p>
                                </div>
                                <button className='bg-[#141414] rounded-[100%] flex items-center justify-center w-[44px] h-[44px] xl:w-[52px] xl:h-[52px]'>
                                    {openIndex === index ? (
                                        <IconArrowTop className='cursor-pointer w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />

                                    ) : (
                                        <IconArrowDownShows className='cursor-pointer w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />
                                    )}

                                </button>
                            </div>

                            {openIndex === index && (
                                <>
                                    {season.episodes.map((episode, index) => (
                                        <div key={index} className='border-t border-[#262626] py-[40px] flex items-center gap-5 w-full'>
                                            <p className='text-[24px] xl:text-[30px] font-semibold text-[#999999]'>{episode.numberEp < 10 ? `0${episode.numberEp}` : episode.numberEp}</p>

                                            <div style={{ backgroundImage: `url(${episode.posterEp})` }} className='bg-center bg-[length:100%_100%] h-[118px] flex items-center justify-center px-15'>
                                                <div className='cursor-pointer flex items-center justify-center h-[50px] w-[50px] rounded-[67px] bg-black/60'>
                                                    <IconPlayShow />
                                                </div>
                                            </div>

                                            <div className='flex flex-col space-y-3'>
                                                <div className='flex items-center justify-between'>
                                                    <p className='text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]'>{episode.titleEp}</p>
                                                    <div className='flex flex-row items-center justify-center rounded-[8px] bg-[#141414] border border-[#262626] w-[79px] h-[33px] xl:w-[98px] xl:h-[40px]'>
                                                        <IconClockShows />
                                                        <span className='text-[12px] sm:text-[14px] xl:text-[16px] text-[#999999]'>{episode.durationEp} min</span>
                                                    </div>
                                                </div>


                                                <p className='text-[14px] sm:text-[16px] xl:text-[18px] text-[#999999] hidden xl:block'>{episode.descriptionEp}</p>
                                            </div>
                                        </div>
                                    ))
                                    }
                                </>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col w-full gap-[1rem]">
                    {seasons.map((season, index) => (
                        <div key={index} className="bg-[#0F0F0F] rounded-[10px] border border-[#262626] px-[20px] py-[16px] sm:px-[40px] sm:py-[20px] xl:px-[50px] xl:py-[24px] flex flex-col gap-5">
                            <div onClick={() => toggle(index)} className='cursor-pointer flex items-center justify-between'>
                                <div className="flex space-x-3 items-center">
                                    <p className="text-[18px] sm:text-[20px] xl:text-[24px] font-semibold text-[#FFFFFF]">Season {season.season < 10 ? `0${season.season}` : season.season}</p>
                                    <p className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">{season.episodes.length} Episodes</p>
                                </div>
                                <button className='bg-[#141414] rounded-[100%] flex items-center justify-center w-[44px] h-[44px] xl:w-[52px] xl:h-[52px]'>
                                    {openIndex === index ? (
                                        <IconArrowTop className='cursor-pointer w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />

                                    ) : (
                                        <IconArrowDownShows className='cursor-pointer w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />
                                    )}

                                </button>
                            </div>

                            {openIndex === index && (
                                <>
                                    {season.episodes.map((episode, index) => (
                                        <div key={index} className='border-t border-[#262626] p-[20px] flex flex-col gap-5 w-full'>
                                            <div className='flex items-center justify-between gap-5'>
                                                <div style={{ backgroundImage: `url(${episode.posterEp})` }} className='bg-center bg-[length:100%_100%] h-[118px] flex items-center justify-center w-[50%]'>
                                                    <div className='cursor-pointer flex items-center justify-center h-[50px] w-[50px] rounded-[67px] bg-black/60'>
                                                        <IconPlayShow />
                                                    </div>
                                                </div>

                                                <p className='text-[24px] xl:text-[30px] font-semibold text-[#999999]'>{episode.numberEp < 10 ? `0${episode.numberEp}` : episode.numberEp}</p>
                                            </div>

                                            <div className='flex items-center justify-between'>
                                                <div className='flex flex-row items-center justify-center rounded-[8px] bg-[#141414] border border-[#262626] w-[79px] h-[33px] xl:w-[98px] xl:h-[40px]'>
                                                    <IconClockShows />
                                                    <span className='text-[12px] sm:text-[14px] xl:text-[16px] text-[#999999]'>{episode.durationEp} min</span>

                                                </div>
                                            </div>

                                            <p className='text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]'>{episode.titleEp}</p>

                                        </div>
                                    ))
                                    }
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </article>
    )
}