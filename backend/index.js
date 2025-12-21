import express from "express"
import users from "./users.js"
import { db } from "./db.js"

const app = express()
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Server is ready")
})

// Load test user data
app.get("/api/user", (req, res) => {
    res.send(users)
})

app.get("/lol/idk", (req, res) => {
    res.send("Hullo")
})

// Take user input and save to SQLite database
app.post("/api/user-text", async (req, res) => {
    const { text } = req.body

    if (!text) {
        return res.status(400).json({error: "No text provided"})
    }

    try {
        const result = await db.run(
            "INSERT INTO messages (text) VALUES (?)",
            text
        )
        res.status(201).json({
            message: "Saved to database",
            id: result.lastID,
            text,
        })
    } 

    catch (err) {
        console.error(err)
        res.status(500).json({ error: "Database error"})
    }
})

// Display all messages in the 'messages' DB
app.get("/api/messages", async (req, res) => {
    const messages = await db.all("SELECT * FROM messages ORDER BY created_at DESC")
    res.json(messages)
})

// Delete selected message entry from DB
app.delete("/api/messages/:id", async (req, res) => {
    const { id } = req.params

    try {
        const result = await db.run(
            "DELETE FROM messages WHERE id = ?",
            id
        )

        if (result.changes === 0) {
            return res.status(404).json({ error: "Message not found"})
        }

        res.json({ message: "Message deleted", id})
    }

    catch (err) {
        console.error(err)
        res.status(500).json({ error: "Database error"})
    }

})

const port = 5000

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})