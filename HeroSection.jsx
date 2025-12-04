import React from "react";
import "./HeroSection.css"; // optional extra styling
const HeroSection = () => (
  <section className="text-center py-5 fade-in">
    <h1 className="display-4">Building Ventures, Building Nation.</h1>
    <p className="lead">
      A venture builder empowering mission-driven founders with resources,
      functional expertise, and strategic partnerships.
    </p>
    <div className="mt-4">
      <button className="btn btn-primary btn-custom mx-2">Our Ventures</button>
      <button className="btn btn-outline-primary btn-custom mx-2">
        INDsights
      </button>
      <button className="btn btn-secondary btn-custom mx-2">
        Become our Partner
      </button>
    </div>
  </section>
);

export default HeroSection;
