import React from "react";
import Navbar from "../components/Navbar";
import CallToAction from "../components/CallToAction.jsx";
import Hero from "../components/Hero.jsx";
import ParticleTextEffect from "../components/ParticleEffect.jsx";
import Fotter from "../components/Fotter.jsx";
const Home = () => {
  return (
    <>
      <Navbar className="py-12 my-12" />
      <Hero />

      <CallToAction />
      <ParticleTextEffect />
      <Fotter />
    </>
  );
};

export default Home;
