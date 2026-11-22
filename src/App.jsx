import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar/NavBar.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<h1>SideTrakd -A Game Tracker App</h1>} />
          <Route path="/search" element={<h1>Search</h1>} />
       </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App;