import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Scene3DBackground from './components/three/Scene3DBackground';
import SynthoraBackdrop from './components/SynthoraBackdrop';
import { PageTransition3D } from './components/motion/MotionPrimitives';
import Home from './pages/Home';
import Planner from './pages/Planner';
import ProfilePage from './pages/ProfilePage';
import StorePage from './pages/StorePage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ExercisePage from './pages/ExercisePage';
import ArticlesPage from './pages/ArticlesPage';
import ToolsPage from './pages/ToolsPage';
import PricingPage from './pages/PricingPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="spatial-app-shell">
        <Scene3DBackground />
        {location.pathname !== '/' && <SynthoraBackdrop />}
        <div className="spatial-app-content">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition3D><Home /></PageTransition3D>} />
              <Route path="/planner" element={<PageTransition3D><Planner /></PageTransition3D>} />
              <Route path="/profile" element={<PageTransition3D><ProfilePage /></PageTransition3D>} />
              <Route path="/store" element={<PageTransition3D><StorePage /></PageTransition3D>} />
              <Route path="/login" element={<PageTransition3D><Login /></PageTransition3D>} />
              <Route path="/signup" element={<PageTransition3D><Signup /></PageTransition3D>} />
              <Route path="/forgot-password" element={<PageTransition3D><ForgotPassword /></PageTransition3D>} />
              <Route path="/exercises" element={<PageTransition3D><ExercisePage /></PageTransition3D>} />
              <Route path="/articles" element={<PageTransition3D><ArticlesPage /></PageTransition3D>} />
              <Route path="/tools" element={<PageTransition3D><ToolsPage /></PageTransition3D>} />
              <Route path="/pricing" element={<PageTransition3D><PricingPage /></PageTransition3D>} />
              <Route path="/admin/login" element={<PageTransition3D><AdminLogin /></PageTransition3D>} />
              <Route path="/admin/dashboard" element={<PageTransition3D><AdminDashboard /></PageTransition3D>} />
            </Routes>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
