import { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send,
  Copy,
  Trash2,
  Loader2,
  User,
  ChevronRight,
  Cpu,
  Sparkle,
  Volume2,
  VolumeX,
  Paperclip,
  Menu,
  X,
  MessageCircle,
  Code,
  FileText,
  Pencil,
  BookOpen,
  GraduationCap,
  Wand2,
  Hexagon,
  Circle,
  Pentagon,
  Square,
  Diamond,
  TrendingUp,
  Activity,
  Zap,
  Cloud,
  Server,
  Database,
  Workflow,
  Atom,
  Box,
  Layers,
  Grid3X3,
  Gauge,
  Orbit,
  Radio,
  Wifi,
  WifiOff,
  Clock,
  Calendar,
  Users,
  FileCode,
  Binary,
  Terminal,
  Bug,
  Lightbulb,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Minus,
  Plus,
  Search,
  Filter,
  SortAsc,
  Download,
  Upload,
  RefreshCw,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Rewind,
  FastForward,
  Repeat,
  Shuffle,
  Volume1,
  Volume,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Screen,
  Monitor,
  Laptop,
  Smartphone,
  Tablet,
  Eye,
  EyeOff,
  Bookmark,
  BookmarkCheck,
  Star,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Share,
  Link,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Clock3,
  CalendarDays,
  Globe,
  Translate,
  PenTool,
  Eraser,
  Type,
  Hash,
  AtSign,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  CheckSquare,
  Square as CheckBox,
  Circle as Dot
} from 'lucide-react';
import { motion, AnimatePresence, Animate } from 'motion/react';
import { useToast } from '../contexts/ToastContext';
import { useTheme } from '../contexts/ThemeContext';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

// Theme configurations for formal design
const THEME_CONFIG = {
  cyber: {
    bg: 'bg-[#0a0e1a]',
    card: 'bg-black/20',
    border: 'border-white/5',
    primary: 'text-cyan-400',
    accent: 'from-cyan-500 via-purple-500 to-blue-500',
    glow: 'shadow-cyan-500/30',
  },
  corporate: {
    bg: 'bg-[#0f172a]',
    card: 'bg-slate-800/30',
    border: 'border-slate-700',
    primary: 'text-blue-400',
    accent: 'from-blue-600 to-blue-800',
    glow: 'shadow-blue-500/20',
  },
  minimal: {
    bg: 'bg-[#0f0f0f]',
    card: 'bg-white/5',
    border: 'border-white/10',
    primary: 'text-gray-400',
    accent: 'from-gray-500 to-gray-600',
    glow: 'shadow-gray-500/20',
  },
  gradient: {
    bg: 'bg-[#121212]',
    card: 'bg-white/10',
    border: 'border-white/20',
    primary: 'text-pink-400',
    accent: 'from-pink-500 via-purple-500 to-cyan-500',
    glow: 'shadow-pink-500/30',
  },
};

const FORMAL_ICONS = [
  { icon: <Pencil size={18} />, label: 'Desarrollo', desc: 'Escribir codigo', color: 'from-blue-500 to-cyan-500' },
  { icon: <BookOpen size={18} />, label: 'Analisis', desc: 'Revision de texto', color: 'from-purple-500 to-pink-500' },
  { icon: <GraduationCap size={18} />, label: 'Educacion', desc: 'Explicar temas', color: 'from-emerald-500 to-teal-500' },
  { icon: <Wand2 size={18} />, label: 'Creacion', desc: 'Generar contenido', color: 'from-orange-500 to-amber-500' },
  { icon: <Bug size={18} />, label: 'Debug', desc: 'Corregir errores', color: 'from-red-500 to-rose-500' },
  { icon: <Lightbulb size={18} />, label: 'Asesoria', desc: 'Consultoria IA', color: 'from-yellow-500 to-amber-500' },
];

const PROMPTS = [
  'Escribir codigo en Python',
  'Analizar documento',
  'Explicar concepto',
  'Generar ideas',
  'Debuggear rutina',
  'Consultar estrategia',
];

// Custom logos for different themes
function AILogo({ size = 32, theme = 'cyber' }: { size?: number; theme?: string }) {
  const config = THEME_CONFIG[theme as keyof typeof THEME_CONFIG] || THEME_CONFIG.cyber;
  
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke="url(#grad)" strokeWidth="1.5" opacity="0.3" />
      <circle cx="20" cy="20" r="10" stroke="url(#grad)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="4" fill="url(#grad)" />
      <circle cx="20" cy="4" r="2" fill="#22d3ee" />
      <circle cx="20" cy="36" r="2" fill="#a855f7" />
      <circle cx="4" cy="20" r="2" fill="#6366f1" />
      <circle cx="36" cy="20" r="2" fill="#22d3ee" />
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Studio() {
  const { theme } = useTheme();
  const { showToast } = useToast();
  const config = THEME_CONFIG[theme as keyof typeof THEME_CONFIG] || THEME_CONFIG.cyber;
  
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: 'model',
    content: 'BIENVENIDO A AI STUDIO\n\nSoy tu asistente de inteligencia artificial avanzada. Estoy diseñado para asistirte en una amplia variedad de tareas.\n\nAREAAS DE EXPERTISE:\n> Desarrollo de Software\n> Analisis y documentacion\n> Resolucion de problemas\n> Consultoria tecnica\n> Generacion de ideas\n\nSelecciona una categoria o escribe tu consulta.',
    timestamp: new Date()
  }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [messageCount, setMessageCount] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || isLoading) return;

    const userMessage = { role: 'user' as const, content: messageText.trim(), timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    if (!text) setInput('');
    setIsLoading(true);
    setIsTyping(true);

    try {
      const API_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
      const { GoogleGenerativeAI } = await import('@google/genai');
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const chatHistory = messages.map(m => ({
        role: m.role === 'user' ? 'user' as const : 'model' as const,
        parts: [{ text: m.content }]
      }));

      const chat = model.startChat({ history: chatHistory });
      const result = await chat.sendMessage(userMessage.content);
      const response = result.response.text();
      
      setMessages(prev => [...prev, { role: 'model', content: response, timestamp: new Date() }]);
      setMessageCount(prev => prev + 2);
      setIsTyping(false);
    } catch (error) {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'model', content: 'ERROR DE CONEXION\n\nNo fue posible procesar tu solicitud. Verifica tu conexion a internet e intenta de nuevo.', timestamp: new Date() }]);
      showToast('Error de conexion', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    showToast('Copiado al portapapeles', 'success');
  };

  const clearChat = () => {
    setMessages([{ role: 'model', content: 'SESION REINICIADA\n\n准备好了. En que puedo asistirte?', timestamp: new Date() }]);
    setMessageCount(1);
    showToast('Chat limpiado', 'info');
  };

  const handleCategory = (index: number) => {
    setActiveCategory(index);
    sendMessage(FORMAL_ICONS[index].label);
  };

  return (
    <div className={`flex h-screen w-full ${config.bg}`}>
      {/* Animated background elements for cyber theme */}
      {theme === 'cyber' && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }} className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
        </div>
      )}

      {/* Sidebar */}
      <motion.aside 
        initial={{ width: sidebarOpen ? 300 : 0, opacity: sidebarOpen ? 1 : 0 }}
        animate={{ width: sidebarOpen ? 300 : 0, opacity: sidebarOpen ? 1 : 0 }}
        className={`relative z-10 flex-shrink-0 border-r ${config.border} ${config.card} overflow-hidden`}
      >
        <div className="w-[300px] h-full flex flex-col">
          {/* Logo Section */}
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <AILogo size={40} theme={theme} />
                <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -inset-2 rounded-full bg-cyan-500/30" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">AI STUDIO</h3>
                <div className="flex items-center gap-2">
                  <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-emerald-400 uppercase tracking-wider">En linea</span>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="text-xs text-white/40 uppercase mb-4 tracking-wider">CATEGORIAS</div>
            <div className="space-y-2">
              {FORMAL_ICONS.map((item, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleCategory(i)}
                  className={`w-full p-4 rounded-xl border transition-all text-left ${activeCategory === i ? `border-cyan-500/50 bg-cyan-500/10` : 'border-white/5 hover:border-white/20 hover:bg-white/5'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <span className="text-white">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white">{item.label}</div>
                      <div className="text-xs text-white/40">{item.desc}</div>
                    </div>
                    <ChevronRight size={16} className="text-white/30" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="p-4 border-t border-white/5">
            <div className="grid grid-cols-2 gap-3">
              <div className={`p-3 rounded-xl ${config.card} border ${config.border}`}>
                <div className="flex items-center gap-2 mb-1">
                  <MessageCircle size={12} className={config.primary} />
                  <span className="text-[10px] text-white/50">MENSAJES</span>
                </div>
                <div className="text-lg font-bold text-white">{messageCount}</div>
              </div>
              <div className={`p-3 rounded-xl ${config.card} border ${config.border}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkle size={12} className="text-purple-400" />
                  <span className="text-[10px] text-white/50">TOKENS</span>
                </div>
                <div className="text-lg font-bold text-white">{messages.reduce((a, m) => a + m.content.length, 0).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main */}
      <main className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <header className={`h-16 flex-shrink-0 border-b ${config.border} ${config.card} flex items-center justify-between px-6`}>
          <div className="flex items-center gap-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setSidebarOpen(!sidebarOpen)} className={`p-2.5 rounded-xl border ${config.border} hover:border-cyan-500/50 transition-all`}>
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
            <div className="flex items-center gap-3">
              <AILogo size={32} theme={theme} />
              <div>
                <h2 className="text-lg font-bold text-white">AI STUDIO</h2>
                <div className="flex items-center gap-2">
                  <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
                  <span className="text-[10px] text-emerald-400 uppercase">Conectado</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className={`px-4 py-2 rounded-full ${config.card} border ${config.border} flex items-center gap-3`}>
              <MessageCircle size={14} className={config.primary} />
              <span className="text-sm font-medium text-white">{messageCount}</span>
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setIsMuted(!isMuted)} className={`p-2.5 rounded-xl border ${config.border}`}>
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={clearChat} className={`p-2.5 rounded-xl border ${config.border}`}>
              <Trash2 size={18} />
            </motion.button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((m, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20, scale: 0.95 }} 
                animate={{ opacity: 1, y: 0, scale: 1 }} 
                transition={{ duration: 0.3 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[75%] gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${m.role === 'user' ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-gradient-to-br from-cyan-500 to-blue-500'}`}>
                    {m.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.01 }} className={`relative px-5 py-4 rounded-2xl ${m.role === 'user' ? 'bg-purple-500/20 border border-purple-500/30 text-white' : `${config.card} border ${config.border} text-white/90'}`}`}>
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</div>
                    <motion.button initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} onClick={() => copyMessage(m.content)} className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/5 hover:bg-white/10">
                      <Copy size={14} />
                    </motion.button>
                    <div className="flex items-center justify-end gap-2 mt-3 pt-2 border-t border-white/5">
                      <span className="text-[10px] text-white/30">{m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="flex gap-3 items-end">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div className={`px-5 py-4 rounded-2xl ${config.card} border ${config.border}`}>
                  <div className="flex gap-1.5">
                    {[0,1,2].map(k => (
                      <motion.div key={k} animate={{ y: [-3, 3, -3], scale: [1, 1.2, 1] }} transition={{ duration: 0.6, repeat: Infinity, delay: k * 0.12 }} className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className={`p-4 border-t ${config.border} bg-gradient-to-t from-transparent to-black/20 flex-shrink-0`}>
          <div className="relative max-w-4xl mx-auto">
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${config.accent} rounded-2xl blur opacity-30`} />
            <div className={`relative flex items-center gap-3 ${config.card} backdrop-blur-xl rounded-2xl p-2 border ${config.border}`}>
              <motion.button whileHover={{ scale: 1.1, rotate: 90 }} className="p-2.5 rounded-xl text-white/40 hover:text-white transition-all">
                <Paperclip size={18} />
              </motion.button>
              <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="Escribe tu mensaje..." rows={1} className="flex-1 bg-transparent text-white placeholder-white/30 text-sm resize-none px-3 py-2.5 max-h-[120px] focus:outline-none" disabled={isLoading} />
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => sendMessage()} disabled={!input.trim() || isLoading} className={`p-3.5 rounded-xl transition-all ${input.trim() && !isLoading ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white' : 'bg-white/5 text-white/30'}`}>
                {isLoading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><Loader2 size={20} /></motion.div> : <Send size={20} />}
              </motion.button>
            </div>
            <div className="flex flex-wrap gap-2 mt-3 justify-center">
              {PROMPTS.slice(0, 4).map((q, i) => (
                <motion.button key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => sendMessage(q)} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-white/50 hover:text-white hover:border-cyan-500/40 transition-all">
                  {q}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}