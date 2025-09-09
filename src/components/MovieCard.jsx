// MovieCard component that displays a single movie card
// It accepts props: title, description, posterURL, and rating
// Default values are provided in case props are missing
const MovieCard = ({
  title = "No Title", // Default title if none is provided
  description = "No description", // Default description
  posterURL = "https://media.istockphoto.com/id/1128826884/vector/no-image-vector-symbol-missing-available-icon-no-gallery-for-this-moment.jpg?s=612x612&w=0&k=20&c=390e76zN_TJ7HZHJpnI7jNl7UBpO3UP7hpR2meE1Qd4=", // Placeholder image if none is provided
  rating = 0, // Default rating
}) => {
  return (
    // Outer container of the movie card
    <div className="border rounded-lg w-[200px] shadow hover:shadow-lg transition">
      
      {/* Poster image section */}
      <div className="w-full h-32 overflow-hidden flex justify-center items-center bg-gray-100">
        {/* Movie poster (with alt text fallback to title) */}
        <img src={posterURL} alt={title} className="object-cover h-full w-auto" />
      </div>

      {/* Movie details section */}
      <div className="p-2">
        {/* Movie title (bold, truncated if too long) */}
        <p className="text-lg font-bold truncate">{title}</p>
        
        {/* Movie description (italic, limited to 2 lines) */}
        <p className="italic text-sm text-gray-600 line-clamp-2 h-[2lh]">
          {description}
        </p>
        
        {/* Movie rating (aligned to the right with a star icon) */}
        <p className="flex items-center justify-end font-semibold mt-1">
          ⭐ {rating}
        </p>
      </div>
    </div>
  );
};

// Export the component so it can be imported into other files
export default MovieCard;
