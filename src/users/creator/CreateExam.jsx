import React, { useState } from 'react'
import './CreateExam.css'
import Main_createExamBasic from './main_createExam/Main_createExamBasic';
import Main_createExam_question from './main_createExam/Main_createExam_question';
import Main_createExam_config from './main_createExam/Main_createExam_config';


function CreateExam() {
  const [activeSection, setActiveSection] = useState(1);

  const handleNext = () => {
    if (activeSection < 3) {
      setActiveSection(activeSection + 1);
    }
  };

  const handleBack = () => {
    if (activeSection > 1) {
      setActiveSection(activeSection - 1);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 1:
        return <Main_createExamBasic />;
      case 2:
        return <Main_createExam_config />;
      case 3:
        return <Main_createExam_question />;
      default:
        return <Main_createExamBasic />;
    }
  };

  return (
    <div className="container_CreateExam">
        <div className="list_item_setting">
          <p>Cơ bản</p>
          <p>Cấu hình</p>
          <p>Câu hỏi</p>
        </div>
        <div>
          <div className="main_create_exam">
          {renderContent()}
          </div>
          <div className="button-group">
          <button onClick={handleBack} disabled={activeSection === 1} className='btn_prev'>
            Trở lại
          </button>
          <button onClick={handleNext} disabled={activeSection === 3} className='btn_next'>
            Tiếp
          </button>
        </div>
        </div>
    </div>
  )
}

export default CreateExam
