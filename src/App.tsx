import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieRow from './components/MovieRow';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
    };

    // Check initial auth state
    checkAuth();

    // Listen for storage changes
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also check auth state periodically for same-tab changes
    const interval = setInterval(checkAuth, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/" 
            element={
              isAuthenticated ? (
                <>
                  <Header />
                  <Banner />
                  <MovieRow title="Continue Watching" fetchUrl="https://api.themoviedb.org/3/trending/all/day" />
                  <MovieRow title="Trending Now" fetchUrl="https://api.themoviedb.org/3/trending/all/week" />
                  <MovieRow title="Top Rated" fetchUrl="https://api.themoviedb.org/3/movie/top_rated" />
                  <MovieRow title="Action Movies" fetchUrl="https://api.themoviedb.org/3/discover/movie?with_genres=28" />
                  <MovieRow title="Comedy Movies" fetchUrl="https://api.themoviedb.org/3/discover/movie?with_genres=35" />
                  <MovieRow title="Horror Movies" fetchUrl="https://api.themoviedb.org/3/discover/movie?with_genres=27" />
                  <MovieRow title="Romance Movies" fetchUrl="https://api.themoviedb.org/3/discover/movie?with_genres=10749" />
                  <MovieRow title="Documentaries" fetchUrl="https://api.themoviedb.org/3/discover/movie?with_genres=99" />
                </>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
