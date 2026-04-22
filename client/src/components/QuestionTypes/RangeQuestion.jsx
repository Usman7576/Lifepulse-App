import React from 'react';

const RangeQuestion = ({ question, value = 50, onChange }) => {
  return (
    <div className="input-container range-question">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize:'0.8rem', color:'var(--text-secondary)' }}>
        <span>{question.labels?.[0] || 'Min'}</span>
        <span>{question.labels?.[1] || 'Max'}</span>
      </div>
      <input 
        type="range" 
        min={question.min} 
        max={question.max} 
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
};

export default RangeQuestion;
