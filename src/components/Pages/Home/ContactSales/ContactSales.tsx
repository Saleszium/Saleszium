import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ContactSales() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto  px-4 md:px-0 gap-6">
      <div className="text-center md:text-left mb-6 md:mb-0">
        <h2 className="text-3xl sm:text-4xl font-semibold">
          See how your team can grow with Saleszium
        </h2>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Book a Demo Button */}
        <div className="w-full md:w-auto flex bg-foreground/10 rounded-[16px] border p-1 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:bg-foreground/20">
          <Button
            asChild
            size="lg"
            className="flex-1 sm:w-full w-[340px] h-[50px] rounded-xl px-7 sm:px-12 text-lg font-medium bg-blue-900 hover:bg-blue-900 text-white transition-all duration-300  hover:text-white"
          >
            <Link href="/book-demo">
              <span className="text-nowrap">Book a Demo</span>
            </Link>
          </Button>
        </div>

        {/* Get Started Button */}
        <div className="w-full md:w-auto flex bg-foreground/10 rounded-[16px] border p-1 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:bg-foreground/20">
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="flex-1 sm:w-full w-[340px] h-[50px] rounded-xl px-7 sm:px-12 text-lg font-medium border border-white transition-all duration-300 hover:scale-105 hover:shadow-lg  "
          >
            <Link href="https://app.rhinontech.com/auth/signup">
              <span className="text-nowrap">Get Started</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
