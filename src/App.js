// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Homepage from "./Homepage";
import AboutUsPage from "./Routes Compoents/AboutUsPage";
import Services from "./Routes Compoents/Services";
import BlogDetails from "./Routes Compoents/BlogDetails";
import PortfolioGallery from "./Routes Compoents/PortfolioGallery";
import ScrollToTop from "./ScrollToTop";
import Footer from "./Components/Footer";
import ContactRoute from "./Routes Compoents/ContactRoute";
import ServiceCards from "./Pages/ServiceCards";

function App() {
  return (
    <Router>
       <ScrollToTop/>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/services" element={<Services/>} />
        <Route path="/work" element={<div><PortfolioGallery/></div>} />
        <Route path="/about-us" element={<AboutUsPage/>} />
        <Route path="/blog/:id" element={<div><BlogDetails/></div>} />
        <Route path="/contact-us" element={<div><ContactRoute/></div>} />
        <Route path="/service-page" element={<ServiceCards/>} />
        <Route path="/product-page" element={<ServiceCards />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
