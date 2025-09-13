// QuizNavigation.jsx
import React from 'react';
import './ExamBoxQuiz.css';

const ExamBoxQuiz = () => {
    return (
        <div className="navigation-container">
            <div className="question-index">
                <p>MỤC LỤC CÂU HỎI:</p>
                <div className="index-grid">
                    <button className="index-item correct">1</button>
                    <button className="index-item correct">2</button>
                    <button className="index-item wrong">3</button>
                    <button className="index-item current">4</button>
                    <button className="index-item">5</button>
                    <button className="index-item">6</button>
                    <button className="index-item">7</button>
                    <button className="index-item">8</button>
                    <button className="index-item">9</button>
                    <button className="index-item">10</button>
                    <button className="index-item">11</button>
                    <button className="index-item">12</button>
                    <button className="index-item">13</button>
                    <button className="index-item">14</button>
                    <button className="index-item">15</button>
                </div>
            </div>
           
        </div>
    );
};

export default ExamBoxQuiz;
