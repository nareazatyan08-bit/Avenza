
import { NavLink } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";

function Dashboard() {
    return (
        <div className="min-h-screen bg-[#F5EFE6] flex flex-col">

            <Header />

            <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-20">

                <div className="flex flex-col text-center items-center">

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Baloo',sans-serif] text-[#4C2304]">
                        Welcome to Avenza
                    </h2>

                    <p className="mt-2 text-lg sm:text-xl lg:text-2xl text-[#4C2304]">
                        Where every cup tells us a story.
                    </p>

                </div>

                <NavLink
                    to="/menu"
                    className="mt-8 text-black bg-[#D3C6B1] px-7 sm:px-8 py-3 rounded-3xl cursor-pointer hover:scale-110 active:scale-85 transition-all duration-200"
                >
                    Shop now
                </NavLink>

            </main>

            <Footer />

        </div>
    );
}

export default Dashboard;
