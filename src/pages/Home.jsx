import { useEffect, useState } from "react";
import { searchMovies } from "../api/omdb";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import TypeFilter from "../components/TypeFilter";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [type, setType] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;

    searchMovies(query, page, type).then((data) => {
      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(Number(data.totalResults));
        setError("");
      } else {
        setMovies([]);
        setError(data.Error);
      }
    });
  }, [query, page, type]);

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="p-4">
      <SearchBar onSearch={(q) => {
        setQuery(q);
        setPage(1);
      }} />

      <TypeFilter setType={setType} />

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      )}
    </div>
  );
}
