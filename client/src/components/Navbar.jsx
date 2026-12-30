import { useState } from 'react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/explore' },
  { label: 'Library', href: '/library' },
  { label: 'Your Notes', href: '/notes' },
  { label: 'About Us', href: '/about' }
]

function Navbar({ currentLocation, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentRoute, currentHash = ''] = currentLocation.split('#')
  const currentPath = currentRoute.split('?')[0]

  function handleNavigation(event, href) {
    event.preventDefault()
    setMenuOpen(false)
    onNavigate(href)
  }

  function isCurrent(link) {
    if (link.href.includes('#')) {
      const [, targetHash] = link.href.split('#')
      return currentPath === '/' && currentHash === targetHash
    }

    if (link.href === '/') {
      return currentPath === '/' && currentHash === ''
    }

    return currentPath === link.href
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a
          className="site-logo"
          href="/"
          aria-label="Study Anatomy home"
          onClick={event => handleNavigation(event, '/')}
        >
          <img src="/resources/study_anatomy_logo.png" alt="Study Anatomy" />
        </a>

        <button
          className="nav-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span className="nav-menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="visually-hidden">Toggle navigation</span>
        </button>

        <nav
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              aria-current={isCurrent(link) ? 'page' : undefined}
              onClick={event => handleNavigation(event, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
