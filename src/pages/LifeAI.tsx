import { useState } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export default function LifeAI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Bonjour ! Je suis LIFE AI, ton assistant personnel. Comment puis-je t'aider aujourd'hui ?",
    },
  ])

  const [question, setQuestion] = useState('')

  function sendMessage() {
    if (!question.trim()) return

    setMessages((previous) => [
      ...previous,
      { role: 'user', content: question.trim() },
    ])

    setQuestion('')
  }

  return (
    <section className="module-page ai-page">
      <div className="module-heading">
        <span className="eyebrow">INTELLIGENCE ARTIFICIELLE</span>
        <h1>LIFE AI</h1>
        <p>Ton espace d'assistance personnel.</p>
      </div>

      <div className="ai-chat">
        <div className="ai-chat-header">
          <div className="ai-avatar"><Bot size={22} /></div>
          <div>
            <strong>LIFE AI</strong>
            <span><i /> Assistant personnel</span>
          </div>
          <Sparkles size={20} />
        </div>

        <div className="ai-messages">
          {messages.map((message, index) => (
            <div className={`chat-message ${message.role}`} key={index}>
              {message.content}
            </div>
          ))}
        </div>

        <div className="ai-input-area">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') sendMessage()
            }}
            placeholder="Écris ton message..."
          />
          <button onClick={sendMessage} aria-label="Envoyer">
            <Send size={18} />
          </button>
        </div>
      </div>

      <p className="ai-notice">
        La connexion au service d'intelligence artificielle sera configurée
        dans les paramètres techniques.
      </p>
    </section>
  )
}
