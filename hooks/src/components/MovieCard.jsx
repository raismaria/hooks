function MovieCard({ movie }) {
  return (
    <div
      style={{
        backgroundColor: "#1f2833",
        borderRadius: "10px",
        margin: "15px",
        width: "220px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
        color: "#c5c6c7",
        transition: "transform 0.2s",
      }}
    >
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: "100%",
          height: "330px",
          objectFit: "cover",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
        }}
      />
      <div style={{ padding: "10px" }}>
        <h2 style={{ fontSize: "18px", color: "#e50914", marginBottom: "5px" }}>
          {movie.title}
        </h2>
        <p style={{ fontSize: "14px", height: "60px", overflow: "hidden" }}>
          {movie.description}
        </p>
        <p>⭐ Rating: {movie.rating}/5</p>
      </div>
    </div>
  );
}

export default MovieCard;
