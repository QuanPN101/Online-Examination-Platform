import React, {useState} from 'react'
import Dialog_Exam_Multiple from '../../../components/dialog/Dialog_Exam_Multiple';
import './Main_createExam_question.css'

function Main_createExam_question() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [questions, setQuestions] = useState([]);

  const handleOpenDialog = () => {
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  const handleSaveQuestion = (questionData) => {
    setQuestions([...questions, questionData]);
  };

  return (
    <div className="main_create_exam">
      <button onClick={handleOpenDialog} className='btn_taocauhoi'>Tạo câu hỏi mới</button>
      <Dialog_Exam_Multiple
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        onSave={handleSaveQuestion}
      />
      <div>
        {questions.map((q, index) => (
          <div key={index}>
            <h3>{q.questionName}</h3>
            <ul>
              {q.answers.map((answer, i) => (
                <li key={i} style={{ color: q.correctAnswerIndex === i ? 'green' : 'black' }}>
                  {answer} {q.correctAnswerIndex === i && '(Đúng)'}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Main_createExam_question