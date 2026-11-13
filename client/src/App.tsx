
import { BrowserRouter, Routes, Route } from "react-router";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Tracks from "./pages/Tracks";
import TrackDetails from "./pages/TrackDetails";
import Profile from "./pages/Profile";
import Groups from "./pages/Groups";
import Howweworks from "./pages/Howweworks";
import Chooseyourtrack from "./pages/Chooseyourtrack";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/tracks" element={<Tracks />} />
        <Route path="/tracks/:id" element={<TrackDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/Howweworks" element={<Howweworks />} />
        <Route path="/Chooseyourtrack" element={<Chooseyourtrack />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
