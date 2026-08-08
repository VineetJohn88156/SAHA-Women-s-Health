import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot, User, RefreshCw, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Language, ChatMessage } from '../types';
import { translations } from '../data/translations';

interface AiChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const AiChatDrawer: React.FC<AiChatDrawerProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const t = translations[lang].aiModal;
  const isHindi = lang === 'hi';

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: isHindi
        ? 'नमस्ते! मैं "साहा" की डॉक्टर-अनुमोदित एआई स्वास्थ्य सहायक (सखी) हूँ। आप मुझसे पीरियड साइकिल, ओव्यूलेशन, पीसीओएस, फर्टिलिटी या स्वास्थ्य से संबंधित कोई भी प्रश्न पूछ सकती हैं।'
        : "Hello! I am Saha's Doctor-approved AI Health Companion (Sakhi). Ask me anything about period cycles, ovulation forecasts, PCOS, fertility care, or general women's wellness!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          language: lang,
        }),
      });

      const data = await response.json();
      const botReply = data.reply || (isHindi ? 'क्षमा करें, मैं इस प्रश्न का उत्तर संसाधित नहीं कर सकी। कृपया पुनः प्रयास करें।' : 'Sorry, I could not process that query. Please try again.');

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: isHindi
          ? 'पीरियड चक्र और ओव्यूलेशन के बारे में सटीक सलाह के लिए कृपया साहा स्मार्ट कैलकुलेटर या हमारे डॉक्टर परामर्श अनुभाग का उपयोग करें।'
          : 'For specific guidance regarding your cycle or fertility, please try our Saha Calculator or book a direct doctor consultation.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      
      {/* Drawer Container */}
      <div className="bg-white w-full sm:w-[480px] h-full shadow-2xl flex flex-col justify-between border-l border-purple-100 animate-slideLeft relative">
        
        {/* Header Bar */}
        <div className="p-5 bg-gradient-to-r from-purple-700 via-pink-600 to-purple-800 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl shadow-inner">
              🌸
            </div>
            <div>
              <h3 className="font-extrabold text-base flex items-center space-x-1">
                <span>{t.title}</span>
                <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-pulse" />
              </h3>
              <p className="text-[11px] text-purple-100 font-medium flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-emerald-300" />
                <span>{t.subtitle}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Prompt Pills */}
        <div className="p-3 bg-purple-50/90 border-b border-purple-100 flex items-center space-x-2 overflow-x-auto no-scrollbar">
          {t.suggestedPills.map((pill, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(pill)}
              className="px-3 py-1.5 rounded-full bg-white text-purple-900 border border-purple-200 text-xs font-medium whitespace-nowrap hover:bg-purple-100 transition-colors shadow-2xs"
            >
              💡 {pill}
            </button>
          ))}
        </div>

        {/* Message Feed Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-2.5 ${
                  isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isUser
                      ? 'bg-purple-700 text-white'
                      : 'bg-gradient-to-tr from-pink-500 to-purple-600 text-white shadow-xs'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : '🌸'}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[82%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-2xs ${
                    isUser
                      ? 'bg-purple-700 text-white rounded-tr-none'
                      : 'bg-white text-gray-800 border border-purple-100 rounded-tl-none font-medium'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  <span
                    className={`block text-[9px] mt-1.5 text-right font-semibold ${
                      isUser ? 'text-purple-200' : 'text-gray-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-2 text-purple-700 text-xs font-semibold p-2">
              <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center animate-spin">
                <RefreshCw className="w-3.5 h-3.5" />
              </div>
              <span>{isHindi ? 'एआई डॉक्टर उत्तर लिख रही हैं...' : 'AI Doctor is generating response...'}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-purple-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 px-4 py-3 rounded-2xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 text-xs font-medium"
            />

            <button
              type="submit"
              disabled={!inputMessage.trim() || loading}
              className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-3 rounded-2xl hover:shadow-md disabled:opacity-50 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[10px] text-gray-400 text-center mt-2">
            🔒 {isHindi ? 'गोपनीय व सुरक्षित • आपात स्थिति में डॉक्टर से संपर्क करें' : 'Private & Secure • For emergency symptoms consult a hospital directly'}
          </p>
        </div>

      </div>
    </div>
  );
};
