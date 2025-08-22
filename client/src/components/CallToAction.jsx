import { useRef, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import Stars from "./Stars";
import gridLines from "../assets/grid-lines.png";
const useRelativeMousePosition = (to) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const updateMousePosition = (event) => {
      if (!to.current) return;
      const { top, left } = to.current.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [to, mouseX, mouseY]);

  return [mouseX, mouseY];
};

const CallToAction = () => {
  const borderDivRef = useRef(null);
  const [mouseX, mouseY] = useRelativeMousePosition(borderDivRef);
  const maskImage = useMotionTemplate`radial-gradient(50% 50% at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <section className="py-20 md:py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          ref={borderDivRef}
          className="border border-white/15 py-16 md:py-24 rounded-xl overflow-hidden relative group"
        >
          <Stars />

          {/* Purple Gradient Overlay like Hero */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 blur-3xl opacity-30 pointer-events-none"
            style={{
              maskImage:
                "radial-gradient(50% 50% at 50% 35%, black, transparent)",
              WebkitMaskImage:
                "radial-gradient(50% 50% at 50% 35%, black, transparent)",
            }}
          />

          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 opacity-0 group-hover:opacity-100 transition duration-700"
            style={{
              maskImage,
              WebkitMaskImage: maskImage,
            }}
          ></motion.div>

          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto font-medium leading-tight tracking-tighter">
              Why Use Resume Analyzer?
            </h2>
            <p className="text-white/70 text-lg md:text-xl mt-6 max-w-2xl mx-auto tracking-tight leading-relaxed px-4">
              Understand how well your resume matches a job description.
              Instantly see your match score, find missing skills, and get
              actionable suggestions to improve your chances of landing the job
            </p>
            <div className="flex justify-center mt-8">
              <motion.button
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0px 10px 20px rgba(140, 69, 255, 0.5)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-transparent  hover:bg-gray-600 text-white px-6 py-3 rounded-lg shadow-lg transition"
              >
                Explore It
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
