import State from "../states";
import { IoTimeOutline } from "react-icons/io5";
import { IoMdBookmarks } from "react-icons/io";
import Button from "../button";
//import { useAppDispatch } from "../../../app/hook";

interface Props {
    simulation: {
        id: string;
        name: string;
        users: number;
        launchDate: string;
        clickRate: number;
        status: "Active" | "Completed" | "Paused" | "Scheduled";
    };
}

const getStatusStyle = (status: string): string => {
    switch (status) {
        case "Active":
            return "green";
        case "Completed":
            return "blue";
        case "Paused":
            return "red";
        default:
            return "yellow";
    }
};

const getSimulationImage = (status: string): string => {
    switch (status) {
        case "Active":
            return "🔴";
        case "Completed":
            return "✅";
        case "Paused":
            return "⏸️";
        default:
            return "❓";
    }
};

const SimulationCard = ({ simulation }: Props) => {
    const handleResumeCampaign = () => {

    };
    const handelContent = {
        Active: "Monitor Live Activity",
        Completed: "Review Final Insights",
        Paused: "Resume Campaign",
        Scheduled:"Adjust Launch Plan",
    }[simulation.status] ?? "Adjust Launch Plan";

    return (
        <div className="bg-bg-card h-92 rounded-xl border border-secondary-ob p-4">

            <div className="h-3/6 rounded-lg border overflow-hidden bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-6xl">{getSimulationImage(simulation.status)}</span>
            </div>

            <div className="pt-4">

                {/* USERS */}
                <div className="flex justify-between items-center">
                    <p>Target Users: {simulation.users}</p>
                    <State text={simulation.status} style={getStatusStyle(simulation.status)} />
                </div>
                <h2 className="text-lg font-medium mt-2">
                    {simulation.name}
                </h2>

                {/* INFO */}
                <div className="text-sm text-secondary flex gap-2 mt-2">

                    <div className="flex items-center gap-2">
                        <IoTimeOutline />
                        <p>Launched: {simulation.launchDate}</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <IoMdBookmarks />
                        <p>Click Rate: {simulation.clickRate}%</p>
                    </div>

                </div>

                <div className="flex justify-end mt-4">
                    <Button
                        // text={simulation.status === "Active" ? "Monitor Live Activity " : "View Details"} 
                        text={handelContent}
                        type="button"
                        onClick={handleResumeCampaign}
                    />
                </div>

            </div>
        </div>
    );
};

export default SimulationCard;
