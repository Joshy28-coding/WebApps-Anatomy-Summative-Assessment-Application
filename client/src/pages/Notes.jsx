import { EditModal } from '../components/EditModal'
import '../notes.css'
import { useState, useEffect, useRef } from 'react'

function Notes() {
    const [notes, setNotes] = useState([])
    const [heading, setHeading] = useState('')
    const [description, setDescription] = useState('')
    const [linkPage, setLinkPage] = useState('')

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const [editModalOpen, setEditModalOpen] = useState('false')

    const submitNote = (e) => {
        e.preventDefault()
        const note = {heading, linkPage, description}
        console.log(note)
    }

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
                    
                        <button type="submit" onClick={createNote}>Create Note</button>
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
                {notes.map((note) => {
                    return ([
                        <div className="note-card">
                            <h3 key={note.heading}>
                                {note.heading}
                            </h3>

                            <div className="connected-page">
                                <button type="button" key={note.linkPage}>
                                    {note.linkPage}
                                </button> {/* Part that displays connected page */}                 
                            </div>

                            <p key={note.description}>
                                {note.description}
                            </p>

                            {/* EDIT: Open Modal */}
                            <button type="button" onClick={() => setEditModalOpen(true)}>Edit Note</button>

                            {/* Set Up prop to close Modal */}
                            {editModalOpen && (<EditModal 
                                closeEditModal={() => {
                                    setEditModalOpen(false);
                                }}
                            />)}

                            <button type="button">Delete Note</button>
                        </div>                            
                    ])
                })}
            </div>

        </section>

        </main>
    )
}

export default Notes