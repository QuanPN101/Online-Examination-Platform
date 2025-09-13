import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDRTMmCqe_qgOF9pzmphl51XSGGPeY8xe4",
  authDomain: "fir-6c038.firebaseapp.com",
  projectId: "fir-6c038",
  storageBucket: "fir-6c038.appspot.com",
  messagingSenderId: "843291777142",
  appId: "1:843291777142:web:39f767bb99b10e41a2a757",
  measurementId: "G-P4N02GG14L"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export const fetchQuizzes = async () => {
  try {
    const quizCollection = collection(db, 'quizzes');
    const quizSnapshot = await getDocs(quizCollection);
    const quizList = await Promise.all(quizSnapshot.docs.map(async (doc) => {
      const quiz = { id: doc.id, ...doc.data() };

      if (quiz.image) {
        try {
          const quizImageRef = ref(storage, quiz.image);
          quiz.image = await getDownloadURL(quizImageRef);
        } catch (error) {
          console.error("Error fetching quiz image: ", error);
        }
      }

      if (quiz.creatorImage) {
        try {
          const creatorImageRef = ref(storage, quiz.creatorImage);
          quiz.creatorImage = await getDownloadURL(creatorImageRef);
        } catch (error) {
          console.error("Error fetching creator image: ", error);
        }
      }

      if (quiz.creationDate && quiz.creationDate.seconds) {
        const date = new Date(quiz.creationDate.seconds * 1000);
        quiz.creationDate = date.toLocaleString();
      }

      // Fetch questions
      const questionsCollection = collection(db, `quizzes/${doc.id}/questions`);
      const questionsSnapshot = await getDocs(questionsCollection);
      quiz.questions = questionsSnapshot.docs.map(q => ({ id: q.id, ...q.data() }));

      return quiz;
    }));

    return quizList;
  } catch (error) {
    console.error("Error fetching quizzes: ", error);
    throw error;
  }
};
