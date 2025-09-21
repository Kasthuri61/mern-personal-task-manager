import React, { useEffect, useState, useMemo } from 'react';
import { useTasks } from '../context/TaskContext.jsx';
import TaskItem from './TaskItem.jsx';

const TaskList = () => {
    const { tasks, fetchTasks } = useTasks();
    const [filter, setFilter] = useState('all'); // State for filtering
    const [sort, setSort] = useState('newest'); // State for sorting

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const filteredAndSortedTasks = useMemo(() => {
        let filteredTasks = tasks;
        if (filter === 'completed') {
            filteredTasks = tasks.filter(task => task.isCompleted);
        } else if (filter === 'incomplete') {
            filteredTasks = tasks.filter(task => !task.isCompleted);
        }

        if (sort === 'newest') {
            return filteredTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else if (sort === 'oldest') {
            return filteredTasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        } else if (sort === 'priority') {
            const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
            return filteredTasks.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        }
        return filteredTasks;
    }, [tasks, filter, sort]);

    return (
        <div className="task-list">
            <h3>My Tasks</h3>
            <div className="task-controls">
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="all">All Tasks</option>
                    <option value="completed">Completed</option>
                    <option value="incomplete">Incomplete</option>
                </select>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="newest">Sort by Newest</option>
                    <option value="oldest">Sort by Oldest</option>
                    <option value="priority">Sort by Priority</option>
                </select>
            </div>
            {filteredAndSortedTasks.length > 0 ? (
                filteredAndSortedTasks.map(task => (
                    <TaskItem key={task._id} task={task} />
                ))
            ) : (
                <p>No tasks found.</p>
            )}
        </div>
    );
};

export default TaskList;