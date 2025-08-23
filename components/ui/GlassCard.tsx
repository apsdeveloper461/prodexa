import React from "react";
import { motion } from "framer-motion";
import { cardHover } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
}) => (
  <motion.div variants={cardHover} whileHover="hover" initial="rest">
    <div
      className={cn(
        "glass border border-border/50 hover:border-primary/50 transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  </motion.div>
);
