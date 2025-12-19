import { useGame } from "../context/GameContext";
import { Link } from "react-router-dom";
import "./Notes.css";

function Notes() {
  const { notes, toggleNote, t } = useGame();

  return (
    <div className="container">
      <h2>{t('my_notes')}</h2>
      {notes.length === 0 ? (
        <div className="centered" style={{ marginTop: "50px", color: "#64748b" }}>
          <p>{t('no_notes')}</p>
          <p>
            {t('go_to')} <b><Link to="/vocabulary">{t('vocabulary')}</Link></b> {t('or')} <b><Link to="/reading">{t('reading')}</Link></b> {t('to_add')}
          </p>
        </div>
      ) : (
        <div className="grid-notes">
          {notes.map((note, index) => (
            <div key={index} className="note-card">
              <div className="note-content">
                <strong>{note.en}</strong>
                <span>{note.ru}</span>
              </div>
              <button 
                className="btn-delete" 
                onClick={() => toggleNote(note)}
                title="Remove note"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notes;