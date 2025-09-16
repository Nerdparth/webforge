import "./index.css"
import { Routes, Route } from "react-router";
import Dashboard from "../pages/Dashboard";
import CreateWebsite from "../pages/CreateWebsite";
import MyWebsites from "../pages/MyWebsites";
import Canvas from "../pages/Canvas";
import Sidebar from "../components/Sidebar";

function App() {
  
  return (
    <>
    <Sidebar />
    <div style={{marginLeft:70}}>
    <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/create" element={<CreateWebsite />} />
    <Route path="/my-websites" element={<MyWebsites />} />
    <Route path="/canvas/:id" element={<Canvas />} />
    </Routes>
    </div>
    </>
  )
}

export default App
