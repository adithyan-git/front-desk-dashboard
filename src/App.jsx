import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import AddFilter from "./components/AddFilter";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/addfilter" element={<AddFilter />} />
      </Routes>
    </Router>
  );
}

export default App;
