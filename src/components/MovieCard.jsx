import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="border p-2 hover:shadow">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : ""}
          alt={movie.Title}
          className="h-64 w-full object-cover"
        />
        <h3 className="font-bold mt-2">{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </Link>
  );
}
