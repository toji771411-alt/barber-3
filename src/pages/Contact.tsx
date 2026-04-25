import { motion } from 'motion/react';
import { Phone, MessageCircle, MapPin, Clock, Mail, Instagram, Facebook } from 'lucide-react';
import PageLayout from '../components/PageLayout';

export default function Contact() {
  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
        <header className="mb-20 space-y-4">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-secondary font-sans uppercase tracking-[0.3em] text-sm block"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-headline text-6xl md:text-8xl text-tertiary font-bold tracking-tighter"
          >
            Contact <span className="italic font-normal">Us.</span>
          </motion.h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface transition-all duration-500">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-tertiary mb-1">Call Us</h3>
                  <a href="tel:+919876543210" className="text-on-surface-variant hover:text-secondary transition-colors">+91 98765 43210</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface transition-all duration-500">
                  <MessageCircle size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-tertiary mb-1">WhatsApp</h3>
                  <a href="https://wa.me/919876543210" className="text-on-surface-variant hover:text-secondary transition-colors">Start Chat</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface transition-all duration-500">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-tertiary mb-1">Visit Us</h3>
                  <p className="text-on-surface-variant">123 Street View, City Center, <br />Mumbai, MH 400001</p>
                </div>
              </div>
            </div>

            <div className="bg-surface-low p-8 border-l-4 border-secondary shadow-sm">
              <h3 className="font-headline text-xl font-bold text-tertiary mb-6 flex items-center gap-2">
                <Clock size={20} className="text-secondary" /> Opening Hours
              </h3>
              <div className="space-y-3 font-medium text-sm">
                <div className="flex justify-between">
                  <span className="text-on-surface/40 uppercase tracking-widest">Tue - Sun</span>
                  <span>9:00 AM - 10:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface/40 uppercase tracking-widest">Mon</span>
                  <span>4:00 PM - 8:30 PM</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
               <a href="#" className="w-12 h-12 flex items-center justify-center border border-on-surface/10 text-on-surface/40 hover:text-secondary hover:border-secondary transition-all">
                  <Instagram size={20} />
               </a>
               <a href="#" className="w-12 h-12 flex items-center justify-center border border-on-surface/10 text-on-surface/40 hover:text-secondary hover:border-secondary transition-all">
                  <Facebook size={20} />
               </a>
               <a href="#" className="w-12 h-12 flex items-center justify-center border border-on-surface/10 text-on-surface/40 hover:text-secondary hover:border-secondary transition-all">
                  <Mail size={20} />
               </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/3] bg-surface-dim relative overflow-hidden group shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSRnO7bA4NfX7uY_pW_I_Mh0V7R7uR7eSjX1h2h3_J4j5k6l7m8n9o0p1q2r3s4t5u6v7w8x9y0z"
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-1000"
                alt="Studio Location"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/location/1200/900";
                }}
              />
              <div className="absolute inset-0 vignette" />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/60 to-transparent text-surface">
                <p className="font-headline text-2xl italic">"Your story continues at The Barber Craft."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
