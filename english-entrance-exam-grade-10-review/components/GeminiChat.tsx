
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const GeminiChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Chào bạn! Mình là Gia Sư AI. Bạn cần giải thích cấu trúc nào trong chương trình ôn thi vào 10, hay muốn mình cho ví dụ thực hành không?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `
            Bạn là một gia sư tiếng Anh chuyên ôn thi vào lớp 10 tại Việt Nam.
            Hãy giải thích các cấu trúc ngữ pháp một cách dễ hiểu, chính xác theo chương trình học.
            Ưu tiên sử dụng tiếng Việt để giải thích. 
            Cung cấp các ví dụ song ngữ Anh-Việt.
            Dựa trên các chủ điểm: Thì động từ, Câu bị động, Câu điều kiện, Câu tường thuật, Mệnh đề quan hệ, So sánh.
          `
        }
      });

      const text = response.text || "Xin lỗi, mình gặp chút trục trặc khi suy nghĩ. Thử lại sau nhé!";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Lỗi kết nối. Vui lòng kiểm tra lại mạng hoặc khóa API của bạn." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] min-h-[500px] bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xl animate-in zoom-in-95 duration-300">
      <div className="bg-slate-900 p-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg">✨</div>
        <div>
          <h3 className="text-white font-bold text-sm">AI Tutor (Gemini 3)</h3>
          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Gia sư trực tuyến 24/7</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`
              max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed
              ${msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none shadow-md shadow-blue-200' 
                : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none shadow-sm'}
            `}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Ví dụ: Giải thích câu điều kiện loại 2..."
            className="w-full pl-4 pr-14 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center">AI có thể đưa ra câu trả lời không chính xác. Hãy kiểm tra lại với sách giáo khoa.</p>
      </div>
    </div>
  );
};

export default GeminiChat;
