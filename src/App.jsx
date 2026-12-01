
import React from 'react';
import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage'; 
import AboutPage from '@/pages/AboutPage'; 

import LoginPage from '@/pages/LoginPage'; 
import RegisterPage from '@/pages/RegisterPage'; 
import { Toaster } from '@/components/ui/toaster';
import GoogleTranslate from './components/GoogleTranslate';



import Blogs from '@/pages/Blogs';
import BlogsPage1 from '@/pages/BlogsPage1'; 
import BlogsPage2 from '@/pages/BlogsPage2'; 
import BlogsPage3 from '@/pages/BlogsPage3'; 
import BlogsPage4 from '@/pages/BlogsPage4'; 
import DJAngelPage from '@/pages/DJAngelPage';

import CommunityPage from './pages/CommunityPage';
import GetInTouch from './pages/GetInTouch';
import ScrollToHash from './components/ScrollToHash';
import Investor from './pages/Investor';
import usePageTracking from './usePageTracking';

import LanguageSelector from './components/LanguageSelector';

import StaticRedirect from './components/StaticRedirect';

import CookieConsent from "./components/CookieConsent";

import NoThanksPage from './pages/NoThanksPage';

import EmailPopup from "./components/EmailPopup";
import WhatsAppButton from './components/WhatsAppButton';

import WaterIntakeCalculator from './pages/WaterCalculator';
import QuizPage from './pages/QuizPage';
import SessionsPage from './pages/SessionsPage';
import PausetoPerformSessionPage from './pages/PausetoPerformSessionPage';
import FrostCartPage from './pages/FrostCartPage';

function App() {
   
  return (
    <Router>
    <PageTracker />
    <ScrollToHash />
    {/* <GoogleTranslate/>
     {/* Email popup Triggers for 20 sec */}
     <EmailPopup /> 

      <WhatsAppButton />

     {/* <CookieConsent />
     {/* <LanguageSelector /> */}
      <Layout>
      
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
         
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          

          <Route path="/order" element={<StaticRedirect to="/prebook" />} />
           <Route path="/getin" element={<GetInTouch />} />
        
          <Route path="/blogs" element={<Blogs />} />
           <Route path="/blog1" element={<BlogsPage1 />} />
           <Route path="/blog2" element={<BlogsPage2 />} />
           <Route path="/blog3" element={<BlogsPage3 />} />
           <Route path="/blog4" element={<BlogsPage4 />} />
            <Route path="/djangel" element={<DJAngelPage />} />

            <Route path="/community" element={<CommunityPage />} />
            <Route path="/invest" element={<Investor />} />
            <Route path="/privacy" element={<StaticRedirect to="/privacy" />} />
            <Route path="/terms" element={<StaticRedirect to="/terms" />} />
            <Route path="/prelaunch" element={<StaticRedirect to="/prebook" />} />
            <Route path="/reserve" element={<StaticRedirect to="/prebook" />} />
            <Route path="/questions" element={<NoThanksPage />} />
            {['/how', '/prebook', '/shipping', '/refund', '/teams', '/science', '/gallery', '/contact', '/editions/students', '/editions/seekers', '/editions/patients'].map((p) => (
              <Route key={p} path={p} element={<StaticRedirect to={p} />} />
            ))}
            <Route path="/waterintakecalculator" element={<WaterIntakeCalculator />} />
            <Route path="/sessions" element={<SessionsPage />} />
            <Route path="/sessions/pause-to-perform" element={<PausetoPerformSessionPage />} />
            {/* <Route path="/quiz" element={<QuizPage />}  /> */}
            {/* <Route path="/frostcart" element={<FrostCartPage />}  /> */}
           
          

        </Routes>
      </Layout>
      <Toaster />
    </Router>
  );
}

// ✅ Wrap your usePageTracking in a component
const PageTracker = () => {
  usePageTracking();
  return null;
};

export default App;
  