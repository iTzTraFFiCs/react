import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Basis from './views/basis';
import Home from './views/home';
import BouncingBall from './views/bouncingBall';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/basis" element={<Basis />} />
        <Route path="/ball" element={<BouncingBall />}/>
      </Routes>
    </Router>
  );
}

export default App;
