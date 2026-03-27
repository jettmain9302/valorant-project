// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { Container } from '@mui/material';
import Navbar from './Navbar';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ValorantPage from './ValorantPage';
import Practice from './Practice';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Container>
        <Routes>
          <Route path="/" element={<Navigate to="/valorant" replace />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/valorant" element={<ValorantPage />} />
          <Route path="/practice" element={<Practice />} />
        </Routes>
      </Container>
    </Router>
  );
};

export default App;
