import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import 'css-doodle';
import { questions } from '../data/questions';
import api from '../utils/axiosInstance';
import SliderQuestion from '../components/QuestionTypes/SliderQuestion';
import RangeQuestion from '../components/QuestionTypes/RangeQuestion';
import EmojiScaleQuestion from '../components/QuestionTypes/EmojiScaleQuestion';
import ImageChoiceQuestion from '../components/QuestionTypes/ImageChoiceQuestion';
import MCQQuestion from '../components/QuestionTypes/MCQQuestion';

const QUESTIONS_PER_PAGE = 10;
const TOTAL_PAGES = Math.ceil(questions.length / QUESTIONS_PER_PAGE);

function SurveyPage() {
    const [currentPage, setCurrentPage] = useState(0);
    const [answers, setAnswers] = useState({});
    const navigate = useNavigate();

    // Fetch existing answers if user already submitted
    useEffect(() => {
        const fetchExisting = async () => {
            try {
                const res = await api.get('/survey/me');
                if (res.data && res.data.answers) {
                    setAnswers(res.data.answers);
                }
            } catch (err) {
                console.log('No existing survey or error fetching');
            }
        };
        fetchExisting();
    }, []);

    const handleAnswer = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const handleNext = () => {
        if (currentPage < TOTAL_PAGES - 1) {
            window.scrollTo(0,0);
            setCurrentPage(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentPage > 0) {
            window.scrollTo(0,0);
            setCurrentPage(prev => prev - 1);
        }
    };

    const handleSubmit = async () => {
        try {
            await api.post('/survey/submit', { answers });
            navigate('/results');
        } catch (err) {
            alert('Failed to submit survey. Please try again.');
        }
    };

    const renderQuestionInput = (question) => {
        const props = {
            question,
            value: answers[question.id],
            onChange: (value) => handleAnswer(question.id, value)
        };

        switch (question.type) {
            case 'slider': return <SliderQuestion {...props} />;
            case 'range': return <RangeQuestion {...props} />;
            case 'emoji-scale': return <EmojiScaleQuestion {...props} />;
            case 'image-choice': return <ImageChoiceQuestion {...props} />;
            case 'mcq': return <MCQQuestion {...props} />;
            default: return <div>Unknown question type</div>;
        }
    };

    const currentQuestions = questions.slice(currentPage * QUESTIONS_PER_PAGE, (currentPage + 1) * QUESTIONS_PER_PAGE);
    const progress = ((Object.keys(answers).length) / questions.length) * 100;

    return (
        <div className="page-container">
            <div className="survey-header">
                <css-doodle aria-hidden="true">
                    {`
                    :doodle {
                        @grid: ${currentPage + 5} / 100%;
                    }
                    background: @pick(#4f46e5, #ec4899, #10b981, #f59e0b, #3b82f6);
                    opacity: @r(.2, .8);
                    border-radius: @pick(0, 50%, 10%);
                    transform: scale(@r(.2, 1.5)) rotate(@r(360deg));
                    transition: .5s ease @r(1s);
                    `}
                </css-doodle>
                <h1>Life Aspect {currentPage + 1}</h1>
            </div>

            <div className="progress-container">
                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="questions-list">
                {currentQuestions.map((q, idx) => (
                    <div key={q.id} className="question-card">
                        <span className="category-tag">{q.category}</span>
                        <h3>{currentPage * QUESTIONS_PER_PAGE + idx + 1}. {q.text}</h3>
                        {renderQuestionInput(q)}
                    </div>
                ))}
            </div>

            <div className="pagination-controls">
                <button 
                    className="btn" 
                    onClick={handlePrev} 
                    disabled={currentPage === 0}
                    style={{ visibility: currentPage === 0 ? 'hidden' : 'visible' }}
                >
                    &larr; Previous
                </button>
                
                {currentPage === TOTAL_PAGES - 1 ? (
                    <button className="btn btn-primary" onClick={handleSubmit}>
                        Submit Survey
                    </button>
                ) : (
                    <button className="btn btn-primary" onClick={handleNext}>
                        Next Page &rarr;
                    </button>
                )}
            </div>
        </div>
    );
}

export default SurveyPage;
