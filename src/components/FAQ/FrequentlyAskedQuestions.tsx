import { useState } from "react";
import { faqQuestions } from "../../data/faqQuestions";
import IconMore from '../../assets/images/icons/more.svg?react';
import IconSub from '../../assets/images/icons/sub.svg?react';

export const FrequentlyAskedQuestions = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex(prevIndex => (prevIndex === index ? null : index));
    };

    return (
        <section className="flex flex-col gap-20 overflow-x-hidden">
            <article className="flex xl:flex-row flex-col xl:items-center items-start xl:space-y-0 space-y-5 xl:justify-between justify-start">
                <div className="flex flex-col space-y-3 xl:w-[80%] w-full">
                    <p className="xl:text-[38px] sm:text-[28px] text-[20px] font-bold text-[#FFFFFF]">
                        Frequently Asked Questions
                    </p>
                    <p className="xl:text-[18px] sm:text-[16px] text-[14px] text-[#999999] text-left">
                        Got questions? We've got answers! Check out our FAQ section to find answers to the most common questions about StreamVibe.
                    </p>
                </div>
                <button className="cursor-pointer rounded-[8px] bg-[#E50000] xl:w-[176px] xl:h-[63px] w-[149px] h-[40px] text-[#FFFFFF] font-semibold xl:text-[18px] text-[14px]">
                    Ask a Question
                </button>
            </article>

            <article className="grid xl:grid-cols-2 xl:grid-rows-4 grid-cols-1 grid-rows-8 grid-flow-col gap-4 xl:gap-x-[80px] gap-x-0">
                {faqQuestions.map((value, index) => (
                    <div key={index} onClick={() => toggleItem(index)} className="flex flex-col w-full pt-[2rem] pb-[2rem] px-0 xl:px-[2rem] justify-between border-gradiente transition-all duration-300 ease-in-out">
                        <div className="flex items-center justify-between w-full">
                            <div className={`flex ${openIndex === index ? 'xl:items-start items-center': 'xl:items-start items-center'} space-x-5`}>
                                <div className="bg-[#1F1F1F] rounded-[10px] border border-[#262626] w-[44px] h-[46px] sm:w-[52px] sm:h-[54px] xl:w-[66px] xl:h-[67px] flex items-center justify-center">
                                    <span className="text-[16px] xl:text-[20px] font-semibold text-[#FFFFFF]">{(index + 1).toString().padStart(2, '0')}</span>
                                </div>

                                <div className="flex flex-col">
                                    <p className="font-medium text-[#FFFFFF] text-[18px] sm:text-[20px] xl:text-[22px]">{value.title}</p>
                                </div>
                            </div>

                            <div className={`cursor-pointer w-fit ${openIndex === index ? 'xl:self-start self-center' : 'xl:self-start self-center'}`}>
                                {openIndex === index ? <IconSub /> : <IconMore />}
                            </div>
                        </div>
                        <div
                            className={`overflow-hidden transition-all px-0 xl:px-[5rem] mt-[10px] xl:mt-[-10px] duration-300 ease-in-out ${openIndex === index ? 'h-auto opacity-100 block' : 'h-0 opacity-0 hidden'
                                }`}
                        >
                            {openIndex === index && <p className="text-[#999999] text-[14px] sm:text-[16px] xl:text-[18px]">{value.content}</p>}
                        </div>
                    </div>
                ))}
            </article>
        </section>
    );
}
