import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import BustList from "./components/BusList";
import BusSeats from "./components/BusSeats";
import UserBooking from "./components/UserBooking";
import Wrapper from "./components/Wrapper";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [userId, setUserId] = useState(localStorage.getItem("userId"));
  const [SelectedBusId, setSelectedBusId] = useState(null); // Newly added state

  const handleLogin = (token, userId) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userId);
    setToken(token);
    setUserId(userId);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setToken(null);
    setUserId(null);
    setSelectedBusId(null);
  };
  return (
    <div>
      <Wrapper token={token} handleLogout={handleLogout}>
        <Routes>
          <Route
            path="/"
            element={
              <BustList
                onSelectBus={(id) => setSelectedBusId(id)}
                token={token}
              />
            }
          />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
          <Route path="/bus/:busId" element={<BusSeats token={token} />} />
          <Route
            path="/my-bookings"
            element={<UserBooking token={token} userId={userId} />}
          />
        </Routes>
      </Wrapper>
    </div>
  );
}
export default App;
