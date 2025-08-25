import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import IconArrowLeft from '../../assets/images/icons/arrowLeft.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';
import morbius from '../../assets/images/images-trending-now-carousel/morbius.png';
import bhaiJaan from '../../assets/images/images-trending-now-carousel/bhaijaan.png';
import mangalBhari from '../../assets/images/images-trending-now-carousel/mangalBhari.png';
import pathan from '../../assets/images/images-trending-now-carousel/pathan.png';
import antMan from '../../assets/images/images-trending-now-carousel/antMan.png';
import IconClock from '../../assets/images/icons/clock.svg?react';
import IconView from '../../assets/images/icons/view.svg?react';

export const TrendingNowCarousel = () => {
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

    const trendigNowItems = [
        { title: 'Morbius', time: '1h 30', views: 2000, image: morbius },
        { title: 'BhaiJaan', time: '1h 57', views: 1500, image: bhaiJaan },
        { title: 'Suraj Pe Mangal Bhari', time: '2h 10', views: 1800, image: mangalBhari },
        { title: 'Pathan', time: '2h 20', views: 3000, image: pathan },
        { title: 'Ant Man', time: '1h 42', views: 5000, image: antMan },
        { title: 'Pathan', time: '2h 20', views: 3000, image: pathan },

    ];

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
        1280: {
            slidesPerView: 5,
        },
    };

    return (
        <section className="flex flex-col gap-15 overflow-x-hidden">
            <article className="flex xl:flex-row flex-col xl:items-center items-start xl:space-y-0 space-y-5 xl:justify-between justify-start">
                <div className="flex flex-col ">
                    <p className="xl:text-[38px] sm:text-[28px] text-[24px] font-bold text-[#FFFFFF]">
                        Trending Now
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
                    spaceBetween={15}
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
                        setTotalSlides(trendigNowItems.length);
                    }}
                    loop={true}
                    breakpoints={swiperBreakpoints}
                >
                    {trendigNowItems.map((movie, index) => (
                        <SwiperSlide key={index}>
                            <div className="flex flex-col justify-between space-y-1 bg-[#1A1A1A] border border-[#262626] rounded-[12px] p-[0.5rem] xl:p-[1rem]">
                                <img
                                    src={movie.image}
                                    alt={`Image from category ${movie.title}`}
                                    className="w-full"
                                    height={123}
                                />
                                <div className="flex items-center justify-between space-x-1 pt-[1rem]">
                                    <div className='flex items-center justify-center space-x-1 w-[83px] h-[28px] xl:w-[108px] xl:h-[36px] bg-[#141414] rounded-[56px]'>
                                        <IconClock className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]'/>
                                        <p className='text-[12px] xl:text-[16px] text-carousel font-medium text-[#999999]'>{movie.time}min</p>
                                    </div>

                                    <div className='flex items-center justify-center space-x-1 w-[51px] h-[28px] xl:w-[64px] xl:h-[36px] bg-[#141414] rounded-[56px]'>
                                        <IconView className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]'/>
                                        <p className='text-[12px] xl:text-[16px] text-carousel font-medium text-[#999999]'>{Number(movie.views) / 1000}K</p>
                                    </div>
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