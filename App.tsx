
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Heart, 
  BookOpen, 
  Droplets, 
  TrendingUp, 
  ShieldCheck, 
  Menu, 
  X, 
  Send,
  Facebook,
  Twitter,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Calendar,
  MessageSquare,
  Briefcase
} from 'lucide-react';
import { askCandidate } from './services/gemini';
import { ManifestoPoint, ChatMessage } from './types';

const MANIFESTO: ManifestoPoint[] = [
  {
    id: 'water',
    title: 'Water Security',
    description: 'Prioritizing solar-powered boreholes and sustainable water pans to ensure reliable water for homes and livestock throughout the dry seasons.',
    icon: 'Droplets'
  },
  {
    id: 'health',
    title: 'Maternal Health',
    description: 'Upgrading Waberi Health Center with a modern 24/7 maternity wing and ensuring constant supply of essential medicines.',
    icon: 'Heart'
  },
  {
    id: 'education',
    title: 'Education & Madrasas',
    description: 'Expanding bursary allocations for university students and improving infrastructure for our local schools and Madrasas.',
    icon: 'BookOpen'
  },
  {
    id: 'economy',
    title: 'Livestock & Trade',
    description: 'Empowering our traders by modernizing livestock holding grounds and facilitating interest-free business grants for women and youth.',
    icon: 'Briefcase'
  },
  {
    id: 'security',
    title: 'Safe Neighborhoods',
    description: 'Installing solar street lighting across Waberi and fostering community-led peace and security initiatives.',
    icon: 'ShieldCheck'
  },
  {
    id: 'governance',
    title: 'Transparent Leadership',
    description: 'Ensuring equitable distribution of ward development funds through open public participation and elder-led councils.',
    icon: 'Users'
  }
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = ['Home', 'About', 'Manifesto', 'Events', 'Contact'];

  // Smooth scroll handler to ensure links are never 'dead'
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  // Intersection Observer for active section highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -40% 0px',
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = ['home', 'about', 'manifesto', 'events', 'contact'];
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const response = await askCandidate(inputValue);
    setMessages(prev => [...prev, { role: 'model', text: response || 'No response' }]);
    setIsTyping(false);
  };

  const IconMap: Record<string, any> = { Heart, BookOpen, TrendingUp, Droplets, ShieldCheck, Users, Briefcase };

  return (
    <div className="min-h-screen font-sans flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <a 
              href="#home" 
              onClick={(e) => scrollToSection(e, 'home')}
              className="flex items-center space-x-2 group"
            >
              <div className="w-10 h-10 rounded-full bg-kenya-green flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-105 transition-transform">AU</div>
              <span className="text-xl font-extrabold tracking-tight text-slate-800 uppercase">Hon. Aman <span className="text-kenya-green">Urur</span></span>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => scrollToSection(e, item.toLowerCase())}
                  className={`text-sm font-bold uppercase tracking-wider transition-all relative py-1 ${
                    activeSection === item.toLowerCase() 
                      ? 'text-kenya-green' 
                      : 'text-slate-500 hover:text-kenya-green'
                  }`}
                >
                  {item}
                  {activeSection === item.toLowerCase() && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-kenya-green rounded-full"></span>
                  )}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, 'contact')}
                className="bg-kenya-green text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg"
              >
                Support Hub
              </a>
            </div>

            {/* Mobile Toggle */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-800">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 p-6 space-y-4 shadow-2xl animate-in slide-in-from-top-4">
            {navItems.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className={`block text-xl font-bold p-3 rounded-xl transition-colors ${
                  activeSection === item.toLowerCase() 
                    ? 'bg-emerald-50 text-kenya-green' 
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="block w-full bg-kenya-green text-white py-4 rounded-xl font-bold uppercase text-center shadow-lg active:scale-95 transition-transform"
            >
              Join the Movement
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="home" className="pt-24 lg:pt-40 relative overflow-hidden bg-white scroll-mt-20">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-kenya-green/5 -skew-x-12 transform origin-top-right"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center pt-10 pb-20">
          <div className="lg:w-1/2 text-center lg:text-left z-10">
            <div className="inline-flex items-center space-x-2 bg-slate-100 px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-kenya-red animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-600">Candidate for Waberi Ward MCA - Garissa</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight mb-6">
              A Voice for <span className="text-kenya-green underline decoration-kenya-red/30">Waberi Ward</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Resilient leadership for a prosperous future. Together, we will tackle the water crisis, empower our youth, and ensure Garissa's heart beats stronger than ever.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
              <a 
                href="#manifesto" 
                onClick={(e) => scrollToSection(e, 'manifesto')}
                className="bg-kenya-green text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all text-center"
              >
                The Urur Vision
              </a>
              <button onClick={() => setChatOpen(true)} className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg">
                <MessageSquare size={20} /> Ask the Candidate
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-kenya-green to-emerald-400 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" 
              alt="Hon. Aman Urur" 
              className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl transition-all duration-700"
            />
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 bg-white scroll-mt-20 border-t border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg border-8 border-slate-50" alt="Waberi Community" />
                <div className="absolute -bottom-6 -right-6 bg-kenya-red text-white p-6 rounded-2xl shadow-xl max-w-xs">
                  <p className="text-sm font-medium italic">"Real change in Garissa starts by empowering the household. My mission is service."</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-1 bg-kenya-green"></span>
                Who is Aman Urur?
              </h2>
              <p className="text-slate-600 mb-6 text-lg">
                Aman Urur is a son of Waberi, born to a family of traders and pastoralists. He has dedicated his career to humanitarian work and community mediation across Garissa County. He understands the unique challenges of our ward—from the lack of clean water to the need for better trade infrastructure.
              </p>
              <p className="text-slate-600 mb-8 text-lg">
                Having served as a youth coordinator, he has seen firsthand how talent in Garissa is often untapped. His candidacy is built on the foundation of 'Nabad iyo Horumar' (Peace and Progress).
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg text-kenya-green"><ShieldCheck /></div>
                  <div>
                    <h4 className="font-bold">Trust</h4>
                    <p className="text-sm text-slate-500">Tested and proven leadership.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg text-kenya-green"><Users /></div>
                  <div>
                    <h4 className="font-bold">Inclusivity</h4>
                    <p className="text-sm text-slate-500">Leaving no one behind in Waberi.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section id="manifesto" className="py-24 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight">The Waberi Manifesto</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Building a resilient, prosperous, and secure ward through these key priorities.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MANIFESTO.map((item) => {
            const Icon = IconMap[item.icon];
            return (
              <div key={item.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all group">
                <div className="w-14 h-14 bg-emerald-50 text-kenya-green rounded-xl flex items-center justify-center mb-6 group-hover:bg-kenya-green group-hover:text-white transition-colors">
                  <Icon size={30} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-800">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-2">Upcoming Barazas</h2>
              <p className="text-slate-500 font-medium">Meet Aman Urur at these locations in Waberi Ward.</p>
            </div>
          </div>
          <div className="space-y-6">
            {[
              { title: 'Water Crisis Town Hall', loc: 'Waberi Primary School', date: 'Oct 20, 2024 - 9:00 AM', tag: 'Water' },
              { title: 'Livestock Traders Meet', loc: 'Waberi Market Square', date: 'Oct 25, 2024 - 4:00 PM', tag: 'Economy' },
              { title: 'Youth & Sports Forum', loc: 'Garissa Sub-County Hall', date: 'Nov 05, 2024 - 2:00 PM', tag: 'Youth' },
            ].map((event, i) => (
              <div key={i} className="flex flex-col sm:flex-row items-center bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden group">
                <div className="w-full sm:w-48 h-32 bg-slate-200 shrink-0 overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Event" />
                </div>
                <div className="p-6 flex-grow flex flex-col sm:flex-row sm:items-center justify-between w-full">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-kenya-green text-xs font-bold mb-2 uppercase">{event.tag}</span>
                    <h3 className="text-xl font-bold text-slate-800">{event.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-slate-500 text-sm">
                      <span className="flex items-center gap-1"><MapPin size={14}/> {event.loc}</span>
                      <span className="flex items-center gap-1"><Calendar size={14}/> {event.date}</span>
                    </div>
                  </div>
                  <a 
                    href="#contact" 
                    onClick={(e) => scrollToSection(e, 'contact')}
                    className="mt-4 sm:mt-0 border-2 border-slate-300 px-6 py-2 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all shadow-sm text-center"
                  >
                    Register Interest
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden scroll-mt-20">
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-kenya-green opacity-20 blur-3xl rounded-full translate-x-1/2 translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl font-extrabold mb-8 uppercase">Let's Talk Progress</h2>
              <p className="text-slate-400 text-lg mb-12">I am here to listen to the people of Waberi. Your feedback is my roadmap for the County Assembly.</p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-kenya-green shadow-lg group-hover:bg-kenya-green group-hover:text-white transition-all">
                    <Phone />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm uppercase font-bold tracking-widest">Call or WhatsApp</p>
                    <p className="text-xl font-bold">+254 7XX XXX XXX</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-kenya-green shadow-lg group-hover:bg-kenya-green group-hover:text-white transition-all">
                    <Mail />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm uppercase font-bold tracking-widest">Email Our Team</p>
                    <p className="text-xl font-bold">info@amanurur.ke</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex space-x-4">
                <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-kenya-green transition-colors"><Facebook /></a>
                <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-kenya-green transition-colors"><Twitter /></a>
                <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-kenya-green transition-colors"><Instagram /></a>
              </div>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-3xl text-slate-900 shadow-2xl relative z-10">
              <h3 className="text-2xl font-bold mb-6">Send Your Thoughts</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Name</label>
                    <input type="text" className="w-full bg-slate-100 border-transparent focus:border-kenya-green focus:bg-white focus:ring-2 focus:ring-kenya-green/20 rounded-xl p-4 transition-all" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Area</label>
                    <input type="text" className="w-full bg-slate-100 border-transparent focus:border-kenya-green focus:bg-white focus:ring-2 focus:ring-kenya-green/20 rounded-xl p-4 transition-all" placeholder="Which part of Waberi?" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
                  <textarea rows={4} className="w-full bg-slate-100 border-transparent focus:border-kenya-green focus:bg-white focus:ring-2 focus:ring-kenya-green/20 rounded-xl p-4 transition-all" placeholder="What should be our first priority?"></textarea>
                </div>
                <button className="w-full bg-kenya-green text-white font-black py-4 rounded-xl shadow-lg hover:bg-emerald-700 hover:shadow-2xl hover:-translate-y-1 transition-all uppercase">
                  Send to Team Aman
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <div className="w-10 h-10 rounded-full bg-kenya-green flex items-center justify-center text-white font-bold">AU</div>
            <span className="text-xl font-black uppercase tracking-tight">Hon. Aman Urur</span>
          </div>
          <p className="text-slate-500 max-w-md mx-auto mb-8">Advancing Waberi Ward, Garissa County. Leadership that reflects our values and fuels our growth.</p>
          <div className="flex justify-center space-x-8 text-sm font-medium text-slate-400">
            <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-white transition-colors">Vision 2027</a>
            <a href="#manifesto" onClick={(e) => scrollToSection(e, 'manifesto')} className="hover:text-white transition-colors">Campaign Transparency</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="mt-12 text-slate-700 text-xs">© 2024 Campaign for Aman Urur. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Chat Bot UI */}
      {!chatOpen && (
        <button 
          onClick={() => setChatOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-kenya-green text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 border-4 border-white"
        >
          <MessageSquare size={28} />
          <span className="absolute -top-1 -right-1 bg-kenya-red w-4 h-4 rounded-full border-2 border-white animate-bounce"></span>
        </button>
      )}

      {chatOpen && (
        <div className="fixed bottom-0 right-0 sm:bottom-8 sm:right-8 w-full sm:w-96 h-[600px] sm:max-h-[70vh] bg-white sm:rounded-3xl shadow-2xl z-50 flex flex-col border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-10">
          <div className="bg-kenya-green p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Users size={20} />
              </div>
              <div>
                <h4 className="font-bold leading-none">Aman's Assistant</h4>
                <p className="text-xs opacity-75 mt-1">Ask about Waberi's Future</p>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="hover:bg-white/20 p-1 rounded-lg">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-50">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <MessageSquare size={32} />
                </div>
                <p className="text-slate-500 text-sm px-4">Hi! Ask me about Hon. Aman Urur's vision for Waberi Ward and Garissa County.</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm ${
                  m.role === 'user' 
                    ? 'bg-kenya-green text-white rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-slate-100">
            <div className="relative">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your question..." 
                className="w-full bg-slate-100 border-none rounded-xl py-3 pl-4 pr-12 focus:ring-2 focus:ring-kenya-green transition-all"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="absolute right-2 top-1.5 bg-kenya-green text-white p-1.5 rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
