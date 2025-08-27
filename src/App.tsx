import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ProductListPage } from './pages/ProductListPage/ProductListPage';
import { ProductUploadPage } from './pages/ProductUploadPage/ProductUploadPage';
// import {ProductListPage} from './'
export const App = () => {
  return (
    <Router>
      <div className="bg-gray-100 min-h-screen">
        <header className="bg-blue-600 text-white p-4 flex gap-4">
          <Link to="/" className="hover:underline">Listagem de Produtos</Link>
          <Link to="/upload" className="hover:underline">Upload CSV</Link>
        </header>

        <main className="p-4">
          <Routes>
            <Route path="/" element={<ProductListPage />} />
            <Route path="/upload" element={<ProductUploadPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};
