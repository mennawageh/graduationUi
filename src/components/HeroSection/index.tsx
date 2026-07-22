import Button from "../UI/button";
import heroimg  from "../../assets/Browser2.svg";
import type { FunctionProp } from "../../types";

const Hero
  = (  {func}:FunctionProp) => {
    return (
      <>
        <div className=" grid Hero lg:grid-cols-2 gap-18 md:grid-cols-1 sm:grid-cols-1  py-20 px-16 ">
          <div className="font-body " >
            <p>Available to save your business</p>
            <h1 className=" py-5 lg:text-5xl pr-22 md:text-3xl md:pr-18 font-bold lg:leading-16  md:leading-15 sm:leading-normal ">
              Transform Your Teams From Security Risks Into Your Most Intelligent
              Line of Defense</h1>
            <p className="pb-15  text-lg pr-25 tracking-normal">
              ChromoSphere empowers your workforce to detect and  neutralize advanced threats through AI-driven simulation and,  hyper-localized training.</p>
            <Button text="Request  A  Demo" type="button" className="w-fit" onClick={func} />
          </div>
          <div  className="flex justify-center items-center">
            <div>
              <img src={heroimg} alt="heroimg" className="w-fit" />
            </div>
            
          </div>
        </div>
      </>
    )
  }

export default Hero
