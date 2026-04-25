import { Link } from 'react-router-dom';
import { Mail, Star, History as HistoryIcon, User as UserIcon, MoveRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full py-16 px-6 md:px-12 bg-primary text-surface">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left mb-16">
          <div className="space-y-6">
            <Link to="/" className="font-serif text-xl italic text-secondary">
              The Barber Craft
            </Link>
            <p className="text-surface/60 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Professional grooming and barber services. Quality you can trust.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 font-sans text-sm uppercase tracking-widest">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-surface/60 hover:text-surface transition-opacity">Contact</a>
              <a href="#" className="text-surface/60 hover:text-surface transition-opacity">Privacy</a>
            </div>
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-surface/60 hover:text-surface transition-opacity">Terms</a>
              <a href="#" className="text-surface/60 hover:text-surface transition-opacity">Location</a>
            </div>
          </div>

          <div className="space-y-6">
            <p className="font-sans text-sm uppercase tracking-widest text-secondary">Join The Ledger</p>
            <div className="flex border-b border-secondary/30 pb-2">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent border-none focus:outline-none text-sm placeholder:text-surface/30 w-full"
              />
              <button className="text-secondary hover:text-surface transition-colors">
                <MoveRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-secondary/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs uppercase tracking-widest opacity-40">
            © {new Date().getFullYear()} The Barber Craft. All Rights Reserved.
          </p>
          <div className="flex space-x-6 opacity-40">
            <Star size={18} />
            <HistoryIcon size={18} />
            <UserIcon size={18} />
          </div>
        </div>
      </div>
    </footer>
  );
}
