import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Copy, 
  Trash2, 
  MessageSquare,
  Settings,
  X,
  Minimize2,
  Maximize2,
  Loader2,
  Cpu,
  Zap
} from 'lucide-react';
import { sendMessage, ChatMessage, generateId } from '../services/gemini';
import { useToast } from '../contexts/ToastContext';

interface ChatBotProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function ChatBot({ isOpen = true, onClose }: ChatBotProps) {
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: generateId(),
      role: 'model',
      content: '¡Hola! Soy tu asistente de IA. Estoy aquí para ayudarte con cualquier pregunta o tarea. ¿En qué puedo asistirte hoy?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setIsTyping(true);

    try {
      const fullHistory = [...messages, userMessage];
      
      let accumulatedResponse = '';
      
      const response = await sendMessage(fullHistory, (chunk) => {
        accumulatedResponse += chunk;
        setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.role === 'model') {
            return [
              ...prev.slice(0, -1),
              { ...lastMessage, content: accumulatedResponse }
            ];
          } else {
            return [
              ...prev,
              {
                id: generateId(),
                role: 'model',
                content: accumulatedResponse,
                timestamp: new Date()
              }
            ];
          }
        });
      });

      setIsTyping(false);
    } catch (error) {
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          id: generateId(),
          role: 'model',
          content: 'Lo siento, ocurrió un error al procesar tu mensaje. Por favor, intenta de nuevo.',
          timestamp: new Date()
        }
      ]);
      showToast('Error al conectar con Gemini', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    showToast('Mensaje copiado', 'success');
  };

  const clearChat = () => {
    setMessages([
      {
        id: generateId(),
        role: 'model',
        content: '¡Chat limpiado! ¿En qué puedo ayudarte?',
        timestamp: new Date()
      }
    ]);
    showToast('Chat limpiado', 'info');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: 0,
        height: isMinimized ? 'auto' : '600px'
      }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="glass-card rounded-3xl overflow-hidden flex flex-col w-full max-w-lg mx-4"
      style={{ minHeight: isMinimized ? 'auto' : '600px' }}
    >
      {/* Animated Header */}
      <motion.div 
        className="relative px-6 py-4 border-b border-outline-variant/10 overflow-hidden"
        style={{ flexShrink: 0 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-tertiary/5" />
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        
        <div className="relative flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ 
                boxShadow: isTyping 
                  ? ['0 0 0 0 rgba(76, 215, 246, 0)', '0 0 20px 5px rgba(76, 215, 246, 0.4)', '0 0 0 0 rgba(76, 215, 246, 0)']
                  : '0 0 0 0 rgba(76, 215, 246, 0)'
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="relative"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Bot size={20} className="text-primary" />
              </div>
              {isTyping && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse" />
              )}
            </motion.div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles size={14} className="text-primary" />
                Asistente IA
              </h3>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                {isTyping ? 'Escribiendo...' : 'Gemini 2.0'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-surface-container transition-all"
            >
              {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={clearChat}
              className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-surface-container transition-all"
            >
              <Trash2 size={16} />
            </motion.button>
            {onClose && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-surface-container transition-all"
              >
                <X size={16} />
              </motion.button>
            )}
          </div>
        </div>

        {/* Scanline Effect */}
        <motion.div
          animate={{ top: ['-10%', '110%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        />
      </motion.div>

      {/* Messages Area */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            <AnimatePresence initial={false}>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.05,
                    ease: 'easeOut'
                  }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-2`}>
                    {/* Avatar */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${
                        message.role === 'user' 
                          ? 'bg-secondary/20 text-secondary' 
                          : 'bg-primary/20 text-primary'
                      }`}
                    >
                      {message.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </motion.div>

                    {/* Message Bubble */}
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      className={`relative px-4 py-3 rounded-2xl ${
                        message.role === 'user'
                          ? 'bg-secondary/20 border border-secondary/20 text-white'
                          : 'bg-surface-container/50 border border-outline-variant/10 text-slate-200'
                      }`}
                    >
                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                        {message.content}
                      </p>
                      
                      {/* Copy Button */}
                      <motion.button
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        onClick={() => copyMessage(message.content)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-surface-container/80 text-slate-500 hover:text-white transition-all"
                      >
                        <Copy size={12} />
                      </motion.button>

                      {/* Timestamp */}
                      <p className="text-[9px] text-slate-600 mt-2">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex gap-2 items-end">
                  <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Bot size={14} className="text-primary" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-surface-container/50 border border-outline-variant/10">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ 
                            duration: 0.6, 
                            repeat: Infinity, 
                            delay: i * 0.15 
                          }}
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-outline-variant/10">
            <div className="relative">
              {/* Input Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 via-tertiary/20 to-secondary/20 rounded-2xl blur opacity-0 transition-opacity duration-300 focus-within:opacity-100" />
              
              <div className="relative flex items-end gap-2 bg-surface-container/50 rounded-2xl p-2 border border-outline-variant/10 focus-within:border-primary/30 transition-all">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe tu mensaje..."
                  rows={1}
                  className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm resize-none px-3 py-2 max-h-[120px] focus:outline-none"
                  disabled={isLoading}
                />
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className={`p-3 rounded-xl transition-all ${
                    input.trim() && !isLoading
                      ? 'bg-primary text-slate-950 shadow-lg shadow-primary/30'
                      : 'bg-surface-container text-slate-600 cursor-not-allowed'
                  }`}
                >
                  {isLoading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Send size={18} />
                  )}
                </motion.button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1 custom-scrollbar">
              {['Ayúdame a escribir', 'Explica esto', 'Resume el texto', 'Traduce al inglés'].map((prompt) => (
                <motion.button
                  key={prompt}
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setInput(prompt)}
                  disabled={isLoading}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full bg-surface-container/50 border border-outline-variant/10 text-[10px] text-slate-400 hover:text-white hover:border-primary/30 transition-all"
                >
                  {prompt}
                </motion.button>
              ))}
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
