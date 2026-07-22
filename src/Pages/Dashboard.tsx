import { DashRevenueCardsData, failureRateData, reportingAccuracyData } from "../Data"
import RevenueCard from "../components/UI/RevenueCard"
import Calender from "../components/UI/calender";
import BehavioralTrendChart from "../components/UI/BehavioralTrendAnalysis"
import ResentActivitiesCard from "../components/UI/ResentActiveCard";
import ResilienceChart from "../components/UI/Resilience";
import MetricCard from "../components/UI/matricCards";



const Dashboard = () => {

  const RevenueDetails = DashRevenueCardsData.map((item, index) => {
    return (
      <RevenueCard
        key={index}
        icon={item.icon}
        title={item.title}
        value={item.value}
      />
    );
  });

  return (
    <>
      <div className="grid grid-cols-4 gap-7 p-4">
        {RevenueDetails}
      </div>
      <div className="grid grid-cols-3 grid-row-12 gap-7 p-4">
        <div className="row-span-2">
          <Calender />
        </div>
        <div className="col-span-2 row-span-3 ">
          <BehavioralTrendChart />
        </div>
        <div className="row-span-3">
          <h3 className="font-bold text-2xl pb-4">Live Threat Feed Today</h3>
          <ResentActivitiesCard />

        </div>
        <div className="row-span-2 col-start-2 col-span-2">
          <ResilienceChart />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-7">
        <MetricCard
          title="Failure Rate Over Time"
          description="Longitudinal — same cohort tracked (Core Metric)"
          mainValue="4.6"
          mainUnit="%"
          comparison={{
            value: "29.7%",
            label: "VS Baseline",
            isPositive: true,
          }}
          chartData={failureRateData}
        />
         <MetricCard
          title="Reporting Accuracy"
          description="Ratio of verified threats to total employee reports"
          mainValue="85"
          mainUnit="%"
          comparison={{
            value: "+12.5%",
            label: "VS Last Month",
            isPositive: true,
          }}
          chartData={reportingAccuracyData}
        />
      </div>


    </>
  )
}

export default Dashboard 