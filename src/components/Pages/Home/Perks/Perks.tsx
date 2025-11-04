import {
  Bot,
  TicketCheck,
  Target,
  Database,
  LineChart,
  BookOpenText,
} from "lucide-react";

export const PERKS = [
  {
    icon: Bot,
    title: "AI Support Chatbot",
    description: "Handles all customer queries across the website.",
  },
  {
    icon: TicketCheck,
    title: "Support Ticket Management",
    description:
      "Built-in ticketing system to organize and manage customer support requests.",
  },
  {
    icon: Target,
    title: "Smart Campaigns & Triggers",
    description:
      "Targeted campaigns to engage website visitors based on behavioral signals.",
  },
  {
    icon: Database,
    title: "Built-in CRM",
    description:
      "Centralized CRM to manage all contacts, deals, and interactions.",
  },
  {
    icon: LineChart,
    title: "SEO Analytics",
    description:
      "Technical SEO monitoring and performance insights for the connected website.",
  },
  {
    icon: BookOpenText,
    title: "Knowledge Base & Custom Docs",
    description:
      "Centralized repository of company documents and data for the chatbot.",
  },
];

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedContainer } from "@/components/Pages/Home/common/Animated-container";

const Perks = () => {
  return (
    <div className="flex max-w-6xl mx-auto flex-col items-center justify-center py-12 md:py-16 lg:py-24 w-full">
      <AnimatedContainer className="mx-auto max-w-5xl text-center mb-6">
        <h2 className="text-3xl sm:text-5xl font-bold text-center bg-gradient-text-radial bg-clip-text text-transparent pb-2 leading-[1.15]">
          Everything you need to engage, warmup, and convert your website leads
          at one place
        </h2>
      </AnimatedContainer>
      <AnimatedContainer className="mx-auto max-w-5xl text-center mb-6">
        <div className="mt-16 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full relative">
            {PERKS.map((perk, index) => (
              <Perk key={index} index={index} {...perk} />
            ))}
          </div>
        </div>
      </AnimatedContainer>
    </div>
  );
};

const Perk = ({
  title,
  description,
  icon: Icon,
  index,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r transform-gpu py-10 relative group/feature border-neutral-800",
        (index === 0 || index === 3) && "lg:border-l",
        index < 3 && "lg:border-b"
      )}
    >
      {index < 3 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-80 from-blue-950/50 to-transparent pointer-events-none" />
      )}
      {index >= 3 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-80 from-blue-950/50 to-transparent pointer-events-none" />
      )}
      <div className="group-hover/feature:-translate-y-1 transform-gpu transition-all duration-300 flex flex-col w-full">
        <div className="mb-4 relative z-10 px-10">
          <Icon
            strokeWidth={1.3}
            className="w-10 h-10 origin-left transform-gpu text-neutral-500 transition-all duration-300 ease-in-out group-hover/feature:scale-75 group-hover/feature:text-foreground"
          />
        </div>
        <div className="text-lg font-medium font-heading mb-2 relative z-10 px-10">
          <div className="absolute left-0 -inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-700 group-hover/feature:bg-blue-600 transition-all duration-500 origin-center" />
          <span className="group-hover/feature:text-foreground transition duration-500 inline-block heading">
            {title}
          </span>
        </div>
        <p className="text-sm text-neutral-300 max-w-xs relative z-10 px-10">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Perks;
