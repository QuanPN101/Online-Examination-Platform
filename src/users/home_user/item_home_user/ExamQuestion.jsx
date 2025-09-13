import React, { useState, useEffect } from 'react';
import FormExam from '../../../components/form/FormExam';
import { fetchQuizzes } from '../../../components/firebaseService/firebaseService'; 
import './ExamQuestion.css';

function formatLargeNumber(number) {
  if (number >= 1000000000) {
    return (number / 1000000000).toFixed(1).replace('.0', '') + 'B';
  } else if (number >= 1000000) {
    return (number / 1000000).toFixed(1).replace('.0', '') + 'M';
  } else if (number >= 1000) {
    return (number / 1000).toFixed(1).replace('.0', '') + 'K';
  } else {
    return number.toString();
  }
}

const ExamQuestion = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadExams = async () => {
      try {
        const quizzes = await fetchQuizzes();
        setExams(quizzes);
      } catch (error) {
        console.error("Error loading exams: ", error);
      } finally {
        setLoading(false);
      }
    };

    loadExams();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="main_content_m">
      <div className='list_new'>
        <p className='text'>Mới nhất</p>
        <div className='new'>
          {exams.map((exam, index) => (
            <FormExam
              key={index}
              imgSrc={exam.image}
              examName={exam.title}
              userName={exam.creator}
              createTime={exam.creationDate}
              visits={formatLargeNumber(exam.attempts)}
              likes={formatLargeNumber(exam.likes)}
              examId={exam.id}
            />
          ))}
        </div>
      </div>
      <div className='list_new'>
        <p className='text'>Được đánh giá cao</p>
        <div className='new'>
          {exams.map((exam, index) => (
            <FormExam
              key={index}
              imgSrc={exam.image}
              examName={exam.title}
              userName={exam.creator}
              createTime={exam.creationDate}
              visits={formatLargeNumber(exam.attempts)}
              likes={formatLargeNumber(exam.likes)}
              examId={exam.id}
            />
          ))}
        </div>
      </div>
      <div className='list_new'>
        <p className='text'>Phổ biến</p>
        <div className='new'>
          {exams.map((exam, index) => (
            <FormExam
              key={index}
              imgSrc={exam.image}
              examName={exam.title}
              userName={exam.creator}
              createTime={exam.creationDate}
              visits={formatLargeNumber(exam.attempts)}
              likes={formatLargeNumber(exam.likes)}
              examId={exam.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExamQuestion;
