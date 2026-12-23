
const express = require("express");
const { exec } = require("child_process");
const path = require("path");

const app = express();

app.use(express.json());

app.post("/api/execute", (req, res) => {
    const { cmd } = req.body;

    if (!cmd || typeof cmd !== "string") {
        return res.status(400).json({
            output: "No command provided"
        });
    }

    return res.json({
        output: "Command execution omitted",
        command: cmd
    });
});

const frontendPath = path.join(__dirname, "../frontend/dist");

app.use(express.static(frontendPath));

app.get("*", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

const PORT = 8000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kali Terminal running on port ${PORT}`);
});
