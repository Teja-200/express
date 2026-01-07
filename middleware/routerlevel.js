const express = require('express');
const app = express();
const adminRouter = express.Router();
app.use(express.urlencoded({ extended: true }));
let users = ['alice', 'bob', 'charlie', 'dave'];

function verifyUser(req, res, next) {
    let name = req.params.name;
    if (!name) {
        return res.send("please provide a name");
    }
    if (users.includes(name.toLowerCase())) {
        console.log("the user is verified");
        next();
    } else {
        return res.send("user not found");
    }
}
adminRouter.get('/dashboard/:name', verifyUser, (req, res) => {
    res.send(`welcome ${req.params.name}, to the admin dashboard`);
});
adminRouter.get('/settings/:name', verifyUser, (req, res) => {
    res.send(`welcome ${req.params.name}, to the admin settings`);
});
app.get('/', (req, res) => {
    res.send('Welcome to the main page');
});
app.use('/admin', adminRouter);
app.listen(3000, () => {
    console.log("server is running at http://localhost:3000");
})