import React, { createContext, useState, useContext } from 'react';
import { translations } from '../translations';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [score, setScore] = useState(0);
  const [learnedWords, setLearnedWords] = useState([]);
  const [notes, setNotes] = useState([]);
  
  const [lang, setLang] = useState('en');

  const t = (key) => {
    return translations[lang][key] || key;
  };

  const addScore = (points) => {
    setScore(prev => prev + points);
  };

  const addLearnedWord = (word) => {
    if (!learnedWords.includes(word)) {
      setLearnedWords(prev => [...prev, word]);
    }
  };

  const toggleNote = (wordObj) => {
    const exists = notes.find(n => n.en.toLowerCase() === wordObj.en.toLowerCase());
    
    if (exists) {
      setNotes(prev => prev.filter(n => n.en.toLowerCase() !== wordObj.en.toLowerCase()));
    } else {
      setNotes(prev => [...prev, wordObj]);
    }
  };

  const isInNotes = (wordEn) => {
    return notes.some(n => n.en.toLowerCase() === wordEn.toLowerCase());
  };

  return (
    <GameContext.Provider value={{ 
      score, learnedWords, notes, 
      addScore, addLearnedWord, toggleNote, isInNotes,
      lang, setLang, t 
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);