import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import IconArrowLeft from '../../assets/images/icons/arrowLeft.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';
import adipurush from '../../assets/images/images-new-releases-carousel/adipurush.png';
import movieGun from '../../assets/images/images-new-releases-carousel/movieGun.png';
import sinCity from '../../assets/images/images-new-releases-carousel/sinCity.png';
import tomorrowWar from '../../assets/images/images-new-releases-carousel/tomorrowWar.png';
import misfire from '../../assets/images/images-new-releases-carousel/misfire.png';

export const NewReleasesCarousel = () => {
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

    const newReleasesItems = [
        { title: 'Adipurush', launch: 'Released at 14 April 2023', image: adipurush },
        { title: 'Movie Gun', launch: 'Released at 22 April 2023', image: movieGun },
        { title: 'Sin City', launch: 'Released at 13 April 2023', image: sinCity },
        { title: 'Tomorrow War', launch: 'Released at 19 April 2023', image: tomorrowWar },
        { title: 'Misfire', launch: 'Released at 11 April 2023', image: misfire },
        { title: 'Tomorrow War', launch: 'Released at 19 April 2023', image: tomorrowWar },

    ];

    const swiperBreakpoints = {
        320: {
            slidesPerView: 1.8,
        },
        640: {
            slidesPerView: 5,
        },
        1024: {
            slidesPerView: 5,
        },
    };

    return (
        <section className="flex flex-col gap-15 overflow-x-hidden">
            <article className="flex xl:flex-row flex-col xl:items-center items-start xl:space-y-0 space-y-5 xl:justify-between justify-start">
                <div className="flex flex-col ">
                    <p className="xl:text-[38px] sm:text-[28px] text-[24px] font-bold text-[#FFFFFF]">
                        New Realeses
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
                        setTotalSlides(newReleasesItems.length);
                    }}
                    loop={true}
                    breakpoints={swiperBreakpoints}
                >
                    {newReleasesItems.map((movie, index) => (
                        <SwiperSlide key={index}>
                            <div className="flex flex-col justify-between space-y-1 bg-[#1A1A1A] border border-[#262626] rounded-[12px] p-[0.5rem] xl:p-[1rem]">
                                <img
                                    src={movie.image}
                                    alt={`Image from category ${movie.title}`}
                                    className="w-full"
                                    height={123}
                                />
                                <div className="bg-[#141414] rounded-[51px] w-full mt-[1rem] text-center py-[5px] px-[5px]">
                                    <p className='text-[12px] xl:text-[16px] text-carousel font-medium text-[#999999]'>{movie.launch}</p>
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