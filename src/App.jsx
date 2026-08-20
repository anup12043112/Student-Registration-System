import HomePage from "./pages/HomePage"
import AdminDashboard from "./pages/AdminDashboard"
import { BrowserRouter, Routes, Route } from "react-router-dom"



function App() {
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<AdminDashboard />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
