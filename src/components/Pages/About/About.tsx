import React from "react";
import HeroSection from "./HeroSection/HeroSection";
import Feature from "./Feature/Feature";
import AboutCompany from "./AboutCompany/AboutCompany";

const About = () => {
  return (
    <div className="flex flex-col relative">
      <HeroSection />
      <Feature />
      <AboutCompany />
    </div>
  );
};

export default About;
