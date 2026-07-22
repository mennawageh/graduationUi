import type {IRevenueCard} from "../../../types"
const RevenueCard = ({icon ,title,value}:IRevenueCard) => {
  return (
   <>
   <div className="bg-bg-card rounded-lg flex items-center justify-center-safe  gap-6 py-4">
      <div className="bg-baseic rounded-lg text-3xl p-2">
       {icon}
      </div>
      <div className="">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-sm">{value}</p>
      </div>
   </div>
   </>
  )
}

export default RevenueCard