import { useState } from "react";

function Filter({
  filterTitle,
  setFilterTitle,
  filterRating,
  setFilterRating,
  addMovie,
}) {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleAddMovie = () => {
    const { title, description, posterURL, rating } = newMovie;

    if (!title || !description || !posterURL || !rating) {
      alert("Please fill all fields and provide a rating (1-5).");
      return;
    }

    const numericRating = Number(rating);

    if (numericRating < 1 || numericRating > 5) {
      alert("Rating must be between 1 and 5.");
      return;
    }

    addMovie({ title, description, posterURL, rating: numericRating });

    setNewMovie({ title: "", description: "", posterURL: "", rating: "" });
  };

  return (
    <div style={{ marginBottom: "30px", textAlign: "center" }}>
      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ color: "#66fcf1" }}>🔍 Filter Movies</h3>
        <input
          type="text"
          placeholder="Search by title..."
          value={filterTitle}
          onChange={(e) => setFilterTitle(e.target.value)}
          style={{
            marginRight: "10px",
            padding: "8px",
            borderRadius: "5px",
            border: "none",
          }}
        />
        <input
          type="number"
          min="0"
          max="5"
          placeholder="Min rating"
          value={filterRating}
          onChange={(e) => setFilterRating(Number(e.target.value))}
          style={{
            padding: "8px",
            borderRadius: "5px",
            border: "none",
            width: "90px",
          }}
        />
      </div>

      <div>
        <h3 style={{ color: "#66fcf1" }}>➕ Add New Movie</h3>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newMovie.title}
          onChange={handleChange}
          style={{
            margin: "5px",
            padding: "8px",
            borderRadius: "5px",
            border: "none",
            width: "200px",
          }}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newMovie.description}
          onChange={handleChange}
          style={{
            margin: "5px",
            padding: "8px",
            borderRadius: "5px",
            border: "none",
            width: "200px",
          }}
        />
        <input
          type="text"
          name="posterURL"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={handleChange}
          style={{
            margin: "5px",
            padding: "8px",
            borderRadius: "5px",
            border: "none",
            width: "200px",
          }}
        />
        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          placeholder="Rating"
          value={newMovie.rating}
          onChange={handleChange}
          style={{
            margin: "5px",
            padding: "8px",
            borderRadius: "5px",
            border: "none",
            width: "80px",
          }}
        />
        <button
          onClick={handleAddMovie}
          style={{
            display: "block",
            margin: "10px auto",
            padding: "8px 20px",
            borderRadius: "5px",
            backgroundColor: "#e50914",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Movie
        </button>
      </div>
    </div>
  );
}

export default Filter;
