
import React from "react";

function SearchBar({ searchTerm, onSearch }) {

  return (
    <div className="search-bar">

      <input
        type="text"
        placeholder="Search employee by name, email or department..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />

    </div>
  );
}

export default SearchBar;
