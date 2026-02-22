"use client";
import Test from "./Test";
import About from "./About";
import Home from "./Home";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
type View = "test" | "about" | "home";
export default function Landing() {
  const [actualDisplay, setActualDisplay] = useState<View>("home");

  const buttonClass = (view: View) =>
    `px-4 py-2 rounded transition ${
      actualDisplay === view
        ? "text-purple-600 text-[20px] md:text-[25px] font-bold"
        : "text-gray-600 hover:text-gray-200 font-[400text-[20px] md:text-[25px]"
    }`;
  return (
    <div className="md:px-[38px] px-[20px] min-h-screen">
      <div className="flex justify-between mt-4 md:py-5 items-center">
        {/* <img
          src="Logo.png"
          className="md:w-[130px] md:h-[120px] w-[100px] h-[100px]"
        /> */}
        <div className="md:space-x-15 ">
          <button
            onClick={() => setActualDisplay("home")}
            className={buttonClass("home")}
          >
            Home
          </button>
          <button
            onClick={() => setActualDisplay("test")}
            className={buttonClass("test")}
          >
            Projects
          </button>
        </div>
        <div>
          <a href="mailto:olanijunaid@gmail.com">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-mail-icon lucide-mail cursor-pointer"
            >
              <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
              <rect x="2" y="4" width="20" height="16" rx="2" />
            </svg>
          </a>
        </div>
      </div>
      <div className="md:grid grid-cols-2 gap-10 w-full h-150 mx-auto py-10 md:py-20">
        <div className="">
          <AnimatePresence mode="wait">
            {actualDisplay === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7 }}
              >
                <Home />
              </motion.div>
            )}

            {actualDisplay === "test" && (
              <motion.div
                key="test"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <Test />
              </motion.div>
            )}

            {actualDisplay === "about" && (
              <motion.div
                key="about"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <About />
              </motion.div>
            )}

            <div className="justify-center py-5 flex space-x-3 md:py-0 md:block md:space-x-5 mt-5">
              <button
                onClick={() => setActualDisplay("test")}
                className={`${
                  actualDisplay === "home"
                    ? "bg-gray-200 w-[120px] h-[50px] rounded-xl shadow-xl p-1 font-bold hover:bg-gray-300"
                    : "hidden"
                } `}
              >
                View Projects
              </button>
              <a href="Olani_Oluwatobi_Junaid_FullStack_CV.docx" download>
                <button
                  className={`${
                    actualDisplay === "home"
                      ? "bg-black w-[120px] h-[50px] rounded-xl shadow-xl p-1 text-white font-bold hover:bg-white hover:text-black border-2 border-black"
                      : "hidden"
                  } `}
                >
                  Download CV
                </button>
              </a>
            </div>
          </AnimatePresence>
        </div>
        <div className="flex flex-col space-y-2 md:space-y-5 justify-center items-center">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full border flex items-center justify-center md:py-10 md:px-10"
          >
            <img
              src=""
              alt="my image"
              className="w-[150px] h-[150px] bg-gray-400 md:w-[350px] md:h-[350px] rounded-full"
            />
          </motion.div>
          <div className="justify-between items-center  space-x-4 flex my-3 md:mt-5">
            <a
              href="https://github.com/Reclaimed1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#000000"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-github-icon lucide-github "
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <hr className="w-0.5 h-2" />
            <a href="mailto:olanijunaid@gmail.com">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-mail-icon lucide-mail cursor-pointer"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
            </a>
            <hr className="w-0.5 h-2" />
            <a
              href="https://www.linkedin.com/in/junaid-olani-68594923b/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-linkedin-icon lucide-linkedin"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
