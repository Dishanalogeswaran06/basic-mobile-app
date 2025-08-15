import React from 'react';

function Home({ goToProfile }) {
  return (
    <div className="container">
      <img src="profile.jpg" alt="Profile" className="profile-img" />
        <h2>Dishana Logeswaran</h2>
      <h3>Software Developer</h3>
      <button onClick={goToProfile}>Go to Profile</button>
    </div>
  );
}

export default Home;
