import React, { useState } from "react";

function NoteForm({ onAddNote }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [important, setImportant] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validación: descripción obligatoria
        if (!description.trim()) {
            setError("La descripción es obligatoria");
            return;
        }
        
        setError("");
        
        const newNote = {
            id: Date.now(), // ID único basado en timestamp
            title: title.trim() || "Nota sin título", // Si no hay título, poner uno por defecto
            description: description.trim(),
            important: important,
        };
        
        onAddNote(newNote);
        
        // Resetear formulario
        setTitle("");
        setDescription("");
        setImportant(false);
    };

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-body">
                <h5 className="card-title">➕ Crear nueva nota</h5>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">Título (opcional)</label>
                        <input
                            type="text"
                            className="form-control"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Ej: Compras del supermercado"
                        />
                    </div>
                    
                    <div className="mb-3">
                        <label htmlFor="description" className="form-label">
                            Descripción <span className="text-danger">*</span>
                        </label>
                        <textarea
                            className="form-control"
                            id="description"
                            rows="3"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Escribe el contenido de tu nota aquí..."
                        />
                        {error && <div className="text-danger mt-1">{error}</div>}
                    </div>
                    
                    <div className="mb-3 form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="important"
                            checked={important}
                            onChange={(e) => setImportant(e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="important">
                            ⭐ Marcar como importante (fondo rojo)
                        </label>
                    </div>
                    
                    <button type="submit" className="btn btn-primary w-100">
                        Agregar nota
                    </button>
                </form>
            </div>
        </div>
    );
}

export default NoteForm;