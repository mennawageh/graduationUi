import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { week: "Week 1", clicks: 100, report: 15 },
  { week: "Week 2", clicks: 80, report: 35 },
  { week: "Week 3", clicks: 90, report: 20 },
  { week: "Week 4", clicks: 15, report: 70 },
];

export default function BehavioralTrendChart() {
  return (
    <div className="  bg-bg-card rounded-2xl p-4 ">
      <h2 className="text-white text-2xl font-bold mb-2">
        Behavioral Trend Analysis
      </h2>
      <p className="text-secondary-ob text-sm mb-4">
        Tracking the shift from human vulnerability to active defense
      </p>
     <div className="flex  justify-baseline space-x-4 items-center pb-4">
         <div className="flex  justify-baseline items-center">
        <div className="w-2 h-2 bg-red-400 rounded-2xl mr-2 "></div>
        <p className="text-secondary-ob text-sm ">Click Rate</p>
      </div>
       <div className="flex  justify-baseline items-center">
        <div className="w-2 h-2 bg-green-400 rounded-2xl mr-2 "></div>
        <p className="text-secondary-ob text-sm">Report Rate</p>
      </div>
     </div>

     <div className="w-full h-100 min-w-0">
         <ResponsiveContainer width="100%" height="99%">
        <LineChart data={data}>
          <CartesianGrid stroke="#1B3B6B" vertical={false}/>
          <XAxis dataKey="week" stroke="#6B8AB8" tickLine={false} axisLine={false}/>

          <YAxis stroke="#6B8AB8" tickLine={false} axisLine={false}/>

          <Tooltip contentStyle={{background: "#12356A",border: "none",borderRadius: 12}} />

          <Line type="monotone" dataKey="clicks" stroke="#FF2D55" strokeWidth={3} dot={false}/>
          <Line type="monotone" dataKey="report" stroke="#00F58C" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
     </div>
     
    </div>
  );
}