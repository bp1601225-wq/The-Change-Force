import { ArrowUpRight } from "../components/icons"
import { PageHero } from "../components/PageHero"
import projectShowcaseImage from "../assets/images/youth-project-showcase.png"

export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Your contribution can"
        accent="move ideas forward."
        text="Whether you bring an idea, a skill, a resource, or a partnership, there is a place for you in creating meaningful change."
      />
      <section className="contact-grid section-shell">
        <div className="contact-image">
          <img
            src={projectShowcaseImage}
            alt="Students presenting their projects together"
          />
        </div>
        <div className="contact-options">
          <div>
            <span>01</span>
            <h3>Partner with us</h3>
            <p>
              Collaborate on practical projects that respond to community needs.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Volunteer your skills</h3>
            <p>
              Contribute your time, expertise, and creativity to our
              initiatives.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Support our work</h3>
            <p>
              Help mobilize the resources and knowledge needed to advance our
              work.
            </p>
          </div>
          <a
            className="button button-primary"
            href="mailto:hello@thechangeforce.org"
          >
            info@thechangeforce.com <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </>
  )
}
