interface Music {
    name: string;
    country: string;
    imgMusic: string;
}

interface MusicMovieDetailsProps {
    music: Music;
}

export const MusicMovieDetails = ({ music }: MusicMovieDetailsProps) => {
    return (
        <div className='flex flex-col space-y-2'>
            <p className='text-[#999999] font-medium text-[14px] sm:text-[16px] xl:text-[18px]'>Music</p>
            
            <div className='flex items-center space-x-3 w-full p-[14px] bg-[#141414] border border-[#262626] rounded-[8px]'>
                <img src={music.imgMusic} alt={music.name} className="w-[47.13px] h-[50px] xl:w-[56.56px] xl:h-[60px]"/>
                <div className="flex flex-col">
                    <p className="font-medium text-[16px] xl:text-[18px] text-[#FFFFFF]">{music.name}</p>
                    <p className="font-medium text-[14px] xl:text-[16px] text-[#999999]">From {music.country}</p>
                </div>
            </div>
        </div>
    );
}