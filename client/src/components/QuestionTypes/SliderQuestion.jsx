import React from 'react';

const SliderQuestion = ({ question, value, onChange }) => {
  return (
    <div className="input-container slider-question">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span>{question.min}</span>
        <span style={{ fontWeight: 'bold', color: 'var(--primary-color)'}}>
          {value !== undefined ? value : question.min} {question.unit}
        </span>
        <span>{question.max}</span>
      </div>
      <input 
        type="range" 
        min={question.min} 
        max={question.max} 
        step={question.step} 
        value={value !== undefined ? value : question.min}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
};

export default SliderQuestion;
