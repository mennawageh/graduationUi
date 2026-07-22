import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import BeforeFooter from "../components/beforeFooter";
import RgestrationForm from "../components/LoginForm";
import bgimg2 from "../assets/background2.svg"

const HomePage = () => {
  const location = useLocation();
  const scrollToLoginForm = () => {
    document.getElementById("login-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  useEffect(() => {
    if (location.state?.scrollTo === "login-form") {
      scrollToLoginForm();
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <>
     <img src={bgimg2} alt="" className="absolute -z-40 top-0 w-full h-fit"  />
     <div className="wrap-anywhere">
      <HeroSection func={scrollToLoginForm} />
      <section id="login-form">
        <RgestrationForm />
      </section>
      <FeaturesSection />
      <BeforeFooter func={scrollToLoginForm} />
    </div></>
   
  );
};

export default HomePage;