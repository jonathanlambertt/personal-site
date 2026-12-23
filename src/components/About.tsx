const linkClass =
  "relative inline-block transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gray-900 after:transition-transform after:duration-300 after:content-[''] hover:text-gray-900 hover:after:scale-x-100 focus-visible:after:scale-x-100";

export function About() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 pb-8 md:px-12 md:pt-20 lg:px-20">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
        <div className="flex-1 text-lg text-gray-900 md:text-2xl leading-normal">
          <h1>Hello!</h1>
          <div className="mt-6 max-w-2xl space-y-4">
            <p>
              When I'm not building you'll find me playing board games, studying
              Japanese, or reading about computer history.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <a
              href="https://github.com/jonathanlambertt"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/jondlambert/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
            <a href="mailto:jonathanlambert247@gmail.com" className={linkClass}>
              Email
            </a>
          </div>
        </div>
        <img
          src="/images/me.jpeg"
          alt="Jonathan Lambert"
          className="aspect-square w-full max-w-[12rem] shrink-0 rounded-full object-cover ring-2 ring-inset ring-black/20 md:w-40 lg:w-44"
        />
      </div>
    </section>
  );
}
