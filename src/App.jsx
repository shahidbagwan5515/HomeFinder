import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";
import Header from "./Pages/Header";
import Sidbar from "./Pages/Sidbar";
import PeropertiesCard from "./Pages/PropertiesCard";
import Footer from "./Pages/Footer";
import DetailsPro from "./Pages/DetailsPro";
import Agent from "./Pages/Agent";
import ProfileUser from "./Pages/ProfileUser";
import UploadProperty from "./Pages/UploadProperty";
import ChatAgent from "./Pages/ChatAgent";
import ScrollToTop from "./Pages/ScrollToTop";

function AppContent() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Login aur Signup page par Header/Sidebar hide honge
  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/signup" ||
    location.pathname === "/login" ||
    location.pathname === "/ChatAgent";

  return (
    <>
      <ScrollToTop />
      {!hideLayout && (
        <>
          <Header setIsOpen={setIsOpen} />
          <Sidbar isOpen={isOpen} setIsOpen={setIsOpen} />
        </>
      )}

      <div className={`content ${!hideLayout && isOpen ? "shrink" : ""}`}>
        <Routes>
          <Route path="/" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/ProfileUser" element={<ProfileUser />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Agent" element={<Agent />} />
          <Route path="/PeropertiesCard" element={<PeropertiesCard />} />
          <Route path="/DetailsPro/:id" element={<DetailsPro />} />
          <Route path="/UploadProperty" element={<UploadProperty />} />
          <Route path="/ChatAgent" element={<ChatAgent />} />
        </Routes>
        {!hideLayout && <Footer />}
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
