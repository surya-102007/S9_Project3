import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from "./Components/About.jsx"
import Home from "./Components/Home.jsx"
import Master from "./Components/Master.jsx"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Master />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App