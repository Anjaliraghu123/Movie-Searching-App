import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import Loader from "../components/Loader";

export default function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };

    fetchMovie();
  }, [id]);

  if (!movie) return <Loader />;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full rounded"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">
            {movie.Title}
          </h1>

          <p className="mb-2">
            <strong>Year:</strong> {movie.Year}
          </p>

          <p className="mb-2">
            <strong>Genre:</strong> {movie.Genre}
          </p>

          <p className="mb-2">
            <strong>Actors:</strong> {movie.Actors}
          </p>

          <p className="mb-2">
            <strong>IMDB Rating:</strong> {movie.imdbRating}
          </p>

          <p className="mt-4 text-gray-600">
            {movie.Plot}
          </p>
        </div>
      </div>
    </div>
  );
}