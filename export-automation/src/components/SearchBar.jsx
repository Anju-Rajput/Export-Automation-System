function SearchBar() {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search Buyer..."
        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default SearchBar;