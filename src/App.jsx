
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Preloader from "./components/Preloader";
import Projects from "./pages/Projects";

function App() {
  return (
    <BrowserRouter>

    <Preloader/>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<Projects/>} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
