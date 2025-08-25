import { Link } from "react-router-dom"

export const NavBar = () => {
    return (
        <nav className="hidden xl:block">
            <ul className="flex items-center space-x-1 justify-between bg-[#0F0F0F] text-[#BFBFBF] pt-[21.5px] pb-[21.5px] px-[10px] rounded-[12px] border-4 border-[#1F1F1F]">
                <li><Link to="/" className="px-[25px] py-[17px] hover:bg-[#1A1A1A] focus:bg-[#1A1A1A] rounded-[8px]">Home</Link></li>
                <li><Link to="/movies-and-shows" className="px-[25px] py-[17px] hover:bg-[#1A1A1A] focus:bg-[#1A1A1A] rounded-[8px]">Movies & Shows</Link></li>
                <li><Link to="/support" className="px-[25px] py-[17px] hover:bg-[#1A1A1A] focus:bg-[#1A1A1A] rounded-[8px]">Support</Link></li>
                <li><Link to="/subscriptions" className="px-[25px] py-[17px] hover:bg-[#1A1A1A] focus:bg-[#1A1A1A] rounded-[8px]">Subscriptions</Link></li>
            </ul>
        </nav>
    )
}