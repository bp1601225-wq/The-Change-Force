
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../../../src/images/hero.png"
import { reveal } from "../../utils/utils";
import { overviewCards } from "./Cards";



export default function HomePage() {
  return (
    <main className="overflow-hidden">

      {/* HERO */}
{/* HERO */}
<section
  className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-cover bg-center "
  style={{ backgroundImage: `url(${heroImage})` }}
>
  <div className="absolute inset-0 bg-[#102D25]/10" />
  <div className="absolute inset-0 bg-gradient-to-r from-[#102D25]/90 via-[#102D25]/55 to-transparent" />

  <motion.div 
    {...reveal(0.2)}
    className="site-shell relative z-10 w-full py-28"
  >
    <div className="max-w-3xl">
      <p className="site-eyebrow site-eyebrow-light mb-7">
        <span />
        Where impact matters
      </p>

      <h1 className="max-w-3xl text-5xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
        Creating change that{" "}
        <em className="font-serif font-normal text-[#D9B66F]">
          takes root.
        </em>
      </h1>

      <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
        We empower people, nurture talent, protect our environment,
        and advance agricultural innovation for communities that thrive.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-5">
        <Link className="site-button site-button-primary" to="/departments">
          Explore our impact <ArrowRight size={17} />
        </Link>

        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#D9B66F]"
          to="/about"
        >
          Discover our story <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  </motion.div>

  <motion.div 
    {...reveal(0.3)}
    className="absolute bottom-8 right-8 z-10 hidden w-full max-w-[360px] border-l-2 border-[#D9B66F] bg-[#102D25]/85 px-8 py-7 shadow-2xl backdrop-blur-lg md:block"
  >
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-[#D9B66F]" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D9B66F]">
        Our vision
      </span>
    </div>

    <p className="mt-5 font-serif text-2xl leading-snug text-white">
      A future where talents, ideas, and communities{" "}
      <span className="italic text-[#D9B66F]">thrive.</span>
    </p>

    <p className="mt-4 text-xs leading-relaxed tracking-widest text-white/65">
      Building lasting opportunities for people and the environment.
    </p>
  </motion.div>
</section>

{/* PATHWAYS */}
<motion.section className="home-pathways" {...reveal()}>
  <p>One organization</p>

  <div className="home-pathway-list">
    <span>01 Talent</span>
    <span>02 Environment</span>
    <span>03 Agriculture</span>
  </div>

  <div>
    <Link className="home-pathways-link" to="/departments">
      Three pathways to change <ArrowRight size={17} />
    </Link>
  </div>
</motion.section>

{/* ABOUT */}
<section className="home-about-section relative isolate overflow-hidden bg-gradient-to-br from-[#F7FAF7] via-white to-[#E3F0E7] py-20 sm:py-28">
  <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#E3F0E7]/70 blur-3xl" />
  <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#E3F0E7]/50 blur-3xl" />

  <div className="site-shell home-about relative z-10 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

    <motion.div 
      className="home-about-visual"
      {...reveal(0.1)}
    >
      <div className="home-about-art">
        <span className="home-about-art-index">TCF / 01</span>
        <p>
          Every idea
          <br />
          can take <em>root.</em>
        </p>
        <span className="home-about-art-rule" />
        <span className="home-about-art-caption">
          People · Planet · Possibility
        </span>
      </div>

      <motion.div 
        className="home-about-caption"
        {...reveal(0.25)}
      >
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-[#287C68]">
          Who we are
        </span>

        <p className="text-lg font-medium leading-relaxed text-[#103F3E]">
          Every individual has potential. Every idea can spark change.
        </p>
      </motion.div>
    </motion.div>

    <motion.div 
      className="home-about-copy pt-5 lg:pt-0"
      {...reveal(0.2)}
    >
      <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#287C68]">
        <span className="h-1.5 w-7 rounded-full bg-[#D99A35]" />
        About The Change Force
      </p>

      <h2 className="mb-7 text-4xl font-semibold leading-tight tracking-tight text-[#103F3E] sm:text-5xl">
        We turn potential into
        <span className="block font-serif italic font-normal text-[#287C68]">
          opportunity.
        </span>
      </h2>

      <p className="mb-5 text-lg leading-8 text-[#637C78]">
        The Change Force empowers people, nurtures talent, and creates
        practical opportunities for communities to thrive.
      </p>

      <p className="mb-9 text-base leading-8 text-[#637C78]">
        From hands-on learning and environmental care to agricultural
        innovation, we bring people and ideas together to build a more
        sustainable future.
      </p>

      <Link
        className="group inline-flex items-center gap-3 rounded-full bg-[#103F3E] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#287C68] hover:shadow-lg hover:shadow-[#103F3E]/15"
        to="/about"
      >
        Read more
        <ArrowRight
          size={17}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </motion.div>
  </div>
</section>

      {/* PATHWAYS */}
      <motion.section
        className="home-pathways"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p>One organization</p>

        <div className="home-pathway-list">
          <span>01 Talent</span>
          <span>02 Environment</span>
          <span>03 Agriculture</span>
        </div>

        <div>
          <Link className="home-pathways-link" to="/departments">
            Three pathways to change <ArrowRight size={17} />
          </Link>
        </div>
      </motion.section>

      {/* ABOUT */}
     
{/* OVERVIEW */}
<section className="home-overview relative isolate overflow-hidden bg-[#F7F9F6] py-20 sm:py-28">
  <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#E3F0E7]/70 blur-[110px]" />

  <div className="site-shell relative z-10">
    <motion.div 
      {...reveal()}
      className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end"
    >
      <div>
        <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#287C68]">
          <span className="h-px w-9 bg-[#D99A35]" />
          Explore The Change Force
        </p>

        <h2 className="text-4xl font-semibold leading-[1.12] tracking-tight text-[#103F3E] sm:text-5xl lg:text-6xl">
          Get to know
          <span className="mt-1 block font-serif font-normal italic text-[#287C68]">
            our work.
          </span>
        </h2>
      </div>

      <p className="max-w-md pb-1 text-[15px] leading-7 text-[#637C78]">
        Discover who we are, where we focus, how we work, and the many
        ways you can be part of lasting change.
      </p>
    </motion.div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {overviewCards.map((card, index) => (
        <motion.article
          key={card.number}
          {...reveal(index * 0.12)}
          whileHover={{ y: -7, transition: { duration: 0.3 } }}
          className="group relative flex min-h-[300px] flex-col overflow-hidden border border-[#E2EAE3] bg-white p-7 transition-all duration-300 hover:border-[#287C68]/40 hover:shadow-[0_18px_45px_rgba(16,63,62,0.08)] sm:p-8"
        >
          <div className="flex items-start justify-between">
            <span className="font-serif text-5xl font-normal text-[#E2EDE5] transition-colors duration-300 group-hover:text-[#D9E9DD]">
              {card.number}
            </span>

            <span className="mt-2 h-2 w-2 rounded-full bg-[#D99A35] transition-transform duration-300 group-hover:scale-150" />
          </div>

          <div className="relative mt-auto pt-12">
            <div className="mb-4 h-[2px] w-9 bg-[#D99A35] transition-all duration-300 group-hover:w-14" />

            <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#103F3E]">
              {card.title}
            </h3>

            <p className="mb-7 text-[13px] leading-6 text-[#637C78]">
              {card.description}
            </p>

            <Link
              to={card.to}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#287C68] transition-all duration-300 group-hover:gap-3"
            >
              {card.label}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full border border-[#287C68]/[0.07] transition-transform duration-500 group-hover:scale-150" />
        </motion.article>
      ))}
    </div>
  </div>
</section>

      {/* OVERVIEW */}


    </main>
  );
}
