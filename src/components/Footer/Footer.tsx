import IconFacebook from '../../assets/images/icons/facebook.svg?react';
import IconTwitter from '../../assets/images/icons/twitter.svg?react';
import IconLinkedin from '../../assets/images/icons/linkedin.svg?react';

export const Footer = () => {
    return (
        <footer className="xl:px-[10.125rem] paddingX px-[2rem] pt-[5rem] pb-[3rem] mt-[3rem] xl:mt-[10rem] bg-[#0F0F0F] w-full overflow-x-hidden flex flex-col justify-between gap-[100px]">
            <div className="grid grid-rows-3 grid-cols-2 sm:grid-rows-2 sm:grid-cols-3 xl:grid-rows-1 xl:grid-cols-6 gap-[2rem]">
                <nav aria-labelledby='Home' className="flex flex-col space-y-4">
                    <p className="text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]">Home</p>
                    <ul className="flex flex-col space-y-2">
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Categories</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Devices</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Pricing</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">FAQ</a></li>
                    </ul>
                </nav>

                <nav aria-labelledby='Movies' className="flex flex-col space-y-4">
                    <p className="text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]">Movies</p>
                    <ul className="flex flex-col space-y-2">
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Gernes</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Trending</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">New Release</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Popular</a></li>
                    </ul>
                </nav>

                <nav aria-labelledby='Shows' className="flex flex-col space-y-4">
                    <p className="text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]">Shows</p>
                    <ul className="flex flex-col space-y-2">
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Gernes</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Trending</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">New Release</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Popular</a></li>
                    </ul>
                </nav>

                <nav aria-labelledby='Support' className="flex flex-col space-y-4">
                    <p className="text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]">Support</p>
                    <ul className="flex flex-col space-y-2">
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Contact Us</a></li>
                    </ul>
                </nav>

                <nav aria-labelledby='Subscription' className="flex flex-col space-y-4">
                    <p className="text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]">Subscription</p>
                    <ul className="flex flex-col space-y-2">
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Plans</a></li>
                        <li><a href="#" className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Features</a></li>
                    </ul>
                </nav>

                <nav aria-labelledby='Connect With Us' className="flex flex-col space-y-4">
                    <p className="text-[16px] sm:text-[18px] xl:text-[20px] font-semibold text-[#FFFFFF]">Connect With Us</p>
                    <ul className="flex items-center space-x-3">
                        <li><a href="#" className="w-[44px] h-[44px] xl:w-[56px] xl:h-[56px] bg-[#1A1A1A] border border-[#262626] flex items-center justify-center rounded-[8px]"><IconFacebook className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]'/></a></li>
                        <li><a href="#" className="w-[44px] h-[44px] xl:w-[56px] xl:h-[56px] bg-[#1A1A1A] border border-[#262626] flex items-center justify-center rounded-[8px]"><IconTwitter className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]'/></a></li>
                        <li><a href="#" className="w-[44px] h-[44px] xl:w-[56px] xl:h-[56px] bg-[#1A1A1A] border border-[#262626] flex items-center justify-center rounded-[8px]"><IconLinkedin className='w-[20px] h-[20px] xl:w-[24px] xl:h-[24px]'/></a></li>
                    </ul>
                </nav>
            </div>

            <div className="flex flex-col xl:flex-row flex-start xl:items-center xl:space-y-0 space-y-3 justify-between pt-[1.5rem] border-t border-[#262626] text-[#999999] text-[14px] xl:text-[18px]">
                <div>
                    <p>@2023 streamvib, All Rights Reserved</p>
                </div>

                <div className="flex items-center justify-between space-x-5">
                    <p>Terms of Use</p>
                    <p>Privacy Policy</p>
                    <p>Cookie Policy</p>
                </div>
            </div>
        </footer>
    );
};