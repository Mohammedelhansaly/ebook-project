import "./App.css";
import Footer from "./features/footer/Footer";
import Navbar from "./features/navbar/Navbar";
import PagesRoutes from "./routes/Routes";

import HeroSection from "./sections/hero/HeroSection";

function App() {
  return (
    <>
      <div
        className="relative w-full z-20"
        style={location.pathname === "/open" ? { height: "80px" } : {height: "100vh"}}
      >
        <Navbar />
        <HeroSection />
      </div>
      <PagesRoutes />
      <Footer />
    </>
  );
}

export default App;
