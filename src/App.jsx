import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from './components/Hero/Hero'
import AboutUs from "./components/About/AboutUs";
import ImageText from "./components/ImageText/ImageText";
import Featured from "./components/Featured/Featured";
import Services from "./components/Services/Services";
import Service from "./components/Service/Service";
import Testimonials from "./components/Testimonials/Testimonials";
import StepByStep from "./components/StepByStep/StepByStep";
import ShippingTips from "./components/ShippingTips/ShippingTips";
import FooterHero from "./components/FooterHero/FooterHero";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <AboutUs />
      <ImageText />
      <Featured />
      <Services />
      <Service />
      <Testimonials />
      <StepByStep />
      <ShippingTips />
      <FooterHero />
      <Footer />
    </div>
  );
};

export default App;
