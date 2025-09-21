import { useState } from "react";
import Filter from "./components/Filter";
import MovieList from "./components/MovieList";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Parasite",
      description: "A dark social satire about class struggle.",
      posterURL:
        "https://m.media-amazon.com/images/I/71c05lTE03L._AC_SY679_.jpg",
      rating: 5,
    },
    {
      title: "The Matrix",
      description: "A hacker discovers the reality is a simulation.",
      posterURL: "https://m.media-amazon.com/images/I/51EG732BV3L.jpg",
      rating: 5,
    },
    {
      title: "Avengers: Endgame",
      description: "Superheroes unite to save the universe.",
      posterURL:
        "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg",
      rating: 4,
    },
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  const addMovie = (newMovie) => {
    setMovies((prev) => [...prev, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRating
  );

  return (
    <div
      style={{
        backgroundColor: "#0b0c10",
        color: "#fff",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#e50914" }}>🎬 My Movie App</h1>
      <Filter
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRating={filterRating}
        setFilterRating={setFilterRating}
        addMovie={addMovie}
      />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
