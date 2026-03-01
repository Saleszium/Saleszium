"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedGroup } from "@/components/ui/animated-group";
import ShimmerBadge from "../../../Common/ShimmerBadge/ShimmerBadge";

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

export function HeroSection() {
  return (
    <>
      <main className="overflow-hidden">
        {/* Background radial blur */}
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

        <section>
          <div className="relative pt-24 md:pt-36">
            <AnimatedGroup
              variants={{
                container: {
                  visible: { transition: { delayChildren: 1 } },
                },
                item: {
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      type: "spring" as const,
                      bounce: 0.3,
                      duration: 2,
                    },
                  },
                },
              }}
              className="absolute inset-0 -z-20"
            ></AnimatedGroup>

            <div
              aria-hidden
              className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--background)_75%)]"
            />

            {/* Floating icon */}
            <div className="absolute right-[10%] top-10 md:top-5">
              <img
                src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Untitled%20design%20%283%29.png"
                alt="Animated decorative element"
                loading="lazy"
                className="w-28 md:w-72 md:h-72 animate-spin-slow"
              />
            </div>

            {/* HERO CONTENT */}
            <div className="mx-auto max-w-6xl w-full px-4 p-6 backdrop-blur-md rounded-2xl text-center">
              <AnimatedGroup variants={transitionVariants}>
                <ShimmerBadge />
                <h1
                  className="mt-6 lg:mt-8 max-w-7xl mx-auto 
               bg-gradient-text-radial bg-clip-text text-transparent text-balance 
               text-3xl sm:text-4xl md:text-5xl lg:text-[4.25rem] 
               font-bold leading-snug sm:leading-tight md:leading-[65px] 
               pb-3 px-4"
                >
                  Saleszium : All-in-One Customer Growth Platform
                </h1>

                <p
                  className="mx-auto text-gray-300 mt-4 sm:mt-5 max-w-3xl text-balance 
               text-base sm:text-lg md:text-xl lg:text-[22px] 
               leading-relaxed sm:leading-normal px-4"
                >
                  Meet the AI system that unifies chat, CRM and support. Capture
                  leads, resolve queries and grow faster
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
                      window.open(
                        "https://app.rhinontech.com/auth/signup",
                        "_blank"
                      )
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

            {/* Floating icon */}
            <div className="absolute left-[10%] top-[550px] md:top-[480px] -z-10">
              <img
                src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Untitled%20design%20%282%29.png"
                alt="Decorative background element"
                loading="lazy"
                className="w-28 md:w-96 md:h-96"
              />
            </div>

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
            >
              <div className="relative mt-8 overflow-hidden px-2 sm:mt-12 md:mt-20 mx-auto max-w-6xl p-2 sm:p-4 bg-black/40 rounded-2xl">
                <div className="relative">
                  <img
                    className="aspect-15/8 relative hidden rounded-md dark:block"
                    src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Screenshot%202025-11-13%20at%2000.12.20.png"
                    alt="Saleszium AI chatbot dashboard interface showing CRM and customer support features"
                    width="2700"
                    height="1440"
                  />
                </div>
              </div>
            </AnimatedGroup>
          </div>
        </section>
      </main>
    </>
  );
}
