import { motion } from 'motion/react';
import { Scissors, CheckCircle, Clock, Sparkles, Coffee, Award } from 'lucide-react';
import PageLayout from '../components/PageLayout';

export default function Services() {
  const services = [
    {
      title: "Signature Haircut",
      subtitle: "Precision & Style",
      price: "₹600",
      description: "A tailored consultation followed by a precision cut. Includes a refreshing hair wash and clean razor finish.",
      duration: "45 Minutes",
      featured: true,
      category: "Hair"
    },
    {
      title: "Beard Styling",
      subtitle: "The Sculptor's Touch",
      price: "₹400",
      description: "Professional beard shaping and styling with hot towel treatment and premium beard oils.",
      duration: "45 Minutes",
      dark: true,
      category: "Beard"
    },
    {
      title: "Haircut + Beard Combo",
      subtitle: "The Full Experience",
      price: "₹900",
      description: "Our signature haircut paired with professional beard styling and a refreshing facial treatment.",
      duration: "75 Minutes",
      category: "Combo"
    },
    {
      title: "Manicure",
      subtitle: "Hand Care",
      price: "₹500",
      description: "Essential nail shaping, cuticle care, and hand massage for a clean, professional look.",
      duration: "45 Minutes",
      category: "Hands"
    },
    {
      title: "Pedicure",
      subtitle: "Foot Care",
      price: "₹700",
      description: "Relaxing foot soak, nail care, and exfoliation. Perfect for total refreshment.",
      duration: "55 Minutes",
      category: "Feet"
    },
    {
      title: "Curly Hair Specialist",
      subtitle: "Texture Management",
      price: "₹800",
      description: "Expert cuts and styling specifically designed for curly and textured hair types.",
      duration: "55 Minutes",
      category: "Specialized"
    }
  ];

  const secondaryServices = [
    { title: "Head Massage", price: "₹300", icon: <Sparkles size={24} /> },
    { title: "Nourishing Hair Spa", price: "₹1200", icon: <Scissors size={24} /> },
  ];

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        {/* Header Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-24">
          <div className="md:col-span-7 space-y-6">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-secondary font-sans uppercase tracking-[0.3em] text-sm block"
            >
              Professional Grooming
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-headline text-6xl md:text-8xl text-tertiary font-bold tracking-tighter leading-[0.9]"
            >
              The Barber <br /> Craft.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-on-surface-variant text-xl max-w-xl font-light italic leading-relaxed"
            >
              A selection of grooming services designed for quality and precision.
            </motion.p>
          </div>
          <div className="md:col-span-5 relative">
            <div className="aspect-[4/5] bg-surface-dim overflow-hidden shadow-2xl relative">
              <img 
                alt="Classic barbershop interior" 
                className="w-full h-full object-cover mix-blend-multiply opacity-90" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2P6R1onUm3O3GTz0PqoK8qqEidZw_JEvb1PzI3w3DzELMWgDoIAJqbTBm97O-e7Z5zbHqhPVOgm5PCZ-BlqSzsAsPz0_bP_Hpb5y1nA747hLiPRIxcgdTY3CGYkdfrKxj5abCO1ZLQliwSg6mnJlgBbmc0ZPUlBxr7U0Y7jXNHwh5zToW8SU1hmQnDvxaWmLVWEPslP03nquJh3lau9_tTBybDfpzrt1sV5cpKImrFQqe6cJLR1sfYMZqWF8JRKToBTnz09JOl1o"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 vignette" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary p-6 md:p-8 hidden md:block shadow-xl">
              <Scissors className="text-surface" size={40} />
            </div>
          </div>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {services.map((service, idx) => (
            <div 
              key={service.title}
              className={`p-10 md:p-12 flex flex-col justify-between transition-all duration-500 border border-on-surface/5 ${
                idx === 2 ? 'md:col-span-3 bg-surface-container flex-row items-center' : 
                service.dark ? 'bg-primary text-surface shadow-2xl' : 'bg-surface-low hover:-translate-y-1'
              }`}
            >
              <div className={`${idx === 2 ? 'flex-1 space-y-4' : 'space-y-6'}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`font-headline ${idx === 2 ? 'text-4xl md:text-6xl' : 'text-3xl'} text-tertiary mb-2 ${service.dark ? 'text-surface' : ''}`}>
                      {service.title}
                    </h3>
                    <p className={`font-sans uppercase tracking-widest text-[10px] font-bold ${service.dark ? 'text-secondary' : 'text-secondary'}`}>
                      {service.subtitle}
                    </p>
                  </div>
                  {idx !== 2 && <span className={`font-headline text-3xl ${service.dark ? 'text-secondary' : 'text-primary'}`}>{service.price}</span>}
                </div>
                <p className={`text-lg leading-relaxed max-w-lg ${service.dark ? 'text-surface/70' : 'text-on-surface-variant'}`}>
                  {service.description}
                </p>
                {idx === 2 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <li className="flex items-center gap-3 text-sm italic"><CheckCircle className="text-secondary" size={18} /> Premium Products</li>
                    <li className="flex items-center gap-3 text-sm italic"><CheckCircle className="text-secondary" size={18} /> Facial Treatment</li>
                  </ul>
                )}
                <div className={`flex items-center space-x-4 ${service.dark ? 'text-surface/50' : 'opacity-50'}`}>
                  <Clock size={16} />
                  <span className="text-xs font-medium tracking-wide">{service.duration}</span>
                </div>
              </div>
              
              {idx === 2 && (
                <div className="text-center md:text-right md:pl-16 border-t md:border-t-0 md:border-l border-on-surface/10 pt-10 md:pt-0">
                  <p className="text-[10px] uppercase tracking-widest mb-1 opacity-50 font-bold">The Premium Combo</p>
                  <p className="font-headline text-7xl text-primary tracking-tighter mb-6">{service.price}</p>
                  <button className="w-full md:w-auto bg-primary text-surface px-12 py-5 uppercase tracking-[0.2em] text-sm hover:scale-[1.05] transition-transform shadow-xl">
                    Book Now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Upsell Ritual Section */}
        <section className="max-w-5xl mx-auto">
          <div className="bg-surface-lowest border border-secondary/10 p-10 md:p-16 shadow-2xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface px-8 py-3 border border-secondary/20 shadow-sm">
              <h4 className="font-headline text-xl italic text-secondary whitespace-nowrap">Member Rewards</h4>
            </div>
            
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="w-full md:w-1/3 text-center">
                <div className="relative inline-block mb-6">
                  <svg className="w-40 h-40 transform -rotate-90">
                    <circle className="text-surface-container" cx="80" cy="80" fill="transparent" r="75" stroke="currentColor" strokeWidth="6"></circle>
                    <circle className="text-secondary" cx="80" cy="80" fill="transparent" r="75" stroke="currentColor" strokeDasharray="471" strokeDashoffset="117" strokeWidth="6" strokeLinecap="round"></circle>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-tertiary">750</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] opacity-50 font-bold">Points</span>
                  </div>
                </div>
                <p className="text-sm font-medium text-on-surface-variant">250 points until your next reward</p>
              </div>
 
              <div className="flex-1 w-full space-y-8">
                <h5 className="font-headline text-3xl text-tertiary">Upgrade Your Style</h5>
                <div className="space-y-4">
                  {[
                    { name: 'Head Massage', points: '+15 Reward Points', price: '₹300', icon: <Sparkles size={20} /> },
                    { name: 'Nourishing Hair Spa', points: '+50 Reward Points', price: '₹1200', icon: <Coffee size={20} /> }
                  ].map((upsell) => (
                    <div key={upsell.name} className="flex items-center justify-between p-6 bg-surface-low hover:bg-surface-container transition-all cursor-pointer group border border-transparent hover:border-secondary/20">
                      <div className="flex items-center gap-5">
                        <div className="text-secondary">{upsell.icon}</div>
                        <div>
                          <p className="font-bold text-base text-tertiary">{upsell.name}</p>
                          <p className="text-xs text-on-surface-variant tracking-wide font-medium">{upsell.points}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-headline text-primary font-bold">{upsell.price}</p>
                        <span className="text-[10px] uppercase text-secondary font-bold opacity-0 group-hover:opacity-100 transition-all">Add Now</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
