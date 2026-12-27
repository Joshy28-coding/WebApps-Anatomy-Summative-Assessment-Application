import { useState, useEffect } from 'react'

function Explore() {
  const [bodySystems, setBodySystems] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [selectedPart, setSelectedPart] = useState(null)
  const [layerOpen, setLayerOpen] = useState(false)
  const [selectedLayer, setSelectedLayer] = useState('muscular')

  useEffect(() => {
    async function fetchBodySystems() {
      try {
        const response = await fetch('/api/body-systems')

        if (!response.ok) {
          throw new Error('Failed to retrieve body systems.')
        }

        const result = await response.json()

        // Convert the returned systems into an object using their keys.
        const systemsByKey = Object.fromEntries(
          result.data.map(system => [
            system.key,
            {
              ...system,

              // Convert database relationships into the marker format Explorer uses.
              markers: system.parts.map(item => ({
                id: item.part._id,
                name: item.part.name,
                region: item.part.region,
                description: item.part.description,
                facts: item.part.facts,
                position: item.markerPosition
              }))
            }
          ])
        )

        setBodySystems(systemsByKey)

      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBodySystems()
  }, [])

  function selectLayer(layer) {
    setSelectedLayer(layer)
    setSelectedPart(null)
  }

  // Display a message while the API request is running
  if (loading) {
    return <p>Loading body systems...</p>
  }

  // Display an error if the API request fails
  if (error) {
    return <p>Error: {error}</p>
  }

  const currentSystem = bodySystems[selectedLayer]

  if (!currentSystem) {
    return <p>Body system not found.</p>
  }

  const selectedMarker = currentSystem.markers.find(
  marker => marker.id === selectedPart
  )

  return (
    <main className="explorer-page">

      <div className="explorer-heading">
        <h1>Explore the human body</h1>
        <p>Select a body system, then choose a marker to explore one of its parts.</p>
      </div>

      <section className="anatomy-workspace">
        {/* Body information panel */}
        <div className="body-info">

          <img
            className="info-image"
            src={currentSystem.image}
            alt={`${currentSystem.title} illustration`}
          />
          <p className="info-label">{currentSystem.title.toUpperCase()}</p>

          <h2>{selectedMarker ? selectedMarker.name : currentSystem.title}</h2>
          {selectedMarker && (
            <p className="part-region">{selectedMarker.region}</p>
          )}
          <p>{selectedMarker ? selectedMarker.description : currentSystem.description}</p>

          <ul className="body-facts">
            {(selectedMarker ? selectedMarker.facts : currentSystem.facts).map(fact => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>

        </div>

        {/* Interactive body viewer */}
        <div className="body-viewer">
          <div className="body-figure">

            <img
              className="body-image"
              src={currentSystem.image}
              alt={`Front view of the ${currentSystem.title.toLowerCase()}`}
            />

            {currentSystem.markers.map(marker => (
              <button
                key={marker.id}
                className="body-marker"
                style={{
                  top: marker.position.top,
                  left: marker.position.left
                }}

                aria-label={`Learn about the ${marker.name}`}
                aria-pressed={selectedPart === marker.id}
                title={marker.name}
                onClick={() => setSelectedPart(marker.id)}
              />
            ))}

          </div>

          <p className="viewer-caption">
            {selectedMarker
              ? `Selected: ${selectedMarker.name}`
              : 'Select a marker to explore a body part'}
          </p>

        </div>

        {/* Layer selection menu */}
        <div className="layer-control">

          <button
            className="layer-toggle"
            id="layerToggle"
            aria-expanded={layerOpen}
            aria-controls="layerMenu"
            onClick={() => setLayerOpen(!layerOpen)}
          >
            Layers
          </button>

          {layerOpen && (
            <div className="layer-menu" id="layerMenu">

              <p className="layer-menu-title">Body layers</p>

              {Object.entries(bodySystems).map(([layer, system]) => (
                <button
                  key={layer}
                  className={`layer-option${selectedLayer === layer ? ' is-selected' : ''}`}

                  aria-pressed={selectedLayer === layer}
                  onClick={() => selectLayer(layer)}
                >
                  {system.title} <span>Available</span>
                </button>
              ))}

            </div>
          )}

        </div>

      </section>

    </main>
  )
}

export default Explore
