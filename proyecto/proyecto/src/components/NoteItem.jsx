
import React, { useState } from "react";

function NoteItem({ note, onDeleteNote }) {
    const [isDeleting, setIsDeleting] = useState(false);
    
    // Generar rotación aleatoria única para cada nota (entre -2 y 3 grados)
    const randomRotation = React.useMemo(() => {
        return (Math.random() * 5 - 2).toFixed(1);
    }, [note.id]); // Se genera una vez por ID único
    
    // Clases para el estilo de nota adhesiva
    const noteClasses = note.important 
        ? "note-card note-card-important" 
        : "note-card";
    
    // Estilo inline para la rotación aleatoria
    const noteStyle = {
        transform: `rotate(${randomRotation}deg)`,
        transition: "all 0.3s ease"
    };
    
    const handleDelete = () => {
        setIsDeleting(true);
        setTimeout(() => {
            onDeleteNote(note.id);
        }, 200);
    };
    
    return (
        <div className="col-sm-12 col-md-6 col-lg-4 col-xl-3 mb-4">
            <div 
                className={`${noteClasses} ${isDeleting ? 'note-removing' : ''}`}
                style={noteStyle}
            >
                <div className="note-header d-flex justify-content-between align-items-center">
                    <h5 className="note-title">
                        {note.title || "📝 Nota"}
                    </h5>
                    <button 
                        className="note-delete-btn" 
                        aria-label="Eliminar nota"
                        onClick={handleDelete}
                        title="Eliminar nota"
                    >
                        ✕
                    </button>
                </div>
                <div className="note-body">
                    <p className="note-description">{note.description}</p>
                </div>
                {note.important && (
                    <div className="note-footer">
                        ⭐ IMPORTANTE
                    </div>
                )}
            </div>
        </div>
    );
}

export default NoteItem;