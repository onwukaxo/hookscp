// Import the MovieCard component so it can be used inside MovieList
import MovieCard from "./MovieCard";

// MovieList component receives a "movies" array as a prop
const MovieList = ({ movies }) => {
  return (
    // Container div with flexbox layout, wrapping items and adding spacing
    <div className="flex flex-wrap gap-3">
      {/* Loop through each movie in the movies array */}
      {movies.map((movie, index) => (
        // Render a MovieCard for each movie
        // Spread operator {...movie} passes all movie properties as props
        // index is available from map, but ideally we should use a unique id
        <MovieCard key={index} {...movie} />
      ))}
    </div>
  );
};

// Export MovieList so it can be used in other components
export default MovieList;
