import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { About } from "./pages/About";
import { History } from "./pages/History";

import { Catalog } from "./pages/Catalog";
import { Systems } from "./pages/Systems";
import { Resources } from "./pages/Resources";
import { Suppliers } from "./pages/Suppliers";
import { Warranty } from "./pages/Warranty";
import { ProductDetail } from "./pages/ProductDetail";
import { Contact } from "./pages/Contact";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Navbar is global */}
      <Navbar />

      {/* Route content */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/history" element={<History />} />
        <Route path="/systems" element={<Systems />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/warranty" element={<Warranty />} />

        <Route path="/catalog" element={<Catalog />} />
        <Route path="/catalog/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>

      {/* Footer is global */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
