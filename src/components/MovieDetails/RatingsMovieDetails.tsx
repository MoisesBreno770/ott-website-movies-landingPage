import IconStar from '../../assets/images/icons/starRating.svg?react';
import { RenderStars } from '../Utils/RenderStars';
interface Rating {
    source: string;
    stars: number;
}

interface RatingsMovieDetailsProps {
    ratings: Rating[];
}

export const RatingsMovieDetails = ({ ratings }: RatingsMovieDetailsProps) => {
    return (
        <div className='flex flex-col space-y-2'>
            <div className='flex items-center space-x-1'>
                <IconStar />
                <p className='text-[#999999] font-medium text-[14px] sm:text-[16px] xl:text-[18px]'>Ratings</p>
            </div>
            <div className='flex justify-between items-center w-full gap-[1rem]'>
                {ratings.map((rating, index) => (
                    <div key={index} className='bg-[#141414] rounded-[8px] w-[147px] h-[68px] sm:w-[160px] sm:h-[77px] xl:w-full xl:h-[96px] p-[1rem] paddingCarousel flex flex-col justify-center'>
                        <p className='font-semibold text-[14px] sm:text-[16px] xl:text-[20px] text-[#FFFFFF]'>{rating.source}</p>
                        <div className='flex items-center space-x-1'>
                            <RenderStars rating={rating.stars} w="w-[18px]" h="h-[18px]" xlW="xl:w-[18px]" xlH="xl:h-[18px]"/>
                            <p className='font-medium text-[14px] xl:text-[20px] text-[#FFFFFF]'>{rating.stars}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}