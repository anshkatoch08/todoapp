import React from 'react';

const TodoFilter = ({ filter, setFilter, pendingCount, completedCount }) => {
    return (
        <div className="todo-filter">
            <div className="filter-buttons">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button
                    className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
                    onClick={() => setFilter('pending')}
                >
                    Pending <span className="count">{pendingCount}</span>
                </button>
                <button
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Completed <span className="count">{completedCount}</span>
                </button>
            </div>
        </div>
    );
};

export default TodoFilter;
