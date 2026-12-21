
import { Heart, Search, UserRound, PhoneCall } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Footer() {
    const [lang, setLang] = useState("EN");

    const changeLang = () => {
        setLang((prev) => (prev === "EN" ? "AM" : "EN"));
    };

    return (
        <footer className="mx-4 sm:mx-8 lg:mx-20">
            <div className="
                flex flex-col md:flex-row justify-between items-center
                gap-6 md:gap-3 mx-auto px-5 lg:px-5 py-4 lg:py-4
                text-base lg:text-lg bg-[#D3C6B1] text-black
            ">

                
                <div className="flex flex-row items-center gap-3 shrink-0">
                    <h1 className="text-xl lg:text-2xl font-['Baloo',sans-serif]">
                        Avenza
                    </h1>

                    <p className="text-md lg:text-md whitespace-nowrap">
                        © 2024-2026. All rights reserved
                    </p>
                </div>

                
                <div className="flex items-center justify-center gap-4 lg:gap-6">
                    <NavLink to="/menu" className="hover:underline">
                        Shop
                    </NavLink>

                    <NavLink to="/contact" className="hover:underline whitespace-nowrap">
                        Contact Us
                    </NavLink>
                </div>

                
                <div className="flex items-center justify-center gap-3 lg:gap-4 shrink-0">
                    <Heart className="w-5 h-5" />
                    <PhoneCall className="w-5 h-5" />
                    <Search className="w-5 h-5" />
                    <UserRound className="w-5 h-5" />

                    <button
                        onClick={changeLang}
                        className="
                            rounded-2xl border border-black
                            px-3 lg:px-4 py-2 text-sm font-semibold text-black
                            transition duration-200 hover:bg-[#4C2304] hover:text-white
                        "
                    >
                        {lang}
                    </button>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
