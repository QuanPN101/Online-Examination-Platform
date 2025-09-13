import { getFirestore, collection, getDocs } from 'firebase/firestore';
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

export const fetchResults = async () => {
  try {
    const resultCollection = collection(db, 'results');
    const resultSnapshot = await getDocs(resultCollection);
    const resultList = resultSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return resultList;
  } catch (error) {
    console.error("Error loading results: ", error);
    throw error;
  }

};
