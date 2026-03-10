import Navbar from "./Components/Navbar";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import ParentDashboard from "./pages/ParentDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import Footer from "./Components/Footer";

import { 
   BrowserRouter,
   Routes, 
   Route } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        <Route path="/parentdash" element={<ParentDashboard />} />
        <Route path="/studentdash" element={<StudentDashboard />} />
        <Route path="/teacherdash" element={<TeacherDashboard />} />
      </Routes>
       
       <Footer/>
    </BrowserRouter>
  );
};

export default App;
