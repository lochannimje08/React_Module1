import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import Counter from './components/Counter';
import SearchForm from './components/SearchForm';
import GenreSelect from './components/GenreSelect';

function App() {
  const [selectedGenre, setSelectedGenre] = useState('Action');

  const handleSearch = (query) => {
    console.log('Search query:', query);
  };

  const handleGenreSelect = (genre) => {
    console.log('Selected genre:', genre);
    setSelectedGenre(genre);
  };

  const genres = ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance'];

  return (
    <div className="App">
      <p>{"React Task 1"}</p>
      <div style={{ border: '2px solid #007bff', padding: '20px', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#f0f8ff' }}>
        <Counter initialValue={0} />
      </div>
      <div style={{ border: '2px solid #28a745', padding: '20px', borderRadius: '8px', backgroundColor: '#f0fff4' }}>
        <SearchForm initialQuery="" onSearch={handleSearch} />
        <GenreSelect genres={genres} selectedGenre={selectedGenre} onSelect={handleGenreSelect} />
      </div>
    </div>
  );
}

export default App;