import { SparklesText } from "./SparklesText";
import { GrGithub } from "react-icons/gr";
import { Link } from "react-router-dom";
export default function Fotter() {
  return (
    <>
      {/* <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style> */}

      <footer className=" animate-bounce flex flex-col items-center justify-center w-full py-20 bg-gradient-to-b from-[#000000] to-[#000000] text-white/70">
        <p className="mt-4 text-center">
          Copyright © 2025 <a href="https://prebuiltui.com">JD-Analyzer</a>. All
          rights reservered.
        </p>
        <a
          href="https://github.com/Ritik-x"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GrGithub className="text-2xl mt-4" />
        </a>

        <div className="flex items-center gap-4 mt-5"></div>
      </footer>
    </>
  );
}
