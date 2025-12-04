import React from "react";
import { Helmet } from "react-helmet";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SectorsSection from "./components/SectorsSection";
import WealthTechSection from "./components/WealthTechSection";
import ExpertiseSection from "./components/ExpertiseSection";
import MetricsSection from "./components/MetricsSection";
import INDsightsSection from "./components/INDsightsSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Helmet>
        <title>Indifly Ventures – Building Ventures, Building Nation</title>
        <meta
          name="description"
          content="A venture builder empowering mission-driven founders with resources, expertise and strategic partnerships."
        />
      </Helmet>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SectorsSection />
        <WealthTechSection />
        <ExpertiseSection />
        <MetricsSection />
        <INDsightsSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
