import { GrCertificate } from "react-icons/gr";
import { FeaturesDetails } from "../../Data";
import Img from "../../assets/Browser.svg"
const Features = () => {
    const HandelFeaturs = FeaturesDetails.map(item => {
        return (<div key={item.id} className="flex  ">
            <div>
                <div className="flex font-body text-2xl font-semibold gap-3 items-center pb-1">
                    <div className="border-2  rounded-lg p-2 items-center">  <GrCertificate/></div>
                    {item.title}
                </div>
                <div className="w-lg"> {item.details}</div>
            </div>
        </div>);
    })
    return (
        <>
            <div  className="py-16 px-16">
                <div className="flex flex-col items-center text-center pb-16 ">
                    <h2 className="text-4xl font-bold md:text-3xl ">Built to Change Behavior, Not Just Tick Boxes</h2>
                    <p className="font-medium text-lg py-6">Traditional training fails because it ignores context. We make security personal, relevant, and measurable.</p>
                </div>
                <div className="grid grid-cols-2 gap-18 ">
                    <div className=" flex font-body flex-col justify-between border-r  border-secondary px-6">
                        {HandelFeaturs}
                    </div>
                    <div className="flex justify-center">
                        <div className="w-fit px-6 pt-8 pb-3.5 bg-secondary rounded-2xl ">
                            <img src={Img} alt="features section img" />
                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}

export default Features