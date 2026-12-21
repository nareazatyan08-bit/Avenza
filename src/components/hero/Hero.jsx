
import CoffeeHero from "/images/CoffeeHero.jpg";
import Header from "../header/Header";
import { NavLink } from "react-router-dom";

function Hero() {
    return (
        <section className="relative min-h-screen">

            <img
                src={CoffeeHero}
                alt="Coffee Hero"
                className="absolute inset-0 w-full h-full object-cover z-0"
            />

            <div className="absolute inset-0 bg-black/30 z-0"></div>

            <div className="relative z-50">
                <Header />
            </div>

            <div className="relative z-10 ml-2 pt-4">

                <h1 className="relative z-10 text-white text-3xl sm:text-4xl lg:text-5xl font-bold text-left ml-5 sm:ml-10 lg:ml-20 pt-32 sm:pt-36 lg:pt-40 font-['Baloo',sans-serif]">
                    Savor the Perfect
                </h1>

                <h1 className="relative z-10 text-white text-3xl sm:text-4xl lg:text-5xl font-bold text-left ml-5 sm:ml-10 lg:ml-20 pt-2.5 font-['Baloo',sans-serif]">
                    Coffee!
                </h1>

                <h2 className="relative z-10 text-white text-lg sm:text-xl lg:text-2xl text-left ml-5 sm:ml-10 lg:ml-20 pt-2.5 font-['Inria_Serif',serif]">
                    Discover the art of coffee made
                </h2>

                <h2 className="relative z-10 text-white text-lg sm:text-xl lg:text-2xl text-left ml-5 sm:ml-10 lg:ml-20 mb-5 pt-2 font-['Inria_Serif',serif]">
                    with care and love.
                </h2>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 ml-5 sm:ml-10 lg:ml-20">

                    <NavLink
                        to="/menu"
                        className="text-black bg-[#D3C6B1] px-6 sm:px-8 py-3 rounded-3xl cursor-pointer hover:scale-110 active:scale-85 transition-all duration-200"
                    >
                        Shop now
                    </NavLink>

                    <a
                        href="#about"
                        className="hover:underline text-white"
                    >
                        About
                    </a>

                </div>
            </div>

        </section>
    );
}

export default Hero;
