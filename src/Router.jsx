import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductDetails from './pages/ProductDetails';
import SearchPage from './pages/searchPage';
import AllProducts from './pages/AllProducts'; // Ensure this is imported

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page showing all products */}
        <Route path="/" element={<AllProducts />} />

        {/* Search Page */}
        <Route path="/search" element={<SearchPage />} />

        {/* Both of these point to ProductDetails. 
          This prevents the "No routes matched" error if some of your 
          links use '/product/' and others use '/items/'.
        */}
        <Route path="/items/:id" element={<ProductDetails />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        
        {/* Optional: if you want the list view at /items as well */}
        <Route path="/items" element={<AllProducts />} />
      </Routes>
    </Router>
  );
}

export default App;