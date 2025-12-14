import React, { useState } from 'react';
import TagsSelector from './TagsSelector';

export default function TaskForm({ addTask, existingTask, onClose }) {
    const [title, setTitle] = useState(existingTask ? existingTask.title : '');
    const [time, setTime] = useState(existingTask ? existingTask.deadline : '');
    const [tags, setTags] = useState(existingTask ? existingTask.tags : []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        const task = {
            id: existingTask ? existingTask.id : Date.now(),
            title,
            deadline: time,
            tags,
            completed: existingTask ? existingTask.completed : false
        };
        if (existingTask) onClose(task);
        else addTask(task);

        if (!existingTask) {
            setTitle('');
            setTime('');
            setTags([]);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <input type="text" placeholder="Task title" value={title} onChange={e => setTitle(e.target.value)} required />
            <input type="datetime-local" value={time} onChange={e => setTime(e.target.value)} />
            <TagsSelector tags={tags} setTags={setTags} />
            <button type="submit">{existingTask ? 'Update' : 'Add'}</button>
            {existingTask && <button type="button" onClick={() => onClose()}>Cancel</button>}
        </form>
    );
}
