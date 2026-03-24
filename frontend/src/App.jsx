import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import UserNavbar from "./components/UserNavbar";
import MainPage from "./pages/MainPage";
import UpdateMovie from "./pages/UpdateMovie";
import UserMainPage from "./pages/UserMainPage";
import ProtectedRoute from "./components/ProtectedRoute";
import UserTicketBooking from "./pages/UserTicketBooking";
import UserBookings from "./pages/UserBookings"; // Add this import

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login Pages */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        {/* Admin routes with Admin Navbar */}
        <Route element={<Navbar />}>
          {/* Admin only routes */}
          <Route
            path="/home"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <MainPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/update/:id"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <UpdateMovie />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* User routes with User Navbar */}
        <Route element={<UserNavbar />}>
          {/* User routes */}
          <Route
            path="/userhome"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserMainPage />
              </ProtectedRoute>
            }
          />
          {/* Ticket Booking Route */}
          <Route
            path="/book-ticket"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserTicketBooking />
              </ProtectedRoute>
            }
          />
          {/* User Bookings Route - Add this */}
          <Route
            path="/userbookings"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <UserBookings />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
