import { liveThreatFeed } from "../../../Data";
const ResentActivitiesCard = () => {
  return (
    <div>
      <div className="mt-4 space-y-5">
        {liveThreatFeed.map((item) => {
          const Icon = item.icon ;
          return (
            <div key={item.id} className="flex gap-4 items-center justify-center">
              <div
                className="flex rounded-lg text-3xl p-3 h-fit items-center justify-center "
                style={{ backgroundColor: item.bgColor }}>
                <Icon size={28} color={item.iconColor} />
              </div>

              <div>
                <h3 className="font-medium text-lg text-secondary">{item.title}</h3>
                <p className="font-normal text-sm text-gray-400">{item.description}</p>
                <span className="font-normal text-sm text-gray-400">{item.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default ResentActivitiesCard


