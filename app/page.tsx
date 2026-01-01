"use client";

import { motion, Variants } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function Home() {
  const router = useRouter();
  const hasNavigated = useRef(false);

  const fadeIn: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        duration: 2,
        ease: "easeOut",
      },
    },
  };

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (hasNavigated.current) return;

      if (window.scrollY > 80) {
        hasNavigated.current = true;
        router.push("/main");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [router]);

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
        className="text-orange-700 text-lg sm:text-xl mb-16"
      >
        A gentle beginning awaits you
      </motion.p>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        className="flex flex-col items-center text-orange-600"
      >
        <span className="text-sm mb-2 tracking-wide uppercase">
          Scroll down
        </span>
        <FiChevronDown size={28} />
      </motion.div>

      {/* Spacer to allow scroll */}
      <div className="h-[120vh]" />
    </div>
  );
}
