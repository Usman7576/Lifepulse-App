import React from 'react';

const MCQQuestion = ({ question, value, onChange }) => {
  return (
    <div className="input-container mcq-list">
      {question.options.map((option, index) => (
        <div 
          key={index} 
          className={`mcq-option ${value === index ? 'selected' : ''}`}
          onClick={() => onChange(index)}
        >
          {option}
        </div>
      ))}
    </div>
  );
};

export default MCQQuestion;
