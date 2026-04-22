import React from 'react';

const EmojiScaleQuestion = ({ question, value, onChange }) => {
  return (
    <div className="input-container emoji-scale">
      {question.options.map((emoji, index) => (
        <div 
          key={index}
          className={`emoji-option ${value === index ? 'selected' : ''}`}
          onClick={() => onChange(index)}
        >
          <div className="emoji-icon">{emoji}</div>
          <div className="emoji-label">{question.labels[index]}</div>
        </div>
      ))}
    </div>
  );
};

export default EmojiScaleQuestion;
