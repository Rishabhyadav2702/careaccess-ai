
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AccessibilitySection from "./components/AccessibilitySection";
import NearbyFacilities from "./components/NearbyFacilities";
import Footer from "./components/Footer";
import Login from "./pages/Login.jsx";

function App() {
  const [page, setPage] = useState("home");

  function handleLoginClick() {
    setPage("login");
  }

  function handleHomeClick() {
    setPage("home");
  }

  if (page === "login") {
  return (
    <Login onBackHome={handleHomeClick} />
  );
}

  return (
    <div>
      <Navbar
        onLoginClick={handleLoginClick}
        onHomeClick={handleHomeClick}
      />

      <div id="home">
        <Hero />
      </div>

      <div id="accessibility">
        <AccessibilitySection />
      </div>

      <div id="facilities">
        <NearbyFacilities />
      </div>

      <Footer />
    </div>
  );
}

export default App;
