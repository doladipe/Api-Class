import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Coin from "./pages/Coin";
import ReactHooks from "./pages/Reacthooks";
import CoinProvider from "./context/CoinContext";

function App() {
  return (
    <CoinProvider>
      <div className="bg-black text-white">
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/coin/:coinId" element={<Coin />} />
            <Route path="/hooks" element={<ReactHooks />} />
          </Routes>
        </Router>
      </div>
    </CoinProvider>
  );
}

export default App;
