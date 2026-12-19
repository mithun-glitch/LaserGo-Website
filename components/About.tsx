import Image from "next/image";

export function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-surface relative overflow-hidden border-b border-outline laser-grid"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-8">
        <Image
          src="/images/lasergo-logo.png"
          alt="LASERGO"
          width={1600}
          height={932}
          className="h-16 sm:h-20 w-auto object-contain rounded border border-primary/30 shadow-[0_0_32px_rgba(57,255,20,0.22)]"
        />
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
          BUILT TO BREAK THE DISTANCE BETWEEN YOU AND YOUR PRESENTATION.
        </h2>
        <div className="flex flex-col gap-4 max-w-2xl">
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            LaserGo started with a simple thought: presenting should not mean
            being stuck beside your laptop.
          </p>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            What if your phone could become your pointer, your presentation
            remote and your annotation tool? LaserGo brings those controls
            together in one simple experience.
          </p>
        </div>
      </div>
    </section>
  );
}
