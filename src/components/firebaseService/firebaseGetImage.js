import { initializeApp } from 'firebase/app';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';

// Cấu hình Firebase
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

const storage = getStorage(app);

const getImageUrl = async (path) => {
    const fileRef = ref(storage, path);
    try {
        const url = await getDownloadURL(fileRef);
        return url;
    } catch (error) {
        console.error('Error getting file URL:', error);
       throw error;
    }
};

export { getImageUrl };
