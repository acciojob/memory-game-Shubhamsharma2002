import React, { useState, useEffect } from 'react';
import '../styles/App.css';

const App = () => {
  const [difficulty, setDifficulty] = useState('easy'); // default level
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  // Helper to get total number of pairs based on level
  const getPairCount = (level) => {
    switch (level) {
      case 'easy':
        return 4; // 8 tiles
      case 'normal':
        return 8; // 16 tiles
      case 'hard':
        return 16; // 32 tiles
      default:
        return 4;
    }
  };

  // Initialize / Reset Game Board
  const initGame = (level = difficulty) => {
    const pairCount = getPairCount(level);
    const numbers = [];

    for (let i = 1; i <= pairCount; i++) {
      numbers.push(i, i);
    }

    // Shuffle the cards
    const shuffled = numbers
      .map((val, idx) => ({ id: idx, value: val }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setAttempts(0);
    setIsGameOver(false);
  };

  // Reset board whenever difficulty changes or on initial mount
  useEffect(() => {
    initGame(difficulty);
  }, [difficulty]);

  // Handle Level Radio Button Change
  const handleDifficultyChange = (e) => {
    setDifficulty(e.target.id);
  };

  // Tile Click Handler
  const handleCardClick = (index) => {
    // Ignore clicks if already flipped, matched, or if 2 cards are currently flipped
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      matched.includes(index) ||
      isGameOver
    ) {
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    // When two cards are flipped, evaluate match
    if (newFlipped.length === 2) {
      setAttempts((prev) => prev + 1);
      const [firstIndex, secondIndex] = newFlipped;

      if (cards[firstIndex].value === cards[secondIndex].value) {
        // Matched pair
        const newMatched = [...matched, firstIndex, secondIndex];
        setMatched(newMatched);
        setFlipped([]);

        // Check for Game Over condition
        if (newMatched.length === cards.length) {
          setIsGameOver(true);
        }
      } else {
        // Unmatched pair: flip back after brief delay
        setTimeout(() => {
          setFlipped([]);
        }, 800);
      }
    }
  };

  return (
    <div className="main-container">
      <h1>Memory Matching Game</h1>

      {/* Difficulty Levels Selector */}
      <div className="levels_container">
        <label htmlFor="easy">
          <input
            type="radio"
            id="easy"
            name="difficulty"
            checked={difficulty === 'easy'}
            onChange={handleDifficultyChange}
          />
          Easy (8 tiles)
        </label>

        <label htmlFor="normal" style={{ marginLeft: '12px' }}>
          <input
            type="radio"
            id="normal"
            name="difficulty"
            checked={difficulty === 'normal'}
            onChange={handleDifficultyChange}
          />
          Normal (16 tiles)
        </label>

        <label htmlFor="hard" style={{ marginLeft: '12px' }}>
          <input
            type="radio"
            id="hard"
            name="difficulty"
            checked={difficulty === 'hard'}
            onChange={handleDifficultyChange}
          />
          Hard (32 tiles)
        </label>
      </div>

      {/* Game Stats */}
      <div className="stats_container" style={{ margin: '15px 0' }}>
        <span>Attempts: {attempts}</span>
        <button
          onClick={() => initGame(difficulty)}
          style={{ marginLeft: '15px' }}
        >
          Reset Game
        </button>
      </div>

      {/* Game Grid */}
      <div className="cells_container">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index);
          const isMatched = matched.includes(index);
          const isVisible = isFlipped || isMatched;

          return (
            <div
              key={card.id}
              className={`tile ${isMatched ? 'matched' : ''} ${
                isFlipped ? 'flipped' : ''
              }`}
              onClick={() => handleCardClick(index)}
            >
              {isVisible ? card.value : '?'}
            </div>
          );
        })}
      </div>

      {/* Game Over Message */}
      {isGameOver && (
        <div className="game_over_msg" style={{ marginTop: '20px', color: 'green' }}>
          <h2>🎉 Congratulations! All pairs solved in {attempts} attempts!</h2>
        </div>
      )}
    </div>
  );
};

export default App;