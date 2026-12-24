const express = require('express');
const router = express.Router();

const db = require('../db');

// Get all academic tasks
router.get('/', (req, res) => {

    const sql = 'SELECT * FROM tasks ORDER BY due_date ASC';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: 'Error retrieving tasks',
                error: err.message
            });
        }

        res.json(results);

    });

});

// Add a new academic task
router.post('/', (req, res) => {

    const { title, description, subject, due_date, priority, status } = req.body;

    // Check whether title is provided
    if (!title || !title.trim()) {
        return res.status(400).json({
            message: 'Task title is required'
        });
    }

    const sql = `
        INSERT INTO tasks (title, description, subject, due_date, priority, status)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
        title.trim(),
        description || null,
        subject || null,
        due_date || null,
        priority || 'Medium',
        status || 'Pending'
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Error adding task',
                error: err.message
            });
        }

        res.status(201).json({
            message: 'Task added successfully!',
            taskId: result.insertId
        });

    });

});

// Update an existing academic task
router.put('/:id', (req, res) => {

    const { id } = req.params;

    const { title, description, subject, due_date, priority, status } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: 'Task title is required'
        });
    }

    const sql = `
        UPDATE tasks
        SET title = ?, description = ?, subject = ?,
            due_date = ?, priority = ?, status = ?
        WHERE id = ?
    `;

    const values = [
        title.trim(),
        description || null,
        subject || null,
        due_date || null,
        priority || 'Medium',
        status || 'Pending',
        id
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Error updating task',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task updated successfully!'
        });

    });

});

// Delete an academic task
router.delete('/:id', (req, res) => {

    const { id } = req.params;

    const sql = 'DELETE FROM tasks WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Error deleting task',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task deleted successfully!'
        });

    });

});


module.exports = router;