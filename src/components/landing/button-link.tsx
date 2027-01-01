"use client";

import type { VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import type { ComponentProps } from "react";
import Link from "@/components/common/link";
import { motionTransition } from "@/lib/sona-motion";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/registry/sonaui/button/button";

const MotionLink = motion.create(Link);

type LandingButtonLinkProps = ComponentProps<typeof MotionLink> &
  VariantProps<typeof buttonVariants>;

export function LandingButtonLink({
  className,
  variant = "default",
  size = "lg",
  ...props
}: LandingButtonLinkProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionLink
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
      transition={
        shouldReduceMotion ? motionTransition.reduced : motionTransition.spatial
      }
      className={cn(buttonVariants({ variant, size }), "w-fit", className)}
      {...props}
    />
  );
}
