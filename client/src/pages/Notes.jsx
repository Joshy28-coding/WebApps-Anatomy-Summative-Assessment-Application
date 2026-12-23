import './notes.css'
import { useState, useEffect, useRef } from 'react'

function Notes() {
    const [heading, setHeading] = useState('')
    const [description, setDescription] = useState('')
    const [linkPage, setLinkPage] = useState('')
    // const [loading, setLoading] = useState(true)
    const [notes, setNotes] = useState([])
    const [error, setError] = useState('')

    const submitNote = (e) => {
        e.preventDefault()
        const note = {heading, linkPage, description}
        console.log(note)
    }

    // const inputHeading = useRef();
    // const inputPageLink = useRef();
    // const inputDescription = useRef();

    // const createNote = () => {
    //     console.log(inputHeading.current.value);
    //     console.log(inputPageLink.current.value);
    //     console.log(inputDescription.current.value);
    // };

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
        <section className="create-note-section">
            
            <div className="create-note-grid">
                <header className="create-note-heading">
                    <h1>Create A New Page</h1>
                </header>

                {/* Create Note Form */}
                <div className="flex-form-container">
                    <form 
                        className="create-note-form"
                        onSubmit={submitNote}
                    >

                        {/* Input Heading */}
                        <label htmlFor="heading">Heading</label>
                        <input 
                            type="text" 
                            id="heading" 
                            name="heading" 
                            placeholder="Enter a new heading"
                            value={heading}
                            onChange={(e) => setHeading(e.target.value)}
                            required
                        />

                        {/* Drop down menu for pages */}
                        <label htmlFor="page">Page</label>
                        <select 
                            id="page" 
                            name="page" 
                            value={linkPage}
                            onChange={(e) => setLinkPage(e.target.value)}
                            required>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                            <option value="">(Option)</option>
                        </select>

                        {/* Input Description */}
                        <label htmlFor="description">Description</label>
                        <textarea 
                            id="description" 
                            name="description" 
                            placeholder="Enter a description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required>
                        </textarea>
                    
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