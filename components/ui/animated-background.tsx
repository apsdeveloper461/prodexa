"use client"
import React from 'react'
import {motion} from 'framer-motion'


export default function AnimatedBackground() {
  return (
    <div>
      <motion.div
        className="floating-orb orb-1 "
        animate={{
          x: [0, 30, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="floating-orb orb-2"
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="floating-orb orb-3"
        animate={{
          x: [0, 25, 0],
          y: [0, -35, 0],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
