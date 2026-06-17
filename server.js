const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const db = new sqlite3.Database('./todos.db');

app.use(bodyParser.json());
app.use(express.static('public'));

// Create table if not exists
db.run("CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, task TEXT)");

// Get all tasks
app.get('/api/todos', (req, res) => {
    db.all("SELECT * FROM todos", [], (err, rows) => {
        res.json(rows);
    });
});

// Add a task
app.post('/api/todos', (req, res) => {
    const { task } = req.body;
    db.run("INSERT INTO todos (task) VALUES (?)", [task], function(err) {
        res.json({ id: this.lastID, task });
    });
});

// Delete a task
app.delete('/api/todos/:id', (req, res) => {
    db.run("DELETE FROM todos WHERE id = ?", req.params.id, () => {
        res.json({ success: true });
    });
});

app.listen(3000, () => console.log('Server running on [localhost](http://localhost:3000)'));
