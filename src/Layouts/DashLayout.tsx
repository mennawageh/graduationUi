import { Outlet } from "react-router-dom";
import Sidebar from "../components/SideBar";
import bgimg from "../assets/background.svg";
import Navbar from "../components/DashNav";

const DashLayout = () => {
  return (
    <div className="flex min-h-screen">
      <img src={bgimg} alt="" className="absolute -z-40  top-0 left-0  object-full" />
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 p-4">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default DashLayout;