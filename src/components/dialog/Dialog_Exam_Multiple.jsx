// import React, { useState } from 'react';
// import './Dialog_Exam_Multiple.css';

// function Dialog_Exam_Multiple({ isOpen, onClose, onSave }) {
//     const [questionName, setQuestionName] = useState('');
//     const [answers, setAnswers] = useState(['', '', '', '']);
//     const [correctAnswerIndex, setCorrectAnswerIndex] = useState(null);
  
//     const handleAnswerChange = (index, value) => {
//       const newAnswers = [...answers];
//       newAnswers[index] = value;
//       setAnswers(newAnswers);
//     };
  
//     const handleSave = () => {
//       const questionData = {
//         questionName,
//         answers,
//         correctAnswerIndex,
//       };
//       onSave(questionData);
//       onClose();
//     };
  
//     if (!isOpen) return null;
  
//     return (
//       <div className="dialog-overlay">
//         <div className="dialog">
//           <h2>Tạo Câu Hỏi</h2>
//           <label className='label_1'>
//             Tên câu hỏi:
//             <input
//               type="text"
//               value={questionName}
//               onChange={(e) => setQuestionName(e.target.value)}
//               className='input_dapan'
//             />
//           </label>
//           <div className="answers">
//             {answers.map((answer, index) => (
//               <label key={index} className="answer-option">
//                 Đáp án {index + 1}:
//                 <input
//                   type="text"
//                   value={answer}
//                   onChange={(e) => handleAnswerChange(index, e.target.value)}
//                   className='input_dapan'
//                 />
//                 <input
//                   type="radio"
//                   name="correctAnswer"
//                   checked={correctAnswerIndex === index}
//                   onChange={() => setCorrectAnswerIndex(index)}
//                 />
//                 Đúng
//               </label>
//             ))}
//           </div>
//           <div className="dialog-buttons">
//             <button onClick={onClose} className='btn_huy'>Hủy</button>
//             <button onClick={handleSave} disabled={correctAnswerIndex === null} className='btn_luu'>Lưu</button>
//           </div>
//         </div>
//       </div>
//     );
// }

// export default Dialog_Exam_Multiple;
import React, { useState, useEffect } from 'react';
import './Dialog_Exam_Multiple.css';

function Dialog_Exam_Multiple({ isOpen, onClose, onSave }) {
  const [questionName, setQuestionName] = useState('');
  const [answers, setAnswers] = useState(['', '', '', '']);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(null);

  useEffect(() => {
    if (isOpen) {
      // Reset các giá trị khi dialog mở
      setQuestionName('');
      setAnswers(['', '', '', '']);
      setCorrectAnswerIndex(null);
    }
  }, [isOpen]);

  const handleSave = () => {
    const questionData = {
      questionName,
      answers,
      correctAnswerIndex,
    };
    onSave(questionData);
    onClose(); // Đóng dialog sau khi lưu
  };

  return (
    isOpen && (
      <div className="dialog-overlay">
        <div className="dialog">
          <h2>Tạo câu hỏi mới</h2>
          <textarea 
            type="text"
            value={questionName}
            onChange={(e) => setQuestionName(e.target.value)}
            placeholder="Nhập tên câu hỏi"
            className='input_cauhoi'
          />
          {answers.map((answer, index) => (
            <div key={index}>
              <input
                type="text"
                value={answer}
                className='input_dapan'
                onChange={(e) => {
                  const newAnswers = [...answers];
                  newAnswers[index] = e.target.value;
                  setAnswers(newAnswers);
                }}
                placeholder={`Đáp án ${index + 1}`}
              />
              <input
                type="radio"
                checked={correctAnswerIndex === index}
                onChange={() => setCorrectAnswerIndex(index)}
              />
              Đúng
            </div>
          ))}
          <div className="button-group">
            <button onClick={onClose} className='btn_huy'>Hủy</button>
            <button onClick={handleSave} className='btn_luu'>Lưu</button>
          </div>
        </div>
      </div>
    )
  );
}

export default Dialog_Exam_Multiple;

