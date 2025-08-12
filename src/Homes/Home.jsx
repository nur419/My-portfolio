import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import CircularGallery from "../Gallery/CircularGallery";
import SplashCursor from "../SplashCursor/SplashCursor";

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <SplashCursor />
      <About />
      <Projects />
      <Skills />

      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl text-center" data-aos="fade-up">
          <span className=" text-5xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            My Gallery
          </span>
        </h2>
        <div style={{ height: "600px", position: "relative" }}>
          <CircularGallery
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.02}
          />
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default Home;
