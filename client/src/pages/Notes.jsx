// import './notes.css'
import { useState, useEffect, useRef } from 'react'

function Notes() {
    // const [noteHeading, setnoteHeading] = useState([])
    // const [noteDescription, setnoteDescription] = useState([])
    // const [connectPage, setconnectPage] = useState([])
    // const [loading, setLoading] = useState(true)
    const [notes, setNotes] = useState([])
    const [error, setError] = useState('')

    const inputTitle = useRef();
    const inputPageLink = useRef();
    const inputDescription = useRef();

    const createNote = () => {
        console.log(inputTitle.current.value);
        console.log(inputPageLink.current.value);
        console.log(inputDescription.current.value);
    };

    useEffect(() => {
        async function loadNotes() {
            try {
                // Fetch API
                await fetch()
                    .then((res) => res.json())
                    .then((data) => {
                        console.log(data)
                        setNotes([...notes, data])
                    })
            } catch (error) {
                setError(error.message)
            }
        }

        loadNotes(); // Run loadNotes()
    }, [])

    return (
        <main className="notes-page">

        {/* Section to create notes */}
        <section class="create-note-section">
            
            <div class="create-note-grid">
                <header class="create-note-heading">
                    <h1>Create A New Page</h1>
                </header>

                {/* Create Note Form */}
                <div class="flex-form-container">
                    <form class="create-note-form">

                        {/* Input Title */}
                        <label htmlFor="title">Title</label>
                        <input type="text" id="title" name="title" ref={inputTitle} placeholder="Enter a new title" required />

                        {/* Drop down menu for pages */}
                        <label htmlFor="page">Page</label>
                        <select id="page" name="page" ref={inputPageLink} required>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                        </select>

                        {/* Input Description */}
                        <label htmlFor="description">Description</label>
                        <textarea id="description" name="description" ref={inputDescription} placeholder="Enter a description" required></textarea>
                    
                        <button type="submit" onClick={createNote}><i class="fa-solid fa-plus"></i> Create Note</button>
                    </form>
                </div>
            </div>

        </section>

        {/* Section for created notes */}
        <section className="note-cards-section">
            <header className="your-notes-heading">
                <h2>Your Notes</h2>        
            </header>

            <div className="note-cards-grid">
                {/* Creating note (NOTE THE PLACEHOLDERS) */}
                {notes.map((placeholderValue) => {
                    return ([
                        <div className="note-card">
                            <h3 key={placeholderValue.key}>
                                {placeholderValue.placeholderCallKey}
                            </h3>

                            <div className="connected-page">
                                <button type="button" key={placeholderValue.key}>
                                    {placeholderValue.placeholderCallKey}
                                </button> {/* Part that displays connected page */}                 
                            </div>

                            <p key={placeholderValue.key}>
                                {placeholderValue.placeholderCallKey}
                            </p>

                            <button type="button">Edit Note <i className="fa-solid fa-pen-to-square"></i></button>
                            <button type="button">Delete Note <i className="fa-solid fa-xmark"></i></button>
                        </div>                            
                    ])
                })}
            </div>

        </section>

        </main>
    )
}

export default Notes