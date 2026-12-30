import { useEffect, useState } from 'react'
import './Library.css'

const anatomicalPartImages = {
  Heart: '/resources/anatomical_heart.png',
  Lungs: '/resources/anatomical_lungs.png',
  Brain: '/resources/anatomical_brain.png',
  'Biceps brachii': '/resources/anatomical_muscles.png',
  Skull: '/resources/anatomical_skull.png',
  'Rib cage': '/resources/anatomical_ribcage.png',
  Stomach: '/resources/anatomical_stomach.png',
  'Spinal cord': '/resources/anatomical_spine.png'
}

function Library() {
  const [bodySystems, setBodySystems] = useState([])
  const [activeTab, setActiveTab] = useState('parts')
  const [selectedPartId, setSelectedPartId] = useState('')
  const [selectedSystemKey, setSelectedSystemKey] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Keep each part's owning system image as a fallback when no solo image exists.
    async function loadBodySystems() {
      try {
        const response = await fetch('/api/body-systems')

        if (!response.ok) {
          throw new Error('Unable to load the anatomy library.')
        }

        const result = await response.json()

        if (!Array.isArray(result.data)) {
          throw new Error('The anatomy library response was not a list.')
        }

        setBodySystems(result.data.map(system => ({
          ...system,
          parts: Array.isArray(system.parts)
            ? system.parts
              .filter(item => item.part)
              .map(item => ({
                ...item.part,
                systemImage: system.image
              }))
            : []
        })))
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'An unexpected error occurred while loading the library.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadBodySystems()
  }, [])

  // A part can belong to more than one system, but should appear once in the list.
  const partsById = new Map()
  bodySystems.forEach(system => {
    system.parts.forEach(part => {
      const id = String(part._id || part.name)
      if (!partsById.has(id)) {
        partsById.set(id, { ...part, id })
      }
    })
  })

  const anatomicalParts = Array.from(partsById.values())
    .sort((first, second) => first.name.localeCompare(second.name))
  const sortedBodySystems = bodySystems
    .slice()
    .sort((first, second) => first.title.localeCompare(second.title))

  // Deep links can identify a part by its database ID or display name.
  const requestedPart = new URLSearchParams(window.location.search).get('part')
  const linkedPart = anatomicalParts.find(
    part => part.id === requestedPart || part.name === requestedPart
  )
  const selectedPart = anatomicalParts.find(part => part.id === selectedPartId)
    || linkedPart
    || anatomicalParts.find(part => part.name === 'Brain')
    || anatomicalParts[0]
  const selectedSystem = sortedBodySystems.find(
    system => system.key === selectedSystemKey
  ) || sortedBodySystems[0]
  const selectedEntry = activeTab === 'parts' ? selectedPart : selectedSystem
  const entries = activeTab === 'parts' ? anatomicalParts : sortedBodySystems
  const selectedId = activeTab === 'parts'
    ? selectedPart?.id
    : selectedSystem?.key

  if (loading) {
    return (
      <main className="library-page">
        <p className="library-message" role="status">Loading the anatomy library...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="library-page">
        <p className="library-message is-error" role="alert">{error}</p>
      </main>
    )
  }

  if (!selectedEntry) {
    return (
      <main className="library-page">
        <p className="library-message">There is no anatomy content to display yet.</p>
      </main>
    )
  }

  const selectedImage = activeTab === 'parts'
    ? anatomicalPartImages[selectedPart.name] || selectedPart.systemImage
    : selectedSystem.image
  const selectedTitle = activeTab === 'parts'
    ? selectedPart.name
    : selectedSystem.title
  const selectedFacts = Array.isArray(selectedEntry.facts)
    ? selectedEntry.facts
    : []
  const selectedRegion = activeTab === 'parts'
    ? selectedPart.region
    : `${selectedSystem.parts.length} featured ${selectedSystem.parts.length === 1 ? 'part' : 'parts'}`

  return (
    <main className="library-page">
      <div className="library-heading">
        <p className="library-eyebrow">Study collection</p>
        <h1>Anatomy Library</h1>
        <p>Browse anatomical parts and body systems, with descriptions and key facts.</p>
      </div>

      <div className="library-tabs" role="tablist" aria-label="Library sections">
        <button
          id="library-parts-tab"
          className={`library-tab${activeTab === 'parts' ? ' is-active' : ''}`}
          type="button"
          role="tab"
          aria-selected={activeTab === 'parts'}
          aria-controls="library-tab-panel"
          onClick={() => setActiveTab('parts')}
        >
          Anatomical parts
        </button>
        <button
          id="library-systems-tab"
          className={`library-tab${activeTab === 'systems' ? ' is-active' : ''}`}
          type="button"
          role="tab"
          aria-selected={activeTab === 'systems'}
          aria-controls="library-tab-panel"
          onClick={() => setActiveTab('systems')}
        >
          Body systems
        </button>
      </div>

      <section
        className="library-workspace"
        id="library-tab-panel"
        role="tabpanel"
        aria-labelledby={activeTab === 'parts' ? 'library-parts-tab' : 'library-systems-tab'}
      >
        <aside className="library-list-panel" aria-label={activeTab === 'parts' ? 'Anatomical parts' : 'Body systems'}>
          <div className="library-list-heading">
            <h2>{activeTab === 'parts' ? 'Anatomical library' : 'System library'}</h2>
            <span>{entries.length}</span>
          </div>

          <div className="library-entry-list">
            {entries.map(entry => {
              const entryId = activeTab === 'parts' ? entry.id : entry.key
              const image = activeTab === 'parts'
                ? anatomicalPartImages[entry.name] || entry.systemImage
                : entry.image
              const subtitle = activeTab === 'parts'
                ? entry.region
                : `${entry.parts.length} ${entry.parts.length === 1 ? 'part' : 'parts'}`

              return (
                <button
                  className={`library-entry${selectedId === entryId ? ' is-selected' : ''}`}
                  key={entryId}
                  type="button"
                  aria-pressed={selectedId === entryId}
                  onClick={() => {
                    if (activeTab === 'parts') {
                      setSelectedPartId(entry.id)
                    } else {
                      setSelectedSystemKey(entry.key)
                    }
                  }}
                >
                  <img src={image} alt="" aria-hidden="true" />
                  <span className="library-entry-copy">
                    <strong>{activeTab === 'parts' ? entry.name : entry.title}</strong>
                    <small>{subtitle}</small>
                  </span>
                </button>
              )
            })}
          </div>
        </aside>

        <div className="library-image-panel">
          <img src={selectedImage} alt={`${selectedTitle} illustration`} />
        </div>

        <article className="library-details-panel">
          <p className="library-detail-eyebrow">{selectedRegion}</p>
          <h2>{selectedTitle}</h2>
          <p className="library-description">{selectedEntry.description}</p>

          {activeTab === 'systems' && selectedSystem.parts.length > 0 && (
            <div className="library-included-parts">
              <h3>Featured parts</h3>
              <p>{selectedSystem.parts.map(part => part.name).join(', ')}</p>
            </div>
          )}

          <div className="library-facts">
            <h3>Key facts</h3>
            {selectedFacts.length > 0 ? (
              <ul>
                {selectedFacts.map((fact, index) => (
                  <li key={`${index}-${fact}`}>{fact}</li>
                ))}
              </ul>
            ) : (
              <p>No facts are available for this entry yet.</p>
            )}
          </div>

        </article>
      </section>

      <section className="library-guide" aria-labelledby="library-guide-title">
        <div className="library-guide-heading">
          <p className="library-eyebrow">Quick guide</p>
          <h2 id="library-guide-title">How to use the library</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <div>
              <h3>Choose a section</h3>
              <p>Switch between anatomical parts and body systems.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Select an entry</h3>
              <p>Choose an item from the list to view its illustration.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Read and review</h3>
              <p>Use the description and key facts to study each topic.</p>
            </div>
          </li>
        </ol>
      </section>
    </main>
  )
}

export default Library
