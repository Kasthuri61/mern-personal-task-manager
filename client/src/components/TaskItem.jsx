import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext.jsx';

const TaskItem = ({ task }) => {
    const { updateTask, deleteTask } = useTasks();
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(task.title);
    const [editedDescription, setEditedDescription] = useState(task.description || '');
    const [editedPriority, setEditedPriority] = useState(task.priority);
    const [showModal, setShowModal] = useState(false);

    const handleUpdate = () => {
        updateTask(task._id, { 
            title: editedTitle, 
            description: editedDescription,
            priority: editedPriority
        });
        setIsEditing(false);
    };

    const handleComplete = () => {
        updateTask(task._id, { isCompleted: !task.isCompleted });
    };

    const handleDeleteClick = () => {
        setShowModal(true);
    };

    const handleConfirmDelete = () => {
        deleteTask(task._id);
        setShowModal(false);
    };

    const handleCancelDelete = () => {
        setShowModal(false);
    };

    return (
        <>
            <div className={`task-item ${task.isCompleted ? 'completed' : ''} priority-${task.priority.toLowerCase()}`}>
                {isEditing ? (
                    <div className="edit-form">
                        <input 
                            type="text" 
                            value={editedTitle} 
                            onChange={(e) => setEditedTitle(e.target.value)} 
                        />
                        <textarea 
                            value={editedDescription} 
                            onChange={(e) => setEditedDescription(e.target.value)}
                        />
                        <select value={editedPriority} onChange={(e) => setEditedPriority(e.target.value)}>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <button onClick={handleUpdate}>Save</button>
                        <button onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                ) : (
                    <>
                        <div className="task-content">
                            <h4>{task.title}</h4>
                            <p>{task.description}</p>
                            <small>Priority: {task.priority}</small>
                            {task.dueDate && (
                                <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                            )}
                        </div>
                        <div className="task-actions">
                            <button onClick={handleComplete}>
                                {task.isCompleted ? 'Uncomplete' : 'Complete'}
                            </button>
                            <button onClick={() => setIsEditing(true)}>Edit</button>
                            <button onClick={handleDeleteClick}>Delete</button>
                        </div>
                    </>
                )}
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h4>Are you sure you want to delete this task?</h4>
                        <div className="modal-actions">
                            <button onClick={handleConfirmDelete}>Yes, Delete</button>
                            <button onClick={handleCancelDelete}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default TaskItem;