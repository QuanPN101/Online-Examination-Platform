import './App.css';
import CreateExam from './users/creator/CreateExam';
import HomeUser from './users/home_user/HomeUser';
import UserProfile from './users/home_user/item_home_user/UserProfile';
import BodyExams from './users/Participant/examResults/bodyExams/BodyExams';
import PageExamResults from './users/Participant/pageExamResults/PageExamResults';
import { Route, Routes,} from 'react-router-dom';
import PriceDetail from './guest/price/PriceDetail';
import Page_TrangChu from './guest/pageHome/Page_TrangChu';
import Contact from './guest/contact/Contact';
import Join from './guest/join/Join';
import ValidateFormSignIn from './guest/ValidateSignIn/ValidateFormSignIn';
import ValidateForm from './guest/ValidateForm/ValidateForm';
import ExamQuestion from './users/home_user/item_home_user/ExamQuestion';
import CreateAvailable from './users/creator/createAvailable/CreateAvailable';
import ExamPublic from './users/home_user/item_home_user/ExamPublic';
import ParticipateQuiz from './users/Participant/ParticipateQuiz';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/banggia' element={<PriceDetail/>}/>
        <Route path="/" element={<Page_TrangChu/>}/>
        <Route path='/lienhe' element={<Contact/>}/>
        <Route path='/nhapma' element={<Join/>}/>
        <Route path='/dangnhap' element={<ValidateFormSignIn/>}/>
        <Route path='/dangky' element={<ValidateForm/>}/>
    
        <Route path='trangchu-user' element={<HomeUser/>}>
          <Route path='kham-pha-de-thi' element={<ExamQuestion/>}/>
          <Route path='user-profile' element={<UserProfile/>}/>
          <Route path='tao-de-thi' element={<CreateExam/>}/>
          <Route path='de-thi/:id' element={<CreateAvailable/>}/>
          <Route path='ket-qua-bai-thi' element={<PageExamResults/>}/>
          <Route path='de-thi-cong-khai' element={<ExamPublic/>}/>
          <Route path='de-thi-cong-khai/:id' element={<ParticipateQuiz/>}/>
          <Route path='de-thi/:id' element={<CreateAvailable/>}/>
        </Route> 

      </Routes>
    </div>
  );
}

export default App;
