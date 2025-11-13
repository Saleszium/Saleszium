import React from "react";

const AboutCompany = () => {
  return (
    <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 pt-20 md:pt-40 px-6 md:px-4 p-6">
      <div>
        <p className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular">
          We’re redefining how businesses connect, support, and grow with AI
        </p>
      </div>
      <div className="text-base flex flex-col gap-5">
        <p>
          At Rhinon Tech, we’re reimagining how businesses communicate. <br />
          We believe that every conversation — from the first hello to the final
          handshake — should feel effortless and meaningful.
        </p>
        <p>
          Born out of the frustration with disconnected tools and robotic
          chatbots, we set out to create something better: <br />
          An intelligent AI platform that helps businesses engage customers
          naturally, manage relationships seamlessly, and scale with confidence.
        </p>
        <p>
          Our philosophy is simple — technology should empower, not overwhelm.{" "}
          <br />
          That’s why we combine artificial intelligence, beautiful design, and
          real-time automation into one cohesive system built for modern
          customer engagement.
        </p>
        <p>
          Today, Rhinon Tech stands as a partner for teams who want to move
          fast, serve better, and grow smarter — redefining how companies build
          relationships in the AI era.
        </p>
      </div>
    </div>
  );
};

export default AboutCompany;
