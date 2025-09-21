import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
    >
      {movies.length > 0 ? (
        movies.map((movie, index) => <MovieCard key={index} movie={movie} />)
      ) : (
        <p style={{ color: "#c5c6c7" }}>No movies match your filter.</p>
      )}
    </div>
  );
}

export default MovieList;
