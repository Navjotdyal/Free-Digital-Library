import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Explore from './pages/Explore';
import BookDetails from './pages/BookDetails';
import CategoryPage from './pages/CategoryPage';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/dashboard/Dashboard';
import UploadBook from './pages/dashboard/UploadBook';

function App() {
  return (
    <AuthProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="upload" element={<UploadBook />} />
              <Route path="books" element={<div className="text-white">My Books Coming Soon</div>} />
              <Route path="analytics" element={<div className="text-white">Analytics Coming Soon</div>} />
            </Route>
          </Routes>
        </MainLayout>
      </Router>
    </AuthProvider>
  );
}

export default App;
