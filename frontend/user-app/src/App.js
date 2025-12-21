import React, { useEffect, useState } from 'react'

const App = () => {

  const [user, setUsers] = useState([])
  const [showUsers, setShowUsers] = useState(false)
  const [message, setMessage] = useState([])
  const [inputText, setInputText] = useState("")


  const toggleUsers = () => {
    if (!showUsers && user.length === 0) {
      fetch("/api/user")
      .then(res => res.json())
      .then(json => setUsers(json))
    }

    setShowUsers(prev => !prev)
  }

  const seeMessages = async () => {
    const res = await fetch("/api/messages")
    const data = await res.json()
    setMessage(data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch("api/user-text", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({text: inputText}),
      })

      if (response.ok) {
        const result = await response.json()
        console.log("Success", result)
        //alert("Text received by server!")
        setInputText("")
        seeMessages()
      }

      else {
        console.error("Server error")
      }
    }

    catch (error) {
      console.error("Network error: ", error)
    }
  }

  const deleteMessage = async (id) => {
    const res = await fetch(`/api/messages/${id}`, {
      method: "DELETE"
    })

    if (res.ok) {
      setMessage(prev => prev.filter(msg => msg.id !== id))
    }

    else {
      console.error("Failed to delete message")
    }
  }

  return (
    <div>
      {/* <button onClick={toggleUsers}>
        {showUsers ? "Hide Users" : "Show Users"}
      </button> */}

      <button onClick={seeMessages}>
        Load Messages
      </button>

      <form onSubmit={handleSubmit}>
        <label>
          Enter Text:
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </label>
        <button type="submit">
          Send
        </button>
      </form>

      {/* Messages */}
      <div>
        {message.map((msg) => (
          <div
            key={msg.id}
            style={{
              border: "2px solid lightblue",
              width: "500px",
              marginTop: "10px",
              padding: "8px",
            }}
          >
            <p>{msg.text}</p>
            <small>{msg.created_at}</small>
            
            <br />

            <button onClick={() => deleteMessage(msg.id)}
              style={{
                marginTop: "5px",
                backgroundColor: "hotpink",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Users */}
      {/* {showUsers &&
        user.map((user) => (
          <div
            key={user.id}
            style={{ border: "1px solid blue", width: "500px" }}
          >
            <h1>Name: {user.name}</h1>
            <h1>Username: {user.username}</h1>
            <h1>Email: {user.email}</h1>
          </div>
        ))} */}
    </div>
  )
}

export default App