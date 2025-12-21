import sqlite3 from "sqlite3"
import { open } from "sqlite"

export const db = await open({
    filename: "./messages.db",
    driver: sqlite3.Database,
})

await db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`)