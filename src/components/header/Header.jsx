
import { ShoppingCart, Menu, X } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";

function Header() {
    const { cartCount } = useContext(CartContext);
    const location = useLocation();

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isDarkTextPage = [
        "/signup",
        "/signin",
        "/menu",
        "/dashboard"
    ].includes(location.pathname);

    return (
        <header className="absolute top-0 left-0 w-full z-50">
            <div className={`flex justify-between items-center mx-auto px-5 py-5 text-lg ${
                isDarkTextPage ? "text-[#4C2304]" : "text-white"
            }`}>

                <div className="flex items-center ml-5">
                    <h1 className="text-2xl sm:text-3xl font-bold font-['Baloo',sans-serif]">
                        Avenza
                    </h1>
                </div>

                
                <nav className="hidden md:flex items-center gap-4 lg:gap-6">
                    <NavLink to="/" className="hover:underline">
                        Home
                    </NavLink>

                    <NavLink to="/menu" className="hover:underline">
                        Menu
                    </NavLink>

                    <NavLink
                        className="flex items-center gap-2 cursor-pointer"
                        to="/cart"
                    >
                        <ShoppingCart />
                        {cartCount}
                    </NavLink>

                    <NavLink to="/signup" className="hover:underline">
                        Sign up
                    </NavLink>
                </nav>

                
                <button
                    className="md:hidden"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            
            {isMenuOpen && (
                <nav className={`md:hidden flex flex-col items-center gap-5 py-5 ${
                    isDarkTextPage
                        ? "bg-[#D3C6B1] text-[#4C2304]"
                        : "bg-[#4C2304] text-white"
                }`}>
                    <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
                        Home
                    </NavLink>

                    <NavLink to="/menu" onClick={() => setIsMenuOpen(false)}>
                        Menu
                    </NavLink>

                    <NavLink
                        to="/cart"
                        className="flex items-center gap-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <ShoppingCart />
                        {cartCount}
                    </NavLink>

                    <NavLink to="/signup" onClick={() => setIsMenuOpen(false)}>
                        Sign up
                    </NavLink>
                </nav>
            )}
        </header>
    );
}

export default Header;
