import Image from "next/image";

export default function Page() {
  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden px-6 sm:px-10 lg:px-16">
      <header className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 sm:py-8">
        <Image
          src="/assets/Saleszium_Light_Logo.png"
          alt="Saleszium"
          width={2073}
          height={670}
          sizes="180px"
          priority
          className="h-auto w-36 sm:w-44"
        />
        <p className="text-sm text-mist">Part of Rhinon Tech</p>
      </header>

      <main className="relative flex flex-1 flex-col">
        <section className="relative flex flex-1 flex-col justify-center py-16 sm:py-20">
          <GrowthArrow />
          <h1 className="relative text-[clamp(2.5rem,7vw,6rem)] leading-[1.05] font-light tracking-tight text-balance">
            <span className="font-bold">Something better</span>{" "}
            <span className="sm:block">is in the works.</span>
          </h1>
          <p className="relative mt-7 max-w-[34rem] text-lg leading-relaxed text-mist sm:text-xl sm:leading-relaxed">
            We&rsquo;re evolving our products and building technology that helps
            businesses work smarter.
          </p>
        </section>

        <section className="flex flex-col gap-7 border-t border-line py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <Image
              src="/assets/Rhinon_Tech_Light_Logo.png"
              alt=""
              width={1383}
              height={380}
              sizes="160px"
              className="h-auto w-36 sm:w-40"
            />
            <div>
              <h2 className="text-lg font-semibold">Explore Rhinon Tech</h2>
              <p className="mt-1 text-mist">
                Discover our technology and solutions.
              </p>
            </div>
          </div>
          <a
            href="https://rhinontech.com"
            className="self-start rounded-md bg-white px-6 py-3.5 font-semibold whitespace-nowrap text-navy transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:self-auto"
          >
            Visit Rhinon Tech
          </a>
        </section>
      </main>

      <footer className="relative border-t border-line py-6 text-sm text-mist">
        &copy; 2026 Saleszium. A Rhinon Tech initiative.
      </footer>
    </div>
  );
}

/** The rising arrow from the Saleszium mark, drawn large behind the hero. */
function GrowthArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 640"
      preserveAspectRatio="xMaxYMax meet"
      className="growth-arrow pointer-events-none absolute right-0 bottom-6 h-[calc(100%-3rem)] w-[130%] max-w-none text-[#0d3156] sm:w-[min(72%,68rem)]"
    >
      <path
        fill="currentColor"
        d="M0 640C110 420 330 400 520 320C650 265 740 190 815 115L755 60L1000 0L950 245L890 188C800 285 700 365 560 425C370 505 140 480 0 640Z"
      />
    </svg>
  );
}
