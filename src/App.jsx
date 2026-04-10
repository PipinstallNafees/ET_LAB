import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductDetails from './pages/ProductDetails';
import SearchPage from './pages/searchPage';
import AllProducts from './pages/AllProducts';
import Navbar from './components/Navbar'; // Make sure the path is correct

function App() {
  return (
    <Router>
      {/* 🚨 Navbar MUST be inside Router to use useNavigate/Link */}
      <Navbar /> 

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<AllProducts />} />
          
          {/* Support both search styles */}
          <Route path="/search" element={<SearchPage />} />
          <Route path="/search/:searchKey" element={<SearchPage />} />

          {/* Details routes */}
          <Route path="/items/:id" element={<ProductDetails />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          
          <Route path="/items" element={<AllProducts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;