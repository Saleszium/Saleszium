import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Intuitive and effortless",
    description: "Built for teams of any size to get started in minutes.",
  },
  {
    title: "Lightning-fast AI responses",
    description: "Keep your customers engaged without delay.",
  },
  {
    title: "Designed for delight",
    description: "Clean, modern interfaces that feel as good as they look.",
  },
  {
    title: "Smart automation",
    description:
      "Let AI handle the repetitive — so your team can focus on impact.",
  },
  {
    title: "Unified workspace",
    description: "Manage chat, CRM, and support in one place.",
  },
  {
    title: "Scales with you",
    description:
      "From small businesses to enterprises, Saleszium grows with your vision.",
  },
];

export default function Feature() {
  return (
    <div className="max-w-6xl mx-auto w-full pt-10 px-6 md:px-4 p-6">
      <div className="flex gap-4 flex-col items-start">
        <div className="flex gap-2 flex-col">
          <h2 className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular">
            What We’re Building for You
          </h2>
          <p className="text-lg max-w-xl lg:max-w-xl leading-relaxed tracking-tight text-muted-foreground">
            Powering the Next Generation of Customer Engagement
          </p>
        </div>
        <div className="flex gap-10 pt-12 flex-col w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 items-start lg:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-row gap-6 w-full items-start"
              >
                <Check className="w-4 h-4 mt-2 text-primary" />
                <div className="flex flex-col gap-1">
                  <p className="font-medium">{feature.title}</p>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
