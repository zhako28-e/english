import { useState, useMemo } from "react";
import { words } from "../data";
import { useGame } from "../context/GameContext";
import "./Vocabulary.css";

function Vocabulary() {
  const [mode, setMode] = useState("categories");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeWords, setActiveWords] = useState([]);
  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  
  const { toggleNote, isInNotes, t } = useGame();

  const categories = useMemo(() => {
    const allCategories = words.map(word => word.category);
    return [...new Set(allCategories)];
  }, []);

  const startLearning = (category) => {
    const filteredWords = words.filter(word => word.category === category);
    setSelectedCategory(category);
    setActiveWords(filteredWords);
    setMode("learn");
    setCurrentCard(0);
    setFlipped(false);
  };

  const currentWordObj = activeWords[currentCard];
  const isSaved = currentWordObj ? isInNotes(currentWordObj.en) : false;

  const handleCardClick = (e) => {
    if(e.target.closest('.star-btn')) return;
    setFlipped(!flipped);
  };

  const nextCard = () => {
    setFlipped(false);
    setTimeout(() => {
      if (currentCard < activeWords.length - 1) {
        setCurrentCard(currentCard + 1);
      } else {
        setMode("categories"); 
      }
    }, 300);
  };

  if (mode === "categories") {
    return (
      <div className="container centered-top">
        <div className="header-row">
            <div></div>
            <h2>{t('choose_topic')}</h2>
            <div></div>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div key={cat} className="category-card" onClick={() => startLearning(cat)}>
              <h3>{t(cat)}</h3>
              <p>{words.filter(w => w.category === cat).length} {t('words_count')}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container centered">
      <div className="header-row">
          <button className="btn-small" onClick={() => setMode("categories")}>
             <span>←</span> {t('exit')}
          </button>
          <h3>{t(selectedCategory)} ({currentCard + 1}/{activeWords.length})</h3>
          <div></div>
      </div>
      
      <div className={`flashcard ${flipped ? "flipped" : ""}`} onClick={handleCardClick}>
         <div className="flashcard-inner">
           <div className="front">
              {currentWordObj.en}
              <button 
                className={`star-btn ${isSaved ? "active" : ""}`}
                onClick={() => toggleNote(currentWordObj)}
                title={t('save_note')}
              >
                ★
              </button>
           </div>
           <div className="back">
              {currentWordObj.ru}
              <button 
                className={`star-btn ${isSaved ? "active" : ""}`}
                onClick={() => toggleNote(currentWordObj)}
              >
                ★
              </button>
           </div>
         </div>
      </div>

      <button className="btn-primary" onClick={nextCard}>
        {currentCard === activeWords.length - 1 ? t('finish_cat') : t('next_word')}
      </button>
    </div>
  );
}

export default Vocabulary;