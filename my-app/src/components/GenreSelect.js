import React from 'react';

const GenreSelect = ({ genres, selectedGenre, onSelect }) => {
  return (
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '20px' }}>
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelect(genre)}
          style={{
            padding: '8px 15px',
            borderRadius: '4px',
            border: selectedGenre === genre ? '2px solid #007bff' : '1px solid #ccc',
            backgroundColor: selectedGenre === genre ? '#007bff' : '#f5f5f5',
            color: selectedGenre === genre ? '#fff' : '#000',
            cursor: 'pointer',
            fontWeight: selectedGenre === genre ? 'bold' : 'normal',
          }}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreSelect;