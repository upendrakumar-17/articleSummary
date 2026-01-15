// Simple test server
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "TEST SERVER WORKING!" });
});

app.post("/test", (req, res) => {
    res.json({ message: "POST request working", data: req.body });
});

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Test server running on port ${PORT}`);
    console.log(`Try: http://localhost:${PORT}/`);
});
