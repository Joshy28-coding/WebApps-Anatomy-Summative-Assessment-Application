import '../notes.css'
import { useState, useEffect, useRef } from 'react'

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

function Notes({ onNavigate }) {
    const [heading, setHeading] = useState('')
    const [description, setDescription] = useState('')
    const [linkedPartId, setLinkedPartId] = useState('')
    const [notes, setNotes] = useState([])
    const [libraryParts, setLibraryParts] = useState([])
    const [libraryPartsLoading, setLibraryPartsLoading] = useState(true)
    const [libraryPartsError, setLibraryPartsError] = useState('')
    const [error, setError] = useState('')
    const [editingNoteId, setEditingNoteId] = useState(null)
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [openNoteMenuId, setOpenNoteMenuId] = useState(null)
    const noteDialogRef = useRef(null)

    const resetNoteForm = () => {
        setHeading('')
        setLinkedPartId('')
        setDescription('')
        setEditingNoteId(null)
    }

    const openCreateNote = () => {
        resetNoteForm()
        setError('')
        setIsFormOpen(true)
    }

    const closeNoteForm = () => {
        resetNoteForm()
        setIsFormOpen(false)
    }

    // Restore the saved fields, including the linked library part, before editing.
    const handleEdit = (note) => {
        setHeading(note.heading);
        setLinkedPartId(note.linkedPartId ? String(note.linkedPartId) : '');
        setDescription(note.description);
        setEditingNoteId(note._id);
        setError('')
        setOpenNoteMenuId(null)
        setIsFormOpen(true)

    };

    const handleDelete = async (id) => {
        setOpenNoteMenuId(null)
        // Confirm before deleting, then remove the note from the UI after the API succeeds.
        const confirmed = window.confirm(
            'Are you sure you want to delete this note?'
        );

        if (!confirmed) return;

        setError('');

        try {
            const response = await fetch(`/api/notes/${id}`, {
                method: 'DELETE'
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to delete note.');
            }

            // Remove the deleted note from React state
            setNotes(previousNotes =>
                previousNotes.filter(note => note._id !== id)
            );

            // If the deleted note was being edited, reset the form
            if (editingNoteId === id) {
                resetNoteForm()
                setIsFormOpen(false)
            }

        } catch (error) {
            setError(error.message);
        }
    };

    const submitNote = async (e) => {
        e.preventDefault();
        setError('');

        // Save the part ID so this note can reopen its matching library entry.
        const note = {
            heading,
            linkedPartId,
            description
        };

        try {
            // Choose POST or PATCH depending on whether we're editing
            const response = await fetch(
                editingNoteId
                    ? `/api/notes/${editingNoteId}`
                    : '/api/notes',
                {
                    method: editingNoteId ? 'PATCH' : 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(note)
                }
            );

            const savedNote = await response.json();

            if (!response.ok) {
                throw new Error(savedNote.message || 'Unable to save note.');
            }

            if (editingNoteId) {
                // Replace the old note with the updated one
                setNotes(previousNotes =>
                    previousNotes.map(existingNote =>
                        existingNote._id === savedNote._id
                            ? savedNote
                            : existingNote
                    )
                );
            } else {
                // Add the newly created note to the list
                setNotes(previousNotes => [
                    ...previousNotes,
                    savedNote
                ]);
            }

            resetNoteForm()
            setIsFormOpen(false)

        } catch (error) {
            setError(error.message);
        }
    };


    useEffect(() => {
        // Load saved notes to populate the collection.
        async function loadNotes() {
            try {
                const response = await fetch('/api/notes')

                if (!response.ok) {
                    throw new Error('Unable to retrieve study notes.')
                }

                const data = await response.json()

                if (!Array.isArray(data)) {
                    throw new Error('The notes response was not a list.')
                }

                setNotes(data)
            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : 'An unexpected error occurred while loading notes.'
                )
            }
        }

        loadNotes()
    }, [])

    useEffect(() => {
        let cancelled = false

        // Build the selectable part list from the same API and image map as Library.
        async function loadLibraryParts() {
            try {
                const response = await fetch('/api/body-systems')

                if (!response.ok) {
                    throw new Error('Unable to load anatomical parts for note links.')
                }

                const result = await response.json()

                if (!Array.isArray(result.data)) {
                    throw new Error('The anatomy library response was not a list.')
                }

                const partsById = new Map()
                result.data.forEach(system => {
                    system.parts?.forEach(item => {
                        if (!item.part) return

                        const part = item.part
                        const id = String(part._id || part.name)
                        if (!partsById.has(id)) {
                            partsById.set(id, {
                                id,
                                name: part.name,
                                region: part.region,
                                image: anatomicalPartImages[part.name] || system.image
                            })
                        }
                    })
                })

                if (!cancelled) {
                    setLibraryParts(Array.from(partsById.values())
                        .sort((first, second) => first.name.localeCompare(second.name)))
                }
            } catch (loadError) {
                if (!cancelled) {
                    setLibraryPartsError(
                        loadError instanceof Error
                            ? loadError.message
                            : 'An unexpected error occurred while loading library parts.'
                    )
                }
            } finally {
                if (!cancelled) {
                    setLibraryPartsLoading(false)
                }
            }
        }

        loadLibraryParts()
        return () => {
            cancelled = true
        }
    }, [])

    useEffect(() => {
        // Keep the native dialog open state synchronized with React state.
        const dialog = noteDialogRef.current
        if (!dialog) return

        if (isFormOpen && !dialog.open) {
            dialog.showModal()
        } else if (!isFormOpen && dialog.open) {
            dialog.close()
        }
    }, [isFormOpen])

    return (
        <main className="notes-page">
            {error && !isFormOpen && (
                <p className="error-message">{error}</p>
            )}
            <section className="notes-hero">
                <div className="notes-hero-copy">
                    <p className="notes-eyebrow">Study workspace</p>
                    <h1>Your anatomy notes</h1>
                    <p>Keep your important ideas and study reminders together.</p>
                </div>
                <div className="notes-hero-art" aria-hidden="true">
                    <img src="/resources/notes_thumbnail.png" alt="" />
                </div>
            </section>

            <section className="note-cards-section" aria-labelledby="notes-list-title">
                <header className="note-list-header">
                    <div>
                        <p className="notes-eyebrow">Your collection</p>
                        <h2 id="notes-list-title">Your Notes</h2>
                    </div>
                    <p className="note-count">
                        {notes.length} {notes.length === 1 ? 'note' : 'notes'}
                    </p>
                </header>

                <div className="note-cards-grid">
                    {notes.map((note, index) => {
                        const linkedPart = libraryParts.find(
                            part => part.id === String(note.linkedPartId)
                        )

                        return (
                            <article className="note-card" key={note._id}>
                                <header className="note-card-header">
                                    <div className="note-card-title">
                                        <span className="note-card-index">
                                            Entry {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <h3>{note.heading}</h3>
                                    </div>
                                    <div className="note-card-actions">
                                        <button
                                            className="note-menu-toggle"
                                            type="button"
                                            aria-label={`More actions for ${note.heading}`}
                                            aria-controls={`note-actions-${note._id}`}
                                            aria-expanded={openNoteMenuId === note._id}
                                            onClick={() => setOpenNoteMenuId(
                                                currentId => currentId === note._id ? null : note._id
                                            )}
                                        >
                                            <i className="fa-solid fa-ellipsis-vertical" aria-hidden="true"></i>
                                        </button>
                                        {openNoteMenuId === note._id && (
                                            <div
                                                className="note-action-menu"
                                                id={`note-actions-${note._id}`}
                                            >
                                                <button type="button" onClick={() => handleEdit(note)}>
                                                    <i className="fa-solid fa-pen-to-square" aria-hidden="true"></i>
                                                    Edit note
                                                </button>
                                                <button
                                                    className="note-delete-action"
                                                    type="button"
                                                    onClick={() => handleDelete(note._id)}
                                                >
                                                    <i className="fa-solid fa-trash" aria-hidden="true"></i>
                                                    Delete note
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </header>
                                {linkedPart ? (
                                    <button
                                        className="note-organ-link"
                                        type="button"
                                        aria-label={`Open ${linkedPart.name} in the library`}
                                        onClick={() => onNavigate(
                                            `/library?part=${encodeURIComponent(linkedPart.id)}`
                                        )}
                                    >
                                        <img src={linkedPart.image} alt="" />
                                        <span>{linkedPart.name}</span>
                                    </button>
                                ) : note.linkPage ? (
                                    <span className="note-page-tag">
                                        Previously linked: {note.linkPage}
                                    </span>
                                ) : null}
                                <p>{note.description}</p>
                            </article>
                        )
                    })}

                    <button
                        className="note-create-card"
                        type="button"
                        onClick={openCreateNote}
                    >
                        <span className="note-create-card-icon" aria-hidden="true">+</span>
                        <span className="note-create-card-title">
                            {notes.length === 0 ? 'Create your first note' : 'Create a note'}
                        </span>
                        <span className="note-create-card-description">
                            Add a new study note to your collection
                        </span>
                    </button>
                </div>
            </section>

            <dialog
                className="note-dialog"
                ref={noteDialogRef}
                aria-labelledby="note-dialog-title"
                onCancel={event => {
                    event.preventDefault()
                    closeNoteForm()
                }}
                onClose={() => setIsFormOpen(false)}
                onClick={event => {
                    if (event.target === event.currentTarget) {
                        closeNoteForm()
                    }
                }}
            >
                <header className="note-dialog-header">
                    <div>
                        <p className="notes-eyebrow">
                            {editingNoteId ? 'Update your study note' : 'Add to your collection'}
                        </p>
                        <h2 id="note-dialog-title">
                            {editingNoteId ? 'Edit note' : 'Create a note'}
                        </h2>
                    </div>
                    <button
                        className="note-dialog-close"
                        type="button"
                        aria-label="Close note form"
                        onClick={closeNoteForm}
                    >
                        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </header>
                {error && <p className="error-message" role="alert">{error}</p>}
                <form className="note-dialog-form" onSubmit={submitNote}>
                    <label htmlFor="heading">Heading</label>
                    <input
                        type="text"
                        id="heading"
                        name="heading"
                        placeholder="Enter a heading"
                        value={heading}
                        onChange={event => setHeading(event.target.value)}
                        required
                    />

                    <label htmlFor="linkedPartId">Link to an anatomical part</label>
                    <select
                        id="linkedPartId"
                        name="linkedPartId"
                        value={linkedPartId}
                        onChange={event => setLinkedPartId(event.target.value)}
                        disabled={libraryPartsLoading || libraryParts.length === 0}
                        required
                    >
                        <option value="">
                            {libraryPartsLoading
                                ? 'Loading anatomical parts...'
                                : 'Select an anatomical part'}
                        </option>
                        {libraryParts.map(part => (
                            <option key={part.id} value={part.id}>
                                {part.name} — {part.region}
                            </option>
                        ))}
                    </select>
                    {libraryPartsError && (
                        <p className="note-form-error" role="alert">{libraryPartsError}</p>
                    )}
                    {!libraryPartsLoading && !libraryPartsError && libraryParts.length === 0 && (
                        <p className="note-form-error" role="alert">
                            No anatomical parts are available to link yet.
                        </p>
                    )}

                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="Write your note"
                        value={description}
                        onChange={event => setDescription(event.target.value)}
                        required
                    />

                    <div className="note-form-actions">
                        <button
                            className="notes-primary-button"
                            type="submit"
                            disabled={libraryPartsLoading || libraryParts.length === 0}
                        >
                            <i className="fa-solid fa-check" aria-hidden="true"></i>
                            {editingNoteId ? 'Save changes' : 'Create note'}
                        </button>
                        <button className="notes-secondary-button" type="button" onClick={closeNoteForm}>
                            Cancel
                        </button>
                    </div>
                </form>
            </dialog>
        </main>
    )
}

export default Notes