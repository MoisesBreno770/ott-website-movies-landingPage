import IconGenres from '../../assets/images/icons/genres.svg?react';

interface GenresMovieDetailsProps {
    genres: string[];
}

export const GenresMovieDetails = ({ genres }: GenresMovieDetailsProps) => {
    return (
        <div className='flex flex-col space-y-2'>
            <div className='flex items-center space-x-1'>
                <IconGenres />
                <p className='text-[#999999] font-medium text-[14px] sm:text-[16px] xl:text-[18px]'>Genres</p>
            </div>
            <div className='flex flex-wrap items-center w-full gap-[1rem]'>
                {genres.map((genre, index) => (
                    <div key={index} className='h-[33px] px-[14px] flex items-center justify-center bg-[#141414] rounded-[8px]'>
                        <p className='text-[14px] xl:text-[18px] text-[#FFFFFF]'>{genre}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}