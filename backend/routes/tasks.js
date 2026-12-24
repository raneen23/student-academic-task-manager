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

module.exports = router;