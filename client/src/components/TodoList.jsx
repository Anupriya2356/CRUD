import React, { useState } from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onUpdate, onDelete }) {
    return (
        <div className="space-y-3">
            {todos.map(todo => (
                <TodoItem
                    key={todo._id}
                    todo={todo}
                    onToggle={onToggle}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default TodoList;
