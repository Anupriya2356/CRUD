import React, { useState } from 'react';
import { Plus } from 'lucide-react';

function TodoForm({ onSubmit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim() === '') return;

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            priority,
            dueDate: dueDate ? new Date(dueDate).toISOString() : null,
        });

        // Reset form
        setTitle('');
        setDescription('');
        setPriority('medium');
        setDueDate('');
        setIsExpanded(false);
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Main input */}
                <div className="flex items-center gap-3 p-4 border-b border-gray-200">
                    <Plus className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onFocus={() => setIsExpanded(true)}
                        placeholder="Add a new task..."
                        className="flex-1 outline-none text-gray-800 placeholder-gray-400"
                    />
                </div>

                {/* Expanded form */}
                {isExpanded && (
                    <div className="p-4 space-y-4 bg-gray-50">
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add a description (optional)"
                            className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 resize-none"
                            rows="2"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Priority
                                </label>
                                <select
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:border-indigo-500"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Due Date
                                </label>
                                <input
                                    type="date"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                            <button
                                type="submit"
                                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                            >
                                Add Task
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsExpanded(false);
                                    setTitle('');
                                    setDescription('');
                                    setPriority('medium');
                                    setDueDate('');
                                }}
                                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </form>
    );
}

export default TodoForm;
