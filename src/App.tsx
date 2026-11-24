import "./App.css";
import { DesignSystem } from "./pages/DesignSystem";
import { Home } from "./pages/Home";
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/design-system" element={<DesignSystem />} />
    </Routes>
  );
}

export default App;
