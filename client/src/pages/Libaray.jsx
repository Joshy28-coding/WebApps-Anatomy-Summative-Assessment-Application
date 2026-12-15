import { useEffect, useState } from 'react'

function Library() {
  // Stores anatomy topics retrieved from MongoDB
  const [topics, setTopics] = useState([])

  // Stores the currently selected anatomy topic
  const [selectedTopic, setSelectedTopic] = useState(null)

  // Tracks whether the information is loading
  const [loading, setLoading] = useState(true)

  // Stores any errors from the API request
  const [error, setError] = useState('')

  // Retrieve anatomy topics when the Library loads
  useEffect(() => {
    async function fetchTopics() {
      try {
        const response = await fetch('/api/anatomy')

        if (!response.ok) {
          throw new Error('Failed to retrieve anatomy topics.')
        }

        const result = await response.json()

        setTopics(result.data)

        // Automatically select the first topic
        setSelectedTopic(result.data[0] ?? null)

      } catch (error) {
        setError(error.message)

      } finally {
        setLoading(false)
      }
    }

    fetchTopics()
  }, [])

  return (
    <main className="library-page">

      <header>
        <h1>Study Anatomy</h1>
        <p>Explore the human body and learn about its organs and systems.</p>
      </header>

      <section className="library-content">

        <h2>Anatomy Library</h2>
        <p>Select an organ to explore its information.</p>

        {loading && <p>Loading anatomy topics...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="library-container">

            <nav className="topic-list">
              {topics.map((topic) => (
                <button
                  key={topic._id}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  aria-pressed={selectedTopic?._id === topic._id}
                >
                  {topic.name}
                </button>
              ))}
            </nav>

            <article className="topic-details">

              {selectedTopic ? (
                <>
                  <h3>{selectedTopic.name}</h3>

                  <p>{selectedTopic.description}</p>

                  <p>
                    <strong>Category:</strong> {selectedTopic.category}
                  </p>

                  <p>
                    <strong>Body System:</strong> {selectedTopic.system}
                  </p>

                  <h4>Interesting Facts</h4>

                  <ul>
                    {selectedTopic.facts.map((fact, index) => (
                      <li key={index}>{fact}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>No anatomy topics are currently available.</p>
              )}

            </article>

          </div>
        )}

      </section>

    </main>
  )
}

export default Library