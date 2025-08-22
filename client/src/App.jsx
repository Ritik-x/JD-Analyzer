import React, { useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import CallToAction from "./components/CallToAction.jsx";
import Hero from "./components/Hero.jsx";
import ParticleTextEffect from "./components/ParticleEffect.jsx";
import Fotter from "./components/Fotter.jsx";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import { Glitchy404 } from "./components/Fof.jsx";
const App = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  // refs for custom cursor

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    document.addEventListener("mousemove", handleMouseMove);
    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1;
      position.current.y += (mouse.current.y - position.current.y) * 0.1;
      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate(${
          position.current.x - 6
        }px, ${position.current.y - 6}px)`;
        outlineRef.current.style.transform = `translate(${
          position.current.x - 20
        }px, ${position.current.y - 20}px)`;
      }
      requestAnimationFrame(animate);
    };
    animate();
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);
  return (
    <>
      <div className=" radiant min-h-screen bg-black text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Glitchy404 />} />
        </Routes>

        {/* Cursor Ring */}

        <div
          ref={outlineRef}
          className="fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999]"
        ></div>
        {/* custom cursor dot  */}
        <div
          ref={dotRef}
          className="fixed top-0 left-0  bg-amber-500 h-4 w-5 rounded-full border border-primary pointer-events-none z-[9999]"
        ></div>
      </div>
    </>
  );
};

export default App;
