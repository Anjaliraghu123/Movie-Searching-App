export default function SearchBar({
  query,
  setQuery,
  type,
  setType,
  handleSearch,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Search movies..."
        className="flex-1 p-3 rounded text-black"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="p-3 rounded text-black"
      >
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>

      <button
        onClick={handleSearch}
        className="bg-blue-600 px-6 py-3 rounded"
      >
        Search
      </button>
    </div>
  );
}