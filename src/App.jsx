import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductListing from './pages/ProductListing';

/* App routes */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductListing />} />
        <Route path="/shop" element={<ProductListing />} />

        {/* Product details */}
        <Route
          path="/product/:id"
          element={
            <div className="text-center text-muted py-5">
              Product Details page goes here (built by the Details lead).
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}