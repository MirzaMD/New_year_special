"use client";

import { motion, Variants } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function Home() {
  const router = useRouter();
  const hasNavigated = useRef(false);

  const [showInput, setShowInput] = useState(false);
  const [code, setCode] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  const fadeIn: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 2, ease: "easeOut" },
    },
  };

  useEffect(() => {
    const handleScroll = () => {
      if (hasNavigated.current) return;

      if (window.scrollY > 80) {
        setShowInput(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = () => {
    if (hasNavigated.current) return;

    if (code === "1590") {
      hasNavigated.current = true;
      router.push("/main");
    } else {
      setShowMessage(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-linear-to-b from-orange-100 to-orange-300 text-center px-4">
      
      {/* Greeting */}
      <motion.h1
        variants={fadeIn}
        initial="hidden"
        animate="show"
        className="text-4xl sm:text-6xl font-[cursive] font-extrabold text-orange-600 mb-6"
      >
        Happy New Year 🎉
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-orange-700 text-lg sm:text-xl mb-12"
      >
        A gentle beginning awaits you
      </motion.p>

      {/* Input Section */}
      {showInput && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 mb-8"
        >
          <input
            type="number"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter the code"
            className="px-4 py-2 rounded-md border border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500 text-center"
          />

          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleSubmit}
            className="px-6 py-2 rounded-md bg-orange-500 text-white font-semibold"
          >
            Submit
          </motion.button>
        </motion.div>
      )}

      {/* Wrong Code Message */}
      {showMessage && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-orange-700 text-xl font-semibold"
        >
          Happy 2026!
        </motion.p>
      )}

      {/* Scroll Indicator */}
      {!showInput && (
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="flex flex-col items-center text-orange-600"
        >
          <span className="text-sm mb-2 tracking-wide uppercase">
            Scroll up
          </span>
          <FiChevronDown size={28} />
        </motion.div>
      )}

      {/* Spacer */}
      <div className="h-[120vh]" />
    </div>
  );
}
