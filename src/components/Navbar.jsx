import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-primary/15' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-300">
          <img src="https://media.base44.com/images/public/6a19b71c85ee52406ce8beb1/b711adaf1_Logo.png" alt="UNIFYZE" className="h-16 w-16 object-contain" />
          <span className="hidden sm:inline text-xl font-extrabold tracking-[0.25em] text-foreground">UNIFYZE</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 ml-auto">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:text-primary ${
                location.pathname === link.path ? 'text-primary' : 'text-foreground/60'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden md:inline-flex ml-8 items-center px-6 py-2.5 border border-primary/40 text-primary text-xs tracking-[0.2em] uppercase rounded-sm hover:bg-primary hover:text-primary-foreground transition-all duration-500 relative overflow-hidden group"
        >
          <span className="relative z-10">Let's Connect</span>
          <div className="absolute inset-0 bg-primary translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500" />
        </Link>

        <button className="md:hidden text-foreground p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-primary/10 animate-in slide-in-from-top-2">
          <div className="px-6 py-8 flex flex-col gap-6">
            {links.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-[0.2em] uppercase transition-colors ${
                  location.pathname === link.path ? 'text-primary' : 'text-foreground/60 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-4 px-6 py-3 border border-primary/40 text-primary text-xs tracking-[0.2em] uppercase text-center hover:bg-primary hover:text-primary-foreground transition-all duration-500"
            >
              Let's Connect
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
