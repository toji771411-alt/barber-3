import { motion } from 'motion/react';
import { BookOpen, Award, Scissors, Quote, ArrowRight } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center px-6 md:px-12 max-w-screen-2xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Text Content */}
          <div className="lg:col-span-5 z-10 space-y-8">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="font-sans text-sm uppercase tracking-[0.3em] text-secondary font-semibold"
            >
              The Barber Craft
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-headline text-5xl md:text-7xl text-tertiary leading-[1.1] tracking-tight"
            >
              Your Style, My Time. <br /> <span className="italic">No Waiting. Just Quality.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-on-surface-variant max-w-md leading-relaxed"
            >
              Experience professional barbering focused on precision, speed, and your total comfort.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-6 pt-4"
            >
              <Link to="/booking" className="bg-primary text-surface px-8 md:px-10 py-4 md:py-5 font-serif text-lg md:text-xl shadow-[inset_0_1px_4px_rgba(0,0,0,0.2)] hover:bg-primary/90 transition-all text-center">
                Reserve Your Chair
              </Link>
              {!user && (
                <Link to="/login" className="border border-secondary px-8 md:px-10 py-4 md:py-5 font-serif text-lg md:text-xl text-secondary hover:bg-secondary/10 transition-all text-center">
                  Sign In / Register
                </Link>
              )}
              {user && (
                <Link to="/services" className="border border-on-surface/20 px-8 md:px-10 py-4 md:py-5 font-serif text-lg md:text-xl text-tertiary hover:bg-surface-dim transition-all text-center">
                  View Services
                </Link>
              )}
            </motion.div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-7 relative h-[500px] md:h-[700px] group">
            <div className="absolute inset-0 bg-primary/5 -rotate-2 scale-105 rounded-lg transition-transform group-hover:rotate-0 duration-700"></div>
            <div className="relative h-full w-full overflow-hidden shadow-2xl rounded-sm vignette">
              <img 
                alt="Master barber at work" 
                className="w-full h-full object-cover grayscale-[0.2] contrast-[1.1] brightness-95" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgMCztbyEQcRwhnpYp_w2LFqSDOVLI6yzoGB_KS5HShk4npfllo2c8ZficNMzcTmCIIfTEo49STmuJ9f95bjggSXhJrDiZuxWX7uwN3iy07gZEPR7whFmV8J7SfG4WXTZqAWgXHTU5_ANFMF8dk-M73Siz-OhZGm50wW2AkTAYQkcpfWmHOHBCG-vquIV20IGByyiuz3WIQ4Npgnc5QrDR5ljdoY_b3EmliyrygkOh1PdRVV8-O6nSLBdTrJtcq6YTJWt-VWFCMFA"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Overlapping Decorative Element */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -bottom-8 -left-4 md:-left-12 bg-surface p-6 md:p-10 shadow-xl hidden sm:block max-w-[280px] md:max-w-xs border-l-4 border-secondary"
            >
              <p className="font-headline italic text-xl md:text-2xl text-tertiary leading-snug">
                "A gentleman never rushes, and his barber should never have to."
              </p>
              <p className="mt-4 font-sans text-xs uppercase tracking-widest text-on-surface-variant">Est. 1924</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Barber Craft Rewards */}
      <section id="rewards" className="py-24 md:py-32 px-6 md:px-12 bg-surface-low relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16 md:mb-20 space-y-4">
            <h2 className="font-headline text-4xl md:text-5xl text-tertiary tracking-tight">Barber Craft Rewards</h2>
            <p className="font-sans text-on-surface-variant max-w-lg mx-auto uppercase tracking-widest text-sm">Exclusive Benefits for Our Clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <div className="bg-surface-lowest p-10 md:p-12 relative group hover:-translate-y-2 transition-transform duration-500 shadow-sm">
              <div className="text-secondary mb-8">
                <BookOpen size={48} strokeWidth={1.5} />
              </div>
              <h3 className="font-headline text-3xl mb-4 text-tertiary">Priority Ledger</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Skip the queue with guaranteed same-day appointments and dedicated late-night slots for members only.
              </p>
              <div className="w-full h-px bg-on-surface/5"></div>
              <Link to="/rewards" className="mt-6 flex items-center text-secondary font-semibold uppercase tracking-widest text-xs cursor-pointer group-hover:translate-x-2 transition-transform">
                Learn More <ArrowRight className="ml-2" size={14} />
              </Link>
            </div>

            {/* Feature Card 2 (High Impact Center) */}
            <div className="bg-primary text-surface p-10 md:p-12 relative transform md:scale-110 shadow-2xl z-10">
              <div className="text-secondary mb-8">
                <Award size={48} strokeWidth={1.5} />
              </div>
              <h3 className="font-headline text-3xl mb-4 text-surface">Premium Perks</h3>
              <p className="text-surface/70 leading-relaxed mb-8">
                Earn 10 points on every haircut and beard styling. Get a bonus 25 points on combos. Redeem for luxury treatments.
              </p>
              <div className="w-full h-px bg-surface/20"></div>
              <div className="mt-6 flex items-center text-secondary font-semibold uppercase tracking-widest text-xs">
                Client Benefits
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="bg-surface-lowest p-10 md:p-12 relative group hover:-translate-y-2 transition-transform duration-500 shadow-sm">
              <div className="text-secondary mb-8">
                <Scissors size={48} strokeWidth={1.5} />
              </div>
              <h3 className="font-headline text-3xl mb-4 text-tertiary">Tailored Services</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Detailed consultations ensure every service is customized to your unique hair type and preferences.
              </p>
              <div className="w-full h-px bg-on-surface/5"></div>
              <Link to="/rewards" className="mt-6 flex items-center text-secondary font-semibold uppercase tracking-widest text-xs cursor-pointer group-hover:translate-x-2 transition-transform">
                Join Today <ArrowRight className="ml-2" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section (Bento Style) */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:h-[800px]">
          <div className="md:col-span-8 bg-surface-container h-[400px] md:h-full relative overflow-hidden group">
            <img 
              alt="Classic barbershop tools" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgcy-bYSpD4rj2VAKfnOap-FxD5vh9kCuy5SE19w-r72rUjLm-RhdWXT5B8ycxhECnLlJJ6dlfpQoD1nrUrrxIq7pzj5SRU4wF-dj-mogrzhalOjATkEdgWo--AY-xnc0nSPV9yc0oETHPp1CrwWndrx20qc9X_KKfe32p2peh0RBZsOjAuF5SnigU1CPWVbf7NSMU22MPrzwPxgZHQIpJ8cFH7V3DRYdC44QQLaQBam_EFVSVzja2xNZJ3H9OPyfOvow8BDV6tfs"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-8 md:p-12">
              <div>
                <h4 className="font-headline text-3xl md:text-4xl text-surface mb-2">The Tools of Mastery</h4>
                <p className="text-surface/70 max-w-md">Precision meets tradition. We use only the finest forged steel and natural botanicals.</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-6 h-[400px] md:h-full">
            <div className="bg-surface-container p-8 md:p-12 flex flex-col justify-center border-l-4 border-secondary">
              <h4 className="font-headline text-2xl md:text-3xl text-tertiary mb-4">Old World Charm</h4>
              <p className="text-on-surface-variant">Our studio is modeled after the 1920s gentleman's smoking lounges of London.</p>
            </div>
            <div className="bg-surface-dim relative overflow-hidden group">
              <img 
                alt="Barbershop interior" 
                className="w-full h-full object-cover contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrssgGlnquWyZZKsb_oYo8ARshCrZ9bu2c37d_-jNEwLlOcOHNWvXM6vkHOp5BvKR0zCs_X-uYIEq2uB_LuXvS0m3mA7EVWREbhbMZDH_k627QFUQeltp4NY3ZtBpGBdPqsYJlIHAv-XKwwhbmvTk66_fxT9q3Hxu87Nz2odaPpMZNcO7jmC7cGkxyY0ULXt8MAXw04zdZRgFFIEJPJDbLFNfYmLJtG5699MKonfZL4akr6ap6Ys7N6ujiIZrWRvOeOnEMUiyhhIM"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-surface text-center overflow-hidden relative">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 opacity-10">
          <Quote size={200} />
        </div>
        <div className="max-w-3xl mx-auto space-y-10 relative z-10">
          <p className="font-headline text-3xl md:text-5xl italic leading-tight">
            "The Barber Craft delivers more than a haircut; it's professional grooming at its finest. The focus and quality are unmatched."
          </p>
          <div className="space-y-1">
            <p className="font-sans uppercase tracking-[0.2em] text-sm text-secondary">Arthur J. Sterling</p>
            <p className="font-serif text-lg opacity-60">Member since 1924</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
