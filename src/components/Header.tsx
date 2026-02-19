import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

interface User {
  name: string;
  email: string;
  password: string;
}

const Header: React.FC = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header__nav">
        <div className="header__left">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix Logo"
            className="header__logo"
          />
          <nav className="header__navItems">
            <a href="#home" className="header__navItem">Home</a>
            <a href="#tv" className="header__navItem">TV Shows</a>
            <a href="#movies" className="header__navItem">Movies</a>
            <a href="#new" className="header__navItem">New & Popular</a>
            <a href="#mylist" className="header__navItem">My List</a>
          </nav>
        </div>
        <div className="header__right">
          <div className="header__search">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="header__user">
            <span className="header__userName">{currentUser?.name || 'User'}</span>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
              alt="User"
              className="header__userImg"
              onClick={handleLogout}
              title="Logout"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
