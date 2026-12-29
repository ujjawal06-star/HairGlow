import "./App.css";
import Index from "./pages/Index";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import ScrollToTop from "./components/ScrollToTop";

function SmoothRoutes() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-smooth-enter">
      <Routes location={location}>
        <Route path="/" element={<Index />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Index />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SmoothRoutes />
    </BrowserRouter>
  );
}

export default App;
