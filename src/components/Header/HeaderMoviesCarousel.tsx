import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useEffect, useRef, useState } from 'react';
import bgAvengers from '../../assets/images/images-bgCarouselMoviesShows/bg-avengers.png';
import bgKantara from '../../assets/images/images-bgCarouselMoviesShows/bg-Kantara.png';
import bgStrangerThings from '../../assets/images/images-bgCarouselMoviesShows/bg-StrangerThings.png';
import bgAvengersMobile from '../../assets/images/images-bgCarouselMoviesShows/bg-avengers-mobile.png';
import bgKantaraMobile from '../../assets/images/images-bgCarouselMoviesShows/bg-Kantara-mobile.png';
import bgStrangerThingsMobile from '../../assets/images/images-bgCarouselMoviesShows/bg-StrangerThings-mobile.png';
import IconArrowLeft from '../../assets/images/icons/arrowLeft.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';
import IconPlay from '../../assets/images/icons/play.svg?react';
import IconMore from '../../assets/images/icons/more.svg?react';
import IconLike from '../../assets/images/icons/like.svg?react';
import IconAudio from '../../assets/images/icons/audio.svg?react';

export const HeaderMoviesCarousel = () => {
  const swiperRef = useRef<any>(null);
  const paginationRef = useRef<HTMLDivElement | null>(null);

  const goToNext = () => {
    swiperRef.current.swiper.slideNext();
  };

  const goToPrev = () => {
    swiperRef.current.swiper.slidePrev();
  };

  const [movieImages, setMovieImages] = useState({
    avengers: bgAvengers,
    kantara: bgKantara,
    strangerThings: bgStrangerThings,
  });

  const updateImageForScreenSize = () => {
    const isMobile = window.innerWidth <= 768;

    setMovieImages({
      avengers: isMobile ? bgAvengersMobile : bgAvengers,
      kantara: isMobile ? bgKantaraMobile : bgKantara,
      strangerThings: isMobile ? bgStrangerThingsMobile : bgStrangerThings,
    });
  };

  useEffect(() => {
    updateImageForScreenSize();
    const handleResize = () => updateImageForScreenSize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const allImagesWithTitles = [
    {
      title: 'Avengers : Endgame',
      sinopse: `With the help of remaining allies, the Avengers must assemble once more in order to undo Thanos's actions and undo
      the chaos to the universe, no matter what consequences may be in store, and no matter who they face... Avenge the fallen.`,
      image: movieImages.avengers,
    },
    {
      title: 'Kantara',
      sinopse: `In a village caught between ancient traditions and modern greed, a guardian emerges to defend sacred land. As 
      divine forces awaken and tensions rise, he must embrace his destiny to restore balance, protect his people, and honor the 
      spiritual bond that holds it all together.`,
      image: movieImages.kantara,
    },
    {
      title: 'Stranger Things',
      sinopse: `When a boy vanishes without a trace, his friends uncover a secret government experiment and a gate to another 
      world. As strange creatures emerge and reality begins to collapse, they must face fears, fight darkness, and hold on to 
      each other to survive what's coming.`,
      image: movieImages.strangerThings,
    },
  ];

  return (
    <article className="relative">
      <div className="absolute hidden z-[100000] bottom-5 left-0 px-[1rem] sm:px-[2.5rem] w-full xl:flex justify-between items-center gap-2 rounded-[12px]">
        <button
          onClick={goToPrev}
          className="bg-[#0F0F0F] flex items-center justify-center p-[14px] rounded-[8px] cursor-pointer"
        >
          <IconArrowLeft />
        </button>

        <div
          ref={paginationRef}
          className="custom-swiper-pagination flex space-x-4 justify-center items-center z-50 !static"
        />

        <button
          onClick={goToNext}
          className="bg-[#0F0F0F] flex items-center justify-center p-[14px] rounded-[8px] cursor-pointer"
        >
          <IconArrowRight />
        </button>
      </div>

      <Swiper
        ref={swiperRef}
        modules={[Pagination]}
        pagination={{
          el: paginationRef.current,
          clickable: true,
        }}
        onBeforeInit={(swiper) => {
          if (typeof swiper.params.pagination === 'object' && swiper.params.pagination !== null) {
            swiper.params.pagination.el = paginationRef.current;
          }
        }}
        loop={true}
      >
        {allImagesWithTitles.map((movie, index) => (
          <SwiperSlide key={index}>
            <div
              style={{ backgroundImage: `url(${movie.image})` }}
              className="bg-center bg-[length:100%_100%] h-[468px] xl:h-[835px] w-full flex flex-col justify-end"
            >
              <div className="flex flex-col items-center justify-center space-y-3 pb-[3rem] xl:pb-[6rem]">
                <p className="text-[24px] sm:text-[30px] xl:text-[38px] font-bold text-center">
                  {movie.title}
                </p>
                <p className="text-[18px] font-medium text-[#999999] text-center w-[75%] hidden xl:block">
                  {movie.sinopse}
                </p>
                <div className="w-full pt-0 xl:pt-[2rem] px-[2rem] flex flex-col xl:flex-row items-start xl:items-center justify-center space-x-0 xl:space-x-5 space-y-5 xl:space-y-0">
                  <button className="cursor-pointer flex items-center justify-center space-x-1 bg-[#E50000] rounded-[8px] w-full xl:w-[157px] h-[52px] x:h-[56px]">
                    <IconPlay className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                    <span className="font-semibold text-[14px] xl:text-[18px] text-[#FFFFFF]">Play Now</span>
                  </button>
                  <div className="flex justify-center items-stretch space-x-3 w-full xl:w-auto">
                    <button className="cursor-pointer bg-[#0F0F0F] w-[48px] h-[48px] xl:w-[56px] xl:h-[56px] border border-[#262626] rounded-[8px] flex items-center justify-center">
                      <IconMore className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                    </button>
                    <button className="cursor-pointer bg-[#0F0F0F] w-[48px] h-[48px] xl:w-[56px] xl:h-[56px] border border-[#262626] rounded-[8px] flex items-center justify-center">
                      <IconLike className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                    </button>
                    <button className="cursor-pointer bg-[#0F0F0F] w-[48px] h-[48px] xl:w-[56px] xl:h-[56px] border border-[#262626] rounded-[8px] flex items-center justify-center">
                      <IconAudio className="w-[24px] h-[24px] xl:w-[28px] xl:h-[24px]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </article>
  );
};
