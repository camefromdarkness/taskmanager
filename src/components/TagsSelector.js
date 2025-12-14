import React, { useState } from 'react';

export default function TagsSelector({ tags, setTags }) {
    const [input, setInput] = useState('');

    const addTag = () => {
        const newTag = input.trim();
        if (newTag && !tags.includes(newTag)) {
            setTags([...tags, newTag]);
        }
        setInput('');
    };

    return (
        <div className="tags-selector">
            {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            <input
                type="text"
                placeholder="Add tag"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
            />
            <button type="button" onClick={addTag}>+</button>
        </div>
    );
}
