import { useState, useRef, useEffect } from 'react'

const SUGGESTIONS = [
  'How can I improve my resume for senior banking roles?',
  'What skills should I develop to advance in finance?',
  'How do I prepare for a job interview in Oman?',
  'What career paths are growing under Oman Vision 2040?',
  'How do I negotiate a better salary?',
  'What are effective networking strategies in the Gulf region?',
]

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 bg-[#c9a84c] rounded-xl flex items-center justify-center">
        <span className="text-[#1e3a5f] font-bold text-xs">CP</span>
      </div>
      <span className="font-semibold">CareerPath AI</span>
    </div>
  )
}

function UserAvatar() {
  return (
    <div className="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
      You
    </div>
  )
}

function CoachAvatar() {
  return (
    <div className="w-8 h-8 rounded-full bg-[#c9a84c] flex items-center justify-center flex-shrink-0 text-[#1e3a5f] text-xs font-bold">
      AI
    </div>
  )
}

function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {isUser ? <UserAvatar /> : <CoachAvatar />}
      <div
        className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-[#1e3a5f] text-white rounded-tr-sm'
            : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm shadow-sm'
        }`}
      >
        <div className="whitespace-pre-wrap">{message.content}</div>
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <CoachAvatar />
      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
        <div className="flex gap-1 items-center h-4">
          {[0, 150, 300].map((delay) => (
            <div
              key={delay}
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Chat({ profile, assessment, onReset }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [showPanel, setShowPanel] = useState(!!assessment)
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const autoResizeTextarea = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 128) + 'px'
  }

  const sendMessage = async (text) => {
    const userText = (text || input).trim()
    if (!userText || streaming) return

    setInput('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'

    const newMessages = [...messages, { role: 'user', content: userText }]
    setMessages(newMessages)
    setStreaming(true)

    // Placeholder for streaming response
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }])

    try {
      const res = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, profile }),
      })

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop()

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          try {
            const data = JSON.parse(line.slice(6))
            if (data.type === 'text') {
              setMessages((prev) => {
                const updated = [...prev]
                updated[updated.length - 1] = {
                  ...updated[updated.length - 1],
                  content: updated[updated.length - 1].content + data.content,
                }
                return updated
              })
            }
          } catch {}
        }
      }
    } catch (err) {
      console.error(err)
      setMessages((prev) => {
        const updated = [...prev]
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          content: 'Sorry, something went wrong. Please check the backend is running.',
        }
        return updated
      })
    } finally {
      setStreaming(false)
      textareaRef.current?.focus()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const isTypingVisible =
    streaming &&
    messages.length > 0 &&
    messages[messages.length - 1]?.role === 'assistant' &&
    messages[messages.length - 1]?.content === ''

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-[#1e3a5f] text-white px-6 py-3 flex items-center justify-between flex-shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="hidden sm:block h-4 w-px bg-white/20 mx-1" />
          <div className="hidden sm:block">
            <p className="text-blue-200 text-xs">
              {streaming ? (
                <span className="animate-pulse">✦ Coach is thinking…</span>
              ) : (
                '● Available now'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {assessment && (
            <button
              onClick={() => setShowPanel((v) => !v)}
              className="text-blue-200 hover:text-white text-xs transition-colors hidden lg:block"
            >
              {showPanel ? '← Hide Assessment' : 'View Assessment →'}
            </button>
          )}
          <button
            onClick={onReset}
            className="text-blue-200 hover:text-white text-xs transition-colors"
          >
            New Session
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Assessment sidebar */}
        {assessment && showPanel && (
          <aside className="w-72 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0 hidden lg:flex flex-col">
            <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8e] text-white">
              <h3 className="font-semibold text-sm">Career Assessment</h3>
              {profile && (
                <p className="text-blue-200 text-xs mt-0.5">
                  {profile.name} · {profile.current_role}
                </p>
              )}
            </div>
            <div className="p-4 flex-1 overflow-y-auto">
              <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">
                {assessment}
              </p>
            </div>
          </aside>
        )}

        {/* Main chat */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 max-w-lg mx-auto">
                <div className="w-16 h-16 bg-gradient-to-br from-[#c9a84c] to-[#b8963e] rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-[#1e3a5f] font-bold text-xl">CP</span>
                </div>
                <h2 className="text-xl font-bold text-[#1e3a5f] mb-2">
                  Hello{profile?.name ? `, ${profile.name}` : ''}! 👋
                </h2>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                  I'm your personal career coach, specialized in Oman and Gulf
                  region careers. Ask me anything about career planning,
                  interviews, skills development, or salary negotiation.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="text-left px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 hover:border-[#1e3a5f] hover:bg-navy-50 hover:text-[#1e3a5f] transition-all"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-3xl mx-auto">
                {messages.map((msg, i) => (
                  <MessageBubble key={i} message={msg} />
                ))}
                {isTypingVisible && <TypingIndicator />}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex-shrink-0 bg-white border-t border-gray-200 px-6 py-4">
            <div className="flex gap-3 max-w-3xl mx-auto">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value)
                  autoResizeTextarea()
                }}
                onKeyDown={handleKeyDown}
                placeholder="Ask your career coach anything…"
                rows={1}
                disabled={streaming}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/40 focus:border-[#1e3a5f] disabled:opacity-50 transition-colors overflow-hidden"
                style={{ minHeight: '44px', maxHeight: '128px' }}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || streaming}
                className="bg-[#1e3a5f] text-white w-11 h-11 rounded-xl hover:bg-[#2d5a8e] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0 flex items-center justify-center self-end"
                aria-label="Send message"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">
              Enter to send · Shift+Enter for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
