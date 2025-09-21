import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import TaskList from '../components/TaskList.jsx';
import TaskForm from '../components/TaskForm.jsx';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2>Hello, {user ? user.username : 'User'}!</h2>
            </div>
            <div className="task-manager">
                <TaskForm />
                <TaskList />
            </div>
        </div>
    );
};

export default Dashboard;