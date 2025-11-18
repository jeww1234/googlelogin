import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./Page/Login";
import EmotionList from "./Page/EmotionList";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="diary" element={<EmotionList />}></Route>
      </Routes>
    </div>
  );
}

export default App;
