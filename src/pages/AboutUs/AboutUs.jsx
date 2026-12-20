import React from "react";
import AboutUsSection from "../../sections/aboutUsSection/AboutUsSection";
import ServicesSection from "../../sections/services/ServicesSection";
import Testimonial from "../../sections/testimonial/Testimonial";
import Newsletter from "../../sections/newsletter/Newsletter";
import Team from "../../sections/team/Team";

const AboutUs = () => {
  return (
    <div>
      <AboutUsSection />
      <ServicesSection/>
      <Team/>
      <Testimonial/>
      <Newsletter/>
    </div>
  );
};

export default AboutUs;
