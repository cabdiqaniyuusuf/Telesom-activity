const express= require('express');
const app= express();
const port= 3000;
app.use(express.json());
const Students=[{ id: 1, name: 'John', age: 20 }, { id: 2, name: 'Jane', age: 22 }];
app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/students', (req, res) => {
    res.json(Students);
});
app.post('/students', (req, res) => {
    const newStudent= {
        id: Students.length + 1,
        name: req.body.name,
        age: req.body.age
    }; Students.push(newStudent);
    res.status(201).json(newStudent);
});
app.put('/students/:id',(req,res)=>{
const studentId= parseInt(req.params.id);
const student= Students.find(s=> s.id===studentId);
if(!student){
    return res.status(404).json({message:'student not found'})
}});
app.patch('/students/:id',(req,res)=>{
    const studentId= parseInt(req.params.id);
    const student= Students.find(s=> s.id===studentId);
    if(!student){
        return res.status(404).json({message:'student not found'})
    }
    student.name= req.body.name;
    student.age= req.body.age;
    res.json(student);
});
app.delete('/students/:id',(req,res)=>{
    const studentId= parseInt(req.params.id);
    const studentIndex= Students.findIndex(s=> s.id===studentId);
    if(studentIndex===-1){
        return res.status(404).json({message:'student not found'})
    }
    Students.splice(studentIndex, 1);
    res.json({message:'student deleted'})
})
const login=((req,res,Next)=>{
console.log('login middleware');
Next();
});
const secondMiddleware=((req,res,Next)=>{
    console.log('second middleware');
    Next();
});
app.use(login);
app.use(secondMiddleware);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});