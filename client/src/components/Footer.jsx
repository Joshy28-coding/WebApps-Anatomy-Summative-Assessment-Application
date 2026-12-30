import './Footer.css'

const anatomicalLinks = [
  { label: 'Heart', part: 'Heart' },
  { label: 'Brain', part: 'Brain' },
  { label: 'Lungs', part: 'Lungs' },
  { label: 'Stomach', part: 'Stomach' },
  { label: 'Skull', part: 'Skull' },
  { label: 'Rib cage', part: 'Rib cage' },
  { label: 'Spinal cord', part: 'Spinal cord' },
  { label: 'Biceps brachii', part: 'Biceps brachii' }
]

const pageLinks = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/explore' },
  { label: 'Library', href: '/library' },
  { label: 'Your Notes', href: '/notes' },
  { label: 'About Us', href: '/about' }
]

function Footer({ onNavigate }) {
  function handleNavigation(event, destination) {
    event.preventDefault()
    onNavigate(destination)
  }

  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div className="site-footer-about">
          <a
            className="site-footer-logo"
            href="/"
            aria-label="Study Anatomy home"
            onClick={event => handleNavigation(event, '/')}
          >
            <img src="/resources/study_anatomy_logo.png" alt="Study Anatomy" />
          </a>
          <p className="site-footer-tag">Learn more about the human anatomy</p>
          <p>
            Study Anatomy is a gateway to exploring the human body through
            interactive learning and helpful study resources.
          </p>
        </div>

        <nav className="site-footer-column" aria-label="Anatomical quick links">
          <h2>Quick links</h2>
          <ul>
            {anatomicalLinks.map(link => {
              const href = `/library?part=${encodeURIComponent(link.part)}`

              return (
                <li key={link.part}>
                  <a
                    href={href}
                    onClick={event => handleNavigation(event, href)}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <nav className="site-footer-column" aria-label="Page links">
          <h2>Pages</h2>
          <ul>
            {pageLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={event => handleNavigation(event, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer-column">
          <h2>Contact</h2>
          <ul>
            <li>Ras Al Khaimah, Bath Spa University</li>
            <li>
              <a href="mailto:learnmore@StudyAnatomy.site">
                learnmore@StudyAnatomy.site
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="site-footer-bottom-inner">
          <span>
            &copy; {new Date().getFullYear()} Study Anatomy | All Rights Reserved.
          </span>
          <span>Contact us for any further information about the website.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
