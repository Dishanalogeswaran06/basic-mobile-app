import React from 'react';

function Profile({ goToHome }) {
  return (
    <div className="container profile-container">
      <h2>My Profile</h2>
      
      <div className="education-section">
        <h3>Education</h3>
        
        <div className="education-item">
          <div className="education-header">
            <h4>Higher National Diploma in Information Technology (HNDIT)</h4>
            <span className="education-period">2023 - 2025</span>
          </div>
          <p className="institution">SLIATE - ATI, Trincomalee</p>
        </div>
        
        <div className="education-item">
          <div className="education-header">
            <h4>Advanced Level (Commerce Stream)</h4>
            <span className="education-period">2019 - 2021</span>
          </div>
          <p className="institution">Sri Shanmuga Hindu Ladies College</p>
          <p className="stream">Economics, Business Studies, Accounting</p>
        </div>
      </div>
      
      <h3>Technical Skills</h3>
      <ul className="skills-list">
        <li><span className="skill-icon">▹</span> HTML, CSS, JavaScript</li>
        <li><span className="skill-icon">▹</span> PHP & MySQL</li>
        <li><span className="skill-icon">▹</span> ReactJS & React Native</li>
      </ul>
      
      <button onClick={goToHome} className="back-button">
        ← Back to Home
      </button>
    </div>
  );
}

export default Profile;