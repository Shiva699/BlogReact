import React, { useState } from 'react'

const topics = [
  'AI in healthcare',
  'Machine learning basics',
  'Natural language processing',
  'Computer vision trends',
  'AI ethics and safety',
  'Generative AI applications',
  'AI for business automation',
  'Future of artificial intelligence',
]

const App = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Submitted:', { name, email })
    setName('')
    setEmail('')
  }

  return (
    <div>
      <h1>AI Blogs Topics</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
      <ul>
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
