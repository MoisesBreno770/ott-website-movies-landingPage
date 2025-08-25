import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import IconArrowLeft from '../../assets/images/icons/arrowLeft.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';

type GenreItem = {
    category: string;
    images: string[]; 
  };

interface PopularTop10GenresCarouselProps {
    title: string;
    popularTop10GenresItems: GenreItem[];
}

export const PopularTop10GenresCarousel = ({ title, popularTop10GenresItems }: PopularTop10GenresCarouselProps) => {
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

    const swiperBreakpoints = {
        320: {
            slidesPerView: 1.9,
        },
        640: {
            slidesPerView: 4,
        },
        1024: {
            slidesPerView: 4,
        },
    };

    return (
        <section className="flex flex-col gap-15 overflow-x-hidden">
            <article className="flex xl:flex-row flex-col xl:items-center items-start xl:space-y-0 space-y-5 xl:justify-between justify-start">
                <div className="flex flex-col ">
                    <p className="xl:text-[38px] sm:text-[28px] text-[24px] font-bold text-[#FFFFFF]">
                        {title}
                    </p>
                </div>

                <div className="xl:flex hidden justify-between xl:self-end self-start items-center gap-2 bg-[#0F0F0F] border border-[#1F1F1F] rounded-[12px] px-3 py-4">
                    <button
                        onClick={goToPrev}
                        className="bg-[#1A1A1A] flex items-center justify-center p-[14px] rounded-[8px] cursor-pointer"
                    >
                        <IconArrowLeft />
                    </button>

                    <div
                        ref={paginationRef}
                        className="custom-swiper-pagination flex space-x-4 justify-center items-center z-50 !static"
                    />

                    <button
                        onClick={goToNext}
                        className="bg-[#1A1A1A] flex items-center justify-center p-[14px] rounded-[8px] cursor-pointer"
                    >
                        <IconArrowRight />
                    </button>
                </div>
            </article>

            <article>
                <Swiper
                    ref={swiperRef}
                    modules={[Pagination]}
                    spaceBetween={20}
                    pagination={{
                        el: paginationRef.current,
                        clickable: true,
                    }}
                    onBeforeInit={(swiper) => {
                        if (typeof swiper.params.pagination === 'object' && swiper.params.pagination !== null) {
                            swiper.params.pagination.el = paginationRef.current;
                        }
                    }}
                    onSlideChange={(swiper) => {
                        setCurrentSlide(swiper.realIndex);
                        setTotalSlides(popularTop10GenresItems.length);
                    }}
                    loop={true}
                    breakpoints={swiperBreakpoints}
                >
                    {popularTop10GenresItems.map((categoryMovies, index) => (
                        <SwiperSlide key={index}>
                            <div className="flex flex-col justify-between space-y-1 bg-[#1A1A1A] border border-[#262626] rounded-[12px] p-[0.5rem] xl:p-[1rem]">
                                <div className="relative grid grid-cols-2 grid-rows-2 gap-4">
                                    {categoryMovies.images.map((img, imgIndex) => (
                                        <img
                                            src={img}
                                            alt={`Image from category ${categoryMovies.category}`}
                                            key={imgIndex}
                                            className="w-full"
                                            height={123}
                                        />
                                    ))}
                                    <div
                                        className="absolute bottom-0 left-0 w-full h-2/3 pointer-events-none"
                                        style={{
                                            background: `linear-gradient(to top, #141414 0%, rgba(20, 20, 20, 0) 100%)`,
                                        }}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className='flex flex-col space-y-3 mt-[-3px]'>
                                        <div>
                                            <div className='bg-[#E50000] w-[66px] h-[25px] xl:w-[86px] xl:h-[32px] flex items-center justify-center rounded-[5px]'>
                                                <span className='font-semibold text-[12px] xl:text-[16px] text-[#FFFFFF]'>Top 10 In</span>
                                            </div>
                                        </div>
                                        <p className="xl:text-[18px] sm:text-[16px] text-[14px] font-semibold text-[#FFFFFF]">
                                            {categoryMovies.category}
                                        </p>
                                    </div>

                                    <IconArrowRight className="cursor-pointer xl:w-[30px] sm:w-[24px] w-[20px] xl:h-[30px] sm:h-[24px] h-[20px]" />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </article>

            <div className="w-[100%] mt-[-50px] xl:hidden flex justify-center items-center">
                <progress
                    className="w-[50%] h-[5px] appearance-none [&::-webkit-progress-bar]:bg-[#333333] [&::-webkit-progress-value]:bg-[#E50000] rounded-[20px] overflow-hidden transition-opacity duration-300 ease-in-out"
                    value={currentSlide + 1}
                    max={totalSlides}
                />
            </div>
        </section>
    );
}