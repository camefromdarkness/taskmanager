import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, deleteTask, toggleComplete, updateTask }) {
    if (!tasks.length) return <p className="empty">No tasks</p>;
    return (
        <ul className="task-list">
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    deleteTask={deleteTask}
                    toggleComplete={toggleComplete}
                    updateTask={updateTask}
                />
            ))}
        </ul>
    );
}
