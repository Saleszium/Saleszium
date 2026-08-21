import Booking from "@/components/Pages/Booking/Booking";
import React from "react";

export const metadata = {
  title: "Schedule Your Live AI Chatbot Demo | Saleszium",
  description:
    "Book a personalized demo with Saleszium. Choose a time slot to explore how our AI chatbot automates customer interactions, boosts engagement, and reduces support costs.",
  alternates: {
    canonical: "https://saleszium.com/book-demo",
  },
};

const page = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Saleszium AI Chatbot Demo",
    "description": "Book a personalized demo to explore AI chatbot automation",
    "provider": {
      "@type": "Organization",
      "name": "Saleszium"
    },
    "serviceType": "Software Demo"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Booking />
    </>
  );
};

export default page;
