"use client";

import { useEffect, useRef, useState } from "react";
import { images } from "../components/pictures";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiPlay, FiPause } from "react-icons/fi";
import { quotes } from "../components/pictures";
import Link from "next/link";
export default function MainPage() {
  const [idx, setIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Random image on mount
  useEffect(() => {
    setIdx(Math.floor(Math.random() * images.length));
  }, []);

  // Slideshow + music control
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setIdx((prev) => (prev + 1) % images.length);
      }, 2200);

      audioRef.current?.play();
    } else {
      intervalRef.current && clearInterval(intervalRef.current);
      audioRef.current?.pause();
    }

    return () => {
      intervalRef.current && clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const prevImage = () =>
    setIdx((prev) => (prev - 1 + images.length) % images.length);

  const nextImage = () =>
    setIdx((prev) => (prev + 1) % images.length);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-orange-100 to-orange-300 px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md flex flex-col items-center">

        {/* Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={images[idx]}
            alt="Human being(s)"
            className="w-72 h-72 sm:w-80 sm:h-80 object-contain rounded-2xl mb-6"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </AnimatePresence>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center text-lg sm:text-xl font-medium text-orange-800 mb-6"
        >
          {quotes[idx]}
        </motion.p>

        {/* Controls */}
        <div className="flex items-center gap-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={prevImage}
            className="bg-orange-200 hover:bg-orange-300 text-orange-800 p-3 rounded-full shadow-md"
          >
            <FiChevronLeft size={22} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying((prev) => !prev)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg flex items-center gap-2"
          >
            {isPlaying ? <FiPause size={20} /> : <FiPlay size={20} />}
            {isPlaying ? "Pause" : "Play"}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={nextImage}
            className="bg-orange-200 hover:bg-orange-300 text-orange-800 p-3 rounded-full shadow-md"
          >
            <FiChevronRight size={22} />
          </motion.button>
        </div>
        <Link
        href="/"
        className="text-orange-600 hover:text-orange-700 transition text-sm font-medium flex items-center gap-2
        justify-center"
        >
        <span className="text-2xl sm:text-4xl mt-4">🔙</span>
        </Link>
      </div>

      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/audios/no_guidance.mpeg"
        loop
      />
    </div>
  );
}
