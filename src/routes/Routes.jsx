import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home/Home";
import AboutUs from "../pages/AboutUs/AboutUs";
import Book from "../pages/Book/Book";
import OpenBook from "../pages/Book/OpenBook";

const PagesRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/books" element={<Book />} />
        <Route path="/book/:id" element={<OpenBook />} />
      </Routes>
    </div>
  );
};

export default PagesRoutes;
