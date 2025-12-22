import Navbar from "./assets/components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./assets/pages/buyer/HomePage";
import Footer from "./assets/components/Footer";
import Trending from "./assets/pages/Trending";
import AuthPage from "./assets/pages/AuthPage";
import ProtectedRoute from "./assets/components/ProtectedRouter";
import Login from "./assets/pages/Login";
import SignupPage from "./assets/pages/Signup";
import ProfilePage from "./assets/pages/ProfilePage";

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/latest" element={<Trending />} />
          <Route path="/trends" element={<Trending />} />
          <Route
            path="ai-recommendation"
            element={
              <ProtectedRoute>
                <Trending />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="cart"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
