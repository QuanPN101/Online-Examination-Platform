import React, { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css"; 
import "./QuizPublic.css";
import SetupDialog from '../../users/creator/createAvailable/SetupDialog';

const QuizPublic = ({ quizData }) => {
    const [isDialogOpen, setDialogOpen] = useState(false);
    if (!quizData) {
        return <p>Loading...</p>;
    }

    const questions = quizData.questions || [];
    
    const handleOpenDialog = () => {
        setDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setDialogOpen(false);
    };
    
    const handleSetupMode = () => {
        ////
    }
    return (
        <div className="container mt-4">
            {/* Thông tin bài thi */}
            <div className="card p-4 mb-4">
                <div className="row">
                    <div className="col-md-3 h-60">
                        <img 
                            src={quizData.image} alt="Quiz Thumbnail" 
                            className="img-fluid rounded mb-3"
                            style={{ width: '150px', height: '150px' }} />
                        <div className="d-flex flex-row align-items-center">
                            <img
                                src={quizData.creatorImage}
                                alt="Creator"
                                className="img-fluid rounded-circle me-3"
                                style={{ width: '40px', height: '40px' }}
                            />
                            <h6 className="fontText">{quizData.creator}</h6>
                        </div>
                        <p className="text-muted fontText">{quizData.creationDate}</p>
                    </div>

                    <div className="col-md-9">
                        <h3>{quizData.title}</h3>
                        <div className="d-flex gap-4 mt-4">
                            <div className="d-flex flex-column">
                                <p className="fontText">Chủ đề: {quizData.subject}</p>
                                <p className="fontText">Trạng thái: {quizData.status}</p>
                                <p className="fontText">Mô tả: {quizData.description}</p>
                            </div>
                            <div className="d-flex flex-column">
                                <p className="fontText">{quizData.attempts} lượt tổ chức thi</p>
                                <p className="fontText">{quizData.participants} lượt tham gia</p>
                                <p className="fontText">{quizData.likes} lượt yêu thích</p>
                            </div>
                        </div>

                        <div className="d-flex gap-2 mt-3">
                        <button className="btn px-0 py-2 custom-btn" onClick={handleOpenDialog}>Bắt đầu</button>
                        <button className="btn px-0 py-2 custom-btn" onClick={handleSetupMode}>Chế độ thi</button>
                        <button className="btn px-0 py-2 custom-btn">Lưu</button>
                        <button className="btn px-0 py-2 custom-btn">Chia sẻ</button>
                    </div>

                    </div>
                    
                </div>
            </div>

            {/* Danh sách câu hỏi */}
            <div className="card p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3>{questions.length} câu hỏi</h3>
                    <div className="d-flex gap-2">
                        <button className="btn btn-outline-secondary">Xem trước</button>
                        <button className="btn btn-outline-secondary">Hiển thị đáp án</button>
                    </div>
                </div>

                {questions.map((question, index) => (
                    <div key={question.id} className="mb-4">
                        <p><strong>Câu hỏi {index + 1}:</strong></p>
                        <p>{question.questionText}</p>
                        <div className="row">
                            {question.answerOptions.map((option, idx) => (
                                <div key={idx} className="col-md-6">
                                    <div className={`p-3 rounded ${option.isCorrect ? "bg-primary text-white" : "bg-light"}`}>
                                        {option.answerText}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <SetupDialog isOpen={isDialogOpen} onClose={handleCloseDialog} />
        </div>
    );
};

export default QuizPublic;
