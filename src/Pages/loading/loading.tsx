import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProgressBar from "./progressBar";
import bgImg from "../../assets/background.svg";
import LoadingImg from "../../assets/loading.svg";
import Logo from "../../assets/logo.svg";

const LoadingPage = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
         setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
          return 100;
        }

        return prev + 5;
      });
    }, 100);

    return () => {
      clearInterval(progressInterval);
    };
  }, [navigate]);

  return (
   <div className="relative h-screen overflow-hidden">
    <img src={bgImg}alt=""className="absolute inset-0 w-full h-full object-cover -z-10" />
    <nav className="flex items-center px-16 py-4 ">
      <img src={Logo} alt="logo" className=" w-30" />
    </nav>
    <div className="flex items-center justify-center">
      <div className="relative">
        <img src={LoadingImg} alt="Loading" />
        <div className="absolute w-4/5 bottom-24 left-1/2 -translate-x-1/2">
          <ProgressBar progress={progress} />
        </div>
      </div>
    </div>
  </div>
  );
};

export default LoadingPage;