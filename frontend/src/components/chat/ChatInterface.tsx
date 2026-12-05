import { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, Sparkles, Loader2, RotateCcw } from 'lucide-react'
import { assistantService } from '../../services/api'
import type { ChatMessage } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../ui/Button'

export default function ChatInterface() {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'assistant'; text: string; time?: string }>>([])
  const [input, setInput] = useState('')
  const [sessionId, setSessionId] = useState<string | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useAuth()

  const suggestedPrompts = [
    'Find top internships that match my skills',
    'How can I improve my resume for AI/ML roles?',
    'What skills should I learn for Full Stack internships?',
    'Prepare me for a Python developer technical interview',
    'Suggest portfolio projects that impress tech recruiters',
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input
    if (!textToSend.trim() || isLoading) return

    setInput('')
    setMessages((prev) => [...prev, { sender: 'user', text: textToSend.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }])
    setIsLoading(true)

    try {
      const res = await assistantService.chat(textToSend.trim(), sessionId)
      if (res.session_id) {
        setSessionId(res.session_id)
      }
      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: res.response,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: 'I apologize, but I encountered an error connecting to Gemini. Please verify your connection or try again.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewChat = () => {
    setMessages([])
    setSessionId(undefined)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8.5rem)] bg-white border border-border rounded-2xl shadow-sm overflow-hidden">
      {/* Chat Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-[#FAFAFC]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-magenta flex items-center justify-center text-white shadow-magenta">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#18181B] flex items-center gap-1.5">
              InternMatch Career Assistant
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FDF2F8] text-[#C026D3] border border-[#f0abfc]">
                <Sparkles className="w-2.5 h-2.5" />
                Gemini AI
              </span>
            </h3>
            <p className="text-xs text-[#71717A]">
              Personalized career coaching, resume critique, and interview prep
            </p>
          </div>
        </div>

        <button
          onClick={handleNewChat}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#71717A] hover:text-[#D946EF] hover:bg-[#FDF2F8] rounded-lg transition-colors border border-border"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          New Chat
        </button>
      </div>

      {/* Message History */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FDF2F8] text-[#D946EF] flex items-center justify-center shadow-sm">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-base text-[#18181B]">
                How can I assist your career today, {user?.full_name?.split(' ')[0] || 'there'}?
              </h4>
              <p className="text-xs text-[#71717A] mt-1">
                Ask me about internship opportunities, skills to prioritize, resume enhancements, or interview preparation.
              </p>
            </div>

            {/* Suggested Prompt Chips */}
            <div className="flex flex-col w-full gap-2 pt-2">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="text-left text-xs p-3 rounded-xl border border-border bg-[#FAFAFC] hover:border-[#D946EF] hover:bg-[#FDF2F8] text-[#18181B] transition-all"
                >
                  💬 {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-magenta text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#D946EF] text-white shadow-magenta'
                    : 'bg-[#FAFAFC] border border-border text-[#18181B]'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                {msg.time && (
                  <div
                    className={`text-[10px] mt-1.5 text-right font-medium ${
                      msg.sender === 'user' ? 'text-white/80' : 'text-[#71717A]'
                    }`}
                  >
                    {msg.time}
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-[#18181B] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-magenta text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-[#FAFAFC] border border-border rounded-2xl px-4 py-3 text-xs text-[#71717A] flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D946EF]" />
              Gemini is thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSend()
        }}
        className="p-4 border-t border-border bg-white flex items-center gap-3"
      >
        <input
          type="text"
          placeholder="Ask anything about your career, resume, or internship applications..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
          className="flex-1 text-xs sm:text-sm px-4 py-3 bg-[#FAFAFC] border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D946EF] focus:bg-white transition-all"
        />
        <Button
          type="submit"
          variant="primary"
          disabled={!input.trim() || isLoading}
          className="px-4 py-3 flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  )
}
