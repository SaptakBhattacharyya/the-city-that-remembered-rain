"use client";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101513] text-white">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/chapters/chapter-01.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />

      {/* Content */}
      <section className="relative z-10 flex min-h-screen flex-col justify-between px-8 py-10 md:px-20 md:py-14">

        <header className="flex items-center justify-between">
          <p className="text-sm tracking-[0.35em] text-white/80">
            AN IMMERSIVE ART EXPERIENCE
          </p>

          <span className="text-xs tracking-[0.25em] text-white/60">
            A STORY IN FIVE CHAPTERS
          </span>
        </header>

        <div className="max-w-3xl py-20">
          <p className="mb-6 text-sm uppercase tracking-[0.4em] text-amber-200">
            A cinematic visual story
          </p>

          <h1 className="font-serif text-5xl leading-tight md:text-7xl lg:text-8xl">
            The City That
            <br />
            Remembered
            <br />
            <span className="italic text-amber-200">Rain.</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-white/75 md:text-lg">
            Thirty years without rain. One forgotten memory.
            And a city waiting to feel again.
          </p>

          <button className="mt-10 border border-amber-200/70 px-9 py-4 text-xs tracking-[0.3em] text-amber-100 transition-all duration-300 hover:bg-amber-100 hover:text-black">
            BEGIN THE STORY →
          </button>
        </div>

        <footer className="flex items-center justify-between text-xs tracking-widest text-white/50">
          <span>THE CITY THAT REMEMBERED RAIN</span>
          <span>01 — 05</span>
        </footer>

      </section>
    </main>
  );
}