import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import TemplateSelect from "./pages/TemplateSelect";
import CreateResume from "./pages/CreateResume";
import Dashboard from "./pages/Dashboard";
import Preview from "./pages/Preview";

import Login from "./components/auth/Login.jsx";
import Signup from "./components/auth/Signup.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<TemplateSelect />} />
        <Route path="/create" element={<CreateResume />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/preview/:id" element={<Preview />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
