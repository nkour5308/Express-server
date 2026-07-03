const express = require("express");
const morgan = require("morgan");
const logger = require("./middleware/logger");

const app = express();
const PORT = 3000;

// Inbuilt Middleware
app.use(express.json());

// Third Party Middleware
app.use(morgan("dev"));

// Custom Middleware
app.use(logger);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Express Server");
});

// Route using Params
app.get("/user/:id", (req, res) => {
    res.json({
        message: "User Details",
        userId: req.params.id
    });
});

// Route using Query Params
app.get("/search", (req, res) => {
    const { name, age } = req.query;

    res.json({
        message: "Query Parameters",
        name,
        age
    });
});

// Route using Request Body
app.post("/student", (req, res) => {
    const { name, course } = req.body;

    res.json({
        message: "Student Added Successfully",
        student: {
            name,
            course
        }
    });
});

// Another Route
app.put("/student/:id", (req, res) => {
    res.json({
        message: "Student Updated",
        id: req.params.id,
        data: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});