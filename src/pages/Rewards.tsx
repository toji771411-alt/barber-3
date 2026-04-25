import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  Scissors, 
  Settings, 
  PenTool, 
  ChevronRight, 
  Leaf, 
  Sparkles, 
  Droplets, 
  Heart, 
  Gift, 
  LockOpen, 
  Trophy,
  ScrollText,
  User as UserIcon,
  Search,
  Loader2,
  CheckCircle2,
  X
} from 'lucide-react';
import PageLayout from '../components/PageLayout';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { salonService } from '../lib/salonService';
import { useState } from 'react';

export default function Rewards() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [redeeming, setRedeeming] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const points = profile?.points || 0;
  const progression = Math.min((points / 500) * 100, 100);

  const handleRedeem = async (title: string, costStr: string) => {
    if (!user) {
      navigate('/login');
      return;
    }

    const cost = parseInt(costStr);
    
    if (points < cost) {
      setErrorMessage("Insufficient honor points for this artifact.");
      setTimeout(() => setErrorMessage(null), 3000);
      return;
    }

    setRedeeming(title);
    try {
      const success = await salonService.redeemReward(user.uid, title, cost);
      if (success) {
        setSuccessMessage(`Redemption successful: ${title} has been credited to your account.`);
        setTimeout(() => setSuccessMessage(null), 5000);
      }
    } catch (error) {
      setErrorMessage("The vault failed to open. Please try again.");
      setTimeout(() => setErrorMessage(null), 3000);
    } finally {
      setRedeeming(null);
    }
  };

  const artifacts = [
    {
      title: "Relaxing Head Massage",
      points: "100",
      description: "A professional head massage to relieve stress and tension.",
      icon: <Leaf className="text-primary/40" size={32} />
    },
    {
      title: "De-Tan Treatment",
      points: "150",
      description: "Effective skin treatment to remove tan and revitalize your skin.",
      icon: <Sparkles className="text-primary/40" size={32} />
    },
    {
      title: "Nourishing Hair Spa",
      points: "175",
      description: "Deep conditioning treatment for healthy, strong, and shiny hair.",
      icon: <Droplets className="text-primary/40" size={32} />
    },
    {
      title: "Rejuvenating Facial",
      points: "300",
      description: "Premium facial treatment for a refreshed and youthful glow.",
      icon: <Heart className="text-primary/40" size={32} />
    }
  ];

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row gap-12">
        {/* Alerts Overlay */}
        <div className="fixed top-24 right-6 z-[60] space-y-4">
          <AnimatePresence>
            {successMessage && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-green-100 border-l-4 border-green-600 p-4 shadow-xl flex items-center gap-3 w-80"
              >
                <CheckCircle2 className="text-green-600 shrink-0" size={20} />
                <p className="text-xs font-bold text-green-900">{successMessage}</p>
                <button onClick={() => setSuccessMessage(null)}><X size={14} /></button>
              </motion.div>
            )}
            {errorMessage && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-red-100 border-l-4 border-red-600 p-4 shadow-xl flex items-center gap-3 w-80"
              >
                <X className="text-red-600 bg-red-200 rounded-full shrink-0" size={20} />
                <p className="text-xs font-bold text-red-900">{errorMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-72 space-y-8 h-fit sticky top-32">
          <div className="bg-[#f2f0e8] p-10 text-center space-y-4 shadow-sm relative overflow-hidden">
            <div className="paper-grain absolute inset-0 opacity-5" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full overflow-hidden border border-secondary/20 mb-6 bg-[#f2f0e8] flex items-center justify-center">
                <img 
                  alt="Member Profile" 
                  className="w-full h-full object-cover" 
                  src={profile?.avatarUrl || user?.photoURL || '/assets/avatars/avatar_0_0.png'}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-headline text-xl text-primary font-bold">
                {profile?.points >= 100 ? 'Gold Tier Member' : 'Silver Tier Member'}
              </h3>
              <p className="font-sans font-bold uppercase tracking-[0.2em] text-[10px] text-on-surface/40">Loyalty Program</p>
            </div>
          </div>

          <nav className="flex flex-col space-y-1">
            {[
              { name: 'Member Dashboard', icon: <Trophy size={18} />, active: false, path: '/account' },
              { name: 'Reward Gallery', icon: <Award size={18} />, active: true, path: '/rewards' },
              { name: 'Book Service', icon: <Scissors size={18} />, active: false, path: '/booking' },
              { name: 'Services', icon: <PenTool size={18} />, active: false, path: '/services' },
              { name: 'Account Settings', icon: <Settings size={18} />, active: false, path: '/account' },
            ].map((item) => (
              <Link 
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 p-4 transition-all duration-300 cursor-pointer font-sans font-medium uppercase tracking-widest text-[10px] ${
                  item.active 
                    ? 'bg-[#051109] text-surface' 
                    : 'text-on-surface/60 hover:translate-x-2 hover:text-secondary'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          <Link 
            to="/booking"
            className="py-4 bg-[#051109] text-surface font-sans font-bold uppercase tracking-widest text-xs text-center hover:bg-[#051109]/95 transition-all shadow-[inset_0_1px_4px_rgba(0,0,0,0.2)]"
          >
            Book an Appointment
          </Link>
        </aside>

        {/* Main Content */}
        <section className="flex-1 space-y-16">
          <header className="relative space-y-8">
            <div className="space-y-4">
              <h1 className="text-8xl md:text-9xl font-headline font-bold text-[#051109] leading-[0.85] tracking-tighter">
                Member <br />
                <span className="italic font-normal text-[#4a3900]">Rewards</span>
              </h1>
              <div className="h-px w-24 bg-secondary/30"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
              <div className="p-10 bg-surface-low relative overflow-hidden group transition-all duration-700">
                <div className="paper-grain absolute inset-0 opacity-10" />
                <div className="relative z-10 space-y-2">
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-on-surface-variant">Total Points</p>
                  <h2 className="text-5xl md:text-6xl font-headline font-bold text-primary">
                    {points.toLocaleString()} <span className="text-xl font-medium font-sans text-secondary italic tracking-normal">Grooming Points</span>
                  </h2>
                </div>
                <Award 
                  size={120} 
                  className="absolute top-1/2 -right-8 -translate-y-1/2 text-primary/5 rotate-12 group-hover:rotate-0 transition-transform duration-1000" 
                  strokeWidth={1}
                />
              </div>

              <div className="space-y-6 pb-2">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-on-surface-variant">Level Progression</p>
                    <h3 className="font-headline text-2xl text-primary italic">Path to Gold Tier</h3>
                  </div>
                  <p className="font-headline text-3xl font-bold text-secondary">{Math.round(progression)}%</p>
                </div>
                <div className="h-2 w-full bg-surface-container overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progression}%` }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="h-full bg-secondary shadow-[0_0_12px_rgba(114,92,0,0.4)]"
                  />
                </div>
              </div>
            </div>
          </header>

          <div className="space-y-12">
            <div className="flex items-center">
              <h2 className="text-4xl font-headline font-bold text-primary whitespace-nowrap">Available Rewards</h2>
              <div className="h-px flex-1 mx-8 bg-on-surface/5"></div>
              <LockOpen className="text-secondary" size={24} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {artifacts.map((artifact) => (
                <div 
                  key={artifact.title}
                  className="bg-surface-low p-8 flex flex-col justify-between min-h-[240px] hover:bg-surface-container transition-all duration-500 group relative border-b border-secondary/10"
                >
                  <div className="paper-grain absolute inset-0 opacity-5" />
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      {artifact.icon}
                      <span className="text-[10px] font-bold font-sans bg-secondary/10 text-secondary px-3 py-1 rounded-full uppercase tracking-widest">{artifact.points} PTS</span>
                    </div>
                    <h4 className="font-headline text-2xl font-bold text-primary leading-tight mb-2">{artifact.title}</h4>
                    <p className="text-sm text-on-surface-variant font-sans leading-relaxed">{artifact.description}</p>
                  </div>
                  <button 
                    disabled={points < parseInt(artifact.points) || redeeming !== null}
                    onClick={() => handleRedeem(artifact.title, artifact.points)}
                    className={`relative z-10 mt-8 text-[10px] uppercase font-bold tracking-widest flex items-center transition-all duration-300 ${
                      points >= parseInt(artifact.points) 
                        ? 'text-secondary hover:translate-x-2' 
                        : 'text-on-surface/20 cursor-not-allowed'
                    }`}
                  >
                    {redeeming === artifact.title ? (
                      <>Processing <Loader2 className="ml-2 animate-spin" size={12} /></>
                    ) : (
                      <>Redeem Points <ChevronRight className="ml-1" size={14} /></>
                    )}
                  </button>
                </div>
              ))}

              {/* Mystery Box (Dark Card) */}
              <div className="bg-primary p-8 flex flex-col justify-between min-h-[240px] relative overflow-hidden group shadow-2xl">
                <div className="paper-grain absolute inset-0 opacity-[0.08]" />
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <Gift className="text-secondary" size={32} strokeWidth={1.5} />
                    <span className="text-[10px] font-bold font-sans bg-secondary/20 text-secondary px-3 py-1 rounded-full uppercase tracking-widest">400 PTS</span>
                  </div>
                  <h4 className="font-headline text-2xl font-bold text-surface leading-tight mb-2">Exclusive Surprise Gift</h4>
                  <p className="text-sm text-surface/60 font-sans leading-relaxed">A special curated gift pack for our most loyal members.</p>
                </div>
                <button 
                  disabled={points < 400 || redeeming !== null}
                  onClick={() => handleRedeem("Exclusive Surprise Gift", "400")}
                  className={`relative z-10 mt-8 text-[10px] uppercase font-bold tracking-widest flex items-center transition-all duration-300 ${
                    points >= 400 
                      ? 'text-secondary hover:translate-x-2' 
                      : 'text-surface/20 cursor-not-allowed'
                  }`}
                >
                  {redeeming === "Exclusive Surprise Gift" ? (
                    <>Unveiling <Loader2 className="ml-2 animate-spin" size={12} /></>
                  ) : (
                    <>Unveil Mystery <ScrollText className="ml-2" size={14} /></>
                  )}
                </button>
                <div className="absolute -bottom-12 -right-12 opacity-10">
                  <Gift size={200} className="text-surface" />
                </div>
              </div>
            </div>
          </div>

          <section className="bg-surface-dim/30 p-12 md:p-20 relative overflow-hidden">
            <div className="paper-grain absolute inset-0 opacity-10" />
            <div className="max-w-3xl mx-auto text-center space-y-12 relative z-10">
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-headline italic text-primary">Earning Points</h2>
                <p className="text-on-surface-variant font-sans uppercase tracking-[0.2em] text-xs">How to earn points on every visit</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { value: "10", label: "Haircut" },
                  { value: "10", label: "Beard Styling" },
                  { value: "25", label: "Grooming Combo" },
                  { value: "10", label: "Spend ₹100" }
                ].map(stat => (
                  <div key={stat.label} className="space-y-1">
                    <p className="text-5xl font-headline font-bold text-secondary">{stat.value}</p>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-primary opacity-60 leading-relaxed max-w-[120px] mx-auto">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <img 
                  alt="Vintage Barber Tools" 
                  className="w-full h-64 object-cover grayscale opacity-80 mix-blend-multiply transition-all duration-700 hover:opacity-100" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgOVppPvMRtSU8hTraYLb_m_G8U43ZmmBTzFxJ4NgPJY_pHrqBtM9L_XEtuhZn5VaiA34WYGtMpfAmLm2-KgEN2N7oKXN8Sp4W3V9wjExVMbKmKbKAGj4Kny4iWnFDfuQrTRT0C7Dvuie1iqNGqNz_KAIvPHmS5bVdf163chpTs1LYGIC4fkVj6MBClsCVcTtwjhFT4AMA7-7vTX-THwvx__JYslM21Si73bpxghR9bMzHYiyJFvN8E1wsYlJh6l-qyH1QidVfzpM"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>
        </section>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-4 bg-surface/90 backdrop-blur-md z-50 shadow-[0_-4px_24px_rgba(29,28,19,0.04)] border-t border-on-surface/5">
        <Link to="/services" className="flex flex-col items-center gap-1 opacity-40">
          <Search size={18} />
          <span className="text-[9px] uppercase font-bold tracking-widest">Services</span>
        </Link>
        <Link to="/rewards" className="flex flex-col items-center gap-1 text-secondary">
          <Award size={18} />
          <span className="text-[9px] uppercase font-bold tracking-widest">Rewards</span>
        </Link>
        <Link to="/booking" className="flex flex-col items-center gap-1 opacity-40">
          <Scissors size={18} />
          <span className="text-[9px] uppercase font-bold tracking-widest">Book</span>
        </Link>
        <Link to="/account" className="flex flex-col items-center gap-1 opacity-40">
          <UserIcon size={18} />
          <span className="text-[9px] uppercase font-bold tracking-widest">Profile</span>
        </Link>
      </div>
    </PageLayout>
  );
}
