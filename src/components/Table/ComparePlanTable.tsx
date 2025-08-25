import { useEffect, useState } from "react";
import { comparePlans, separatedPlans } from "../../data/plans"

export const ComparePlanTable = () => {
    const [selectedPlan, setSelectedPlan] = useState<'basic' | 'standard' | 'premium'>('basic');
    const [isDesktop, setIsDesktop] = useState<boolean>(window.innerWidth > 1280);

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 1280);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <section className="flex flex-col gap-10 overflow-x-hidden">
            <article className="flex flex-col space-y-3 !w-full">
                <p className="xl:text-[38px] sm:text-[28px] text-[20px] font-bold text-[#FFFFFF]">Compare our plans and find the right one for you</p>
                <p className="xl:text-[18px] sm:text-[16px] text-[14px] text-[#999999] xl:w-[82%] w-[100%]">
                    StreamVibe offers three different plans to fit your needs: Basic, Standard, and Premium. Compare the features of each plan and choose the one that's right for you.
                </p>
            </article>

            {isDesktop ? (
                <article className="overflow-x-auto max-w-full">
                    <table className="min-w-full border-collapse text-left border border-[#262626] rounded-[12px]">
                        <thead>
                            <tr>
                                <th className="min-w-[280px] px-4 py-6 bg-[#0F0F0F] text-[#999999] font-semibold text-[18px] border border-[#262626]">Features</th>
                                <th className="min-w-[280px] px-4 py-6 bg-[#0F0F0F] text-[#999999] font-semibold text-[18px] border border-[#262626]">Basic</th>
                                <th className="min-w-[280px] px-4 py-6 bg-[#0F0F0F] text-[#999999] font-semibold text-[18px] border border-[#262626]">
                                    <div className="flex items-center space-x-3">
                                        <span>Standard</span>
                                        <div className="bg-[#E50000] flex items-center justify-center rounded-[2px] w-[71px] h-[22px]">
                                            <span className="text-[14px] font-medium text-[#FFFFFF]">Popular</span>
                                        </div>
                                    </div>
                                </th>
                                <th className="min-w-[280px] px-4 py-6 bg-[#0F0F0F] text-[#999999] font-semibold text-[18px] border border-[#262626]">Premium</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparePlans.map((plan, index) => (
                                <tr key={index} >
                                    <td className="min-w-[280px] break-words px-4 py-6 text-[18px] font-medium text-[#999999] border border-[#262626]">{plan.features}</td>
                                    <td className="min-w-[280px] break-words px-4 py-6 text-[18px] font-medium text-[#999999] border border-[#262626]">{plan.basic}</td>
                                    <td className="min-w-[280px] break-words px-4 py-6 text-[18px] font-medium text-[#999999] border border-[#262626]">{plan.standard}</td>
                                    <td className="min-w-[280px] break-words px-4 py-6 text-[18px] font-medium text-[#999999] border border-[#262626]">{plan.premium}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </article>
            ) : (
                <article className="flex flex-col space-y-5">
                    <div className="flex items-center justify-between bg-[#0F0F0F] rounded-[10px] border border-[#262626] w-full h-[61px] px-[8px]">
                        {(['basic', 'standard', 'premium'] as const).map((plan) => (
                            <button
                                key={plan}
                                onClick={() => setSelectedPlan(plan)}
                                className={`cursor-pointer w-full h-[45px] rounded-[10px] text-[14px] font-medium transition
              ${selectedPlan === plan ? 'bg-[#1F1F1F] text-white' : 'text-[#999999]'}`}
                            >
                                {plan.charAt(0).toUpperCase() + plan.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col gap-[30px] border border-[#262626] bg-[#0F0F0F] rounded-xl p-[1rem]">

                        <div className="grid grid-rows-1 grid-cols-2 gap-5">
                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">Price</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].price}</p>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">Free Trial</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].trial}</p>
                            </div>
                        </div>

                        <div className="flex flex-col space-y-1 h-[75px] sm:h-auto">
                            <p className="text-[14px] font-medium text-[#999999]">Content:</p>
                            <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].content}</p>
                        </div>

                        <div className="flex flex-col space-y-1">
                            <p className="text-[14px] font-medium text-[#999999]">Devices:</p>
                            <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].devices}</p>
                        </div>

                        <div className="grid grid-rows-3 grid-cols-2 gap-5">
                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">Cancel Anytime</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].cancelAnytime}</p>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">HDR</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].hdr}</p>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">Dolby Atmos</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].dolbyAtmos}</p>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">Ad - Free</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].adFree}</p>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">Offline Viewing</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">{separatedPlans[selectedPlan].offlineViewing}</p>
                            </div>

                            <div className="flex flex-col space-y-1">
                                <p className="text-[14px] font-medium text-[#999999]">Family Sharing</p>
                                <p className="text-[14px] font-medium text-[#F1F1F3]">
                                    {
                                        /\d/.test(separatedPlans[selectedPlan].familySharing)
                                            ? separatedPlans[selectedPlan].familySharing.replace(/^[^\d]*/, '')
                                            : separatedPlans[selectedPlan].familySharing
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </article>
            )}
        </section >
    )
}