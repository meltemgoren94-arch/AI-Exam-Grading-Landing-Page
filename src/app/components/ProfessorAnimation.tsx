import { motion, AnimatePresence } from "motion/react";
import { Camera, Coffee, FileCheck, CheckCircle, XCircle } from "lucide-react";
import { useState, useEffect } from "react";

export function ProfessorAnimation() {
  const [stage, setStage] = useState<"idle" | "picking" | "scanning" | "grading">("idle");
  const [gradedPapers, setGradedPapers] = useState(0);

  useEffect(() => {
    const cycle = async () => {
      setStage("idle");
      await new Promise(resolve => setTimeout(resolve, 2000));

      setStage("picking");
      await new Promise(resolve => setTimeout(resolve, 1000));

      setStage("scanning");
      await new Promise(resolve => setTimeout(resolve, 1500));

      setStage("grading");
      setGradedPapers(prev => prev + 1);
      await new Promise(resolve => setTimeout(resolve, 2000));
    };

    const interval = setInterval(cycle, 6500);
    cycle();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full rounded-2xl p-8 overflow-hidden">
      {/* Coffee cup */}
      <motion.div
        animate={{
          y: [0, -2, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-8 right-8 z-10"
      >
        <Coffee className="w-10 h-10 text-primary/60" strokeWidth={1.5} />
      </motion.div>

      {/* Paper stack - waiting to be graded */}
      <div className="absolute left-8 top-1/4 space-y-1">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: 0 }}
            animate={{
              x: stage === "picking" && i === 0 ? 100 : 0,
              opacity: stage === "picking" && i === 0 ? 0 : 1,
            }}
            transition={{ duration: 0.5 }}
            className="w-20 h-28 bg-white shadow-lg rounded border border-primary/20"
            style={{
              transform: `translateY(${i * -2}px) translateX(${i * -1}px)`,
            }}
          >
            <div className="p-2 space-y-1">
              <div className="h-1 bg-primary/10 rounded" />
              <div className="h-1 bg-primary/10 rounded w-3/4" />
              <div className="h-1 bg-primary/10 rounded w-1/2" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Professor character */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          animate={{
            scale: stage === "scanning" ? [1, 1.05, 1] : 1,
          }}
          transition={{
            duration: 0.5,
            repeat: stage === "scanning" ? Infinity : 0,
          }}
          className="relative"
        >
          {/* Professor image */}
          <div className="w-32 h-32 rounded-full shadow-2xl border-4 border-white overflow-hidden bg-white">
            <img
              src="figma:asset/image.png"
              alt="Professor"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Camera icon when scanning */}
          <AnimatePresence>
            {stage === "scanning" && (
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 90 }}
                className="absolute -top-2 -right-2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-primary"
              >
                <Camera className="w-6 h-6 text-primary" strokeWidth={2} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Grading visualization */}
      <AnimatePresence>
        {stage === "grading" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute right-8 top-1/2 -translate-y-1/2 space-y-2"
          >
            {[...Array(5)].map((_, i) => {
              const isCorrect = Math.random() > 0.3;
              return (
                <motion.div
                  key={i}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  {isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-primary" strokeWidth={2} />
                  ) : (
                    <XCircle className="w-6 h-6 text-primary/40" strokeWidth={2} />
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Graded papers stack */}
      <div className="absolute right-8 bottom-8 space-y-1">
        {[...Array(Math.min(gradedPapers, 5))].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="w-20 h-28 bg-white shadow-lg rounded border border-primary/40 relative"
            style={{
              transform: `translateY(${i * -2}px) translateX(${i * 1}px)`,
            }}
          >
            <div className="absolute top-2 right-2">
              <FileCheck className="w-5 h-5 text-primary" strokeWidth={2} />
            </div>
            <div className="p-2 space-y-1">
              <div className="h-1 bg-primary/20 rounded" />
              <div className="h-1 bg-primary/20 rounded w-3/4" />
              <div className="h-1 bg-primary/20 rounded w-1/2" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Status text */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg border border-primary/10">
        <p className="text-sm text-primary">
          {stage === "idle" && "Hazır bekliyor..."}
          {stage === "picking" && "Sınav kağıdı alınıyor..."}
          {stage === "scanning" && "Cevaplar taranıyor..."}
          {stage === "grading" && "Yapay zeka değerlendiriyor..."}
        </p>
      </div>
    </div>
  );
}
