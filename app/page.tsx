"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RomanticBirthdayWishApp() {
  const [phase, setPhase] = useState<
    | "countdown"
    | "loading"
    | "announcement"
    | "cake"
    | "moments"
    | "message"
  >("countdown");

  const [count, setCount] = useState(3);
  const [cakeCut, setCakeCut] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Countdown Logic
  useEffect(() => {
    if (phase !== "countdown") return;

    if (count > 0) {
      const timer = setTimeout(() => {
        setCount((prev) => prev - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }

    const timeout = setTimeout(() => {
      setPhase("loading");
    }, 800);

    return () => clearTimeout(timeout);
  }, [count, phase]);

  // Loading Screen Delay
  useEffect(() => {
    if (phase === "loading") {
      const timer = setTimeout(() => {
        setPhase("announcement");
      }, 2800);

      return () => clearTimeout(timer);
    }
  }, [phase]);

  const pageAnimation = {
    initial: { opacity: 0, scale: 0.95, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: -20 },
    transition: { duration: 0.6 },
  };

  const handleCakeCut = () => {
    if (cakeCut) return;

    setCakeCut(true);
    setShowConfetti(true);

    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-100 via-rose-100 to-purple-100 flex items-center justify-center relative font-sans">
      {/* Floating Background Blur */}
      <div className="absolute w-72 h-72 bg-pink-300/30 rounded-full blur-3xl top-[-50px] left-[-50px]" />
      <div className="absolute w-72 h-72 bg-purple-300/30 rounded-full blur-3xl bottom-[-50px] right-[-50px]" />

      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full bg-pink-400"
              initial={{
                opacity: 1,
                y: -20,
                x: Math.random() * window.innerWidth,
              }}
              animate={{
                y: window.innerHeight + 100,
                rotate: 360,
                opacity: 0,
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* COUNTDOWN */}
        {phase === "countdown" && (
          <motion.div
            key="countdown"
            {...pageAnimation}
            className="flex flex-col items-center justify-center text-center z-10"
          >
            <motion.h1
              key={count}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[120px] md:text-[180px] font-black text-pink-500 drop-shadow-lg"
            >
              {count === 0 ? "💖" : count}
            </motion.h1>

            <p className="mt-4 text-pink-700 text-lg font-medium">
              Your surprise is arriving...
            </p>
          </motion.div>
        )}

        {/* LOADING */}
        {phase === "loading" && (
          <motion.div
            key="loading"
            {...pageAnimation}
            className="flex flex-col items-center justify-center text-center z-10 px-6"
          >
            <motion.img
              src="https://media.tenor.com/8fJ3A7i6J4MAAAAi/hello-kitty.gif"
              alt="Cute Loading"
              className="w-52 h-52 object-contain"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
            />

            <motion.p
              className="mt-6 text-xl md:text-2xl text-pink-700 font-semibold"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              Loading your birthday surprise...
            </motion.p>
          </motion.div>
        )}

        {/* ANNOUNCEMENT */}
        {phase === "announcement" && (
          <motion.div
            key="announcement"
            {...pageAnimation}
            className="max-w-3xl px-8 text-center z-10"
          >
            <motion.h1
              className="text-4xl md:text-6xl font-extrabold leading-tight text-pink-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              My girl was born{" "}
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                20 years ago
              </span>{" "}
              today! 💖
            </motion.h1>

            <motion.p
              className="mt-6 text-lg md:text-xl text-purple-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Hey, it&apos;s 11:57 a little surprise awaits...
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setPhase("cake")}
              className="mt-10 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-lg font-bold shadow-xl hover:shadow-pink-300 transition-all"
            >
              Start the surprise ✨
            </motion.button>
          </motion.div>
        )}

        {/* CAKE */}
        {phase === "cake" && (
          <motion.div
            key="cake"
            {...pageAnimation}
            onClick={handleCakeCut}
            className="flex flex-col items-center justify-center text-center px-6 cursor-pointer z-10"
          >
            <motion.img
              src="https://media.tenor.com/3yM0t5zS6SMAAAAi/cute-anime.gif"
              alt="Cake Character"
              className="w-72 md:w-96 rounded-3xl shadow-2xl"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
            />

            {!cakeCut ? (
              <motion.h2
                className="mt-8 text-3xl md:text-4xl font-bold text-pink-700"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                Swipe anywhere to cut the cake! 🎂
              </motion.h2>
            ) : (
              <>
                <motion.h2
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-8 text-4xl md:text-5xl font-extrabold text-pink-600"
                >
                  Happy Birthday, My Girl! 💖
                </motion.h2>

                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhase("moments");
                  }}
                  className="mt-8 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-lg font-bold shadow-xl"
                >
                  Next ➡️
                </motion.button>
              </>
            )}
          </motion.div>
        )}

        {/* MOMENTS */}
        {phase === "moments" && (
          <motion.div
            key="moments"
            {...pageAnimation}
            className="w-full max-w-4xl px-6 text-center z-10"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-pink-700">
              Some Sweet Moments 💕
            </h2>

            <motion.div
              className="mt-10 overflow-hidden rounded-3xl shadow-2xl"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop"
                alt="Romantic Couple"
                className="w-full h-[400px] object-cover"
              />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setPhase("message")}
              className="mt-10 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-lg md:text-xl font-bold shadow-xl"
            >
              🎁 Open My Message
            </motion.button>
          </motion.div>
        )}

        {/* MESSAGE */}
        {phase === "message" && (
          <motion.div
            key="message"
            {...pageAnimation}
            className="w-full max-w-4xl px-8 py-16 text-center z-10"
          >
            <motion.h1
              className="text-5xl md:text-6xl font-extrabold text-pink-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              A Special Message 💌
            </motion.h1>

            <motion.div
              className="mt-10 bg-white/60 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-pink-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-lg md:text-xl leading-9 text-gray-700 whitespace-pre-line">
                Happy Birthday to the most beautiful girl ever 💖

                {"\n\n"}
                Today is not just another day — it’s the day the universe gave
                me someone truly precious. Someone whose smile can brighten my
                darkest moments and whose presence makes life feel softer,
                warmer, and infinitely more beautiful.

                {"\n\n"}
                I hope this year brings you endless happiness, peaceful nights,
                unforgettable memories, and every little dream your heart wishes
                for. You deserve all the love, care, success, and magic this
                world has to offer.

                {"\n\n"}
                Thank you for being you. Thank you for existing. Thank you for
                making life feel special in ways words can never fully explain.

                {"\n\n"}
                No matter how much time passes, I will always pray for your
                smile, your peace, and your happiness.

                {"\n\n"}
                Happy 20th Birthday, my girl 🌸
                {"\n\n"}
                Forever cheering for you, loving you, and wishing the best for
                you... always. 💕
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}