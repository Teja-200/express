const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.get('/students/:name', (req, res) => {
    let name = req.params.name;
    res.send(`welcome to the student portal, ${name}`);
})
app.listen(4000, () => {
    console.log("server is running at port 4000");
})
let student = [
    { name: "teja", age: 22 },
    { name: "john", age: 23 },
];
app.get('/students', (req, res) => {
    let name = req.query.name;
    let studentData = student.find(s => s.name === name);
    if (studentData) {
        res.send(studentData);
    } else {
        res.send(`student with name ${name} not found`);
    }
})