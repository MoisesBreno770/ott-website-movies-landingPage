import { ReactNode } from "react";
import { HeaderIconsDesktop } from "./HeaderIconsDesktop";
import { Logo } from "../Logo/Logo";
import { NavBar } from "../NavBar/NavBar";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";

interface HeaderProps {
    isHeaderWrapper: boolean;
    children?: ReactNode;
};

export const Header = ({ isHeaderWrapper, children }: HeaderProps) => {
    return (
        <>
            {!isHeaderWrapper ? (
                <header className="xl:px-[10.125rem] paddingX px-[1rem] sm:px-[2rem] py-[1.4rem] flex items-center justify-between relative z-[50] w-full">
                    <Logo />
                    <NavBar />

                    <HeaderIconsDesktop />

                    <div className="xl:hidden flex justify-center items-center bg-[#1A1A1A] border-3 border-[#262626] rounded-[8px] w-[48px] h-[48px]">
                        <HiOutlineBars3BottomRight size={30} />
                    </div>
                </header>
            ) : <div className="z-[50] flex flex-col justify-between w-full xl:px-[10.125rem] paddingX px-[1rem] sm:px-[2rem] py-[1.4rem] gap-10">
                    <header className="flex items-center justify-between relative z-[50] w-full">
                        <Logo />
                        <NavBar />

                        <HeaderIconsDesktop />

                        <div className="xl:hidden flex justify-center items-center bg-[#1A1A1A] border-3 border-[#262626] rounded-[8px] w-[48px] h-[48px]">
                            <HiOutlineBars3BottomRight size={30} />
                        </div>
                    </header>

                    {children}
                </div>
            }
        </>
    );
};