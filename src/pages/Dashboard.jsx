import { NavLink } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";

function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F5EFE6] flex flex-col">
      <Header isDashboard={true} />
      <main className="flex-1">
      <div className="flex flex-col text-center py-25">
      <h2 className="text-4xl font-bold font-['Baloo',sans-serif] text-[#4C2304]">
        Welcome to Avenza
      </h2>
      <p className="mt-2 text-2xl mg::text-xl  text-[#4C2304]">
        Where every cup tells us a story.
      </p>
      </div>
      <NavLink
          to="/menu"
          className="ml-195 text-black bg-[#D3C6B1] px-8 py-3
          rounded-3xl cursor-pointer hover:scale-110 active:scale-85
                transition-all duration-200"
      >
              Shop now
      </NavLink>
      </main>
      <Footer/>
    </div>
  );
}

export default Dashboard;