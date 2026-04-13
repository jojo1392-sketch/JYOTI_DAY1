import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Wind } from "lucide-react";

export default function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale">("Inhale");
  const [timer, setTimer] = useState(4);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            if (phase === "Inhale") {
              setPhase("Hold");
              return 4;
            } else if (phase === "Hold") {
              setPhase("Exhale");
              return 4;
            } else {
              setPhase("Inhale");
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, phase]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    setPhase("Inhale");
    setTimer(4);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-stone-50 rounded-3xl border border-stone-200 shadow-sm">
      <h3 className="text-2xl font-heading mb-6 text-stone-800">Box Breathing</h3>
      
      <div className="relative w-64 h-64 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={{ scale: phase === "Inhale" ? 0.8 : phase === "Hold" ? 1.2 : 1.2, opacity: 0 }}
            animate={{ 
              scale: phase === "Inhale" ? 1.2 : phase === "Hold" ? 1.2 : 0.8, 
              opacity: 1 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="absolute w-48 h-48 rounded-full bg-primary/20 flex items-center justify-center"
          />
        </AnimatePresence>
        
        <div className="z-10 text-center">
          <p className="text-xl font-medium text-primary mb-1">{phase}</p>
          <p className="text-4xl font-bold text-stone-700">{timer}</p>
        </div>
      </div>

      <Button 
        onClick={toggleExercise} 
        variant={isActive ? "outline" : "default"}
        className="mt-8 rounded-full px-8"
      >
        {isActive ? "Stop" : "Start Exercise"}
      </Button>
      
      <p className="mt-4 text-sm text-stone-500 text-center max-w-xs">
        Focus on the circle. Inhale for 4, hold for 4, and exhale for 4.
      </p>
    </div>
  );
}
