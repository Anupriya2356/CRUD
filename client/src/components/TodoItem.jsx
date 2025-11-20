import React, { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);
    const [editDescription, setEditDescription] = useState(todo.description);
    const [editPriority, setEditPriority] = useState(todo.priority);

    const handleSaveEdit = () => {
        if (editTitle.trim() === '') return;
        onUpdate(todo._id, {
            title: editTitle.trim(),
            description: editDescription.trim(),
            priority: editPriority,
        });
        setIsEditing(false);
    };

    const handleCancelEdit = () => {
        setEditTitle(todo.title);
        setEditDescription(todo.description);
        setEditPriority(todo.priority);
        setIsEditing(false);
    };

    const priorityColors = {
        low: 'bg-blue-100 text-blue-800',
        medium: 'bg-yellow-100 text-yellow-800',
        high: 'bg-red-100 text-red-800',
    };

    const formatDate = (date) => {
        if (!date) return null;
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    if (isEditing) {
        return (
            <div className="bg-white rounded-lg shadow p-4 border-l-4 border-indigo-600">
                <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg mb-3 outline-none focus:border-indigo-500"
                    placeholder="Task title"
                />
                <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg mb-3 outline-none focus:border-indigo-500 resize-none"
                    rows="2"
                    placeholder="Description"
                />
                <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg mb-3 outline-none focus:border-indigo-500"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
                <div className="flex gap-2">
                    <button
                        onClick={handleSaveEdit}
                        className="flex-1 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Check className="w-4 h-4" /> Save
                    </button>
                    <button
                        onClick={handleCancelEdit}
                        className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors flex items-center justify-center gap-2"
                    >
                        <X className="w-4 h-4" /> Cancel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`bg-white rounded-lg shadow p-4 border-l-4 transition-all ${todo.completed
                    ? 'border-l-gray-400 opacity-75'
                    : 'border-l-indigo-600'
                }`}
        >
            <div className="flex items-start gap-3">
                {/* Checkbox */}
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo._id, todo.completed)}
                    className="w-5 h-5 mt-1 cursor-pointer accent-indigo-600"
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <h3
                        className={`font-semibold text-lg break-words ${todo.completed
                                ? 'line-through text-gray-500'
                                : 'text-gray-800'
                            }`}
                    >
                        {todo.title}
                    </h3>
                    {todo.description && (
                        <p className={`text-sm mt-1 break-words ${todo.completed ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                            {todo.description}
                        </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColors[todo.priority]}`}>
                            {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                        </span>
                        {todo.dueDate && (
                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                Due: {formatDate(todo.dueDate)}
                            </span>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(todo._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TodoItem;
