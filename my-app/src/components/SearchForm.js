import React, { useState } from 'react';

const SearchForm = ({ initialQuery = '', onSearch }) => {

  const [searchTerm, setSearchTerm] = useState(initialQuery);

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (searchTerm.trim() && onSearch) {
      onSearch(searchTerm.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            handleSubmit(e);
          }
        }}
        placeholder="Search"
        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      <button type="submit" style={{ padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>
        Search
      </button>
    </form>
  );
};

export default SearchForm;