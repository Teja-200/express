const express = require('express');
const app = express();

function tester(req, res, next) {
    console.log("this is a middleware function");
    next();
}
app.get('/', tester, (req, res) => {
    res.send("hello world");
})
app.listen(3000, () => {
    console.log("server is running at http://localhost:3000");
})