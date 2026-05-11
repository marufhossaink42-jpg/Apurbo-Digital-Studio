import { Phone, MessageCircle, BadgeCheck, Users, Clock, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div className="relative bg-teal-deep text-white overflow-hidden clip-hero pb-28 pt-20 md:pt-32 md:pb-40">
      {/* Premium Gradient Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,158,117,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(29,158,117,0.05),transparent_50%)]" />
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-primary/10 rounded-full -mr-64 -mt-64 blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-primary/5 rounded-full -ml-48 -mb-48 blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-8 bg-teal-primary/50" />
              <span className="text-teal-primary text-xs font-bold uppercase tracking-[0.3em] drop-shadow-sm">
                Since 2008
              </span>
              <div className="h-px w-8 bg-teal-primary/50" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
              Aprbo Digital Studio
            </h1>
            
            <p className="text-xl md:text-2xl text-teal-light/60 mb-10 font-light tracking-wide">
              Owned by <span className="text-white font-medium border-b border-teal-primary/30 pb-0.5">Md. Habib Uddin Mridha</span>
            </p>
          </motion.div>

          {/* Service Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            {[
              { icon: <Clock className="w-4 h-4" />, label: "Fast Service" },
              { icon: <BadgeCheck className="w-4 h-4" />, label: "Premium Quality" },
              { icon: <Users className="w-4 h-4" />, label: "Trusted Shop" },
            ].map((badge, i) => (
              <div key={i} className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                <span className="text-teal-primary">{badge.icon}</span>
                <span className="text-sm font-medium">{badge.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-col md:flex-row items-center gap-4 md:gap-8 bg-black/20 p-6 rounded-2xl backdrop-blur-md border border-white/5"
          >
            <div className="flex items-center space-x-3">
              <div className="bg-teal-primary p-3 rounded-full">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs text-teal-light/60 uppercase tracking-widest">Call Us</p>
                <p className="font-semibold">01788817085</p>
              </div>
            </div>
            
            <div className="hidden md:block w-px h-10 bg-white/10" />

            <div className="flex items-center space-x-3">
              <div className="bg-teal-primary p-3 rounded-full">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs text-teal-light/60 uppercase tracking-widest">Location</p>
                <p className="font-semibold text-sm">Boroitola Bazar, Shibpur, Narsingdi</p>
              </div>
            </div>
            
            <div className="hidden md:block w-px h-10 bg-white/10" />

            <a 
              href="https://wa.me/8801788817085" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-3 hover:text-teal-primary transition-colors"
            >
              <div className="bg-green-500 p-3 rounded-full">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs text-teal-light/60 uppercase tracking-widest">WhatsApp</p>
                <p className="font-semibold">01788817085</p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
