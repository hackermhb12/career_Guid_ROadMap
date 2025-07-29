// Navbar.js
import React from 'react';
import './Navbar.css'; // CSS is separate just like you wanted

const Navbar1 = () => {
  const toggleMainMenu = () => {
    console.log('Toggle main menu clicked');
  };

  const openCourseResources = () => {
    console.log('Course Resources clicked');
  };

  const aboutUsClick = () => {
    console.log('About Us clicked');
  };

  const profileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <div>
      <div className="logo">My Career Guide</div>

      <nav className="navbar">
        <div className="navbar-left">
          <div className="menu-icon" onClick={toggleMainMenu}>☰</div>
          <a href="#" className="nav-link"><i className="fas fa-home">🏡</i> Home</a>

          <div className="search-container">
            <i className="fas fa-search search-icon">🔍</i>
            <input type="text" placeholder="Search..." className="search-box" />
          </div>
        </div>

        <div className="navbar-right">
          <a href="#" className="nav-link" onClick={openCourseResources}>
            <i className="fas fa-book">📖</i> Course Resources
          </a>
          <a href="#" className="nav-link" onClick={aboutUsClick}>
            <i className="fas fa-info-circle">ℹ</i> About Us
          </a>
          <div className="profile-icon" onClick={profileClick}>
            <i className="fas fa-user-circle">👤</i> Profile
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar1;
