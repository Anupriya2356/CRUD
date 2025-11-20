import React, { useState, useEffect } from 'react';
import { todoAPI } from './api';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

function App() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [filter, setFilter] = useState('all'); // all, active, completed

    // Fetch todos on mount
    useEffect(() => {
        fetchTodos();
    }, []);

    // Clear success message after 3 seconds
    useEffect(() => {
        if (success) {
            const timer = setTimeout(() => setSuccess(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [success]);

    const fetchTodos = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await todoAPI.getAll();
            setTodos(response.data);
        } catch (err) {
            setError('Failed to fetch todos. Make sure the server is running.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTodo = async (formData) => {
        try {
            setError(null);
            const response = await todoAPI.create(formData);
            setTodos([response.data, ...todos]);
            setSuccess('Todo added successfully!');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to add todo');
            console.error(err);
        }
    };

    const handleUpdateTodo = async (id, updates) => {
        try {
            setError(null);
            const response = await todoAPI.update(id, updates);
            setTodos(todos.map(todo => todo._id === id ? response.data : todo));
            setSuccess('Todo updated successfully!');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update todo');
            console.error(err);
        }
    };

    const handleDeleteTodo = async (id) => {
        try {
            setError(null);
            await todoAPI.delete(id);
            setTodos(todos.filter(todo => todo._id !== id));
            setSuccess('Todo deleted successfully!');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to delete todo');
            console.error(err);
        }
    };

    const handleToggleComplete = (id, completed) => {
        handleUpdateTodo(id, { completed: !completed });
    };

    // Filter todos
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    const completedCount = todos.filter(t => t.completed).length;
    const activeCount = todos.length - completedCount;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="container mx-auto px-4 py-8 max-w-2xl">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">My Tasks</h1>
                    <p className="text-gray-600">Stay organized and productive</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Total</p>
                        <p className="text-2xl font-bold text-gray-800">{todos.length}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Active</p>
                        <p className="text-2xl font-bold text-blue-600">{activeCount}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4">
                        <p className="text-gray-600 text-sm">Completed</p>
                        <p className="text-2xl font-bold text-green-600">{completedCount}</p>
                    </div>
                </div>

                {/* Error Alert */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-red-800">{error}</p>
                    </div>
                )}

                {/* Success Alert */}
                {success && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-green-800">{success}</p>
                    </div>
                )}

                {/* Add Todo Form */}
                <TodoForm onSubmit={handleAddTodo} />

                {/* Filter Buttons */}
                <div className="flex gap-2 mb-6">
                    {['all', 'active', 'completed'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === f
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Todo List */}
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Loading todos...</p>
                    </div>
                ) : filteredTodos.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg">
                        <p className="text-gray-500">
                            {todos.length === 0 ? 'No todos yet. Add one to get started!' : 'No todos in this filter.'}
                        </p>
                    </div>
                ) : (
                    <TodoList
                        todos={filteredTodos}
                        onToggle={handleToggleComplete}
                        onUpdate={handleUpdateTodo}
                        onDelete={handleDeleteTodo}
                    />
                )}
            </div>
        </div>
    );
}

export default App;
