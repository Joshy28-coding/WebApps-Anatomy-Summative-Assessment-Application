import { useState } from 'react'

const bodySystems = {
  muscular: {
    title: 'Muscular system',
    image: '/resources/body_muscle.png',
    description: 'Skeletal muscles work with the bones to move the body. They also help maintain posture and produce heat.',
    facts: [
      'Many skeletal muscles attach to bones by tendons.',
      'Muscles usually work in pairs to move a joint in opposite directions.'
    ],
    markers: [
      {
        id: 'biceps',
        name: 'Biceps brachii',
        region: 'Upper arm',
        description: 'The biceps brachii is a muscle at the front of the upper arm. It helps bend the elbow and turn the forearm so the palm faces upward.',
        position: { top: '28%', left: '35%' },
        facts: [
          'The name biceps brachii means two-headed muscle of the arm.',
          'It works with other muscles, including the brachialis, to bend the elbow.'
        ]
      }
    ]
  },
  skeletal: {
    title: 'Skeletal system',
    image: '/resources/body_skeleton.png',
    description: 'The skeleton supports the body, protects delicate organs, and provides attachment points that muscles use for movement.',
    facts: [
      'The adult human skeleton typically has 206 bones.',
      'Bones are living tissue that continually renews and repairs itself.'
    ],
    markers: [
      {
        id: 'skull',
        name: 'Skull',
        region: 'Head',
        description: 'The skull surrounds and protects the brain and gives structure to the face.',
        position: { top: '7%', left: '50%' },
        facts: [
          'The skull is made up of cranial bones and facial bones.',
          'Most skull bones are joined by strong, mostly immovable joints called sutures.'
        ]
      },
      {
        id: 'ribs',
        name: 'Rib cage',
        region: 'Chest',
        description: 'The rib cage forms a protective framework around the heart and lungs and moves as you breathe.',
        position: { top: '24%', left: '50%' },
        facts: [
          'Most people have 12 pairs of ribs.',
          'The ribs connect with the spine; most also connect to the breastbone through cartilage.'
        ]
      }
    ]
  },
  digestive: {
    title: 'Digestive system',
    image: '/resources/system_digestive.png',
    description: 'The digestive system breaks food into smaller substances the body can absorb and use for energy, growth, and repair.',
    facts: [
      'Digestion begins in the mouth, before food reaches the stomach.',
      'The digestive tract includes the stomach and the small and large intestines.'
    ],
    markers: [
      {
        id: 'stomach',
        name: 'Stomach',
        region: 'Upper abdomen',
        description: 'The stomach temporarily stores food and mixes it with acid and digestive enzymes.',
        position: { top: '39%', left: '54%' },
        facts: [
          'Muscle contractions churn food and help mix it with digestive juices.',
          'Partly digested food leaves the stomach and enters the small intestine.'
        ]
      },
      {
        id: 'liver',
        name: 'Liver',
        region: 'Upper abdomen',
        description: 'The liver processes nutrients carried in the blood and makes bile, which helps the body digest fats.',
        position: { top: '36%', left: '40%' },
        facts: [
          'Bile travels from the liver to the small intestine, often through the gallbladder.',
          'The liver also stores some nutrients and helps process substances in the blood.'
        ]
      }
    ]
  },
  circulatory: {
    title: 'Circulatory system',
    image: '/resources/system_circulatory.png',
    description: 'The circulatory system moves blood through the body, delivering oxygen and nutrients and carrying away waste products.',
    facts: [
      'The heart and blood vessels form the main parts of the circulatory system.',
      'Blood travels through arteries, capillaries, and veins.'
    ],
    markers: [
      {
        id: 'heart',
        name: 'Heart',
        region: 'Chest',
        description: 'The heart is a muscular organ that pumps blood through the lungs and around the rest of the body.',
        position: { top: '25%', left: '54%' },
        facts: [
          'The heart has four chambers that help direct blood flow.',
          'Valves help keep blood moving through the heart in the correct direction.'
        ]
      },
      {
        id: 'lungs',
        name: 'Lungs',
        region: 'Chest',
        description: 'The lungs are part of the respiratory system. They exchange oxygen and carbon dioxide with the blood, working closely with the circulatory system.',
        position: { top: '23%', left: '42%' },
        facts: [
          'Oxygen moves from the air sacs in the lungs into nearby blood vessels.',
          'The blood carries carbon dioxide back to the lungs to be breathed out.'
        ]
      }
    ]
  },
  nervous: {
    title: 'Nervous system',
    image: '/resources/system_nervous.png',
    description: 'The nervous system receives information, processes it, and sends signals that help coordinate movement, sensation, and body functions.',
    facts: [
      'The brain and spinal cord make up the central nervous system.',
      'Nerves connect the central nervous system with the rest of the body.'
    ],
    markers: [
      {
        id: 'brain',
        name: 'Brain',
        region: 'Head',
        description: 'The brain processes information from the senses and helps coordinate thought, movement, memory, and many body functions.',
        position: { top: '7%', left: '50%' },
        facts: [
          'The brain is protected by the skull and layers of tissue called meninges.',
          'Different brain regions work together rather than acting in isolation.'
        ]
      },
      {
        id: 'spinalCord',
        name: 'Spinal cord',
        region: 'Back',
        description: 'The spinal cord is a bundle of nervous tissue that carries messages between the brain and much of the body.',
        position: { top: '29%', left: '50%' },
        facts: [
          'The spinal cord is protected by the vertebrae of the backbone.',
          'Some quick reflex actions can be coordinated through the spinal cord.'
        ]
      }
    ]
  }
}

function Explore() {
  const [selectedPart, setSelectedPart] = useState(null)
  const [layerOpen, setLayerOpen] = useState(false)
  const [selectedLayer, setSelectedLayer] = useState('muscular')
  const currentSystem = bodySystems[selectedLayer]
  const selectedMarker = currentSystem.markers.find(
    marker => marker.id === selectedPart
  )

  function selectLayer(layer) {
    setSelectedLayer(layer)
    setSelectedPart(null)
  }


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
