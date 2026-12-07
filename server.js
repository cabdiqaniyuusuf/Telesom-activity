const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Ali", age: 20 },
  { id: 2,name:"updiqani yuusuf xirsi",age:30},
   { id: 2,name:"khaalid cismaan jam",age:30}
];

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age
  };

  students.push(newStudent);
  res.json(newStudent);
});

app.put("/students/:id", (req, res) => {
  const student = students.find(
    (s) => s.id === Number(req.params.id)
  );

  if (!student) {
    return res.send("Student not found");
  }

  student.name = req.body.name;
  student.age = req.body.age;

  res.json(student);
});

app.delete("/students/:id", (req, res) => {
  const student = students.find(
    (s) => s.id === Number(req.params.id)
  );

  if (!student) {
    return res.send("Student not found");
  }

  students = students.filter(
    (s) => s.id !== Number(req.params.id)
  );

  res.json({
    message: "Student deleted",
    data: student
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});