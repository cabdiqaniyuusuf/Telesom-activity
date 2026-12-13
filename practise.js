const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

const connectToDatabase = () => {
    mongoose.connect('mongodb://localhost:27017/courseapp')
    .then(() => {
        console.log("Connected to mongodb");
    })
    .catch((err) => {
        console.log("mongodb failed", err);
    });
};

connectToDatabase();


const Course =mongoose.model('Course', {
    title: String,
    duration: Number,
    instructor: String
});


app.post('/courses', async (req, res) => {

    const course = await Course.create(req.body);

    res.json({
        message: "Course created successfully",
        course: course
    });

});

app.get('/courses', async (req, res) => {

    const courses = await Course.find();

    res.json(courses);

});

app.get('/', (req, res) => {
    res.send("Welcome to Course Management API");
});


app.get('/about', (req, res) => {
    res.send("This is the about page");
});

app.get('/contacts', (req, res) => {
    res.send("This is the contacts page");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});