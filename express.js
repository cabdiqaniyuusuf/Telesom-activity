const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

//connect to database
const connectToDatabase = () => {
    mongoose.connect('mongodb://localhost:27017/c/qani')
    .then(() => {console.log("Connected to mongodb")})
    .catch((err) => {console.log("mongodb failed")});
};

connectToDatabase();

//model

const Student= mongoose.model('arday', {
    name: String,
    age: Number,
    grade: String,
    phone: Number,
});

//routes

app.post('/students',  async (req, res) => {
    const arday = await Student.create(req.body);
    res.json({message: "Student created successfully"});
});

app.get('/students', async (req, res) => {
    const arday = await Student.find();
    res.json(arday);
});

app.get('/', (req, res) => {
    res.send("Hello World from Express");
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