import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import FloatingCreateButton from './components/FloatingCreateButton';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ArticleList from './pages/ArticleList';
import CreateArticle from './pages/CreateArticle';
import './App.css';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <div className="app">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/articles" element={<ArticleList />} />
              <Route
                path="/create-article"
                element={
                  <PrivateRoute>
                    <CreateArticle />
                  </PrivateRoute>
                }
              />
            </Routes>
            <FloatingCreateButton />
          </div>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
