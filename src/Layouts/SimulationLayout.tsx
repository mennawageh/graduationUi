import { Outlet } from "react-router-dom";
import NewSimulationNav from "../components/NewSimulationNav"
const SimulationLayout = () => {
  return (
    <>
    <h2 className="text-3xl font-bold pb-3  my-8 w-fit border-b border-secondary border-dotted">Creat New Simulation</h2>
    <NewSimulationNav/>
    <Outlet/>
    </>
  )
}

export default SimulationLayout