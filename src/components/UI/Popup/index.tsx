import { IoIosInformationCircleOutline } from "react-icons/io";
const PopUp = () => {
    return (
        <>
            <div className="bg-bg-card border-l-4 border-text-secondary rounded-xl flex space-x-5 items-center py-2 px-8 mt-4">
                <div className="bg-primary p-2 text-lg rounded-sm">
                    <IoIosInformationCircleOutline />
                </div>
                <p className="w-3/5 font-normal text-sm">Based on your Dashboard, the Finance Department has a 15% higher click rate for 'Urgency' triggers. Targeting them is recommended.</p>
            </div>
        </>
    )
}

export default PopUp