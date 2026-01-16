"use client";

import { motion } from "framer-motion";

export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(15)].map((_, i) => {
        const startX = Math.random() * 1200;
        const startY = Math.random() * 800;
        const endY = Math.random() * 800;

        return (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            initial={{
              x: startX,
              y: startY,
              opacity: 0,
            }}
            animate={{
              y: [startY, endY],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        );
      })}
    </div>
  );
}
