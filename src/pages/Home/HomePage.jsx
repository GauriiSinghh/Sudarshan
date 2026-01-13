import React from "react";
import Hero from "./Hero";
import GridBackground from "../../components/GridBackground";
import StepBanner from "./StepBanner";
import HowItWorks from "./HowItWorks";

const HomePage = () => {
  return (
    <GridBackground>
      <div className="pt-[100px]">
        <Hero />
        <StepBanner />
        <HowItWorks />
      </div>
    </GridBackground>
  );
};

export default HomePage;
