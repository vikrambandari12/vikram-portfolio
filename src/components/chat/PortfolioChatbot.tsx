import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  RotateCcw,
  User,
  ArrowDown,
  ExternalLink,
  ChevronDown,
  Download,
  Mail,
  AlertCircle
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isError?: boolean;
}

const SUGGESTED_QUESTIONS = [
  "What is Vikram's tech stack?",
  "Tell me about his microservices experience",
  "Has he worked on fintech projects?",
  "How can I contact Vikram?"
];

export const PortfolioChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedBefore, setHasOpenedBefore] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Hi there! I am **Vikram Bandari's AI Assistant**.\n\nI can answer any questions about Vikram's **4.7+ years of experience**, **.NET 8/10 & microservices stack**, **fintech architecture projects**, and **contact information**.\n\nHow can I help you today?`,
      timestamp: formatTime(new Date())
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0);
      setHasOpenedBefore(true);
      // Focus input after opening animation
      const timer = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const rawText = textToSend || inputMessage;
    const text = rawText.trim();
    if (!text || isLoading) return;

    if (text.length > 500) {
      alert('Message must be 500 characters or fewer.');
      return;
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: formatTime(new Date())
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Build lightweight conversation history for backend context
      const historyPayload = messages
        .filter((m) => !m.isError)
        .slice(-6)
        .map((m) => ({
          role: m.role,
          content: m.content
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historyPayload
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      const replyText = data.reply || "I'm ready to answer any questions about Vikram's technical background and projects.";

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: formatTime(new Date())
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `Sorry, I encountered a temporary connection issue (${err.message || 'Network error'}). Please try again or feel free to contact Vikram directly!`,
        timestamp: formatTime(new Date()),
        isError: true
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        content: `Conversation reset. Feel free to ask anything about **Vikram Bandari's** skills, projects, or background!`,
        timestamp: formatTime(new Date())
      }
    ]);
  };

  const handleQuickScroll = (id: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 250);
  };

  // Simple and safe inline markdown renderer for bullets, bold, links, code
  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');

    return lines.map((line, lineIdx) => {
      if (!line.trim()) {
        return <div key={lineIdx} className="h-2" />;
      }

      // Check bullet points
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
      const cleanLine = isBullet ? line.trim().substring(2) : line;

      // Parse bold **text**, code `text`, and markdown links [text](url)
      const parts: React.ReactNode[] = [];
      const regex = /(\*\*.*?\*\*|`.*?`|\[.*?\]\(.*?\))/g;
      let lastIndex = 0;
      let match;

      while ((match = regex.exec(cleanLine)) !== null) {
        if (match.index > lastIndex) {
          parts.push(cleanLine.substring(lastIndex, match.index));
        }

        const token = match[0];
        if (token.startsWith('**') && token.endsWith('**')) {
          parts.push(
            <strong key={`b-${match.index}`} className="font-bold text-white">
              {token.slice(2, -2)}
            </strong>
          );
        } else if (token.startsWith('`') && token.endsWith('`')) {
          parts.push(
            <code
              key={`c-${match.index}`}
              className="px-1.5 py-0.5 rounded bg-dark-950 font-mono text-[11px] text-cyan-300 border border-cyan-500/30"
            >
              {token.slice(1, -1)}
            </code>
          );
        } else if (token.startsWith('[') && token.includes('](')) {
          const split = token.slice(1, -1).split('](');
          const label = split[0];
          const href = split[1];
          parts.push(
            <a
              key={`a-${match.index}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline font-medium inline-flex items-center gap-0.5"
            >
              <span>{label}</span>
              <ExternalLink className="w-2.5 h-2.5 inline" />
            </a>
          );
        }

        lastIndex = regex.lastIndex;
      }

      if (lastIndex < cleanLine.length) {
        parts.push(cleanLine.substring(lastIndex));
      }

      if (isBullet) {
        return (
          <div key={lineIdx} className="flex items-start gap-2 my-1 pl-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
            <div className="flex-1 leading-relaxed">{parts}</div>
          </div>
        );
      }

      return (
        <p key={lineIdx} className="leading-relaxed my-0.5">
          {parts}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {/* Subtle helper tooltip when closed */}
        {!isOpen && !hasOpenedBefore && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.4 }}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-dark-900 border border-cyan-500/40 shadow-xl shadow-cyan-500/10 text-xs text-slate-200"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span>Have questions? Ask Vikram's AI</span>
          </motion.div>
        )}

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group p-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 text-dark-950 shadow-glow-cyan flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-cyan-300"
          aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
          title="Chat with Vikram's AI Assistant"
        >
          {/* Pulsing halo */}
          <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 blur-sm opacity-70 group-hover:opacity-100 transition duration-300 animate-pulse-slow" />

          <span className="relative flex items-center justify-center">
            {isOpen ? (
              <X className="w-6 h-6 text-dark-950 font-bold" />
            ) : (
              <>
                <Bot className="w-6 h-6 text-dark-950" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-dark-900" />
                  </span>
                )}
              </>
            )}
          </span>
        </motion.button>
      </div>

      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[580px] max-h-[82vh] bg-dark-950/95 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-dark-900/90 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-indigo-500/30 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-glow-cyan">
                  <Bot className="w-4 h-4" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-dark-950 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-white text-xs sm:text-sm tracking-tight">
                      Vikram AI Assistant
                    </h3>
                    <span className="px-1.5 py-0.2 rounded bg-cyan-500/10 border border-cyan-500/30 text-[9px] font-mono text-cyan-400">
                      GEMINI
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Portfolio Knowledge Base Online
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
                  title="Clear conversation"
                  aria-label="Clear chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
                  title="Close assistant"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs text-slate-200">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div className="flex items-end gap-1.5 max-w-[88%]">
                    {msg.role === 'assistant' && (
                      <div className="w-6 h-6 rounded-lg bg-dark-900 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0 mb-1">
                        <Bot className="w-3 h-3" />
                      </div>
                    )}

                    <div
                      className={`rounded-2xl p-3 shadow-md ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-dark-950 font-medium rounded-br-sm'
                          : msg.isError
                          ? 'bg-rose-950/40 border border-rose-500/40 text-rose-200 rounded-bl-sm'
                          : 'bg-dark-900/90 border border-white/10 text-slate-200 rounded-bl-sm'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                      ) : (
                        <div className="space-y-1 text-slate-200">
                          {renderFormattedContent(msg.content)}
                        </div>
                      )}

                      {/* Quick Navigation Action Pills inside Assistant replies */}
                      {msg.role === 'assistant' && (msg.content.includes('Contact') || msg.content.includes('email') || msg.content.includes('Resume')) && (
                        <div className="pt-2 mt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                          <button
                            onClick={() => handleQuickScroll('contact')}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono transition-colors"
                          >
                            <Mail className="w-2.5 h-2.5" />
                            <span>Go to Contact Form</span>
                          </button>
                          <a
                            href="/assets/resume/resume.pdf"
                            download="Vikram_Bandari_Resume.pdf"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-mono transition-colors"
                          >
                            <Download className="w-2.5 h-2.5" />
                            <span>Download PDF</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  <span className="text-[9px] font-mono text-slate-500 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-end gap-1.5">
                  <div className="w-6 h-6 rounded-lg bg-dark-900 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Bot className="w-3 h-3" />
                  </div>
                  <div className="bg-dark-900/90 border border-white/10 rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      Searching portfolio knowledge...
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Question Chips */}
            {messages.length <= 2 && (
              <div className="px-3 py-2 bg-dark-950/80 border-t border-white/5">
                <span className="text-[10px] font-mono text-slate-500 block mb-1.5">
                  Suggested inquiries:
                </span>
                <div className="flex flex-wrap gap-1">
                  {SUGGESTED_QUESTIONS.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      disabled={isLoading}
                      className="text-[10px] px-2 py-1 rounded-lg bg-dark-900 hover:bg-dark-850 text-cyan-300 hover:text-white border border-cyan-500/20 hover:border-cyan-500/40 transition-colors text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Bar */}
            <div className="p-3 bg-dark-900/95 border-t border-white/10">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Vikram's stack, projects, or background..."
                  maxLength={500}
                  disabled={isLoading}
                  className="flex-1 bg-dark-950 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-all disabled:opacity-50"
                />

                <button
                  onClick={() => handleSendMessage()}
                  disabled={isLoading || !inputMessage.trim()}
                  className="p-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-dark-950 font-bold hover:shadow-glow-cyan transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                  aria-label="Send Message"
                  title="Send"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between mt-1.5 px-1 text-[9px] font-mono text-slate-500">
                <span>Scope: Vikram's Portfolio &amp; Career Only</span>
                <span>{inputMessage.length}/500</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
