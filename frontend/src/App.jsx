
import { useState } from "react";
import "./App.css";

function App() {
    const [cmd, setCmd] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);

    const executeCommand = async (e) => {
        e.preventDefault();

        if (!cmd.trim()) return;

        setLoading(true);

        try {
            const response = await fetch("/api/execute", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ cmd })
            });

            const data = await response.json();
            setOutput(data.output || "No output");
        } catch (error) {
            setOutput("Connection error: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="terminal-container">

            <div className="terminal-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>

                <h2>Kali Terminal</h2>
            </div>

            <form onSubmit={executeCommand}>
                <div className="command-input">

                    <span>kali@kali:~$</span>

                    <input
                        type="text"
                        value={cmd}
                        onChange={(e) => setCmd(e.target.value)}
                        placeholder="Enter Linux command..."
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Running..." : "Execute"}
                    </button>

                </div>
            </form>

            <div className="terminal-output">
                <pre>{output}</pre>
            </div>

        </div>
    );
}

export default App;
