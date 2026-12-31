import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";

import { AuthProvider } from "./context/AuthContext";

import Landing from "./pages/Landing";
import LoginPage from "./pages/auth/LoginPage";
import Signup from "./pages/Signup";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import Home from "./pages/Home";
import TrackDetails from "./pages/TrackDetails";
import Profile from "./pages/Profile";
import Groups from "./pages/Groups";
import Howweworks from "./pages/Howweworks";
import Chooseyourtrack from "./pages/Chooseyourtrack";
import NotFound from "./pages/NotFound";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (hash) {
        const sectionId = decodeURIComponent(hash.slice(1));
        const section = document.getElementById(sectionId);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      } else {
        window.scrollTo({
          top: 0,
          behavior: "auto",
        });
      }
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />

      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/tracks/:id" element={<TrackDetails />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/Howweworks" element={<Howweworks />} />
          <Route path="/Chooseyourtrack" element={<Chooseyourtrack />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;