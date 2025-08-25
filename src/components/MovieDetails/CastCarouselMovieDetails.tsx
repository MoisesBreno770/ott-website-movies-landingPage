import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import IconArrowLeft from '../../assets/images/icons/arrowLeft.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';

type CastType = {
    name: string;
    imageUrl: string;
}

interface CastCarouselMovieDetailsProps {
    cast: CastType[];
}

const swiperBreakpoints = {
    320: {
        slidesPerView: 4,
    },
    640: {
        slidesPerView: 5,
    },
    1024: {
        slidesPerView: 8,
    },
};

export const CastCarouselMovieDetails = ({ cast }: CastCarouselMovieDetailsProps) => {
    const swiperRef = useRef<any>(null);
    const paginationRef = useRef<HTMLDivElement | null>(null);
    const [currentSlide, setCurrentSlide] = useState<number>(0);
    const [totalSlides, setTotalSlides] = useState<number>(1);

    const goToNext = () => {
        swiperRef.current.swiper.slideNext();
    };

    const goToPrev = () => {
        swiperRef.current.swiper.slidePrev();
    };

    useEffect(() => {
        const swiper = swiperRef.current?.swiper;
        if (
            swiper &&
            paginationRef.current &&
            typeof swiper.params.pagination !== 'boolean'
        ) {
            swiper.params.pagination.el = paginationRef.current;
            swiper.pagination.init();
            swiper.pagination.render();
            swiper.pagination.update();
        }
    }, []);

    console.log(currentSlide, totalSlides)

    return (
        <article className="bg-[#1A1A1A] border border-[#262626] rounded-[12px] p-[1.5rem] xl:p-[3.2rem] flex flex-col space-y-5">
            <div className="flex items-center justify-between">
                <p className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Cast</p>

                <div className="flex items-center space-x-2">
                    <button
                        onClick={goToPrev}
                        className='bg-[#141414] cursor-pointer border border-[#262626] rounded-full flex items-center justify-center w-[44px] h-[44px] xl:w-[52px] xl:h-[52px]'>
                        <IconArrowLeft className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />
                    </button>

                    <button
                        onClick={goToNext}
                        className='bg-[#141414] cursor-pointer border border-[#262626] rounded-full flex items-center justify-center w-[44px] h-[44px] xl:w-[52px] xl:h-[52px]'>

                        <IconArrowRight className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />
                    </button>
                </div>
            </div>

            <Swiper
                modules={[Navigation]}
                ref={swiperRef}
                slidesPerView={8}
                spaceBetween={20}
                breakpoints={swiperBreakpoints}
                onSlideChange={(swiper) => {
                    setCurrentSlide(swiper.realIndex);
                    setTotalSlides(cast.length);
                }}
                style={{ width: '100%' }}
                loop={true}
            >
                {cast.map((castMember, index) => (
                    <SwiperSlide key={index}>
                        <img src={castMember.imageUrl} alt={`Cast member ${castMember.name}`} className='!w-[70px] !h-[75px] sm:!w-[87.5px] sm:!-h[89px] xl:!w-[102px] xl:!h-[109px]' />
                    </SwiperSlide>
                ))}
            </Swiper>

        </article>
    )
}