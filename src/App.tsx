import { Route, BrowserRouter as Router, Routes, } from "react-router-dom";
import { Home } from "./pages/Home"
import { PageNotFound } from "./pages/PageNotFound";
import { MoviesShows } from "./pages/Movies&Shows";
import { MovieDetails } from "./pages/MovieDetails";
import { ShowDetails } from "./pages/ShowDetails";
import { Support } from "./pages/Support";
import { Subscriptions } from "./pages/Subscriptions";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/movies-and-Shows" element={<MoviesShows/>}></Route>
        <Route path="/movies-and-Shows/movie/:id" element={<MovieDetails/>}></Route>
        <Route path="/movies-and-Shows/show/:id" element={<ShowDetails/>}></Route>
        <Route path="/support" element={<Support/>}></Route>
        <Route path="/subscriptions" element={<Subscriptions/>}></Route>
        <Route path="*" element={<PageNotFound/>}></Route>
      </Routes>
    </Router>
  );
};

export default App;