import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar/NavBar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Home from "./pages/Home/Home";

function App() {
  return (
    <>
      <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<main><h1>Search</h1></main>} />
       </Routes>
      <Footer />
    </>
  )
}

export default App;