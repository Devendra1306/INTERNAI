import ChatInterface from '../components/chat/ChatInterface'

export default function AssistantPage() {
  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18181B]">AI Career Assistant</h1>
        <p className="text-xs sm:text-sm text-[#71717A] mt-1">
          Chat with your personalized Gemini career coach for interview preparation, resume tuning, and strategy.
        </p>
      </div>

      <ChatInterface />
    </div>
  )
}
