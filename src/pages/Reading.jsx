import { useState } from "react";
import { texts } from "../data";
import { useGame } from "../context/GameContext";
import "./Reading.css";

function Reading() {
  const [selectedText, setSelectedText] = useState(null);
  const { toggleNote, isInNotes, t } = useGame();

  const handleDoubleClick = (en, ru) => {
    if (ru) {
      toggleNote({ en, ru });
    }
  };

  if (!selectedText) {
    return (
      <div className="container">
        <h2>{t('reading_lib')}</h2>
        <div className="reading-grid">
          {texts.map((text) => (
            <div key={text.id} className="card" onClick={() => setSelectedText(text)}>
              <h3>{t(text.title)}</h3>
              <p className="badge">{t(text.level)}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <button className="btn-back" onClick={() => setSelectedText(null)}>
        ← {t('back_lib')}
      </button>
      <h2>{t(selectedText.title)}</h2>
      
      <div className="text-content">
        {selectedText.content.split(" ").map((word, index) => {
          const cleanWord = word.replace(/[.,!?;:]/g, "");
          const translation = selectedText.translation[cleanWord];
          const isSaved = isInNotes(cleanWord);

          return (
            <span 
              key={index} 
              className={`word-wrapper ${isSaved ? "saved-word" : ""}`}
              onDoubleClick={() => handleDoubleClick(cleanWord, translation)}
            >
              {word}{" "}
              {translation && (
                <span className="tooltip">{translation}</span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default Reading;