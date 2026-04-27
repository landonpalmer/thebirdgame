import * as React from "react";
import { useState, useCallback } from "react";
import WorldMap from "react-svg-worldmap";
import "./App.css";
import { BIRDS } from "./constants/BirdData";

export default function App() {
  const [score, setScore] = useState(0);
  const [day, setDay] = useState(1);
  const [hasGuessed, setHasGuessed] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const currentBird = BIRDS[day - 1];

  const handleCountryClick = useCallback(
    ({ countryCode }) => {
      if (hasGuessed) return;

      const isCorrect = countryCode.toLowerCase() === currentBird.countryCode;
      setHasGuessed(true);

      if (isCorrect) {
        setScore((prev) => prev + 1);
        setFeedback({ correct: true, message: "Correct!" });
      } else {
        setFeedback({
          correct: false,
          message: `Wrong! It was ${currentBird.country}`,
        });
      }
    },
    [hasGuessed, currentBird]
  );

  const goToNextBird = () => {
    if (day < BIRDS.length) {
      setDay((prev) => prev + 1);
      setHasGuessed(false);
      setFeedback(null);
    }
  };

  const goToPrevBird = () => {
    if (day > 1) {
      setDay((prev) => prev - 1);
      setHasGuessed(false);
      setFeedback(null);
    }
  };

  return (
    <div className="App">
      <header className="game-header">
        <h1>The Bird Game</h1>
        <div className="stats">
          <span className="stat">Day: {day}/{BIRDS.length}</span>
          <span className="stat">Score: {score}</span>
        </div>
      </header>

      <div className="game-container">
        <div className="bird-section">
          <img
            src={currentBird.image}
            alt={currentBird.name}
            className="bird-image"
          />
          <h2 className="bird-name">{currentBird.name}</h2>
          <p className="instructions">Click on the country where this bird is from!</p>

          {feedback && (
            <div className={`feedback ${feedback.correct ? "correct" : "incorrect"}`}>
              {feedback.message}
            </div>
          )}

          <div className="nav-buttons">
            <button onClick={goToPrevBird} disabled={day === 1}>
              ← Previous
            </button>
            <button onClick={goToNextBird} disabled={day === BIRDS.length}>
              Next →
            </button>
          </div>
        </div>

        <div className="map-section">
          <WorldMap
            size="lg"
            data={[]}
            onClickFunction={handleCountryClick}
          />
        </div>
      </div>
    </div>
  );
}
