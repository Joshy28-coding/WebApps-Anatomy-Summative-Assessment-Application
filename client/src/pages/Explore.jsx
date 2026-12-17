import { useState, useEffect } from 'react'

function Explore() {
  const [selectedPart, setSelectedPart] = useState(null)
  const [layerOpen, setLayerOpen] = useState(false)
  const [anatomyTopics, setAnatomyTopics] = useState([])
  const [selectedLayer, setSelectedLayer] = useState('muscular')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
  async function fetchAnatomyTopics() {
    try {
      const response = await fetch('/api/anatomy')

      if (!response.ok) {
        throw new Error('Failed to retrieve anatomy topics.')
      }

      const result = await response.json()

      setAnatomyTopics(result.data)

    } catch (error) {
      setError(error.message)

    } finally {
      setLoading(false)
    }
  }

  fetchAnatomyTopics()
  }, [])

  
  const illustrationPath = {
    muscular: '/resources/body_muscle.png',
    skeletal: '/resources/body_skeleton.png',
    digestive: '/resources/system_digestive.png',
    circulatory: '/resources/system_circulatory.png',
    nervous: '/resources/system_nervous.png'
  }[selectedLayer]

  const selectedRegion = {
    head: 'Head',
   chest: 'Chest',
    abdomen: 'Abdomen'
  }[selectedPart]

  const bodySystems = ['Muscular', 'Skeletal', 'Digestive']
  const uppercaseSystems = bodySystems.map(
    system => system.toUpperCase()
  )

  const selectedTopics = anatomyTopics.filter(
    topic => topic.region === selectedRegion
)


  return (
    <main className="explorer-page">

      <div className="explorer-heading">
        <h1>Explore the human body</h1>
        <p>Select a marker to learn more about the muscles beneath the surface.</p>
      </div>

      <section className="anatomy-workspace">
        {/* Body information panel */}
        <div className="body-info">

          <img className="info-image" src={illustrationPath}/>
          <p className="info-label">{selectedLayer.toUpperCase()} System.</p>

          <h2>{selectedPart ? selectedTopics[0]?.name : 'Select a body region'}</h2>
          <p>{selectedPart ? selectedTopics[0]?.description : 'Select one of the markers on the figure to see a short introduction and key facts.'}</p>

        </div>

        {/* Interactive body viewer */}
        <div className="body-viewer">
          <div className="body-figure">

            <img className="body-image" src={illustrationPath} alt={`Front view of the ${selectedLayer} system`} />

            <button className="body-marker marker-head" type="button" aria-label="Learn about the brain" onClick={() => setSelectedPart('head')}/>

            <button
              className="body-marker marker-chest"
              type="button"
              aria-label="Learn about the heart and lungs"
              onClick={() => setSelectedPart('chest')}
            />

            <button
              className="body-marker marker-abdomen"
              type="button"
              aria-label="Learn about the digestive system"
              onClick={() => setSelectedPart('abdomen')}
            />

          </div>

          <p className="viewer-caption">
            Select a marker to explore a body region
          </p>

        </div>

        {/* Layer selection menu */}
        <div className="layer-control">

          <button
            className="layer-toggle"
            id="layerToggle"
            type="button"
            aria-expanded={layerOpen}
            aria-controls="layerMenu"
            onClick={() => setLayerOpen(!layerOpen)}
          >
            Layers
          </button>

          {layerOpen && (
            <div className="layer-menu" id="layerMenu">

              <p className="layer-menu-title">Body layers</p>

              <button
                className="layer-option is-selected"
                type="button"
                aria-pressed="true"
                onClick={() => setSelectedLayer('muscular')}
              >
                Muscular system <span>Available</span>
              </button>

              <button
                className="layer-option"
                type="button"
                onClick={() => setSelectedLayer('skeletal')}
              >
                Skeletal system <span>Available</span>
              </button>

              <button
                className="layer-option"
                type="button"
                onClick={() => setSelectedLayer('digestive')}
              >
                Digestive system <span>Available</span>
              </button>

              <button
                className="layer-option"
                type="button"
                onClick={() => setSelectedLayer('circulatory')}
              >
                Circulatory system <span>Available</span>
              </button>

              <button
                className="layer-option"
                type="button"
                onClick={() => setSelectedLayer('nervous')}
              >
                Nervous system <span>Available</span>
              </button>


            </div>
          )}

        </div>

      </section>

    </main>
  )
}

export default Explore
