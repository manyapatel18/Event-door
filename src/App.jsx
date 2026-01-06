import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Auth from "./components/Auth";

function App() {
  return (
    <div className="app-layout">
      <Navbar />

      {/* Page Content */}
      <main className="app-content">
        <Routes>
          <Route path="/" element={<div style={{ textAlign: 'center', marginTop: '50px' }}><h1>Welcome to EventDoor</h1><p>Your event, your way.</p></div>} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
