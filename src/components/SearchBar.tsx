// src/components/SearchBar.js
import React, { useState } from 'react';

const SearchBar = ({ onSearch }: { onSearch: (term: string) => void }) => {
  const [term, setTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(term);
  };

  return (
    <div className="searchbar" style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', marginBottom: 8, color: 'var(--muted)' }}>Videos en Línea</label>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Buscar videos ahora..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="search-input"
        />
      </form>
    </div>
  );
};

export default SearchBar;
