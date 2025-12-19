import { useEffect } from "react"; 
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Vocabulary from "./pages/Vocabulary";
import Reading from "./pages/Reading";
import Progress from "./pages/Progress";
import Notes from "./pages/Notes";
import "./App.css";

function App() {
  useEffect(() => {
    document.title = "Eolingo"; 
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vocabulary" element={<Vocabulary />} />
          <Route path="/reading" element={<Reading />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/notes" element={<Notes />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;