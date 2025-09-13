import React from 'react'
import ExamsBoxTime from './ExamsBoxTime/ExamsBoxTime'
import CreateExams from './ExamBoxCenter/CreateExams'
import ExamBoxQuiz from './ExamBoxQuiz/ExamBoxQuiz'
import './Exams.css'
const Exams = () => {
  return (
    <div className='wrapper'>
    <div className='header-title'>
      <h2>Trắc nghiệm tìm hiểu về FPT Software</h2>
    </div>
    <div className='box'>
        <ExamsBoxTime/>
        <CreateExams/>
        <ExamBoxQuiz/>

        
    </div>

    </div>  
  )
}

export default Exams
