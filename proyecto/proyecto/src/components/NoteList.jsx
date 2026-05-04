
import React, { useState, useEffect } from "react";
import NoteForm from "./NoteForm";
import NoteItem from "./NoteItem";
import "./notes.css";

function NoteList() {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    // CARGAR desde LocalStorage al iniciar (versión mejorada)
    useEffect(() => {
        const storedNotes = localStorage.getItem("sticky-notes");
        if (storedNotes && storedNotes !== "undefined") {
            try {
                const parsedNotes = JSON.parse(storedNotes);
                if (Array.isArray(parsedNotes)) {
                    setNotes(parsedNotes);
                    console.log(" Notas cargadas desde LocalStorage:", parsedNotes.length);
                } else {
                    setNotes([]);
                }
            } catch (error) {
                console.error("Error al cargar notas:", error);
                setNotes([]);
            }
        } else {
            setNotes([]);
        }
        setLoading(false);
    }, []);

    // GUARDAR en LocalStorage cada vez que cambian las notas
    useEffect(() => {
        if (!loading) {
            localStorage.setItem("sticky-notes", JSON.stringify(notes));
            console.log("Notas guardadas en LocalStorage:", notes.length);
        }
    }, [notes, loading]);

    const addNote = (newNote) => {
        setNotes([newNote, ...notes]);
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(note => note.id !== id));
    };

    if (loading) {
        return (
            <div className="notes-container">
                <div className="container text-center">
                    <div className="empty-notes">
                         Cargando tus notas...
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="notes-container">
            <div className="container">
                <h1 className="app-title">📌 Mis Notas Adhesivas</h1>
                
                <NoteForm onAddNote={addNote} />
                
                {notes.length === 0 ? (
                    <div className="empty-notes">
                        📭 No hay notas. ¡Crea una!
                    </div>
                ) : (
                    <div className="row">
                        {notes.map(note => (
                            <NoteItem 
                                key={note.id} 
                                note={note} 
                                onDeleteNote={deleteNote}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default NoteList;