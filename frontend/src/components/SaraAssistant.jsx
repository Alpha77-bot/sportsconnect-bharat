import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, User, ChevronRight } from 'lucide-react';
import { api } from '../api';

export function SaraAssistant({ onNavigateTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'sara',
      text: "👋 Hi! I'm **SARA** (SportsConnect Recommendation & Support Assistant). How can I help you play today?",
      quick_prompts: [
        "Find a football game tonight",
        "Book a badminton court",
        "Find players nearby",
        "Explain Player Chemistry",
        "How does Gully Mode work?"
      ]
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (textToSend) => {
    const text = textToSend || inputMsg;
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInputMsg('');
    setLoading(true);

    try {
      const data = await api.saraChat(text);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'sara',
          text: data.response,
          quick_prompts: data.quick_prompts
        }
      ]);

      // Execute navigation trigger if provided
      if (data.action && data.action.type === 'NAVIGATE' && onNavigateTab) {
        onNavigateTab(data.action.tab, data.action.sport_id);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'sara',
          text: "SARA is operating in offline assistance mode. I can help you find a game, explore venues, or explain SportsConnect Bharat features!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Assistant Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 border-2 border-white"
        title="Ask SARA AI Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* Assistant Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-full max-w-sm sm:max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[520px] animate-in fade-in slide-in-from-bottom-5">
          
          {/* Header */}
          <div className="bg-[#0F172A] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] flex items-center justify-center text-white font-extrabold text-lg">
                🤖
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                  SARA Assistant <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] px-1.5 py-0.2 rounded font-bold">ONLINE</span>
                </h3>
                <p className="text-[10px] text-slate-300">Support • Navigation • Recommendations</p>
              </div>
            </div>

            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-xs ${
                    m.sender === 'user'
                      ? 'bg-[#FF6B00] text-white font-medium rounded-br-none shadow-sm'
                      : 'bg-white text-slate-800 border border-slate-200 font-medium rounded-bl-none shadow-sm'
                  }`}
                >
                  {m.text}
                </div>

                {/* Quick Action Chips */}
                {m.quick_prompts && m.quick_prompts.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {m.quick_prompts.map((prompt, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => handleSend(prompt)}
                        className="text-[11px] font-bold bg-white text-slate-700 hover:bg-[#FF6B00] hover:text-white border border-slate-200 rounded-lg px-2.5 py-1 transition-all shadow-2xs flex items-center gap-1"
                      >
                        <span>{prompt}</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-400 font-bold bg-white p-3 rounded-2xl border border-slate-200 w-max">
                <Sparkles className="w-4 h-4 text-[#FF6B00] animate-spin" />
                <span>SARA is querying sports database...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask SARA anything about games or turfs..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-800 text-xs font-medium outline-none focus:border-[#FF6B00] focus:bg-white"
            />
            <button
              type="submit"
              disabled={!inputMsg.trim() || loading}
              className="w-9 h-9 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center disabled:opacity-40 hover:bg-[#E05D00] shadow-sm transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
