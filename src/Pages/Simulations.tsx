import { useNavigate } from "react-router-dom";
import Button from "../components/UI/button";
import RevenueCard from "../components/UI/RevenueCard";
import SimulationCard from "../components/UI/SimulationCard";
import { SimuRevenueCardsData, fackSimulations } from "../Data";
import { useAppSelector } from "../app/hook";

const Simulations = () => {
  const navigate = useNavigate();

 
  const simulations = useAppSelector(
    (state) => state.simulations.simulations
  );

  const RevenueDetails = SimuRevenueCardsData.map((item, index) => (
    <RevenueCard
      key={index}
      icon={item.icon}
      title={item.title}
      value={item.value}
    />
  ));

  return (
    <>
      {/* Revenue Section */}
      <div className="grid grid-cols-4 gap-7 p-4">
        {RevenueDetails}
      </div>

      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <h2 className="text-2xl font-bold">
          Simulations Runs
        </h2>

        <Button
          type="button"
          text="Launch New Attack +"
          onClick={() => navigate("newSimulation")}
        />
      </div>

  
      <div className="grid grid-cols-2 gap-7 p-4">
  {simulations.map((sim) => (
    <SimulationCard
      key={sim.id}
      simulation={sim}
    />
  ))}

  {fackSimulations.map((sim) => (
    <SimulationCard
      key={sim.id}
      simulation={sim}
    />
  ))}
</div>

      {/* Training Section */}
      <div className="p-4">
        <h2 className="text-2xl font-bold">
          Training Library
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-7 p-4">
        {/* placeholder cards */}
      </div>
    </>
  );
};

export default Simulations;