import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Hexagon } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const navLinks = [
    { name: 'Product', path: '/product' },
    { name: 'Modules', path: '/modules' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#080C14]/80 backdrop-blur-2xl border-b border-white/[0.06]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <Hexagon className="w-8 h-8 text-[#00E5FF] transition-all group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]" strokeWidth={2} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-[#00E5FF] rounded-full" />
              </div>
            </div>
            <span className="text-xl font-bold font-syne text-white tracking-tight">NexusOps</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm transition-colors duration-200 ${
                  location.pathname === link.path ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/dashboard"
              className="px-5 py-2.5 text-sm border border-[#00E5FF]/30 text-[#00E5FF] rounded-lg hover:bg-[#00E5FF]/10 hover:border-[#00E5FF]/50 transition-all duration-300"
            >
              Request Demo
            </Link>
            <Link
              to="/dashboard"
              className="px-5 py-2.5 text-sm bg-[#00E5FF] text-[#080C14] font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all duration-300"
            >
              Get Started
            </Link>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#0D1420]/95 backdrop-blur-2xl border-t border-white/[0.06]"
          >
            <div className="px-6 py-6 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block py-3 text-gray-400 hover:text-white transition-colors text-base"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-white/[0.06] mt-4">
                <Link to="/dashboard" className="px-5 py-3 text-center text-sm border border-[#00E5FF]/30 text-[#00E5FF] rounded-lg">
                  Request Demo
                </Link>
                <Link to="/dashboard" className="px-5 py-3 text-center text-sm bg-[#00E5FF] text-[#080C14] font-semibold rounded-lg">
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
