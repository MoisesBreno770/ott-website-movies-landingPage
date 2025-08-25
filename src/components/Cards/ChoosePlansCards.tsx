import { useState } from "react";

export type BillingCycle = 'monthly' | 'yearly';

export type Plan = {
    title: string;
    description: string;
    monthlyPrice: number;
    yearlyPrice: number;
};

export const ChoosePlansCards = () => {
    const [billingCycle, setBillingCycle] = useState('monthly');

    const plans: Plan[] = [
        {
            title: "Basic Plan",
            description: "Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.",
            monthlyPrice: 9.99,
            yearlyPrice: 99.99,
        },
        {
            title: "Standard Plan",
            description: "Access to a wider selection of movies and shows, including most new releases and exclusive content",
            monthlyPrice: 12.99,
            yearlyPrice: 129.99,
        },
        {
            title: "Premium Plan",
            description: "Access to a widest selection of movies and shows, including all new releases and Offline Viewing",
            monthlyPrice: 14.99,
            yearlyPrice: 149.99,
        },
    ];

    return (
        <section className="flex flex-col gap-20 overflow-x-hidden">
            <article className="flex xl:flex-row flex-col xl:items-center items-start xl:space-y-0 space-y-5 xl:justify-between justify-start">
                <div className="flex flex-col space-y-3 xl:w-[80%] w-full">
                    <p className="xl:text-[38px] sm:text-[28px] text-[24px] font-bold text-[#FFFFFF]">
                        Choose the plan that's right for you
                    </p>
                    <p className="xl:text-[18px] sm:text-[16px] text-[14px] text-[#999999] text-left">
                        Join StreamVibe and select from our flexible subscription options tailored to suit your viewing preferences. Get ready for non-stop entertainment!
                    </p>
                </div>

                <div className="flex items-center justify-center bg-[#0F0F0F] rounded-[10px] border border-[#262626] w-[190px] h-[61px] xl:w-[237px] xl:h-[75px]">
                    <button
                        className={`cursor-pointer w-[94px] h-[45px] xl:w-[118px] xl:h-[55px] rounded-[10px] text-[14px] xl:text-[18px] font-medium transition ${billingCycle === 'monthly' ? 'bg-[#1F1F1F] text-[#FFFFFF]' : 'text-[#999999]'
                            }`}
                        onClick={() => setBillingCycle('monthly')}
                    >
                        Monthly
                    </button>
                    <button
                        className={`cursor-pointer w-[99px] h-[55px] rounded-[10px] text-[18px] font-medium transition ${billingCycle === 'yearly' ? 'bg-[#1F1F1F] text-[#FFFFFF]' : 'text-[#999999]'
                            }`}
                        onClick={() => setBillingCycle('yearly')}
                    >
                        Yearly
                    </button>
                </div>
            </article>

            <article className="grid xl:grid-cols-3 xl:grid-rows-1 grid-cols-1 grid-rows-3 gap-7">
                {plans.map((plan: Plan) => (
                    <div
                        key={plan.title}
                        className="bg-[#1A1A1A] rounded-[12px] flex flex-col justify-between px-[2rem] py-[2.5rem] gap-[1.75rem]"
                    >
                        <p className="text-[18px] sm:text-[20px] xl:text-[24px] font-bold text-[#FFFFFF]">{plan.title}</p>
                        <p className="text-[14px] sm:text-[16px] xl:text-[18px] text-[#999999] ">{plan.description}</p>
                        <div className="text-[24px] sm:text-[30px] xl:text-[40px] font-semibold">
                            ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                            <span className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]"> /{billingCycle}</span>
                        </div>
                        <div className="flex items-center space-x-2 justify-between">
                            <button className="cursor-pointer px-1 rounded-[8px] w-[149px] h-[49px] sm:w-[160px] sm:h-[49px] xl:w-[196px] xl:h-[63px] text-[#FFFFFF] flex justify-center items-center font-semibold text-[14px] xl:text-[18px] bg-[#141414] border border-[#262626]">
                                Start Free Trial
                            </button>
                            <button className="cursor-pointer px-1 rounded-[8px] w-[149px] h-[49px] sm:w-[160px] sm:h-[49px] xl:w-[196px] xl:h-[63px] text-[#FFFFFF] flex justify-center items-center font-semibold text-[14px] xl:text-[18px] bg-[#E50000] border border-[#262626]">
                                Choose Plan
                            </button>
                        </div>
                    </div>
                ))}
            </article>
        </section>
    );
};