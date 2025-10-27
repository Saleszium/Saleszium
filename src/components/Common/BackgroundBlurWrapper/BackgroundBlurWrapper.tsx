import React from "react";

type BlurSize = "sm" | "md" | "lg" | "xl";

interface BackgroundBlurWrapperProps {
  children: React.ReactNode;
  /** Tailwind-like blur size: 'sm' | 'md' | 'lg' | 'xl' — maps to backdrop-blur-* classes */
  blur?: BlurSize;
  /** semi-transparent overlay color class (Tailwind opacity shorthand), e.g. 'bg-white/30' */
  overlay?: string;
  /** Optional extra wrapper classes */
  className?: string;
  /** If true, makes overlay clickable (pointer events enabled). Default: false (pointer-events-none) */
  overlayClickable?: boolean;
  /** Optional rounded class like 'rounded-lg' */
  rounded?: string;
  /** Optional padding for the inner content */
  padding?: string;
}

const blurClassFor = (b?: BlurSize) => {
  switch (b) {
    case "sm":
      return "backdrop-blur-sm";
    case "md":
      return "backdrop-blur-md";
    case "lg":
      return "backdrop-blur-lg";
    case "xl":
      return "backdrop-blur-xl";
    default:
      return "backdrop-blur-md";
  }
};

/**
 * BackgroundBlurWrapper
 *
 * A small, reusable React + Tailwind component that creates a blurred backdrop inside a positioned wrapper.
 * Place any content as children — the overlay will blur what's behind the wrapper while keeping children readable.
 *
 * Notes:
 * - This uses CSS backdrop-filter via Tailwind's `backdrop-blur-*` utilities. Make sure your Tailwind config enables `backdropFilter` (Tailwind v2+ includes it by default as `backdrop-blur`).
 * - The overlay layer is absolutely positioned and uses `backdrop-blur-*` plus an optional translucent background color (overlay prop) to achieve the frosted glass effect.
 */

export default function BackgroundBlurWrapper({
  children,
  blur = "md",
  overlay = "bg-white/20 dark:bg-gray-900/30",
  className = "",
  overlayClickable = false,
  rounded = "rounded-xl",
  padding = "p-4",
}: BackgroundBlurWrapperProps) {
  const blurClass = blurClassFor(blur);
  const pointerClass = overlayClickable
    ? "pointer-events-auto"
    : "pointer-events-none";

  return (
    <div className={`relative ${className} ${rounded}`}>
      {/* Blurring overlay: covers the wrapper area and applies backdrop-filter */}
      <div
        aria-hidden
        className={`absolute inset-0 ${blurClass} ${overlay} ${pointerClass} ${rounded} transition-shadow duration-200`}
      />

      {/* Content sits above the blurred layer */}
      <div className={`relative z-10 ${padding}`}>{children}</div>
    </div>
  );
}

/*
USAGE
------

<BackgroundBlurWrapper blur="lg" overlay="bg-white/30 dark:bg-gray-900/40" rounded="rounded-2xl" padding="p-6">
  <h3 className="text-lg font-semibold">Frosted Card</h3>
  <p>Put any component here — forms, images, buttons, etc.</p>
</BackgroundBlurWrapper>

TIPS
----
- For a stronger glass look add `backdrop-saturate-150` or `backdrop-contrast-125` to the overlay prop (or the wrapper class) if you have Tailwind plugins enabled.
- If the blur isn't visible, ensure the parent page has elements behind the wrapper (backdrop-filter only affects background content), and that your browser supports `backdrop-filter`.
*/
