import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchQuizzes } from '../../../components/firebaseService/firebaseService'; 
import QuizAvailable from './QuizAvailable';

const CreateAvailable = () => {
  const { id } = useParams();
  const [quizData, setQuizData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const quizzes = await fetchQuizzes();
        const quiz = quizzes.find(q => q.id === id);
        setQuizData(quiz || null);
      } catch (error) {
        console.error("Error loading data: ", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        quizData ? <QuizAvailable quizData={quizData} /> : <p>No quiz data found</p>
      )}
    </div>
  );
};

export default CreateAvailable;
