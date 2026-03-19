// import "./App.css";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
// import Hero from "./components/Hero";
// import LifeCycleA from "./components/LifeCycleA";
import NavBar from "./components/Navbar";
// import ErrorBoundary from "./components/ErrorBoundary";
import AddBlog from "./pages/AddBlog";
import Home from "./pages/Home";
import About from "./pages/About";
import ViewBlog from "./pages/ViewBlog";
import EditBlog from "./pages/EditBlog";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AddBlog" element={<AddBlog />} />
        <Route path="/About" element={<About />} />
        <Route path="/blogs/:id" element={<ViewBlog />} />
        <Route path="/edit/:id" element={<EditBlog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* <LifeCycleA /> */}
      {/* <ErrorBoundary>
        <Hero heroName="Super Man" />
      </ErrorBoundary>
      <ErrorBoundary>
        <Hero heroName="Bat Man" />
      </ErrorBoundary>
      <ErrorBoundary>
        <Hero heroName="Joker" />
      </ErrorBoundary> */}

      <Footer />
    </>
  );
}

export default App;
