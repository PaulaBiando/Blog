import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Settings, Home, Info, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    ...(isAdmin ? [{ name: 'Admin', path: '/admin', icon: Settings }] : []),
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <nav className="bg-[#f5f5f0] border-b border-[#1a1a1a]/10 sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center w-full justify-between">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-3xl font-serif font-medium text-[#1a1a1a] tracking-tight">
                Journal<span className="italic text-[#5A5A40]">Space</span>
              </span>
            </Link>
            <div className="hidden sm:flex sm:space-x-10 items-center">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={cn(
                      'inline-flex items-center px-1 pt-1 text-sm uppercase tracking-widest font-medium transition-all duration-300',
                      isActive
                        ? 'text-[#1a1a1a] border-b-2 border-[#5A5A40]'
                        : 'text-[#1a1a1a]/60 hover:text-[#1a1a1a] border-b-2 border-transparent hover:border-[#1a1a1a]/30'
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-1 pt-1 text-sm uppercase tracking-widest font-medium text-[#1a1a1a]/60 hover:text-red-500 border-b-2 border-transparent hover:border-red-500/30 transition-all duration-300 ml-4"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <div className="flex space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={cn(
                      'p-2 rounded-full text-[#1a1a1a]/60 hover:text-[#1a1a1a] hover:bg-[#1a1a1a]/5 focus:outline-none transition-colors',
                      isActive && 'text-[#5A5A40] bg-[#5A5A40]/10'
                    )}
                  >
                    <span className="sr-only">{item.name}</span>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className="p-2 rounded-full text-[#1a1a1a]/60 hover:text-red-500 hover:bg-red-50 focus:outline-none transition-colors"
              >
                <span className="sr-only">Sign Out</span>
                <LogOut className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
