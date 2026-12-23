
const express = require("express");
const { exec } = require("child_process");
const path = require("path");
const os = require("os");

const app = express();

app.use(express.json({ limit: "10kb" }));

app.post("/api/execute", (req, res) => {
    const { cmd } = req.body;

    if (!cmd || typeof cmd !== "string" || !cmd.trim()) {
        return res.status(400).json({
            output: "Please enter a command."
        });
    }

    exec(
        cmd,
        {
            cwd: os.homedir(),
            timeout: 10000,
            maxBuffer: 1024 * 1024,
            shell: "/bin/bash"
        },
        (error, stdout, stderr) => {
            if (error && error.killed) {
                return res.json({
                    output: "Command timed out after 10 seconds."
                });
            }

            res.json({
                output: [stdout, stderr].filter(Boolean).join("\n") ||
                    (error ? error.message : "Command executed successfully."),
                exitCode: error ? error.code : 0
            });
        }
    );
});

const frontendPath = path.join(__dirname, "../frontend/dist");

app.use(express.static(frontendPath));

app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

const PORT = 8000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kali Terminal running on port ${PORT}`);
});
