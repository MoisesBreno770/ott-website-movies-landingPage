import IconLanguage from '../../assets/images/icons/language.svg?react';

interface AvaliableLanguagesMovieDetailsProps {
    avaliableLanguages: string[];
}

export const AvaliableLanguagesMovieDetails = ({ avaliableLanguages }: AvaliableLanguagesMovieDetailsProps) => {
    return (
        <div className='flex flex-col space-y-2'>
            <div className='flex items-center space-x-1'>
                <IconLanguage />
                <p className='text-[#999999] font-medium text-[14px] sm:text-[16px] xl:text-[18px]'>Avaliable Languages</p>
            </div>
            <div className='flex flex-wrap items-center w-full gap-[1rem]'>
                {avaliableLanguages.map((avaliable, index) => (
                    <div key={index} className='h-[33px] px-[14px] flex items-center justify-center bg-[#141414] rounded-[8px]'>
                        <p className='text-[14px] xl:text-[18px] text-[#FFFFFF]'>{avaliable}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}