import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext.jsx';

const TaskForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState('Medium');
    const { addTask } = useTasks();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title) return;

        const taskData = {
            title,
            description,
            dueDate: dueDate || null,
            priority,
        };

        addTask(taskData);
        setTitle('');
        setDescription('');
        setDueDate('');
        setPriority('Medium');
    };

    return (
        <div className="task-form">
            <h3>Add a New Task</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Task Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <b>Priority:</b>
                    <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
                <button type="submit">Add Task</button>
            </form>
        </div>
    );
};

export default TaskForm;