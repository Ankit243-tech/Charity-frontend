import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Blogs from './components/Blogs';
import About from './components/About';
import Volunteer from './components/Volunteer';
import DonateMonthly from './components/DonateMonthly';
import SignIn from './components/SignIn';
import UPIPayment from './components/UPIPayment';
import AdminLoginPage from './components/AdminLoginPage';
import DonationChatbot from './components/DonationChatbot';
import config from './components/config';


function App() {
  console.log('API URL from config:', config.apiUrl); // Optional: Just to test if it works
  return (
    <Router>
      <div className="App">
        <DonationChatbot />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/About" element={<About />} />
          <Route path="/Volunteer" element={<Volunteer />} />
          <Route path="/Donate" element={<DonateMonthly />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/UPI" element={<UPIPayment />} />
          <Route path="/admin-login" element={<AdminLoginPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
