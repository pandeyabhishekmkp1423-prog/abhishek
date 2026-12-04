export const Hero = () => (
  <section className="pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="container grid md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_320px] items-center gap-10 md:gap-16">
      <div className="min-w-0 max-w-4xl">
        <p className="eyebrow mb-5">Abhishek · Lucknow, India</p>
        <h1 className="text-[clamp(3rem,6.6vw,7rem)] leading-[.94] tracking-[-.075em] font-extrabold">
          Building digital<br /><span className="text-indigo-muted">experiences</span><br />that make a difference.
        </h1>
        <p className="mt-7 max-w-xl text-base md:text-lg leading-8 text-muted">
          Websites, applications and digital products made clear and useful.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="px-5 py-3 rounded-full bg-ink text-vanilla font-bold">Explore my work <span aria-hidden="true">↗</span></a>
          <a href="#about" className="px-5 py-3 rounded-full border border-ink/20 font-bold hover:bg-white">About me</a>
        </div>
      </div>
      <div className="flex justify-start md:justify-end">
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full bg-cream border-8 border-cream shadow-sm overflow-hidden">
          <img src="/images/abhishek-avatar.png" alt="Professional avatar of Abhishek" className="block w-full h-full object-cover object-center" />
        </div>
      </div>
    </div>
    <div className="container mt-16 md:mt-20 pt-4 border-t rule flex justify-between text-sm text-muted">
      <span>Selected work</span><span>Scroll ↓</span>
    </div>
  </section>
);
