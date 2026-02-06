import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      onSearch(value);
    }} className="flex gap-2 mb-4">
      <input
        className="border p-2 flex-1"
        placeholder="Search movies..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="bg-blue-600 text-white px-4">Search</button>
    </form>
  );
}
