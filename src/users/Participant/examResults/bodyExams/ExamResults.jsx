import React, { useState, useEffect } from 'react';
import { fetchResults } from '../../../../components/firebaseService/firebaseResult';
import BodyExams from './BodyExams';

const ExamResult = () => {
  const [resultData, setResultData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const results = await fetchResults();
        console.log("Fetched results:", results); // Add this line
        setResultData(results || []);
      } catch (error) {
        console.error("Error loading results: ", error);
        setResultData([]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);
  

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        resultData.length > 0 ? <BodyExams resultData={resultData} /> : <p></p>
      )}
    </div>
  );
};

export default ExamResult;
