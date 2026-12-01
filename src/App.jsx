import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer"

import AllFurniture from "./pages/furniture/AllFurniture";
import AddFurniture from "./pages/furniture/AddFurniture";
import MyFurniture from "./pages/furniture/MyFurniture";
import FurnitureDetails from "./pages/furniture/FurnitureDetails";
import EditFurniture from "./pages/furniture/EditFurniture";
import Favorites from "./pages/Favorites";
import ExchangeRequests from "./pages/exchange/ExchangeRequests";
import Reviews from "./pages/Reviews";
import ExchangeDetails from "./pages/exchange/ExchangeDetails";


function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <div className="app-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/furniture/add" element={<ProtectedRoute><AddFurniture /></ProtectedRoute>} />
          <Route path="/furniture/my" element={<ProtectedRoute><MyFurniture /></ProtectedRoute>} />
          <Route path="/furniture/:id" element={<ProtectedRoute><FurnitureDetails /></ProtectedRoute>} />
          <Route path="/furniture/:id/edit" element={<ProtectedRoute><EditFurniture /></ProtectedRoute>} />
          <Route path="/furniture" element={<ProtectedRoute><AllFurniture /></ProtectedRoute>} />
          <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
          <Route path="/exchanges" element={<ProtectedRoute><ExchangeRequests /></ProtectedRoute>} />
          <Route path="/exchanges/:id" element={<ProtectedRoute><ExchangeDetails /></ProtectedRoute>} />
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
