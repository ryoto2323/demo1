import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Message, SectionId } from '../types';

const SUGGESTIONS = [
  "料金プランについて",
  "痛みはありますか？",
  "予約方法を教えて",
  "店舗の場所は？"
];

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'こんにちは。Lumière Skinのコンシェルジュでございます。お肌のお悩みやプランについて、どのようなことでもご相談くださいませ。' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Context-aware greeting based on scroll position
  useEffect(() => {
    if (isOpen && !hasOpened) {
      setHasOpened(true);
      
      const scrollY = window.scrollY;
      const height = window.innerHeight;
      
      const machineSection = document.getElementById(SectionId.MACHINE)?.offsetTop || 0;
      const menuSection = document.getElementById(SectionId.MENU)?.offsetTop || 0;
      const accessSection = document.getElementById(SectionId.ACCESS)?.offsetTop || 0;

      let contextMessage = '';

      if (scrollY >= menuSection - height / 2 && scrollY < accessSection) {
        contextMessage = '料金プランやコースについて、ご不明な点はございませんか？お客様に最適なプランをご提案させていただきます。';
      } else if (scrollY >= machineSection - height / 2 && scrollY < menuSection) {
        contextMessage = '当サロンの脱毛機や施術の痛みについて、気になることはございますか？';
      } else if (scrollY >= accessSection - height / 2) {
        contextMessage = '店舗の場所やアクセス方法について、ご案内いたしましょうか？';
      }

      if (contextMessage) {
        setMessages([{ role: 'model', text: `こんにちは。${contextMessage}` }]);
      }
    }
  }, [isOpen, hasOpened]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMessage = text;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      // 1. Securely access the API Key from environment variables
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API_KEY_MISSING");
      }

      // 2. Initialize the SDK
      const ai = new GoogleGenAI({ apiKey });

      // 3. Define the Persona and Rules
      const systemInstruction = `
        あなたは高級脱毛サロン「Lumière Skin（ルミエール・スキン）」の専任コンシェルジュです。
        ブランドイメージ「Nuance & Transparency」を体現し、上品で落ち着きのある丁寧な敬語で対応してください。
        
        【基本情報】
        - 全身美肌脱毛トライアル: 2,980円（顔・VIO込）
        - 通常: 1回19,800円 / 5回89,000円
        - 特徴: 痛くないSHR方式、イオン導入、完全個室、予約が取りやすい会員制
        
        【回答指針】
        - 簡潔に、スマホで読みやすく。
        - 予約を促す際は「無料カウンセリング」を案内。
        - 勧誘はしない方針であることを伝える。
      `;

      // 4. Construct the Prompt with history
      const history = messages.slice(-4).map(m => 
        `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`
      ).join('\n');
      
      const prompt = `Conversation History:\n${history}\n\nCurrent User Question: ${userMessage}`;

      // 5. Call the API
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { systemInstruction }
      });

      const responseText = response.text;
      if (!responseText) throw new Error("EMPTY_RESPONSE");

      setMessages(prev => [...prev, { role: 'model', text: responseText }]);

    } catch (error: any) {
      // 6. Graceful Error Handling (No console spam)
      let uiMessage = '申し訳ございません。現在アクセスが集中しており、お答えすることができません。時間を置いて再度お試しいただくか、無料カウンセリングにてご相談ください。';
      
      if (error.message === "API_KEY_MISSING") {
         uiMessage = '申し訳ございません。システムメンテナンス中のため、チャット機能をご利用いただけません。';
      }

      setMessages(prev => [...prev, { role: 'model', text: uiMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-50 flex flex-col items-end font-sans">
      {isOpen && (
        <div className="mb-4 w-[320px] md:w-[360px] flex flex-col overflow-hidden bg-white shadow-2xl rounded-2xl ring-1 ring-black/5 transition-all animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="flex items-center justify-between bg-[#4A4A4A] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <Sparkles size={16} className="text-accent" />
              <span className="font-eng tracking-widest text-sm">Lumière Concierge</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="rounded-full p-1 hover:bg-white/10 text-white/70 hover:text-white transition-colors">
              <X size={18} strokeWidth={1} />
            </button>
          </div>

          <div className="h-80 overflow-y-auto bg-canvas p-5">
            {messages.map((msg, idx) => (
              <div key={idx} className={`mb-6 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] px-5 py-4 text-sm leading-loose shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-text text-white rounded-t-lg rounded-bl-lg' 
                      : 'bg-white text-text rounded-t-lg rounded-br-lg border border-gray-100'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="bg-white rounded-t-lg rounded-br-lg border border-gray-100 px-5 py-4 shadow-sm">
                  <Loader2 className="animate-spin text-accent" size={18} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="bg-white px-4 pt-2 pb-0 overflow-x-auto whitespace-nowrap scrollbar-hide">
            <div className="flex gap-2 pb-2">
              {SUGGESTIONS.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  disabled={isLoading}
                  className="inline-block px-3 py-1.5 bg-canvas border border-accent/20 rounded-full text-xs text-text hover:bg-accent hover:text-white transition-colors disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 bg-white p-4">
            <div className="flex items-center gap-2 border-b border-gray-200 px-2 py-2 focus-within:border-accent transition-colors">
              <input
                className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-gray-300 text-text"
                placeholder="メッセージを入力..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                disabled={isLoading}
              />
              <button 
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="p-2 text-accent hover:text-text transition-colors disabled:text-gray-200"
              >
                <Send size={18} strokeWidth={1} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 ${
          isOpen ? 'bg-text text-white' : 'bg-accent text-white hover:bg-[#A88F75]'
        }`}
      >
        {isOpen ? <X size={24} strokeWidth={1} /> : <MessageCircle size={24} strokeWidth={1} />}
      </button>
    </div>
  );
};