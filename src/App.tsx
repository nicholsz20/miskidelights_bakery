import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "./components/LanguageContext";
import Layout from "./components/Layout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Menu from "./pages/Menu";
import './styles/App.css'





const App = () => {
  return (
    <LanguageProvider>
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="contact" element={<Contact />} />
            <Route path="about" element={<About />} />
            <Route path="menu" element={<Menu />} />
            <Route path="*" element={<Navigate to="/menu" />} />
          </Route>
        </Routes>
    </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
