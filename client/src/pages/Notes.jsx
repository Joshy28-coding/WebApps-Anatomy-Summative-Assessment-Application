// import './notes.css'
import { useState, useEffect } from 'react'

function Notes() {
    // const [noteHeading, setnoteHeading] = useState([])
    // const [noteDescription, setnoteDescription] = useState([])
    // const [connectPage, setconnectPage] = useState([])
    // const [loading, setLoading] = useState(true)
    const [notes, setNotes] = useState([])
    const [error, setError] = useState('') 

    function loadNote() {
        fetch() // Fetch API
        .then((res) => res.json())
        .then((data) => {
            console.log(data)
            setNotes([...notes, data]);
        });
    }

    useEffect(() => {
        loadNote();
    }, []);

    loadNote(); // Run loadNote()

    return (
        <main className="notes-page">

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