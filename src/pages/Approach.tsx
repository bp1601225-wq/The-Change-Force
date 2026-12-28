import { Link } from "react-router"
import { ArrowRight, ArrowUpRight } from "../components/icons"
import { PageHero } from "../components/PageHero"

const approach = [
  [
    "01",

    "Identify the challenge",

    "We listen to communities and understand where practical intervention can make a difference.",
  ],

  [
    "02",

    "Explore solutions",

    "We combine creativity, research, technology, and local knowledge to find better answers.",
  ],

  [
    "03",

    "Collaborate",

    "We bring schools, communities, experts, institutions, and development partners together.",
  ],

  [
    "04",

    "Put ideas to work",

    "We translate promising ideas into structured, practical projects with real-world value.",
  ],

  [
    "05",

    "Learn and improve",

    "We measure progress, document lessons, and use evidence to strengthen every initiative.",
  ],
]

export function Approach() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="Ideas become"
        accent="meaningful action."
        text="Our approach starts with listening and ends with learning—bringing communities, expertise, and practical solutions together at every step."
      />
      <section className="approach section-shell">
        <div className="approach-intro">
          <div className="eyebrow light">
            <span /> Our approach
          </div>
          <h2>
            From a bold idea
            <br />
            to <em>lasting impact.</em>
          </h2>
          <p>
            Thoughtful action, grounded in local needs and built through
            collaboration.
          </p>
        </div>
        <div className="steps">
          {approach.map(([number, title, text]) => (
            <article className="step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <ArrowUpRight size={18} />
            </article>
          ))}
        </div>
      </section>
      <section className="collaboration section-shell">
        <div className="eyebrow">
          <span /> Built together
        </div>
        <h2>
          Progress happens through <em>collaboration.</em>
        </h2>
        <p>
          We welcome schools, communities, public institutions, businesses,
          technical experts, researchers, and development organizations to
          strengthen ideas and expand what is possible.
        </p>
        <Link className="button button-primary" to="/contact">
          Start a conversation <ArrowRight />
        </Link>
      </section>
    </>
  )
}
