import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import Search from './Search';
import ThemeSwitcher from './ThemeSwitcher';

export default function App() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('theme', theme);
    }, [theme]);

    const addTask = (task) => setTasks(prev => [...prev, task]);
    const updateTask = (updatedTask) => setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));
    const toggleComplete = (id) => setTasks(prev => prev.map(t => t.id === id ? {...t, completed: !t.completed} : t));

    const filteredTasks = tasks.filter(t =>
        t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className={`app ${theme}`}>
            <header>
                <h1>Task Manager</h1>
                <ThemeSwitcher theme={theme} setTheme={setTheme} />
            </header>

            <TaskForm addTask={addTask} />
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <TaskList tasks={filteredTasks} deleteTask={deleteTask} toggleComplete={toggleComplete} updateTask={updateTask} />
        </div>
    );
}
