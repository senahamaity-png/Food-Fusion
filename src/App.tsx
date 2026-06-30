import { Routes, Route } from "react-router-dom";
import Nav from "./Components/Nav";
import Footer from "./Components/Footer";
import BackToTop from "./Components/BackToTop";
import Home from "./Pages/Home";
import Details from "./Pages/Details";
import Favorites from "./Pages/Favourites";
import NotFound from "./Pages/NotFound";

function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <BackToTop />
      <Footer />
    </>
  );
}

export default App;