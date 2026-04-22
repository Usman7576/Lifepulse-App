import React from 'react';

const ImageChoiceQuestion = ({ question, value, onChange }) => {
  return (
    <div className="input-container image-grid">
      {question.options.map((option, index) => (
        <div 
          key={index} 
          className={`img-choice ${value === index ? 'selected' : ''}`}
          onClick={() => onChange(index)}
        >
          <img src={option.img} alt={option.label} />
          <div className="img-choice-label">{option.label}</div>
        </div>
      ))}
    </div>
  );
};

export default ImageChoiceQuestion;
