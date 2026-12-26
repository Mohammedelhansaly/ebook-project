import React, { useState } from "react";
import { Input } from "../../components/ui/input";
import { Search } from "lucide-react";

const SearchBar = ({ searchTerm, setSearchTerm, getBooks }) => {
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div>
      <div
        className="flex items-center gap-2 border   focus-within:border-blue-500
                  focus-within:ring-3
                focus-within:ring-blue-500/20  border-gray-300 rounded-md px-4 py-2"
      >
        <Input
          className="border-0 focus-visible:ring-0  "
          placeholder="Search for books..."
          onChange={handleSearch}
          value={searchTerm}
        />
        <button className="cursor-pointer" onClick={() => getBooks()}>
          <Search size={24} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
