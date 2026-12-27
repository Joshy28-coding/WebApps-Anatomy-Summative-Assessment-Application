import React, {useState} from "react";

import '../notes.css';

export const EditModal = ({ closeEditModal }) => {

    return (
        <div className="flex-form-container" 
            // If user clicks anywhere that is not the modal (that being the area of the div container itself), 
            // close modal
            onClick={(e) => {
                if (e.target.className === "flex-form-container") closeEditModal()
            }}
        >
            <form className="create-note-form">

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
            
                <button>Cancel</button>
                <button>Submit Edits</button>
            </form>
        </div>
    );
};