import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar/NavBar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Home from "./pages/Home/Home";
import Search from "./pages/Search/Search";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <>
      <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
       </Routes>
      <Footer />
    </>
  )
}

export default App;