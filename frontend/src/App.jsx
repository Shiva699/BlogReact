import React from 'react'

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
  return (
    <div>
      <h1>AI Blogs Topics</h1>
      <ul>
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
