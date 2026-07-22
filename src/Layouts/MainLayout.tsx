import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import bgimg from "../assets/background.svg"


const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <img src={bgimg} alt="" className="absolute -z-10 w-full h-fit " />
      <div className="flex flex-col flex-1">
        <Navbar />

        <main className="flex-1 ">
          <Outlet />
            
        </main>

        <Footer  />

      </div>
    </div>
  );
};

export default MainLayout;

