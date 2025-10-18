import React, { useState, useEffect } from 'react';
import { CheckCircle, Plus, Edit2, Trash2, LogOut, User, Filter } from 'lucide-react';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../services/api';
import { useAuth } from '../context/AuthContext';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const { user, logout } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTodos();
        setTodos(data);
      } catch (error) {
        console.error('Failed to fetch todos:', error);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const newTodo = await createTodo({ text });
      setTodos([...todos, newTodo]);
      setText('');
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  const handleToggle = async (id) => {
    try {
      const todo = todos.find(t => t._id === id);
      const updatedTodo = await updateTodo(id, { completed: !todo.completed });
      setTodos(todos.map(t => t._id === id ? updatedTodo : t));
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(t => t._id !== id));
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  const handleEdit = (id, currentText) => {
    setEditingId(id);
    setEditText(currentText);
  };

  const handleSaveEdit = async (id) => {
    if (!editText.trim()) return;
    try {
      const updatedTodo = await updateTodo(id, { text: editText });
      setTodos(todos.map(t => t._id === id ? updatedTodo : t));
      setEditingId(null);
      setEditText('');
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.length - completedCount;

  return (
    <>
      <style>{`
        /* Reset and base styles */
        * {
          box-sizing: border-box;
        }

        /* Todo App Styles */
        .todo-container {
          min-height: 100vh;
          background: linear-gradient(to bottom right, #f8fafc, #dbeafe, #e0e7ff);
          padding: 2rem 1rem;
          width: 100%;
        }

        .todo-wrapper {
          width: 100%;
          max-width: 48rem;
          margin: 0 auto;
        }

        /* Header Section */
        .todo-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .brand-logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 3rem;
          height: 3rem;
          background-color: #4f46e5;
          border-radius: 0.75rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }

        .brand-logo svg {
          width: 1.5rem;
          height: 1.5rem;
          color: white;
        }

        .brand-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
        }

        .user-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #475569;
          font-size: 0.875rem;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(239, 68, 68, 0.1);
          color: #dc2626;
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 0.375rem;
          cursor: pointer;
          transition: all 0.15s ease;
          font-size: 0.875rem;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.2);
        }

        .welcome-text {
          color: #475569;
          margin: 0;
          font-size: 1rem;
        }

        /* Stats Section */
        .stats-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(4px);
          border-radius: 0.5rem;
          padding: 1rem;
          text-align: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .stat-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #64748b;
          margin: 0;
        }

        /* Main Card */
        .todo-card {
          border-radius: 0.5rem;
          color: #1e293b;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          border: none;
          background-color: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(4px);
          width: 100%;
          overflow: hidden;
        }

        .card-header {
          padding: 1.5rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .card-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #0f172a;
          margin: 0 0 0.5rem 0;
        }

        .card-subtitle {
          color: #64748b;
          margin: 0;
          font-size: 0.875rem;
        }

        .card-content {
          padding: 1.5rem;
        }

        /* Add Todo Form */
        .add-todo-form {
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .input-container {
          position: relative;
          display: flex;
          align-items: center;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          padding-right: 3rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          font-size: 0.875rem;
          transition: all 0.15s ease-in-out;
          background-color: white;
        }

        .form-input:focus {
          outline: none;
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .add-btn {
          position: absolute;
          right: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2rem;
          height: 2rem;
          background: #4f46e5;
          color: white;
          border: none;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .add-btn:hover {
          background: #4338ca;
        }

        /* Filter Section */
        .filter-section {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .filter-btn {
          padding: 0.5rem 1rem;
          border: 1px solid #d1d5db;
          background: white;
          color: #374151;
          border-radius: 0.375rem;
          cursor: pointer;
          transition: all 0.15s ease;
          font-size: 0.875rem;
        }

        .filter-btn.active {
          background: #4f46e5;
          color: white;
          border-color: #4f46e5;
        }

        .filter-btn:hover {
          border-color: #9ca3af;
        }

        /* Todo List */
        .todo-list {
          space-y: 0.5rem;
        }

        .todo-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 0.375rem;
          margin-bottom: 0.5rem;
          transition: all 0.15s ease;
        }

        .todo-item:hover {
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .todo-checkbox {
          width: 1.25rem;
          height: 1.25rem;
          border-radius: 0.25rem;
          cursor: pointer;
        }

        .todo-text {
          flex: 1;
          font-size: 0.875rem;
          color: #374151;
        }

        .todo-text.completed {
          text-decoration: line-through;
          color: #9ca3af;
        }

        .todo-edit-input {
          flex: 1;
          padding: 0.25rem 0.5rem;
          border: 1px solid #4f46e5;
          border-radius: 0.25rem;
          font-size: 0.875rem;
        }

        .todo-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2rem;
          height: 2rem;
          border: none;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .edit-btn {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }

        .edit-btn:hover {
          background: rgba(59, 130, 246, 0.2);
        }

        .delete-btn {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .delete-btn:hover {
          background: rgba(239, 68, 68, 0.2);
        }

        .save-btn {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
        }

        .save-btn:hover {
          background: rgba(34, 197, 94, 0.2);
        }

        .empty-state {
          text-align: center;
          padding: 2rem;
          color: #64748b;
        }

        .empty-state svg {
          width: 3rem;
          height: 3rem;
          margin: 0 auto 1rem;
          opacity: 0.5;
        }

        /* Responsive Design */
        @media (max-width: 640px) {
          .todo-container {
            padding: 1rem 0.5rem;
          }
          
          .header-top {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          
          .user-section {
            justify-content: center;
          }
          
          .stats-section {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .filter-section {
            flex-wrap: wrap;
          }
          
          .todo-item {
            flex-wrap: wrap;
            gap: 0.5rem;
          }
        }
      `}</style>

      <div className="todo-container">
        <div className="todo-wrapper">
          {/* Header */}
          <div className="todo-header">
            <div className="header-top">
              <div className="brand-section">
                <div className="brand-logo">
                  <CheckCircle />
                </div>
                <h1 className="brand-title">ToDo Dashboard</h1>
              </div>
              
              <div className="user-section">
                <div className="user-info">
                  <User size={16} />
                  <span>Welcome, {user?.firstName || user?.email}</span>
                </div>
                <button onClick={logout} className="logout-btn">
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
            
            <p className="welcome-text">
              Stay organized and productive with your personal task manager
            </p>
          </div>

          {/* Stats */}
          <div className="stats-section">
            <div className="stat-card">
              <h3 className="stat-number">{todos.length}</h3>
              <p className="stat-label">Total Tasks</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">{activeCount}</h3>
              <p className="stat-label">Active</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">{completedCount}</h3>
              <p className="stat-label">Completed</p>
            </div>
          </div>

          {/* Main Card */}
          <div className="todo-card">
            <div className="card-header">
              <h2 className="card-title">Your Tasks</h2>
              <p className="card-subtitle">
                Add, edit, and manage your daily tasks
              </p>
            </div>
            
            <div className="card-content">
              {/* Add Todo Form */}
              <form onSubmit={handleSubmit} className="add-todo-form">
                <div className="form-group">
                  <div className="input-container">
                    <input
                      type="text"
                      placeholder="Add a new task..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="form-input"
                    />
                    <button type="submit" className="add-btn">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </form>

              {/* Filter Buttons */}
              <div className="filter-section">
                <Filter size={16} />
                <button
                  onClick={() => setFilter('all')}
                  className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('active')}
                  className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                >
                  Active
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                >
                  Completed
                </button>
              </div>

              {/* Todo List */}
              <div className="todo-list">
                {filteredTodos.length === 0 ? (
                  <div className="empty-state">
                    <CheckCircle />
                    <p>No tasks found. Add your first task above!</p>
                  </div>
                ) : (
                  filteredTodos.map((todo) => (
                    <div key={todo._id} className="todo-item">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => handleToggle(todo._id)}
                        className="todo-checkbox"
                      />
                      
                      {editingId === todo._id ? (
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(todo._id)}
                          className="todo-edit-input"
                          autoFocus
                        />
                      ) : (
                        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                          {todo.title}
                        </span>
                      )}
                      
                      <div className="todo-actions">
                        {editingId === todo._id ? (
                          <button
                            onClick={() => handleSaveEdit(todo._id)}
                            className="action-btn save-btn"
                          >
                            <CheckCircle size={16} />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleEdit(todo._id, todo.title)}
                            className="action-btn edit-btn"
                          >
                            <Edit2 size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(todo._id)}
                          className="action-btn delete-btn"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TodoApp;




