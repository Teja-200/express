const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
})

app.post('/login', (req, res) => {
    const { username } = req.body;
    if (!username) {
        return res.send("please provide a username");
    }
    res.cookie("username", username, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000
    });
    res.redirect('/dashboard.html');
})

function isLoggedIn(req, res, next) {
    const username = req.cookies.username;
    if (!username) {
        return res.redirect('/login.html');
    }
    next();
}

app.get('/dashboard', isLoggedIn, (req, res) => {
    res.json({
        message: `welcome to your dashboard, ${req.cookies.username}`
    })
});

app.get('/logout', (req, res) => {
    res.clearCookie("username");
    res.redirect('/login.html');
})
app.listen(3000, () => {
    console.log("the server is running successfully on port http://localhost:3000");
})