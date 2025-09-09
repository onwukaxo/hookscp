import { useState } from "react";
import "./App.css";
import movies from "./data/movies";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  // ✅ State for storing all movies (initially from movies.js)
  const [allMovies, setAllMovies] = useState(movies);

  // ✅ States for search filtering
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");

  // ✅ State for adding a new movie (controlled form)
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  // ✅ Handles adding new movies to the list
  const handleAddNewMovie = (e) => {
    e.preventDefault();
    // ⚠️ Problem: no unique `id` is assigned to new movies (important for mapping)
    setAllMovies([...allMovies, newMovie]);

    // ✅ Reset form fields after submission
    setNewMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Header Section with search + add movie form */}
      <header className="bg-white shadow-md p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-6 sticky top-0 z-10">

        {/* ✅ Search Section */}
        <div className="flex flex-wrap gap-4 items-center">
          <h1 className="text-2xl font-bold text-red-600">MOVIE-TIME</h1>
          
          {/* Title & Rating Search Inputs */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Title Search */}
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <label className="font-medium">Title:</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)} // updates search title
                placeholder="Search by title..."
                className="border rounded-md px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Rating Search */}
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <label className="font-medium">Rating:</label>
              <input
                type="number"
                min="0"
                max="5"
                value={rating}
                onChange={(e) => setRating(e.target.value)} // updates search rating
                placeholder="0–9"
                className="border rounded-md px-3 py-2 w-20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* ✅ Add Movie Form */}
        <form
          onSubmit={handleAddNewMovie}
          className="flex flex-wrap gap-3 items-center"
        >
          {/* Title input */}
          <input
            type="text"
            value={newMovie.title}
            onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
            placeholder="Title"
            className="border rounded-md px-3 py-2 w-28 md:w-40 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Description input */}
          <input
            type="text"
            value={newMovie.description}
            onChange={(e) =>
              setNewMovie({ ...newMovie, description: e.target.value })
            }
            placeholder="Description"
            className="border rounded-md px-3 py-2 w-32 md:w-52 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Poster URL input */}
          <input
            type="text"
            value={newMovie.posterURL}
            onChange={(e) =>
              setNewMovie({ ...newMovie, posterURL: e.target.value })
            }
            placeholder="Poster URL"
            className="border rounded-md px-3 py-2 w-32 md:w-52 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Rating input */}
          <input
            type="number"
            value={newMovie.rating}
            onChange={(e) =>
              setNewMovie({ ...newMovie, rating: e.target.value })
            }
            placeholder="Rating"
            className="border rounded-md px-3 py-2 w-20 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Add Button */}
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            Add
          </button>
        </form>
      </header>

      {/* ✅ Movie Content Section */}
      <main className="p-6">
        {title || rating ? (
          // If search filters exist, show Filter component
          <Filter movies={allMovies} title={title} rating={rating} />
        ) : (
          // Otherwise, show full MovieList
          <MovieList movies={allMovies} />
        )}
      </main>
    </div>
  );
}

export default App;