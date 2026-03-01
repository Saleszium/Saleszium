"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText, ScrollTrigger } from "gsap/all";
import { AnimatedGroup } from "@/components/ui/animated-group";
import Marquee from "react-fast-marquee";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";
import Image from "next/image";
import { Item3 } from "./HeroModel/Coins";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

gsap.registerPlugin(SplitText, ScrollTrigger, TextPlugin);

interface TeamMember {
  name: string;
  title: string;
}

interface Service {
  number: string;
  title: string;
  description: string;
  image: string;
}

export default function Features() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleRef2 = useRef<HTMLParagraphElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const item1Ref = useRef<HTMLDivElement>(null);
  const item2Ref = useRef<HTMLDivElement>(null);
  const item3Ref = useRef<HTMLDivElement>(null);
  const item4Ref = useRef<HTMLDivElement>(null);

  const logosWrapperRef = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [showCursor, setShowCursor] = useState<boolean>(false);

  const serviceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const logos: string[] = [
    "/logos/adobe.webp",
    "/logos/webflow.svg",
    "/logos/stripe.svg",
    "/logos/adobe.webp",
    "/logos/webflow.svg",
    "/logos/stripe.svg",
    "/logos/adobe.webp",
    "/logos/webflow.svg",
    "/logos/stripe.svg",
    "/logos/adobe.webp",
    "/logos/webflow.svg",
    "/logos/stripe.svg",
    "/logos/adobe.webp",
    "/logos/webflow.svg",
    "/logos/stripe.svg",
    "/logos/adobe.webp",
    "/logos/webflow.svg",
    "/logos/stripe.svg",
  ];

  const services: Service[] = [
    {
      number: "(01)",
      title: "Multilingual AI Chatbot",
      description:
        "Break language barriers with our advanced multilingual support system. Saleszium AI automatically detects and responds in your customer’s language, ensuring personalized and inclusive communication worldwide.",
      image:
        "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/3.png",
    },
    {
      number: "(02)",
      title: "Human-Like Conversations",
      description:
        "Our AI understands tone, context, and intent — crafting replies that feel natural, empathetic, and human. From FAQs to complex queries, it adapts dynamically for meaningful conversations.",
      image:
        "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/2.png",
    },
    {
      number: "(03)",
      title: "Customizable Workflows",
      description:
        "Design custom logic for automated replies, ticket creation, or lead routing — without writing a single line of code. Saleszium's workflow builder gives you full control over how your bot engages customers.",
      image:
        "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/1.png",
    },
    {
      number: "(04)",
      title: "Seamless Integrations",
      description:
        "Integrate effortlessly with your CRM, WhatsApp, or email ticketing system. Saleszium AI ensures smooth communication between your platforms, agents, and automation pipelines.",
      image:
        "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/4.png",
    },
    {
      number: "(05)",
      title: "Voice & WhatsApp Bots",
      description:
        "Go beyond chat — deploy voice-based bots and WhatsApp automation that work hand-in-hand with your Saleszium dashboard for real-time engagement and tracking.",
      image:
        "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/5.png",
    },
  ];

  useEffect(() => {
    if (
      !titleRef.current ||
      !descriptionRef.current ||
      !lineRef.current ||
      !titleRef2.current
    )
      return;

    // Title animation
    const titleSplit = new SplitText(titleRef.current, { type: "chars" });
    gsap.fromTo(
      titleSplit.chars,
      {
        willChange: "opacity, transform",
        filter: "blur(8px)",
        opacity: 0,
        yPercent: 50,
      },
      {
        delay: 0.2,
        opacity: 1,
        filter: "blur(0px)",
        yPercent: 0,
        stagger: 0.02,
        duration: 0.75,
        ease: "power1",
      }
    );

    // Description animation
    gsap.to(descriptionRef.current, {
      opacity: 1,
      filter: "blur(0px)",
      duration: 1,
      delay: 0.6,
    });

    // Line animation
    gsap.fromTo(
      lineRef.current,
      { opacity: 0, filter: "blur(8px)" },
      { opacity: 1, filter: "blur(0px)", duration: 0.5, delay: 0.5 }
    );

    // Title 2 animation
    const titleSplit2 = new SplitText(titleRef2.current, { type: "words" });
    gsap.fromTo(
      titleSplit2.words,
      { willChange: "opacity", filter: "blur(8px)", opacity: 0 },
      {
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.025,
        ease: "sine",
        scrollTrigger: {
          trigger: titleRef2.current,
          start: "top 95%",
          end: "bottom center",
          scrub: true,
        },
      }
    );

    // Team member boxes animations
    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      gsap.fromTo(
        item,
        { yPercent: 100, opacity: 0, filter: "blur(8px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.75,
          delay: index * 0.2,
          ease: "power3",
          scrollTrigger: {
            trigger: ".five-content",
            start: "top bottom",
          },
        }
      );
    });
  }, []);

  useEffect(() => {
    const refs = [item1Ref, item2Ref, item3Ref, item4Ref];

    refs.forEach((ref, position) => {
      if (!ref.current) return;
      const el = ref.current;
      const isLast = position === refs.length - 1;

      gsap.set(el, { willChange: "transform, filter" });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "center center",
          end: "350%",
          scrub: true,
        },
      });

      timeline
        .to(
          el,
          {
            ease: "none",
            startAt: { filter: "blur(0px)" },
            filter: isLast ? "blur(0px)" : "blur(3px)",
            scrollTrigger: {
              trigger: el,
              start: "center center",
              end: "+=100%",
              scrub: true,
            },
          },
          0
        )
        .to(
          el,
          {
            ease: "none",
            scale: isLast ? 1 : 0.55,
            yPercent: isLast ? 0 : -45,
          },
          0
        );
    });
  }, []);

  useEffect(() => {
    if (!titleRef2.current) return;

    const split = new SplitText(titleRef2.current, { type: "words" });

    gsap.set(split.words, { opacity: 0, filter: "blur(8px)" });

    gsap.to(split.words, {
      opacity: 1,
      filter: "blur(0px)",
      stagger: 0.05,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: titleRef2.current,
        start: "top 85%",
        end: "bottom 60%",
        scrub: true,
      },
    });

    return () => {
      // Clean up SplitText instances when unmounting
      split.revert();
    };
  }, []);

  // GSAP ANIMATIONS
  useEffect(() => {
    if (!logosWrapperRef.current) return;

    // Logos wrapper animation
    gsap.to(logosWrapperRef.current, {
      opacity: 1,
      filter: "blur(0px)",
      duration: 1,
      delay: 0.9,
    });
  }, []);

  // FOLLOWING CURSOR
  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    const speed = 0.05;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const animate = () => {
      const distX = mouseX - cursorX;
      const distY = mouseY - cursorY;

      cursorX += distX * speed;
      cursorY += distY * speed;

      if (cursor.current) {
        cursor.current.style.left = `${cursorX}px`;
        cursor.current.style.top = `${cursorY}px`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (!cursor.current) return;

    if (showCursor) {
      gsap.to(cursor.current, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.3,
        ease: "power3.out",
      });
    } else {
      gsap.to(cursor.current, {
        autoAlpha: 0,
        scale: 0,
        duration: 0.3,
        ease: "power3.in",
      });
    }
  }, [showCursor]);

  const handleMouseEnter = () => {
    setShowCursor(true);
  };

  const handleMouseLeave = () => {
    setShowCursor(false);
  };

  return (
    <section className="w-full flex pt-[10vh] pb-[5vh] overflow-visible relative">
      {/* Background Elements */}
      <div
        className="absolute top-0 right-0 w-[40vw] h-[75vh] z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.01) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.01) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #010101 10%, #010101 90%, transparent), linear-gradient(to bottom, transparent, #010101 10%, #010101 90%, transparent)",
          WebkitMaskComposite: "destination-in",
          maskImage:
            "linear-gradient(to right, transparent, #010101 10%, #010101 90%, transparent), linear-gradient(to bottom, transparent, #010101 10%, #010101 90%, transparent)",
          maskComposite: "intersect",
        }}
      />
      <div
        aria-hidden
        className="z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block"
      >
        <div className="w-[40rem] h-[80rem] -translate-y-[300px] absolute right-0 top-0 rotate-45 rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,hsla(0,0%,100%,.12)_0,hsla(0,0%,100%,.06)_40%,hsla(0,0%,100%,.02)_70%,transparent_100%)]" />
        <div className="h-[70rem] absolute right-0 top-0 w-64 rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,100%,.08)_0,hsla(0,0%,100%,.03)_60%,transparent_100%)] translate-x-[10%] -translate-y-[40%]" />
      </div>

      <div className="w-full h-full flex flex-col gap-[10vh]">
        <section className="pb-0">
          {/* Main Row */}
          <div className="w-full h-full flex flex-col md:flex-row justify-between mx-auto max-w-6xl">
            {/* Left Content */}
            <div className="w-full md:w-1/2 h-[60vh] flex flex-col gap-[3.5vh] relative justify-center">
              <AnimatedGroup variants={transitionVariants}>
                <h1
                  className="mt-6 lg:mt-8 max-w-6xl mx-auto 
               bg-gradient-text-radial bg-clip-text text-transparent text-balance 
               text-3xl sm:text-4xl md:text-5xl lg:text-[4.25rem] 
               font-bold leading-snug sm:leading-tight md:leading-[65px] 
               pb-3 px-4 text-center md:text-left"
                >
                  Reimagining Customer Support Through AI
                </h1>

                <p
                  className="mx-auto text-gray-300 mt-4 sm:mt-5 max-w-3xl text-balance 
               text-base sm:text-lg md:text-xl lg:text-[22px] 
               leading-relaxed sm:leading-normal px-4 text-center md:text-left"
                >
                  Powerful automation, human-like conversations, and
                  multilingual intelligence — built to scale your business.
                </p>
              </AnimatedGroup>

              {/* Buttons */}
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
                className="mt-4 flex flex-col md:flex-row items-center gap-4 w-full px-0 md:px-4"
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

            {/* Right Content - 3D Canvas */}
            <div
              className="w-full md:w-1/2 h-[40vh] md:h-[70vh] flex flex-col gap-[3.5vh] relative justify-center cursor-pointer overflow-hidden"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Canvas
                style={{
                  pointerEvents: "auto",
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  zIndex: 1,
                }}
                camera={{ position: [2, 0, 10], fov: 35 }}
              >
                <Suspense fallback={null}>
                  <Float rotationIntensity={0.5} floatIntensity={2} speed={2}>
                    <Item3 />
                  </Float>
                  <Environment preset="sunset" />
                  <OrbitControls
                    maxPolarAngle={Math.PI / 2}
                    enableZoom={false}
                    enableRotate={true}
                    enablePan={false}
                  />
                </Suspense>
              </Canvas>
            </div>
          </div>

          {/* Bottom Marquee */}
          <div
            ref={logosWrapperRef}
            className="w-full flex flex-col justify-between pb-[2.5vh] opacity-0 blur-sm"
          >
            <Marquee
              gradient={true}
              gradientColor="#010101"
              gradientWidth={250}
            >
              {logos.map((src, i) => (
                <div
                  key={i}
                  className="w-fit h-[5vh] px-[2vw] rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] bg-white/[0.025] ml-[2vw] flex items-center justify-center opacity-50"
                >
                  <Image
                    width={100}
                    height={100}
                    src={src}
                    alt={`Marquee item ${i + 1}`}
                    className="h-[2.5vh] w-auto"
                  />
                </div>
              ))}
            </Marquee>
          </div>

          {/* Custom Cursor */}
          <div ref={cursor} className="hover-cursor">
            <p className="text-sm text-white">Drag</p>
          </div>
        </section>

        {/* Why Us Section */}
        <div className="block mx-auto max-w-6xl ">
          <p className="inline-block mr-[2.5vw] text-gray-400 text-lg md:text-xl">
            Why us
          </p>

          <div className="inline-block overflow-hidden align-top">
            <p
              ref={titleRef2}
              className="text-3xl md:text-5xl font-semibold text-white leading-snug"
            >
              At Saleszium, we’re redefining what customer engagement means.
              Our AI chatbot combines intelligence, empathy, and automation to
              handle queries, create tickets, and respond instantly — in any
              language, at any scale. Whether you’re a startup or an enterprise,
              our platform evolves with your brand’s tone, workflow, and
              customer needs — making every interaction seamless and meaningful.
            </p>
          </div>
        </div>

        {/* Sticky Services Section */}
        <div className="mx-auto max-w-6xl ">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                serviceRefs.current[index] = el;
              }}
              className="sticky top-[12.5vh] h-[65vh] w-full flex flex-row justify-between gap-[10vw] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075),inset_0_0_5vw_rgba(255,255,255,0.05)] bg-[#070707] rounded-[25px] mb-[2.5vh] overflow-hidden p-[4vw]"
            >
              <div className="w-1/2 h-full flex flex-col justify-between">
                <div className="flex flex-col gap-[2.5vh]">
                  <h2 className="text-6xl md:text-7xl font-bold text-white whitespace-pre-line">
                    {service.title}
                  </h2>
                  <p className="text-gray-400 text-lg indent-[4vw]">
                    {service.description}
                  </p>
                </div>
                <h2 className="text-6xl md:text-7xl font-bold text-white">
                  {service.number}
                </h2>
              </div>
              <div className="w-1/2 h-full flex flex-col justify-end">
                <div className="w-full h-[35vh] rounded-lg overflow-hidden">
                  <img
                    src={service.image}
                    className="w-full h-full object-cover"
                    alt={`${service.title} - Saleszium AI feature demonstration`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
