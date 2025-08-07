import React from "react";
import Navbar from '../Components/Navbar';
import HeroSection from "../Components/HeroSection";
import Footer from "../Components/FotterSection";
import ServicesSection from "../Components/ServiceSection";
import WorkingProcess from "../Components/WorkingSection";
import TestimonialsSection from "../Components/TestimonialsSection";

const LandingPage = () => {
    return (
        <div>
          <Navbar />
          <HeroSection />
          <ServicesSection />
          <WorkingProcess />
          <TestimonialsSection />
          <Footer />
        </div>
    )
}

export default LandingPage;