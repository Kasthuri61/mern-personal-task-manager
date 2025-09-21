import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const useTasks = () => {
    return useContext(TaskContext);
};

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);
    const { token } = useAuth();

    const API_URL = 'http://localhost:5000/api/tasks';

    const fetchTasks = async () => {
        try {
            const res = await axios.get(API_URL, {
                headers: {
                    'x-auth-token': token,
                },
            });
            setTasks(res.data);
        } catch (err) {
            console.error('Error fetching tasks:', err);
        }
    };

    const addTask = async (taskData) => {
        try {
            const res = await axios.post(API_URL, taskData, {
                headers: {
                    'x-auth-token': token,
                },
            });
            setTasks([res.data, ...tasks]);
        } catch (err) {
            console.error('Error adding task:', err);
        }
    };

    const updateTask = async (id, taskData) => {
        try {
            const res = await axios.put(`${API_URL}/${id}`, taskData, {
                headers: {
                    'x-auth-token': token,
                },
            });
            setTasks(tasks.map(task => (task._id === id ? res.data : task)));
        } catch (err) {
            console.error('Error updating task:', err);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`, {
                headers: {
                    'x-auth-token': token,
                },
            });
            setTasks(tasks.filter(task => task._id !== id));
        } catch (err) {
            console.error('Error deleting task:', err);
        }
    };

    useEffect(() => {
        if (token) {
            fetchTasks();
        }
    }, [token]);

    const value = {
        tasks,
        fetchTasks,
        addTask,
        updateTask,
        deleteTask,
    };

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};