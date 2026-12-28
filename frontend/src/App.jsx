 import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  async function sendMessage() {
    if (message.trim() === '') return

    const userMessage = message
    setLoading(true)
    setMessages([...messages, { text: userMessage, sender: 'user' }])
    setMessage('')

    try {
      const response = await axios.post('http://127.0.0.1:8000/', {
        message: userMessage,
        history: messages.map(msg => ({
  role: msg.sender === 'user' ? 'user' : 'model',
  text: msg.text
}))
      })

      setMessages(prev => [
        ...prev,
        { text: response.data.reply, sender: 'bot' }
      ])
      setLoading(false)
   
      
    } catch (error) {
      console.error(error)
      setMessages(prev => [
        ...prev,
        { text: 'Oops! Could not connect to the server.', sender: 'bot' }
      ])
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="chat-card">
        <header>
          <div className="avatar">✦</div>
          <div>
            <h1>Chatspace</h1>
            <span>● Connected and ready</span>
          </div>
          <button onClick={() => setMessages([])}>
  + New Chat
</button>
        </header>

        <div className="messages">
          {messages.length === 0 && (
            <div className="welcome">
              <h2>Hey there! 👋</h2>
              <p>Send a message to start chatting.</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {loading && (
  <div className="message bot">
    Thinking...
  </div>
)}
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Type something..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage}>➤</button>
        </div>
      </div>
    </div>
  )
}

export default App