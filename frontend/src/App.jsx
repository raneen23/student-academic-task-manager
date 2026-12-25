import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingTask, setEditingTask] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        subject: '',
        due_date: '',
        priority: 'Medium',
        status: 'Pending'
    });

    const fetchTasks = () => {
        fetch('http://localhost:5000/api/tasks')
            .then(response => response.json())
            .then(data => {
                setTasks(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching tasks:', error);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

   const handleSubmit = (e) => {
    e.preventDefault();

    const url = editingTask
        ? `http://localhost:5000/api/tasks/${editingTask.id}`
        : 'http://localhost:5000/api/tasks';

    const method = editingTask ? 'PUT' : 'POST';

    fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Unable to save task');
            }
            return response.json();
        })
        .then(() => {
            alert(editingTask
                ? 'Task updated successfully!'
                : 'Task added successfully!'
            );

            setFormData({
                title: '',
                description: '',
                subject: '',
                due_date: '',
                priority: 'Medium',
                status: 'Pending'
            });

            setEditingTask(null);
            fetchTasks();
        })
        .catch(error => {
            console.error('Error saving task:', error);
            alert('Error saving task. Please try again.');
        });
};

    const handleDelete = (id) => {
    const confirmDelete = window.confirm(
        'Are you sure you want to delete this task?'
    );

    if (!confirmDelete) {
        return;
    }

    fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE'
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Unable to delete task');
            }

            return response.json();
        })
        .then(() => {
            alert('Task deleted successfully!');
            fetchTasks();
        })
        .catch(error => {
            console.error('Error deleting task:', error);
            alert('Error deleting task.');
        });
};

const handleEdit = (task) => {
    setEditingTask(task);

    setFormData({
        title: task.title,
        description: task.description || '',
        subject: task.subject || '',
        due_date: task.due_date ? task.due_date.slice(0, 10) : '',
        priority: task.priority,
        status: task.status
    });

    document.getElementById('add-task').scrollIntoView({
        behavior: 'smooth'
    });
};

    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter(task => task.status === 'Pending').length;
    const progressTasks = tasks.filter(task => task.status === 'In Progress').length;
    const completedTasks = tasks.filter(task => task.status === 'Completed').length;

    return (
        <div className="dashboard">

            <aside className="sidebar">
                <h2>StudyFlow</h2>

                <nav>
                    <a href="#" className="active">Dashboard</a>
                    <a href="#tasks">My Tasks</a>
                    <a href="#add-task">Add Task</a>
                </nav>
            </aside>

            <main className="main-content">

                <header className="topbar">
                    <h2>Student Dashboard</h2>
                    <p>Academic Task Management</p>
                </header>

                <section className="welcome">
                    <h1>Welcome Back!</h1>
                    <p>Stay organized and keep track of your academic deadlines.</p>
                </section>

                <section className="stats-container">

                    <div className="stat-card">
                        <h3>Total Tasks</h3>
                        <p>{totalTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Pending</h3>
                        <p>{pendingTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>In Progress</h3>
                        <p>{progressTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Completed</h3>
                        <p>{completedTasks}</p>
                    </div>

                </section>

                <section className="add-task-section" id="add-task">
                    <h2>Add New Task</h2>

                    <form onSubmit={handleSubmit}>

                        <label>Task Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter task description"
                        />

                        <label>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Enter subject name"
                        />

                        <label>Due Date</label>
                        <input
                            type="date"
                            name="due_date"
                            value={formData.due_date}
                            onChange={handleChange}
                        />

                        <label>Priority</label>
                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>

                        <label>Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>

                        <button type="submit">
                       {editingTask ? 'Update Task' : 'Add Task'}
                        </button>

                    </form>
                </section>

                <section className="tasks-section" id="tasks">
                    <h2>My Academic Tasks</h2>

                    {loading ? (
                        <p>Loading tasks...</p>
                    ) : tasks.length === 0 ? (
                        <p>No tasks found. Start by adding your first task!</p>
                    ) : (
                        tasks.map(task => (
                           <div className="task-card" key={task.id}>
                           <h3>{task.title}</h3>
                           <p>Subject: {task.subject}</p>
                           <p>Due Date: {task.due_date}</p>
                           <p>Status: {task.status}</p>
                           <p>Priority: {task.priority}</p>
        <button
        className="edit-btn"
        onClick={() => handleEdit(task)}
        >
        Edit
        </button>
        <button
        className="delete-btn"
        onClick={() => handleDelete(task.id)}
        >
        Delete
        </button>
        </div>
                        ))
                    )}
                </section>

            </main>
        </div>
    );
}

export default App;