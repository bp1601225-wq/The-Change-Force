import { PageHero } from "../components/PageHero"
import projectCollaborationImage from "../assets/images/student-project-collaboration.webp"

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About The Change Force"
        title="A force for"
        accent="positive change."
        text="We believe every individual has potential, every idea can spark transformation, and every community deserves the opportunity to thrive."
      />
      <section className="about section-shell">
        <div className="about-visual">
          <img
            src={projectCollaborationImage}
            alt="Students collaborating on a hands-on project"
          />
          <div className="about-caption">
            <span>Our belief</span>
            <p>
              Every individual has potential.
              <br />
              Every idea can spark transformation.
            </p>
          </div>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span /> Who we are
          </div>
          <h2>
            More than inspiration. We create <em>opportunity.</em>
          </h2>
          <p className="lead">
            We bridge gaps, develop practical solutions, and create
            opportunities that respond to the real needs of individuals and
            communities.
          </p>
          <p>
            From introducing young people to STEM and emerging technologies, to
            transforming waste into useful resources and exploring smarter
            agricultural practices—we turn today&apos;s challenges into
            tomorrow&apos;s possibilities.
          </p>
          <div className="mission-grid">
            <div>
              <span>Mission</span>
              <p>
                Empower society through talent, environmental care, and
                agricultural innovation.
              </p>
            </div>
            <div>
              <span>Vision</span>
              <p>
                Create a future where talents, ideas, and communities thrive.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="beliefs section-shell">
        <div>
          <span>We develop people</span>
          <p>Talent nurturing, technology awareness, and practical learning.</p>
        </div>
        <div>
          <span>We rethink resources</span>
          <p>Recycling, environmental education, and pollution reduction.</p>
        </div>
        <div>
          <span>We explore better growth</span>
          <p>Climate-resilient farming and emerging agricultural technology.</p>
        </div>
      </section>
    </>
  )
}
