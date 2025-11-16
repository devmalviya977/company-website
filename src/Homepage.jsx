import React from "react";
import HeroSection from "./Components/HeroSection";
import WhoWeAre from "./Pages/WhoWeAre";
import PortfolioGallery from "./Pages/PortfolioGallery";
import HelpSection from "./Pages/HelpSection";
import TrustedToolsSection from "./Pages/TrustedToolsSection";
import ServiceCards from "./Pages/ServiceCards";
import PopularBlog from "./Pages/PopularBlog";
import ContactUs from "./Pages/ContactUs";
import Services from "./Routes Compoents/Services";

const Homepage = () => {
  return (
    <div className="m-0 bg-[#F2FEFF]">
      <HeroSection />
      <HelpSection />
      <WhoWeAre />
      <TrustedToolsSection />
      {/* <ServiceCards /> */}
      <Services/>
      <PortfolioGallery />
      <PopularBlog/>
      <ContactUs/>

      
      
    </div>
  );
};

export default Homepage;
