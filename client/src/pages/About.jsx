import './About.css'

const teamMembers = [
  {
    name: 'Josh Louis R Contreras',
    role: 'Leader',
    bio: 'Head back-end developer and Organizer of the Study Anatomy Web Apps Project.',
    contribution: 'API + React Integration'
  },
  {
    name: 'Saqib Romaan',
    role: 'Research / Planning',
    bio: 'Helped plan and provide academically appropriate images and content plan.',
    contribution: 'Educational content and images'
  },
  {
    name: 'Ayman Yasir',
    role: 'Research / Planning',
    bio: 'Helped plan and provide academically appropriate images and content plan.',
    contribution: 'Educational content and images'
  },
  {
    name: 'Jonathan',
    role: 'Back-end writer / coder',
    bio: 'Designed layout and implemented back-end API and react interaction for "Your Notes" page.',
    contribution: 'Your Notes page functionality + API'
  },
  {
    name: 'Omar',
    role: 'Back-end writer / coder',
    bio: 'Designed layout and implemented back-end API and react interaction for "Library" page.',
    contribution: 'Library page functionality + API'
  },
  {
    name: 'Jaffer Idris',
    role: 'UI/UX Designer',
    bio: 'Designed the layout and visuals, while making the website enjoyable and accessible to use for the average user + implemented the about us page.',
    contribution: 'User experience & testing '
  }
]

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="about-eyebrow">About us</p>
          <h1>Anatomy, made calm</h1>
          <p className="about-lead">
            Study Anatomy is a simple companion for students. Look at classic
            plates, learn the names, and keep your own notes in one place.
          </p>
        </div>
        <div className="about-hero-image">
          <img
            src="/resources/landscape_asset.png"
            alt="Anatomical landscape illustration"
          />
        </div>
      </section>

      <section className="about-info-card">
        <div className="about-info-image about-brand-logo" aria-hidden="true">
          <img src="/resources/small_study_anatomy_logo.png" alt="" />
        </div>
        <div className="about-info-copy">
          <p className="about-eyebrow">Our purpose</p>
          <h2>About Our Group</h2>
          <p>
            We are a group of six students who came together to create Study
            Anatomy. Our goal is to build an easy-to-use and visually engaging
            website that helps students learn and review human anatomy. We aim
            to make studying more accessible, interactive, and enjoyable for
            everyone.
          </p>
        </div>
      </section>

      <section className="about-team" aria-labelledby="about-team-title">
        <div className="about-section-heading">
          <p className="about-eyebrow">The people behind the project</p>
          <h2 id="about-team-title">Meet the Team</h2>
        </div>
        <div className="about-team-grid">
          {teamMembers.map(member => (
            <article className="about-team-card" key={member.name}>
              <div>
                <h3>{member.name}</h3>
                <p className="about-team-role">{member.role}</p>
              </div>
              <p className="about-team-bio">{member.bio}</p>
              {member.contribution && (
                <p className="about-team-contribution">
                  <span aria-hidden="true">★</span>
                  Contributed: {member.contribution}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="about-info-card about-references">
        <div className="about-info-image about-reference-icon" aria-hidden="true">
          <img src="/resources/anatomical_heart.png" alt="" />
        </div>
        <div className="about-info-copy">
          <p className="about-eyebrow">Further reading</p>
          <h2>References</h2>
          <p>
            The references and external resources used for this project are
            available in a separate document.
          </p>
          <a
            className="about-reference-link"
            href="https://docs.google.com/document/d/1ogzZOQ210rrucrds-b2bS4_1KOul2KYaG9OlUycficA/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            View the reference list <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="about-cta">
        <div>
          <p className="about-eyebrow">Get in touch</p>
          <h2>Questions or feedback?</h2>
          <p>We would love to hear from you.</p>
        </div>
        <a className="about-contact-button" href="mailto:learnmore@StudyAnatomy.site">
          Contact us <span aria-hidden="true">→</span>
        </a>
      </section>
    </main>
  )
}

export default About
