import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Award, RefreshCcw, CheckCircle, XCircle } from 'lucide-react';
import './QuizSection.css';

const QUIZ_DATA = [
  {
    question: "What is the minimum age to be eligible to vote in India?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    correctIndex: 1
  },
  {
    question: "What does EVM stand for?",
    options: ["Electronic Voting Machine", "Election Verification Method", "Electoral Valid Measure", "Electronic Voter Module"],
    correctIndex: 0
  },
  {
    question: "Which of these is NOT a valid ID for voting if you don't have a Voter ID card?",
    options: ["Aadhaar Card", "Passport", "Photocopy of PAN Card", "Driving License"],
    correctIndex: 2
  },
  {
    question: "What does NOTA mean on the EVM?",
    options: ["None Of The Above", "Not On The Agenda", "New Official To Appoint", "None Of The Agreements"],
    correctIndex: 0
  }
];

export default function QuizSection() {
  const { t } = useTranslation();
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const startQuiz = () => {
    setStarted(true);
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleOptionSelect = (index) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === QUIZ_DATA[currentQ].correctIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < QUIZ_DATA.length - 1) {
      setCurrentQ(c => c + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const getResultFeedback = () => {
    const percentage = (score / QUIZ_DATA.length) * 100;
    if (percentage === 100) return t('quiz.excellent');
    if (percentage >= 50) return t('quiz.good');
    return t('quiz.average');
  };

  return (
    <section id="quiz" className="quiz-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge badge-success">🎮 Gamified</div>
          <h2 className="section-title">{t('quiz.title')}</h2>
          <p className="section-subtitle mx-auto">{t('quiz.subtitle')}</p>
        </div>

        <div className="quiz-container">
          {!started ? (
            <div className="card text-center quiz-start">
              <div className="quiz-icon animate-float mb-4">
                <Award size={64} className="text-primary" />
              </div>
              <h3 className="mb-4">Test Your Knowledge!</h3>
              <p className="mb-4">Take a quick 4-question quiz to see how well you know the Indian election process.</p>
              <button className="btn btn-primary btn-lg" onClick={startQuiz}>
                {t('quiz.start')}
              </button>
            </div>
          ) : showResult ? (
            <div className="card text-center quiz-result animate-fade-in">
              <div className="quiz-score-circle mx-auto mb-4">
                {score} / {QUIZ_DATA.length}
              </div>
              <h3 className="mb-4">{t('quiz.score')}</h3>
              <p className="mb-4 result-feedback">{getResultFeedback()}</p>
              <button className="btn btn-secondary" onClick={startQuiz}>
                <RefreshCcw size={18} /> {t('quiz.restart')}
              </button>
            </div>
          ) : (
            <div className="card quiz-question-card animate-slide-in">
              <div className="quiz-progress mb-4">
                <span className="quiz-progress-text">
                  Question {currentQ + 1} {t('quiz.of')} {QUIZ_DATA.length}
                </span>
                <div className="quiz-progress-bar">
                  <div 
                    className="quiz-progress-fill" 
                    style={{ width: `${((currentQ + 1) / QUIZ_DATA.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <h3 className="quiz-question mb-4">{QUIZ_DATA[currentQ].question}</h3>

              <div className="quiz-options">
                {QUIZ_DATA[currentQ].options.map((option, idx) => {
                  let className = "quiz-option-btn ";
                  if (isAnswered) {
                    if (idx === QUIZ_DATA[currentQ].correctIndex) {
                      className += "correct";
                    } else if (idx === selectedOption) {
                      className += "wrong";
                    }
                  } else if (idx === selectedOption) {
                    className += "selected";
                  }

                  return (
                    <button
                      key={idx}
                      className={className}
                      onClick={() => handleOptionSelect(idx)}
                      disabled={isAnswered}
                    >
                      <span>{option}</span>
                      {isAnswered && idx === QUIZ_DATA[currentQ].correctIndex && <CheckCircle size={18} />}
                      {isAnswered && idx === selectedOption && idx !== QUIZ_DATA[currentQ].correctIndex && <XCircle size={18} />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="quiz-actions mt-4 text-right">
                  <button className="btn btn-primary" onClick={handleNext}>
                    {currentQ < QUIZ_DATA.length - 1 ? t('quiz.next') : t('quiz.finish')}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
