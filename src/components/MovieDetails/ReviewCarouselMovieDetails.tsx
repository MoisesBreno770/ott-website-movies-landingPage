import { useEffect, useRef, useState } from "react";
import IconMore from '../../assets/images/icons/more.svg?react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import IconArrowLeft from '../../assets/images/icons/arrowLeft.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';
import { RenderStars } from "../Utils/RenderStars";

type ReviewType = {
    reviewerName: string;
    reviewerCountry: string;
    stars: number;
    feedback: string;
}

interface ReviewCarouselMovieDetailsProps {
    reviews: ReviewType[];
}

const swiperBreakpoints = {
    320: {
        slidesPerView: 1,
    },
    640: {
        slidesPerView: 2,
    },
    1024: {
        slidesPerView: 2,
    },
};

export const ReviewCarouselMovieDetails = ({ reviews }: ReviewCarouselMovieDetailsProps) => {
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

    console.log(currentSlide, totalSlides);

    return (
        <article className="bg-[#1A1A1A] border border-[#262626] rounded-[12px] p-[1.5rem] xl:p-[3.2rem] flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <p className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Reviews</p>

                <button className="cursor-pointer bg-[#141414] rounded-[8px] border space-x-1 border-[#262626] w-[160px] h-[48px] xl:w-[204px] xl:h-[58px] flex items-center justify-center">
                    <IconMore className="w-[24px] h-[24px] xl:w-[30px] xl:h-[30px]" />
                    <span className="text-[14px] xl:text-[18px] text-[#FFFFFF] font-medium">Add Your Review</span>
                </button>

            </div>

            <Swiper
                modules={[Navigation, Pagination]}
                ref={swiperRef}
                slidesPerView={8}
                spaceBetween={20}
                pagination={{
                    el: paginationRef.current,
                    clickable: true,
                }}
                breakpoints={swiperBreakpoints}
                onBeforeInit={(swiper) => {
                    if (typeof swiper.params.pagination === 'object' && swiper.params.pagination !== null) {
                        swiper.params.pagination.el = paginationRef.current;
                    }
                }}
                onSlideChange={(swiper) => {
                    setCurrentSlide(swiper.realIndex);
                    setTotalSlides(reviews.length);
                }}
                style={{ width: '100%' }}
                loop={true}
            >
                {reviews.map((review, index) => (
                    <SwiperSlide key={index}>
                        <div className="bg-[#0F0F0F] border border-[#262626] rounded-[12px] flex flex-col gap-[1.25rem] p-[1.25rem] xl:p-[2.5rem] h-full">
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col">
                                    <p className="text-[#FFFFFF] font-medium text-[14px] sm:text-[16px] xl:text-[18px]">{review.reviewerName}</p>
                                    <p className="text-[#999999] font-medium text-[14px] sm:text-[16px] xl:text-[18px]">From {review.reviewerCountry}</p>
                                </div>

                                <div className="bg-[#141414] border border-[#262626] rounded-[51px] flex items-center justify-center w-[112.64px] h-[29px] xl:w-[147.12px] xl:h-[39px] space-x-1">
                                    <RenderStars rating={review.stars} h="h-[14px]" w="w-[14px]" xlW="xl:w-[18px]" xlH="xl:h-[18px]" />
                                    <span className="text-[#999999] font-medium text-[14px] xl:text-[18px]">{review.stars}</span>
                                </div>
                            </div>

                            <p className="text-[#999999] text-[14px] sm:text-[16px] xl:text-[18px]">{review.feedback}</p>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className="flex items-center justify-center w-full">
                <div className="flex items-center justify-center gap-1">
                    <button
                        onClick={goToPrev}
                        className='bg-[#141414] cursor-pointer border border-[#262626] rounded-full flex items-center justify-center w-[44px] h-[44px] xl:w-[52px] xl:h-[52px]'>
                        <IconArrowLeft className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />
                    </button>

                    <div
                        ref={paginationRef}
                        className="custom-swiper-pagination flex space-x-4 justify-center items-center z-50 !static"
                    />

                    <button
                        onClick={goToNext}
                        className='bg-[#141414] cursor-pointer border border-[#262626] rounded-full flex items-center justify-center w-[44px] h-[44px] xl:w-[52px] xl:h-[52px]'>

                        <IconArrowRight className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]' />
                    </button>
                </div>

            </div>
        </article>
    )
}