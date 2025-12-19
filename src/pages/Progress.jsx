import { useState, useEffect, useMemo } from "react";
import { useGame } from "../context/GameContext";
import { words } from "../data";
import "./Progress.css";

function Progress() {
  const { score, learnedWords, addScore, t } = useGame(); 
  
  const [quizActive, setQuizActive] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizWords, setQuizWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [currentScore, setCurrentScore] = useState(0);

  const startQuiz = () => {
    const shuffled = [...words].sort(() => 0.5 - Math.random());
    setQuizWords(shuffled.slice(0, 10)); 
    setQuizActive(true);
    setQuizFinished(false);
    setCurrentIndex(0);
    setCurrentScore(0);
    setTimeLeft(10);
  };

  const stopQuiz = () => {
      setQuizActive(false);
      setQuizFinished(false);
  };

  useEffect(() => {
    let timer;
    if (quizActive && !quizFinished && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && quizActive && !quizFinished) {
      handleAnswer(false);
    }
    return () => clearTimeout(timer);
  }, [timeLeft, quizActive, quizFinished]);

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setCurrentScore(prev => prev + 1);
      addScore(10);
    }
    if (currentIndex < quizWords.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(10);
    } else {
      setQuizFinished(true);
    }
  };

  const options = useMemo(() => {
    if (!quizActive || quizFinished || !quizWords[currentIndex]) return [];
    const correct = quizWords[currentIndex].ru;
    const opts = [correct];
    while (opts.length < 4) {
      const randomWord = words[Math.floor(Math.random() * words.length)].ru;
      if (!opts.includes(randomWord)) opts.push(randomWord);
    }
    return opts.sort(() => Math.random() - 0.5);
  }, [currentIndex, quizActive, quizFinished, quizWords]);

  if (quizActive && quizFinished) {
      return (
        <div className="container centered">
            <h2>{t('test_completed')}</h2>
            <div className="stat-card">
                <h3>{t('your_result')}</h3>
                <p className="stat-number">{currentScore} / {quizWords.length}</p>
            </div>
            <button className="btn-primary" onClick={stopQuiz} style={{ marginTop: '30px' }}>
                {t('btn_back_stats')}
            </button>
        </div>
      );
  }

  if (quizActive) {
      return (
        <div className="container centered">
            <h2>{t('knowledge_check')}</h2>
            <div className="timer-container">
                <div className="timer-bar" style={{ width: `${timeLeft * 10}%` }}></div>
            </div>
            
            <h3 className="quiz-heading">{t('translate')} <b>{quizWords[currentIndex].en}</b></h3>
            
            <div className="options-grid">
              {options.map((opt, index) => (
                <button key={index} className="btn-option" onClick={() => handleAnswer(opt === quizWords[currentIndex].ru)}>
                  {opt}
                </button>
              ))}
            </div>
            <button className="btn-small" onClick={stopQuiz} style={{ marginTop: '30px' }}>{t('btn_cancel')}</button>
        </div>
      );
  }

  return (
    <div className="container centered">
      <h2>{t('your_achievements')}</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{t('total_score')}</h3>
          <p className="stat-number">{score}</p>
        </div>
        <div className="stat-card">
          <h3>{t('words_learned')}</h3>
          <p className="stat-number">{learnedWords.length}</p>
        </div>
      </div>

      <div className="progress-actions">
          <p className="action-title">{t('ready_test')}</p>
          <button className="btn-primary" onClick={startQuiz}>
            {t('btn_check')}
          </button>
      </div>
    </div>
  );
}

export default Progress;