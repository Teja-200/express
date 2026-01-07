const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));
let students = ['dhnaush', 'teja', 'john', 'doe'];

function checkStudent(req, res, next) {
    let name = req.params.name;
    if (!name) {
        return res.send("please provide a name");
    }
    if (students.includes(name.toLowerCase())) {
        console.log("the name is in the students list");
        next();
    } else {
        return res.send("the name is not in the students list");
    }
}
app.get('/students/:name', checkStudent, (req, res) => {
    res.send(`welcome ${req.params.name}, you are successfully logged to this website`)
})
app.listen(3000, () => {
    console.log("server is running at http://localhost:3000");
})