import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div className="bg-gray-800 rounded overflow-hidden shadow-lg">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300"
        }
        alt={movie.Title}
        className="w-full h-80 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold">{movie.Title}</h2>

        <p className="text-gray-400">{movie.Year}</p>

        <Link
          to={`/movie/${movie.imdbID}`}
          className="inline-block mt-3 bg-blue-500 px-4 py-2 rounded"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}