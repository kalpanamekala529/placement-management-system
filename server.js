const express = require("express");
const cors = require("cors");
const db = require("./db");
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));
app.get("/", (req, res) => {
    res.send("Backend is connected successfully!");
});

app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            console.log(err);
            res.status(500).json(err);
        } else {
            console.log(results);
            res.json(results);
        }
    });
});

  app.post("/students", (req, res) => {
    const { name, email, department, cgpa, phone } = req.body;

    const sql = `
        INSERT INTO students (name, email, department, cgpa, phone)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, department, cgpa, phone],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Student added successfully"
            });
        }
    );
});           
app.put("/students/:id", (req, res) => {
    const { name, email, department, cgpa, phone } = req.body;
    const id = req.params.id;

    const sql = `
        UPDATE students
        SET name=?, email=?, department=?, cgpa=?, phone=?
        WHERE id=?
    `;

    db.query(
        sql,
        [name, email, department, cgpa, phone, id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Student updated successfully"
            });
        }
    );
});

app.delete("/students/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        // Check if the student exists
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });
    });
});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});














