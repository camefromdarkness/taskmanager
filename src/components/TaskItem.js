import React, { useState } from 'react';
import TaskForm from './TaskForm';

export default function TaskItem({ task, deleteTask, toggleComplete, updateTask }) {
    const [editing, setEditing] = useState(false);
    const isOverdue = task.deadline && new Date(task.deadline) < new Date() && !task.completed;

    const handleUpdate = (updatedTask) => {
        if (updatedTask) updateTask(updatedTask);
        setEditing(false);
    };

    if (editing) return <TaskForm existingTask={task} onClose={handleUpdate} />;

    return (
        <li className={`task-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
            <div onClick={() => toggleComplete(task.id)}>
                <strong>{task.title}</strong>
                {task.deadline && <small> ({new Date(task.deadline).toLocaleString()})</small>}
                {task.tags.length > 0 && <div className="tags">{task.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>}
            </div>
            <div className="actions">
                <button onClick={() => setEditing(true)}>✎</button>
                <button onClick={() => deleteTask(task.id)}>✕</button>
            </div>
        </li>
    );
}
