import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Landing from "./landing/Landing.jsx";

import RealEstateLayout from "./sites/real-estate/RealEstateLayout.jsx";
import RealEstateHome from "./sites/real-estate/pages/RealEstateHome.jsx";
import PropertyDetail from "./sites/real-estate/pages/PropertyDetail.jsx";

import SchoolLayout from "./sites/school/SchoolLayout.jsx";
import SchoolHome from "./sites/school/pages/SchoolHome.jsx";

import EcommerceLayout from "./sites/ecommerce/EcommerceLayout.jsx";
import ShopHome from "./sites/ecommerce/pages/ShopHome.jsx";
import ProductDetail from "./sites/ecommerce/pages/ProductDetail.jsx";

import BooksLayout from "./sites/books/BooksLayout.jsx";
import BooksHome from "./sites/books/pages/BooksHome.jsx";
import BookDetail from "./sites/books/pages/BookDetail.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/real-estate" element={<RealEstateLayout />}>
          <Route index element={<RealEstateHome />} />
          <Route path="property/:id" element={<PropertyDetail />} />
        </Route>

        <Route path="/school" element={<SchoolLayout />}>
          <Route index element={<SchoolHome />} />
        </Route>

        <Route path="/ecommerce" element={<EcommerceLayout />}>
          <Route index element={<ShopHome />} />
          <Route path="product/:id" element={<ProductDetail />} />
        </Route>

        <Route path="/books" element={<BooksLayout />}>
          <Route index element={<BooksHome />} />
          <Route path="book/:id" element={<BookDetail />} />
        </Route>
      </Routes>
    </>
  );
}
