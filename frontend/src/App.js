import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/client/Home';
import Services from './pages/client/Services';
import Contact from './pages/client/Contact';
import BookTest from './pages/client/BookTest';
import Login from './pages/client/Login';
import Results from './pages/client/Results';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
//import Appointments from './pages/admin/Appointments';
import UploadResults from './pages/admin/UploadResults';
import Footer from './components/Footer';
import Register from './pages/client/Register.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import ADServices from './pages/admin/ADServices.jsx';
import ManageUsers from './pages/admin/ManageUsers';
import ManageAppointments from './pages/admin/ManageAppointments';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book" element={
          <ProtectedRoute>
            <BookTest />
          </ProtectedRoute>
        } />
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/results" element={<Results />} />
        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
     
        <Route path="/admin/results/upload" element={<UploadResults />} />
        <Route path="/admin/adservices" element={<ADServices />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/appointments" element={<ManageAppointments />} />
      </Routes>
      <Footer />
    </Router>
  );
}
export default App;







    

  
    

