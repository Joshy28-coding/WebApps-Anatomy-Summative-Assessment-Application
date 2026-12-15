import { useState } from 'react'

const bodyPartDetails = {
  head: {
    title: "The Brain",
    description: "The brain is the control center of the body, responsible for processing information and coordinating actions.",
    facts: [
      "The brain is the control center of the body",
      "It processes information from the senses",
      "It coordinates movement and behavior"
    ]
  },

  chest: {
    title: "The Heart and Lungs",
    description: "The heart pumps blood throughout the body, while the lungs facilitate breathing.",
    facts: [
      "The heart is a muscular organ that pumps blood",
      "The lungs are responsible for gas exchange",
      "They work together to maintain oxygen levels in the body"
    ]
  },

  abdomen: {
    title: "The Digestive System",
    description: "The digestive system breaks down food and absorbs nutrients.",
    facts: [
      "The stomach acid helps break down food",
      "The intestines absorb nutrients from digested food",
      "The liver processes nutrients and detoxifies the body"
    ]
  }
}

function Explore() {
  const [selectedPart, setSelectedPart] = useState(null)
  const [layerOpen, setLayerOpen] = useState(false)


  return (
    <main className="explorer-page">

      <div className="explorer-heading">
        <h1>Explore the human body</h1>
        <p>Select a marker to learn more about the muscles beneath the surface.</p>
      </div>

      <section className="anatomy-workspace">
        {/* Body information panel */}
        <div className="body-info">

          <img className="info-image" src="/resources/body_muscle.png" alt="Muscular system reference"/>
          <p className="info-label">MUSCULAR SYSTEM</p>

          <h2>{selectedPart? bodyPartDetails[selectedPart].title: 'Choose a body part'}</h2>
          <p>{selectedPart? bodyPartDetails[selectedPart].description: 'Select one of the markers on the figure to see a short introduction and key facts.'}</p>

        </div>

        {/* Interactive body viewer */}
        <div className="body-viewer">
          <div className="body-figure">

            <img src="/resources/body_muscle.png" alt="Front view of the human muscular system" className="body-image"/>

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
              >
                Muscular system <span>Available</span>
              </button>

              <button
                className="layer-option"
                type="button"
                disabled
              >
                Skeletal system <span>Coming soon</span>
              </button>

              <button
                className="layer-option"
                type="button"
                disabled
              >
                Circulatory system <span>Coming soon</span>
              </button>

            </div>
          )}

        </div>

      </section>

    </main>
  )
}

export default Explore
