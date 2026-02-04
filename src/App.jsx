import { useState, useRef, useEffect } from 'react';
import './index.css';

function App() {
  const [step, setStep] = useState('landing'); // landing, quiz1, quiz2, loading, result
  const [noBtnStyle, setNoBtnStyle] = useState({});
  const [popup, setPopup] = useState({ show: false, message: '', onOk: null });
  const containerRef = useRef(null);

  const handleNoHover = () => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const containerHeight = containerRef.current.offsetHeight;
      
      // Calculate max available space for the button (assuming button size around 100px)
      // We want to keep it within the container
      const newX = Math.floor(Math.random() * (containerWidth - 100));
      const newY = Math.floor(Math.random() * (containerHeight - 50));

      setNoBtnStyle({
        position: 'absolute',
        left: `${newX}px`,
        top: `${newY}px`,
      });
    }
  };

  const handleQuiz1Answer = (isCorrect) => {
    if (isCorrect) {
      setPopup({
        show: true,
        message: 'kalli thanne ne 🙈',
        onOk: () => {
          setStep('quiz2');
          setPopup({ ...popup, show: false });
        },
      });
    } else {
      setPopup({
        show: true,
        message: 'podi appiii 💩',
        onOk: () => {
          setPopup({ ...popup, show: false });
        },
      });
    }
  };

  const handleQuiz2Answer = () => {
    setPopup({
      show: true,
      message: 'orappalleee 🥵',
      onOk: () => {
        setPopup({ ...popup, show: false });
        setStep('loading');
        setTimeout(() => {
          setStep('result');
        }, 3000);
      },
    });
  };

  const closePopup = () => {
    if (popup.onOk) {
      popup.onOk();
    } else {
      setPopup({ ...popup, show: false });
    }
  };

  return (
    <>
      {/* Landing Page */}
      {step === 'landing' && (
        <div className="question-container container" ref={containerRef}>
          <video className="local-gif" src="/Reply me love.mp4" autoPlay muted loop playsInline></video>
          <h2 className="question">Do you love me?</h2>
          <div className="button-container">
            <button className="yes-btn btn" onClick={() => setStep('quiz1')}>Yes</button>
            <button 
              className="no-btn btn" 
              style={noBtnStyle} 
              onMouseOver={handleNoHover}
              onClick={handleNoHover} // Mobile support
            >
              No
            </button>
          </div>
        </div>
      )}

      {/* Quiz Container */}
      {(step === 'quiz1' || step === 'quiz2') && (
        <div className="quiz-container container" style={{ display: 'block' }}>
          {step === 'quiz1' && (
            <div id="question-1">
              <h2 className="question">What would you like to eat?</h2>
              <div className="options-container">
                <button className="btn option-btn" onClick={() => handleQuiz1Answer(false)}>Pizza</button>
                <button className="btn option-btn" onClick={() => handleQuiz1Answer(false)}>Manthi</button>
                <button className="btn option-btn" onClick={() => handleQuiz1Answer(false)}>Onnum venda</button>
                <button className="btn option-btn" onClick={() => handleQuiz1Answer(true)}>Ninne madhi</button>
              </div>
            </div>
          )}

          {step === 'quiz2' && (
            <div id="question-2">
              <h2 className="question">What would you like to do?</h2>
              <div className="options-container">
                <button className="btn option-btn" onClick={handleQuiz2Answer}>Movie</button>
                <button className="btn option-btn" onClick={handleQuiz2Answer}>Hiking</button>
                <button className="btn option-btn" onClick={handleQuiz2Answer}>F*king</button>
                <button className="btn option-btn" onClick={handleQuiz2Answer}>Coffee date</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Result Page */}
      {step === 'result' && (
        <div className="result-container container" style={{ display: 'inherit' }}>
          <video className="gif-result" src="/Love me.mp4" autoPlay loop playsInline></video>
          <h2>I knew it😍!</h2>
        </div>
      )}

      {/* Loading Animation */}
      {step === 'loading' && (
        <div className="cssload-main" style={{ display: 'inherit' }}>
          <div className="cssload-heart">
            <span className="cssload-heartL"></span>
            <span className="cssload-heartR"></span>
            <span className="cssload-square"></span>
          </div>
          <div className="cssload-shadow"></div>
        </div>
      )}

      {/* Custom Popup */}
      {popup.show && (
        <div className="popup-overlay" style={{ display: 'flex' }}>
          <div className="popup-content">
            <p>{popup.message}</p>
            <button className="btn close-popup-btn" onClick={closePopup}>Okay</button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
