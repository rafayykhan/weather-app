export default function Search({ search, setSearch, handleSearch }) {
  return (
    <div className="search-engine">
      <input
        type="text"
        placeholder="Enter city name"
        name="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onKeyDown={(event) => (event.key === 'Enter' ? handleSearch() : null)}
      />
      <button className="search-btn" onClick={handleSearch}>
        Search
      </button>
    </div>
  )
}
