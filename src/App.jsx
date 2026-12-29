import "./App.css";
import { useLocation } from "react-router-dom";

import Footer from "./features/footer/Footer";
import Navbar from "./features/navbar/Navbar";
import PagesRoutes from "./routes/Routes";
import HeroSection from "./sections/hero/HeroSection";

function App() {
  const location = useLocation();

  const isBookDetails = location.pathname.startsWith("/book/");

  return (
    <>
      <div
        className={`relative w-full z-20 ${
          isBookDetails ? "h-20" : "h-screen"
        }`}
      >
        <Navbar />

        {!isBookDetails && <HeroSection />}
      </div>

      <PagesRoutes />
      <Footer />
    </>
  );
}

export default App;