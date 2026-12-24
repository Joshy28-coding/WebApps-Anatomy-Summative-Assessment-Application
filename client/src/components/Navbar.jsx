function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-logo" href="/" aria-label="Study Anatomy home">
          Study Anatomy
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/explore" aria-current="page">Explore</a>
          <a href="/#nz-pathway">Library</a>
          <a href="/notes">Your Notes</a>
          <a href="/about">About Us</a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
