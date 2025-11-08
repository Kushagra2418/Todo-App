function ChatBot() {
  try {
    const [messages, setMessages] = React.useState([]);
    const [input, setInput] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const sendMessage = async () => {
      if (!input.trim()) return;

      const userMessage = { role: 'user', content: input };
      setMessages(prev => [...prev, userMessage]);
      setInput('');
      setLoading(true);

      try {
        const response = await fetch('http://localhost:11434/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'llama2',
            prompt: input,
            stream: false
          })
        });

        const data = await response.json();
        const aiMessage = { role: 'assistant', content: data.response };
        setMessages(prev => [...prev, aiMessage]);
      } catch (error) {
        const errorMsg = { role: 'assistant', content: 'Error connecting to Ollama. Make sure it is running on localhost:11434' };
        setMessages(prev => [...prev, errorMsg]);
      }

      setLoading(false);
    };

    return (
      <div className="card-batman" data-name="chatbot" data-file="components/ChatBot.js">
        <h2 className="text-2xl font-bold text-[#FFD700] mb-4 flex items-center gap-2">
          <div className="icon-message-circle text-2xl"></div>
          Alfred AI Assistant
        </h2>

        <div className="bg-[#1a1a1a] rounded p-4 h-96 overflow-y-auto mb-4 space-y-3">
          {messages.length === 0 && (
            <p className="text-gray-400 text-center">Ask Alfred anything...</p>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs px-4 py-2 rounded ${
                msg.role === 'user' 
                  ? 'bg-[#FFD700] text-[#1a1a1a]' 
                  : 'bg-[#404040] text-gray-200'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#404040] text-gray-200 px-4 py-2 rounded">
                Alfred is thinking...
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask a question..."
            className="flex-1 px-4 py-2 bg-[#1a1a1a] border border-[#404040] rounded text-gray-100 focus:border-[#FFD700] focus:outline-none"
          />
          <button onClick={sendMessage} disabled={loading} className="btn-batman disabled:opacity-50">
            Send
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ChatBot component error:', error);
    return null;
  }
}