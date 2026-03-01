"use client";

import { Scene } from "@/components/ui/hero-section";
import { Button } from "@/components/ui/button";
import ShimmerBadge from "@/components/Common/ShimmerBadge/ShimmerBadge";
import { AnimatedGroup } from "@/components/ui/animated-group";
import Link from "next/link";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring" as const,
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export default function HeroSection() {
  return (
    <div className="min-h-[80svh] w-screen text-white flex flex-col items-center justify-center relative">
      <div
        aria-hidden
        className="z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block"
      >
        {/* Left side blurs */}
        <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
        <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
        <div className="h-[80rem] -translate-y-[350px] absolute left-0 top-0 w-56 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />

        {/* Right side white light */}
        <div className="w-[40rem] h-[80rem] -translate-y-[300px] absolute right-0 top-0 rotate-45 rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,hsla(0,0%,100%,.12)_0,hsla(0,0%,100%,.06)_40%,hsla(0,0%,100%,.02)_70%,transparent_100%)]" />
        <div className="h-[70rem] absolute right-0 top-0 w-64 rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,100%,.08)_0,hsla(0,0%,100%,.03)_60%,transparent_100%)] translate-x-[10%] -translate-y-[40%]" />
      </div>

      <div className="w-full max-w-6xl space-y-12 relative z-10 px-4 p-6 text-center backdrop-blur-md rounded-2xl">
        <AnimatedGroup variants={transitionVariants}>
          <ShimmerBadge />
          <h1
            className="mt-6 lg:mt-8 max-w-7xl mx-auto 
               bg-gradient-text-radial bg-clip-text text-transparent text-balance 
               text-3xl sm:text-4xl md:text-5xl lg:text-[4.25rem] 
               font-bold leading-snug sm:leading-tight md:leading-[65px] 
               pb-3 px-4"
          >
            Saleszium : The Future of Customer Connection
          </h1>

          <p
            className="mx-auto text-gray-300 mt-4 sm:mt-5 max-w-3xl text-balance 
               text-base sm:text-lg md:text-xl lg:text-[22px] 
               leading-relaxed sm:leading-normal px-4"
          >
            Redefining customer experience with AI that listens, learns, and connects — just like you would.
          </p>
        </AnimatedGroup>

        {/* CTA Buttons */}
        <AnimatedGroup
          variants={{
            container: {
              visible: {
                transition: {
                  staggerChildren: 0.05,
                  delayChildren: 0.75,
                },
              },
            },
            ...transitionVariants,
          }}
          className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4 w-full px-0 md:px-4"
        >
          {/* First Button */}
          <div
            key={2}
            className="w-full md:w-auto flex bg-foreground/10 rounded-[16px] border p-1 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:bg-foreground/20"
          >
            <Button
              asChild
              size="lg"
              onClick={() =>
                window.open("https://app.rhinontech.com/auth/signup", "_blank")
              }
              className="cursor-pointer flex-1 sm:w-full w-[280px] h-[50px] rounded-xl  px-7 sm:px-12 text-lg font-medium bg-blue-900 text-white transition-all duration-300 hover:bg-blue-800 hover:text-white"
            >
              <span className="text-nowrap">Try for Free</span>
            </Button>
          </div>

          {/* Second Button */}
          <div key={1} className="w-full md:w-auto flex">
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="flex-1 sm:w-full w-[280px] h-[50px] rounded-xl px-7 sm:px-12 text-lg font-medium border border-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <Link href="/book-demo">
                <span className="text-nowrap">Contact Sales</span>
              </Link>
            </Button>
          </div>
        </AnimatedGroup>
      </div>
      <div className="absolute inset-0">
        <Scene />
      </div>
    </div>
  );
}
