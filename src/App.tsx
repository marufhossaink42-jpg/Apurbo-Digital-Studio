import { useState } from 'react';
import Hero from './components/Hero';
import CustomerPortal from './components/CustomerPortal';
import AdminPanel from './components/AdminPanel';
import { User, ShieldCheck, Github } from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [view, setView] = useState<'customer' | 'admin'>('customer');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-primary rounded-lg flex items-center justify-center text-white">
              <span className="font-bold">A</span>
            </div>
            <span className="font-display font-bold text-gray-900 hidden sm:block">Aprbo Digital Studio</span>
          </div>

          <div className="flex items-center bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setView('customer')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                view === 'customer' 
                  ? "bg-white text-teal-primary shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <User className="w-4 h-4" />
              Customer
            </button>
            <button
              onClick={() => setView('admin')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                view === 'admin' 
                  ? "bg-white text-teal-primary shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <ShieldCheck className="w-4 h-4" />
              Admin
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          {view === 'customer' ? (
            <motion.div
              key="customer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Hero />
              <CustomerPortal />
            </motion.div>
          ) : (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <AdminPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-gray-900 text-gray-500 py-12 px-4 border-t border-gray-800">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-white font-display font-bold text-lg mb-2">Aprbo Digital Studio</h3>
              <p className="text-sm max-w-xs mb-2">Premium printing and digital services in the heart of the city. Quality you can trust.</p>
              <p className="text-xs text-gray-500 italic">Boroitola Bazar, Shibpur, Narsingdi</p>
            </div>
            
            <div className="flex flex-col items-center md:items-end">
              <p className="text-xs uppercase tracking-widest mb-4">Contact Owner</p>
              <p className="text-white font-medium">Md. Habib Uddin Mridha</p>
              <p className="text-teal-primary font-bold">01788817085</p>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2024 Aprbo Digital Studio. Estd. 2008. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
