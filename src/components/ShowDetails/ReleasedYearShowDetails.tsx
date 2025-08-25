import IconCalendar from '../../assets/images/icons/calendar.svg?react';

interface ReleasedYearShowDetailsProps {
    releasedYear: number;
}

export const ReleasedYearShowDetails = ({ releasedYear }: ReleasedYearShowDetailsProps) => {
    return (
        <div className='flex flex-col space-y-2'>
            <div className='flex items-center space-x-1'>
                <IconCalendar/>
                <p className='text-[#999999] font-medium text-[14px] sm:text-[16px] xl:text-[18px]'>Released Year</p>
            </div>
            <p className='text-[#FFFFFF] font-semibold text-[16px] xl:text-[20px]'>{releasedYear}</p>
        </div>
    );
}