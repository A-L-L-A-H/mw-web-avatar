"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import type { JSX } from "react";

type RevealVariant = "up" | "fade" | "left" | "right" | "scale";

/**
 * Viewport-entry reveal used across the enterprise surfaces. Honors
 * `prefers-reduced-motion` by rendering a plain element, so content is never
 * gated behind an animation for users who opted out.
 */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 0.5,
  className,
  as = "div",
  amount = 0.2,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "header" | "footer";
  amount?: number;
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] as (props: HTMLMotionProps<"div">) => JSX.Element;

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  const offsets: Record<
    RevealVariant,
    { x?: number; y?: number; scale?: number }
  > = {
    up: { y: 26 },
    left: { x: -26 },
    right: { x: 26 },
    fade: {},
    scale: { scale: 0.97 },
  };

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offsets[variant] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: duration / 1000,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Tag>
  );
}

/** Staggered children container; applies the shared reveal per child. */
export function RevealGroup({
  children,
  className,
  gap = 70,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  variant?: RevealVariant;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  const offsets: Record<
    RevealVariant,
    { x?: number; y?: number; scale?: number }
  > = {
    up: { y: 22 },
    left: { x: -22 },
    right: { x: 22 },
    fade: {},
    scale: { scale: 0.97 },
  };

  return (
    <div className={className}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: gap / 1000 } },
        }}
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, ...offsets[variant] },
            show: {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          style={{ display: "contents" }}
        />
        {wrapChildren(children, offsets[variant])}
      </motion.div>
    </div>
  );
}

function wrapChildren(
  children: ReactNode,
  offset: { x?: number; y?: number; scale?: number },
): ReactNode {
  if (!Array.isArray(children)) {
    return (
      <motion.div
        variants={{
          hidden: { opacity: 0, ...offset },
          show: {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          },
        }}
      >
        {children}
      </motion.div>
    );
  }
  return children.map((child, index) => (
    <motion.div
      key={index}
      variants={{
        hidden: { opacity: 0, ...offset },
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {child}
    </motion.div>
  ));
}
