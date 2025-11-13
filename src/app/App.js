import "./App.css"

import { Routes, Route } from "react-router-dom";

import Navbar from "../components/navbar/navbar";
import About from "../views/about/about";
import Portfolio from "../views/portfolio/portfolio";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
      <Route path="/" element={<About />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/skills" element={<About />}/>
        <Route path="/portfolio" element={<Portfolio />}/>
        <Route path="/contact" element={<About />}/>
      </Routes>
    </>
  );
}

export default App;
