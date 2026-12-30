import { useEffect, useState } from 'react'
import './Home.css'

const featureSlides = [
  {
    category: 'Cardiovascular system',
    title: 'Learn about the heart',
    description: 'See how this muscular organ pumps blood to the lungs and the rest of the body.',
    image: '/resources/homepage_resources/library_hero_heart.png',
    imageAlt: 'Illustration of the human heart'
  },
  {
    category: 'Circulatory system',
    title: 'Follow blood through the body',
    description: 'See how the heart and blood vessels move blood around the body.',
    image: '/resources/homepage_resources/lbrary_hero_circulatory.png',
    imageAlt: 'Illustration of the human circulatory system'
  },
  {
    category: 'Cardiovascular system',
    title: 'Explore the cardiovascular system',
    description: 'Discover how the heart and blood vessels deliver oxygen and nutrients.',
    image: '/resources/homepage_resources/library_hero_cardiovascular.png',
    imageAlt: 'Illustration of the human cardiovascular system'
  },
  {
    category: 'Nervous system',
    title: 'Explore the brain',
    description: 'Learn how the brain coordinates thought, movement, sensation, and more.',
    image: '/resources/homepage_resources/library_hero_brain.png',
    imageAlt: 'Illustration of the human brain'
  },
  {
    category: 'Digestive system',
    title: 'Discover the liver',
    description: 'Explore how the liver produces bile and processes nutrients.',
    image: '/resources/homepage_resources/library_hero_liver.png',
    imageAlt: 'Illustration of the human liver'
  },
  {
    category: 'Respiratory system',
    title: 'Take a closer look at the lungs',
    description: 'Learn how the lungs bring oxygen into the body and remove carbon dioxide.',
    image: '/resources/homepage_resources/library_hero_lungs.png',
    imageAlt: 'Illustration of the human lungs'
  },
  {
    category: 'Muscular system',
    title: 'See how muscles help us move',
    description: 'Explore how skeletal muscles support movement, posture, and body heat.',
    image: '/resources/homepage_resources/library_hero_muscularsystem.png',
    imageAlt: 'Illustration of the human muscular system'
  },
  {
    category: 'Skeletal system',
    title: 'Explore the rib cage',
    description: 'See how the ribs and sternum help protect the heart and lungs.',
    image: '/resources/homepage_resources/library_hero_ribcage.png',
    imageAlt: 'Illustration of the human rib cage'
  },
  {
    category: 'Skeletal system',
    title: 'Meet the skeleton',
    description: 'Discover how bones support the body and protect delicate organs.',
    image: '/resources/homepage_resources/library_hero_skeleton.png',
    imageAlt: 'Illustration of the human skeleton'
  },
  {
    category: 'Skeletal system',
    title: 'Learn about the skull',
    description: 'Explore the bones that protect the brain and support the face.',
    image: '/resources/homepage_resources/library_hero_skull.png',
    imageAlt: 'Illustration of the human skull'
  },
  {
    category: 'Nervous system',
    title: 'Follow the spinal cord',
    description: 'See how the spinal cord carries messages between the brain and body.',
    image: '/resources/homepage_resources/library_hero_spinalcord.png',
    imageAlt: 'Illustration of the human spinal cord'
  }
]

function Home({ onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [notes, setNotes] = useState([])
  const [notesLoading, setNotesLoading] = useState(true)
  const [notesError, setNotesError] = useState('')
  const slide = featureSlides[activeSlide]

  useEffect(() => {
    // Load notes for the homepage preview, which only shows the first three.
    async function loadNotes() {
      try {
        const response = await fetch('/api/notes')

        if (!response.ok) {
          throw new Error('Unable to load your notes.')
        }

        const data = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('Notes response was not a list.')
        }

        setNotes(data.slice(0, 3))
      } catch (error) {
        setNotesError(error.message)
      } finally {
        setNotesLoading(false)
      }
    }

    loadNotes()
  }, [])

  // Wrap at either end so the carousel can always move in both directions.
  function moveSlide(direction) {
    setActiveSlide(current => (
      (current + direction + featureSlides.length) % featureSlides.length
    ))
  }

  return (
    <main className="home-page">
      <section className="home-welcome" aria-label="Human Anatomy Study">
        <img
          className="home-welcome-image"
          src="/resources/homepage_resources/homepage_hero.png"
          alt="Welcome to the Anatomy Explorer"
        />
      </section>

      <section className="home-explore-card" aria-labelledby="home-explore-title">
        <div className="home-explore-copy">
          <p className="home-eyebrow">Explore</p>
          <h2 id="home-explore-title">Discover the<br />human anatomy</h2>
          <p>
            Explore an illustrated guide to key organs and body systems, then
            visit the explorer to learn more about each structure.
          </p>
          <button className="home-pill-button" type="button" onClick={() => onNavigate('/explore')}>
            Explore <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="home-explore-art">
          <img
            src="/resources/homepage_resources/Discover%20the%20Human%20Anatomy%20VER.%202.png"
            alt="Annotated anatomy illustration identifying the heart, lungs, and kidneys"
          />
        </div>
      </section>

      <section className="home-feature" id="library" aria-label="Featured anatomy">
        <div className="home-feature-art" aria-live="polite">
          <img src={slide.image} alt={slide.imageAlt} />
        </div>

        <div className="home-feature-controls">
          <div className="home-feature-title">
            <p className="home-eyebrow">
              {String(activeSlide + 1).padStart(2, '0')} / {String(featureSlides.length).padStart(2, '0')}
              <span>{slide.category}</span>
            </p>
            <h2>{slide.title}</h2>
            <p className="home-feature-description">{slide.description}</p>
          </div>

          <div className="home-feature-actions">
            <button
              className="home-round-button"
              type="button"
              aria-label="Previous featured system"
              onClick={() => moveSlide(-1)}
            >
              ←
            </button>
            <button
              className="home-round-button"
              type="button"
              aria-label="Next featured system"
              onClick={() => moveSlide(1)}
            >
              →
            </button>
            <button className="home-pill-button" type="button" onClick={() => onNavigate('/library')}>
              Go to Library <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="home-feature-progress" aria-hidden="true">
          {featureSlides.map((item, index) => (
            <span className={index === activeSlide ? 'is-active' : ''} key={item.image} />
          ))}
        </div>
      </section>

      <section className="home-notes" id="notes-preview" aria-labelledby="home-notes-title">
        <div className="home-notes-heading">
          <p className="home-eyebrow">Your notes</p>
          <h2 id="home-notes-title">Your notes</h2>
          <button className="home-view-all" type="button" onClick={() => onNavigate('/notes')}>
            View all
          </button>
        </div>

        {notesLoading ? (
          <p className="home-notes-message">Loading notes...</p>
        ) : notesError ? (
          <p className="home-notes-message" role="alert">{notesError}</p>
        ) : notes.length === 0 ? (
          <p className="home-notes-message">No notes yet. Your notes will appear here when you add them.</p>
        ) : (
          <div className="home-note-grid">
            {notes.map(note => (
              <article className="home-note-card" key={note._id}>
                <p className="home-note-meta">{note.linkPage}</p>
                <h3>{note.heading}</h3>
                <p className="home-note-description">{note.description}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Home
