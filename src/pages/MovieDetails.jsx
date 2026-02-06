import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../api/omdb";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <img src={movie.Poster} alt={movie.Title} />
      <h1 className="text-2xl font-bold">{movie.Title}</h1>
      <p>{movie.Year}</p>
      <p>{movie.Genre}</p>
      <p>{movie.Plot}</p>
      <p><b>Actors:</b> {movie.Actors}</p>
      <p><b>IMDB:</b> {movie.imdbRating}</p>
    </div>
  );
}
