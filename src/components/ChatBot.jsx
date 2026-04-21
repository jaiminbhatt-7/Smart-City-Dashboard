import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader, Bot } from 'lucide-react';
import { HfInference } from '@huggingface/inference';
import '../chatbot.css';

const hf = new HfInference(import.meta.env.VITE_HF_TOKEN);

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello! I'm your Smart City Assistant. Whatever data is on your dashboard, I can answer questions about it. Ask me anything!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      // 1. Reads all global data variables.
      const data = window.dashboardData;
      
      // 2. Builds the context string
      const weatherData = data.weather || {};
      const rates = data.currency || {};
      const citizenRaw = data.citizen || {};
      const citizen = {
        name: citizenRaw.name ? `${citizenRaw.name.first} ${citizenRaw.name.last}` : "Unknown",
        city: citizenRaw.location ? citizenRaw.location.city : "Unknown",
        email: citizenRaw.email || "Unknown"
      };
      const factData = data.fact || {};

      const liveContext = `
You are a helpful SmartCity assistant.
Answer based on only the following live data from the dashboard.

WEATHER: Temperature is ${weatherData.temperature}℃,
Wind speed is ${weatherData.windspeed} km/h

CURRENCY: 1 INR = ${rates.USD} USD,
          1 INR = ${rates.EUR} EUR,
          1 INR = ${rates.GBP} GBP
        
CITIZEN ON SCREEN: ${citizen.name},
from ${citizen.city},
email: ${citizen.email}
CITY FACT: ${factData.text}

If user asks something else, politely say you only know about the dashboard data.
`;

      // 3. Sends context + user question to your chosen LLM API
      const response = await hf.chatCompletion({
        model: "HuggingFaceH4/zephyr-7b-beta",
        messages: [
          { role: 'system', content: liveContext },
          ...messages.slice(-4).map(m => ({ role: m.role, content: m.text })), // limit history to avoid breaking token limits
          { role: 'user', content: userMsg }
        ],
        max_tokens: 250,
      });

      // 4. Displays the reply in the chat window
      const reply = response.choices[0].message.content;
      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
      
    } catch (err) {
      console.error("ChatBot error details:", err);
      if (err.message && err.message.includes("token")) {
        setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I require a valid Hugging Face Token in the .env file to function." }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I am facing connectivity issues at the moment. Please try again." }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        className={`chatbot-toggle ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare size={24} />
      </button>

      <div className={`chatbot-window glass-card ${isOpen ? 'active' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-title">
            <Bot size={20} />
            <span>City Assistant</span>
          </div>
          <button className="btn-icon small" onClick={() => setIsOpen(false)}>
            <X size={16} />
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message-wrapper ${msg.role}`}>
              <div className="message-bubble">{msg.text}</div>
            </div>
          ))}
          {isLoading && (
            <div className="message-wrapper assistant">
              <div className="message-bubble typing">
                <Loader size={16} className="spin" /> Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={sendMessage} className="chatbot-input-area">
          <input 
            type="text" 
            placeholder="Ask about the weather, currency..." 
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button type="submit" disabled={!input.trim() || isLoading} className="btn-send">
            <Send size={18} />
          </button>
        </form>
      </div>
    </>
  );
}
