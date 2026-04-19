import { useState } from 'react';
import './App.css';

function TodoApp() {
  const [tasks, setTasks] = useState(['Just an example']);
  const [inputValue, setInputValue] = useState('');

  const addTask = () => {
    if (!inputValue) {
      alert('Please enter a task');
    } else if (inputValue.length < 3) {
      alert('Task must be at least 3 characters long');
    } else {
      setTasks([...tasks, inputValue.trim()]);
      setInputValue('');
    }
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((value, i) => i !== index));
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <h1 className="page-title">My Todo List</h1>
        <section className="card">
          <div className="card-group">
            <div className="info-row">
              <div className="badge">Total Tasks: {tasks.length}</div>
            </div>
            <div className="form-group">
              <input
                type="text"
                placeholder="Add a new task"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                className="input-field"
              />
              <button type="button" className="button button-primary" onClick={addTask}>
                Add task
              </button>
            </div>
            <ul className="todo-list">
              {tasks.map((task, index) => (
                <li key={index} className="todo-item">
                  <span>{task}</span>
                  <button type="button" className="button button-danger" onClick={() => deleteTask(index)}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TodoApp;
