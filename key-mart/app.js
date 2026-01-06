const express = require("express");
const app = express();

const products = require("./products");

app.use(express.static("public"));

app.get("/search", (req, res) => {
    const q = req.query.q;

    if (!q) {
        return res.json({ error: "Enter id, product name, or stall" });
    }

    const query = q.toLowerCase();

    const results = products.filter(p =>
        p.id.toString() === query ||
        p.name.toLowerCase().includes(query) ||
        p.stall.toLowerCase().includes(query)
    );

    if (results.length === 0) {
        return res.json({ error: "No matching data found" });
    }

    res.json(results);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});