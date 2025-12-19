import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import "./Home.css";
import { FaBrain, FaBookOpen, FaStar, FaChartLine } from "react-icons/fa";
import { useGame } from "../context/GameContext";

const PHRASES_DATA = {
  en: [
    { text: "The limit of my language is the limit of my world.", author: "Ludwig Wittgenstein" },
    { text: "A different language is a different vision of life.", author: "Federico Fellini" },
    { text: "Learning is a treasure that will follow its owner everywhere.", author: "Chinese Proverb" },
    { text: "To have another language is to possess a second soul.", author: "Charlemagne" }
  ],
  ru: [
    { text: "Границы моего языка означают границы моего мира.", author: "Людвиг Витгенштейн" },
    { text: "Другой язык — это другое видение жизни.", author: "Федерико Феллини" },
    { text: "Учение — это сокровище, которое повсюду следует за своим обладателем.", author: "Китайская пословица" },
    { text: "Владеть другим языком — значит обладать второй душой.", author: "Карл Великий" }
  ]
};

function Home() {
  const { t, lang } = useGame();
  const [dailyPhrase, setDailyPhrase] = useState(PHRASES_DATA['en'][0]);

  useEffect(() => {
    const currentPhrases = PHRASES_DATA[lang] || PHRASES_DATA['en'];
    const randomIndex = Math.floor(Math.random() * currentPhrases.length);
    setDailyPhrase(currentPhrases[randomIndex]);
  }, [lang]);

  return (
    <div className="container">
      <div className="phrase-section">
        <h2 className="section-title">{t('phrase_title')}</h2>
        <div className="phrase-bubble">
           <p className="phrase-text">"{dailyPhrase.text}"</p>
           <span className="phrase-author">— {dailyPhrase.author}</span>
        </div>
        <div className="decorative-circle circle-1"></div>
        <div className="decorative-circle circle-2"></div>
      </div>

      <div className="dashboard-grid">
        <Card
          title={t('card_vocab_title')}
          text={t('card_vocab_text')}
          link="/vocabulary"
          icon={<FaBrain />}
          color="#8b5cf6" 
        />
        <Card
          title={t('card_read_title')}
          text={t('card_read_text')}
          link="/reading"
          icon={<FaBookOpen />}
          color="#10b981" 
        />
        <Card
          title={t('card_notes_title')}
          text={t('card_notes_text')}
          link="/notes"
          icon={<FaStar />}
          color="#f59e0b" 
        />
        <Card
          title={t('card_prog_title')}
          text={t('card_prog_text')}
          link="/progress"
          icon={<FaChartLine />}
          color="#3b82f6" 
        />
      </div>
    </div>
  );
}

export default Home;