// Import the MovieCard component to display individual movies
import MovieCard from "./MovieCard";

// Filter component receives props: movies (list), title (search term), rating (filter value)
const Filter = ({ movies, title, rating }) => {
  // Apply filtering logic to the movies array
  const filteredMovies = movies
    // First filter: check if the movie title contains the search text (case-insensitive)
    .filter((movie) =>
      movie.title.toLowerCase().includes(title.toLowerCase())
    )
    // Second filter: check if the movie's rating falls within the required range
    .filter((movie) => {
      if (!rating) return true; // If no rating is entered, include all movies
      const numRating = Number(rating); // Convert user input rating to number
      const movieRating = Number(movie.rating); // Ensure movie rating is also a number
      // Allow movies whose rating is between the entered number and +0.9
      return movieRating >= numRating && movieRating <= numRating + 0.9;
    });

  return (
    <>
      {/* Heading */}
      <h2>Filtered Results</h2>

      {/* Movie list container */}
      <div className="flex gap-3 flex-wrap">
        {filteredMovies.length > 0 ? (
          // If movies found, render MovieCard for each movie
          filteredMovies.map((movie, index) => (
            <MovieCard key={index} {...movie} />
          ))
        ) : (
          // If no movies match the filter, show message
          <p>No movies found.</p>
        )}
      </div>
    </>
  );
};

// Export the Filter component so it can be imported elsewhere
export default Filter;
