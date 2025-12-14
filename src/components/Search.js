import React from 'react';

export default function Search({ searchTerm, setSearchTerm }) {
    return (
        <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="search"
        />
    );
}
