export default function TypeFilter({ setType }) {
  return (
    <select className="border p-2 mb-4" onChange={(e) => setType(e.target.value)}>
      <option value="">All</option>
      <option value="movie">Movie</option>
      <option value="series">Series</option>
      <option value="episode">Episode</option>
    </select>
  );
}
