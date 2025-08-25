import { deviceExperienceItems } from "../../data/deviceExperienceItems"

export const ProvideStreamingCards = () => {
    
    return (
        <section className="flex flex-col gap-20 overflow-x-hidden">
            <article className="flex flex-col space-y-3 !w-full">
                <p className="xl:text-[38px] sm:text-[28px] text-[20px] font-bold text-[#FFFFFF]">We Provide you streaming experience across various devices.</p>
                <p className="xl:text-[18px] sm:text-[16px] text-[14px] text-[#999999] xl:w-[80%] w-[100%]">
                    With StreamVibe, you can enjoy your favorite movies and TV shows anytime, anywhere. Our platform is designed to be compatible with a wide range of devices, ensuring that you never miss a moment of entertainment.
                </p>
            </article>

            <article className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {deviceExperienceItems.map((value, index) => (
                    <div key={index} className="flex flex-col rounded-[12px] px-[2rem] h-[283px] pt-[3rem] pb-[3rem] space-y-5 background-custom">
                        <div className="flex items-center space-x-5">
                            <div className="xl:w-[72px] xl:h-[72px] sm:w-[54px] sm:h-[54px] w-[44px] h-[44px] flex items-center justify-center border border-[#1F1F1F] rounded-[12px] bg-[#141414]">
                                <value.icon className="xl:w-[40px] xl:h-[40px] sm:w-[30px] sm:h-[30px] w-[24px] h-[24px]"/>
                            </div>
                            <p className="xl:text-[24px] sm:text-[20px] text-[18px] font-semibold text-[#FFFFFF]">{value.label}</p>
                        </div>
                        <p className="xl:text-[18px] sm:text-[16px] text-[14px] text-[#999999] w-full">{value.span}</p>
                    </div>
                ))}
            </article>
        </section>
    )
}