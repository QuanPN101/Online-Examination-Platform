import React, { useState } from 'react';
import './CreateExams.css';

const CreateExams = () => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);


    
  };

  

  return (
    <div className='box-center'>
    <div className="quiz-container">
      <div className="question">
        <h3>Câu hỏi 4 :</h3>
        <p>Địa chỉ hiện tại của BTEC FPT Đà Nẵng ở đâu?</p>
        <form>
          <div className="options">
            <label className={`option ${selectedOption === '68 Võ Văn Tần' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="address"
                value="68 Võ Văn Tần"
                checked={selectedOption === '68 Võ Văn Tần'}
                onChange={handleOptionChange}
              />
              68 Võ Văn Tần
            </label>
            <label className={`option ${selectedOption === '66 Võ Văn Tần' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="address"
                value="66 Võ Văn Tần"
                checked={selectedOption === '66 Võ Văn Tần'}
                onChange={handleOptionChange}
              />
              66 Võ Văn Tần
            </label>
            <label className={`option ${selectedOption === '86 Võ Văn Tần' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="address"
                value="86 Võ Văn Tần"
                checked={selectedOption === '86 Võ Văn Tần'}
                onChange={handleOptionChange}
              />
              86 Võ Văn Tần
            </label>
            <label className={`option ${selectedOption === '64 Võ Văn Tần' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="address"
                value="64 Võ Văn Tần"
                checked={selectedOption === '64 Võ Văn Tần'}
                onChange={handleOptionChange}
              />
              64 Võ Văn Tần
            </label>
          </div>
          <div className="navigation-buttons">
            <button type="button" className="prev-btn">Trước</button>
            <button type="button" className="next-btn">Sau</button>
          </div>
        </form>
      </div>
    </div>
   </div>
  );
};

export default CreateExams;
