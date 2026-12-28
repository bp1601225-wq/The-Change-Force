import { Link } from "react-router"
import { ArrowUpRight } from "../components/icons"
import { ImpactCarousel } from "../components/ImpactCarousel"
import { PageHero } from "../components/PageHero"
import studentWorkShop from "../assets/images/student-workshop.png"


import educationImage from "../assets/images/classroom-learning.webp"
import environmentImage from "../assets/images/recycled-hydraulic-prototype.webp"
import agricultureImage from "../assets/images/community-landscape-model.jpeg"
import classroomWorkshopImage from "../assets/images/classroom-workshop.webp"
import studentCollaborationImage from "../assets/images/student-project-collaboration.webp"
import studentShowcaseImage from "../assets/images/youth-project-showcase.png"

const icons = {
  education: (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      <path d="m4 12 12-6 12 6-12 6-12-6Z" />
      <path d="M9 15.5V22c3.8 3.2 10.2 3.2 14 0v-6.5M28 12v8" />
    </svg>
  ),

  environment: (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      <path d="M26 5C15 6 8 11 8 20c0 4 3 7 7 7 9 0 11-11 11-22Z" />
      <path d="M6 27c4-7 9-11 16-16" />
    </svg>
  ),

  agriculture: (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      <path d="M16 27V13M16 18c-7 0-10-4-10-10 7 0 10 4 10 10Zm0 4c7 0 10-4 10-10-7 0-10 4-10 10Z" />
    </svg>
  ),
}

const impactAreas = [
  {
    number: "01",

    title: "Educational impact",

    text: "Helping young people discover their strengths through STEM, technology, mentorship, and practical learning.",

    detail:
      "We create opportunities for students to explore their interests, develop their talents, and apply learning to real-world challenges—preparing a new generation of thinkers, creators, and problem-solvers.",

    image: educationImage,

    icon: icons.education,
  },

  {
    number: "02",

    title: "Environmental impact",

    text: "Turning environmental challenges into opportunities through education, recycling, and resource recovery.",

    detail:
      "Our work extends beyond clean-ups. We encourage responsible environmental practices, explore useful new lives for discarded materials, and make environmental protection a shared responsibility.",

    image: environmentImage,

    icon: icons.environment,
  },

  {
    number: "03",

    title: "Agricultural innovation",

    text: "Exploring climate-resilient farming, smart technologies, and better ways to grow for a sustainable future.",

    detail:
      "Together with farmers, researchers, and experts, we investigate soilless farming, promising crops, smarter cultivation, and value-chain opportunities for a more resilient food system.",

    image: agricultureImage,

    icon: icons.agriculture,
  },
]


// Carousel Slider
const educationSlides = [
   {
    src: studentWorkShop,
    alt: "A teacher guiding students through a classroom lesson",
  },
  {
    src: educationImage,
    alt: "A teacher guiding students through a classroom lesson",
  },
  {
    src: classroomWorkshopImage,
    alt: "Students taking part in a classroom workshop",
  },
  {
    src: studentCollaborationImage,
    alt: "Students working together on a hands-on project",
  },
  {
    src: studentShowcaseImage,
    alt: "Students presenting their projects",
  },
]

export function Impact() {
  const [featuredArea, ...supportingAreas] = impactAreas

  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Three pathways."
        accent="One purpose."
        text="Our departments connect people, ideas, and resources to create opportunities, address community challenges, and build a more sustainable future."
      />
      <section className="impact section-shell page-impact">
        <article className="impact-featured">
          <ImpactCarousel slides={educationSlides} />
          <div className="impact-featured-copy">
            <span className="card-number">{featuredArea.number}</span>
            <h2>{featuredArea.title}</h2>
            <p>{featuredArea.text}</p>
            <p className="impact-detail">{featuredArea.detail}</p>
            <Link className="button button-primary" to="/contact">
              Work with us <ArrowUpRight size={16} />
            </Link>
          </div>
        </article>
        <div className="impact-support-grid">
          {supportingAreas.map((area) => (
            <article
              className="impact-card impact-support-card"
              key={area.title}
            >
              <div className="impact-image">
                <img src={area.image} alt="" />
                <span className="impact-icon">{area.icon}</span>
              </div>
              <div className="impact-card-copy">
                <span className="card-number">{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <p className="impact-detail">{area.detail}</p>
                <Link to="/contact">
                  Work with us <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <JoinBanner />
    </>
  )
}

export function JoinBanner() {
  return (
    <section className="join section-shell">
      <div className="join-inner">
        <div className="join-copy">
          <div className="eyebrow light">
            <span /> Join the change
          </div>
          <h2>
            Something valuable
            <br />
            starts with <em>you.</em>
          </h2>
          <p>
            Your ideas, skills, resources, or partnership can help create
            meaningful opportunities and lasting community change.
          </p>
        </div>
        <div className="join-actions">
          <a
            className="button button-light"
            href="mailto:hello@thechangeforce.org"
          >
            Partner with us <ArrowUpRight size={17} />
          </a>
          <a
            className="button button-outline"
            href="mailto:hello@thechangeforce.org?subject=I%20want%20to%20volunteer"
          >
            Become a volunteer <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
