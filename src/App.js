import React, { useState } from 'react';
import './App.css';
import Home from './Home';
import Profile from './Profile';

function App() {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="App">
      {showProfile ? (
        <Profile goToHome={() => setShowProfile(false)} />
      ) : (
        <Home goToProfile={() => setShowProfile(true)} />
      )}
    </div>
  );
}

export default App;
