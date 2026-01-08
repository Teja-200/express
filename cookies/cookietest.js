const express = require('express');
const cookieparser = require('cookie-parser');
const app = express();
app.use(cookieparser());

app.get('/login', (req, res) => {
    res.cookie("user", "teja", {
        httpOnly: true,
        maxAge: 60 * 60 * 1000
    })
    res.send("cookie has been set");
})

app.get('/dashboard', (req, res) => {
    let user = req.cookies.user;
    if (!user) {
        res.send("please login to access dashboard");
    } else {
        res.send(`welcome to the dashboard ${user}`);
    }
})
app.get('/logout', (req, res) => {
    res.clearCookie("user");
    res.send("you have been logged out succesfully");
})
app.listen(3000, () => {
    console.log("server is running at http://localhost:3000");
})