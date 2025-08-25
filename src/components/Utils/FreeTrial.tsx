import { useEffect, useState } from 'react';
import bgFreeTrial from '../../assets/images/bgFreeTrial.png';
import bgFreeTrialMobile from '../../assets/images/bgFreeTrialMobile.png';

export const FreeTrial = () => {
    const [isDesktop, setIsDesktop] = useState<boolean>(window.innerWidth > 768);

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 768);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const backgroundImage = isDesktop ? bgFreeTrial : bgFreeTrialMobile;

    return (
        <section className="flex flex-col gap-20 h-[344px] xl:h-[236px] justify-center px-[2rem] xl:px-[5rem] bg-[length:100%_100%] bg-center rounded-[12px] overflow-x-hidden" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <article className="flex xl:flex-row flex-col xl:items-center items-start xl:space-y-0 space-y-5 xl:justify-between justify-start">
                <div className="flex flex-col space-y-3 xl:w-[80%] w-full text-center xl:text-start">
                    <p className="xl:text-[48px] sm:text-[28px] text-[24px] font-bold text-[#FFFFFF]">
                        Start your free trial today!
                    </p>
                    <p className="xl:text-[18px] sm:text-[16px] text-[14px] text-[#999999] text-center xl:text-left">
                        This is a clear and concise call to action that encourages users to sign up for a free trial of StreamVibe.
                    </p>
                </div>

                <button className='cursor-pointer mt-[30px] xl:mt-0 self-center xl:w-[188px] xl:h-[63px] w-[149px] h-[49px] flex items-center justify-center bg-[#E50000] rounded-[8px] font-semibold text-[14px] sm:text-[16px] xl:text-[18px] text-[#FFFFFF]'>
                    Start a Free Trial
                </button>
            </article>
        </section>
    )
}