import IconPlay from '../../assets/images/icons/play.svg?react';
import IconMore from '../../assets/images/icons/more.svg?react';
import IconLike from '../../assets/images/icons/like.svg?react';
import IconAudio from '../../assets/images/icons/audio.svg?react';

type mediaTypeArray = {
    title: string;
    description: string;
    poster: string;
}

interface HeaderBackgroundMovieShowProps {
    mediaType : mediaTypeArray;
}

export const HeaderBackgroundMovieShow = ({ mediaType  }: HeaderBackgroundMovieShowProps) => {
    return (
        <section style={{ backgroundImage: `url(${mediaType.poster})` }} className="bg-center bg-[length:100%_100%] h-[468px] xl:h-[835px] w-full flex flex-col justify-end">
            <article className="flex flex-col items-center justify-center space-y-3 pb-[1.5rem] xl:pb-[2rem]">
                <p className="text-[24px] sm:text-[30px] xl:text-[38px] font-bold text-center">
                    {mediaType.title}
                </p>
                <p className="text-[18px] font-medium text-[#999999] text-center w-[100%] hidden xl:block">
                    {mediaType.description}
                </p>
                <div className="w-full pt-0 xl:pt-[2rem] px-[2rem] flex flex-col xl:flex-row items-start xl:items-center justify-center space-x-0 xl:space-x-5 space-y-5 xl:space-y-0">
                    <button className="cursor-pointer flex items-center justify-center space-x-1 bg-[#E50000] rounded-[8px] w-full xl:w-[157px] h-[52px] x:h-[56px]">
                        <IconPlay className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                        <span className="font-semibold text-[14px] xl:text-[18px] text-[#FFFFFF]">Play Now</span>
                    </button>
                    <div className="flex justify-center items-stretch space-x-3 w-full xl:w-auto">
                        <button className="cursor-pointer bg-[#0F0F0F] w-[48px] h-[48px] xl:w-[56px] xl:h-[56px] border border-[#262626] rounded-[8px] flex items-center justify-center">
                            <IconMore className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                        </button>
                        <button className="cursor-pointer bg-[#0F0F0F] w-[48px] h-[48px] xl:w-[56px] xl:h-[56px] border border-[#262626] rounded-[8px] flex items-center justify-center">
                            <IconLike className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                        </button>
                        <button className="cursor-pointer bg-[#0F0F0F] w-[48px] h-[48px] xl:w-[56px] xl:h-[56px] border border-[#262626] rounded-[8px] flex items-center justify-center">
                            <IconAudio className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                        </button>
                    </div>
                </div>
            </article>
        </section>
    )
}