import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Industries from "../pages/Industries/Industries";
import Pentakul from "../pages/Pentakul/Pentakul";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/pentakul" element={<Pentakul />} />
      </Routes>
    </BrowserRouter>
  );
}