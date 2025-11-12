import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage.jsx';
import Header from './components/Header.jsx';
import Login from './components/Login.jsx';
import Registration from './components/Registration.jsx';
import Footer from './components/Footer.jsx';
import PetManagement from './components/petManagement.jsx';
import Services from './components/Services.jsx';
import Appointment from './components/Appointment.jsx';
import Profile from './components/Profile.jsx';
import AppointmentForm from './components/AppointmentForm.jsx';
import { UserProvider } from './context/UserContext';
import { useEffect } from 'react';
import fireBase from './components/Firebase/firebase.js';
import AppointmentManagement from './components/AppointmentManagement.jsx';
import AppointmentView from './components/AppointmentView.jsx';
import Prescription from './components/Prescription.jsx';
import PetProfile from './components/petProfile.jsx';
import PrescriptionRequest from './components/PrescriptionRequest.jsx';
import Emergency from './components/Emergency.jsx';
// import AboutUs from './components/AboutUs.jsx';
import SendEmail from './components/SendEmail.jsx';
import VerifyOTP from './components/VerifyOTP.jsx';
import ResetPassword from './components/ChangePassword.jsx';
import AboutUs from './components/AboutUs.jsx';
//require('dotenv').config();




function App() {

  return (
    <UserProvider>
   <BrowserRouter>
   <Header/>
   {fireBase}
   <Routes>
      <Route path='/' element = {<LandingPage/>}/>
      <Route path ='/Account' element = {<Profile/>}/>
      <Route path ='/registration' element = {<Registration/>}/>
      <Route path ='/login' element = {<Login/>}/>
      <Route path ='/pet' element = {<PetManagement/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/book-online' element={<Appointment/>}/>
      <Route path='/petprofile/:pet_id' element={<PetProfile/>}/>
      <Route path='/appointment-management' element={<AppointmentManagement/>}/>
      <Route path ='/appointment-view' element={<AppointmentView/>}/>
      <Route path ='/prescription' element={<Prescription/>}/>
      <Route path ='/prescription-request' element={<PrescriptionRequest/>}/>
      <Route path ='/emergency' element={<Emergency/>}/>
      <Route path = '/about' element = {<AboutUs/>}/>
      <Route path = '/forgot-password' element = {<SendEmail/>}/>
      <Route path = '/verify-otp' element = {<VerifyOTP/>}/>
      <Route path = '/reset-password' element = {<ResetPassword/>}/>
   </Routes>
    <Footer/>
   </BrowserRouter>
   </UserProvider>
  );
}

export default App;
