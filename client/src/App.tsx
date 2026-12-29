import { BrowserRouter, Routes, Route } from "react-router";

import { AuthProvider } from "./context/AuthContext";

import Landing from "./pages/Landing";
import LoginPage from "./pages/auth/LoginPage";
import SignUpPage from "./pages/auth/SignUpPage";
import Home from "./pages/Home";
import Tracks from "./pages/Tracks";
import TrackDetails from "./pages/TrackDetails";
import Profile from "./pages/Profile";
import Groups from "./pages/Groups";
import Howweworks from "./pages/Howweworks";
import Chooseyourtrack from "./pages/Chooseyourtrack";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/tracks" element={<Tracks />} />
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
