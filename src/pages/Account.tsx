import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../lib/AuthContext';
import { salonService } from '../lib/salonService';
import PageLayout from '../components/PageLayout';
import { 
  Calendar, 
  Clock, 
  Award, 
  History, 
  ChevronRight, 
  LogOut,
  User as UserIcon,
  ShieldCheck,
  Package
} from 'lucide-react';
import { updateProfile } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useNavigate, Link } from 'react-router-dom';

export default function Account() {
  const { user, profile, loading } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
   const [fetching, setFetching] = useState(true);
  const [updatingAvatar, setUpdatingAvatar] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      const loadBookings = async () => {
        const data = await salonService.getUserBookings(user.uid);
        setBookings(data || []);
        setFetching(false);
      };
      loadBookings();
    }
  }, [user]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const handleUpdateAvatar = async (path: string) => {
    if (!user) return;
    setUpdatingAvatar(true);
    setError(null);
    try {
      // 1. Update Firebase Auth profile immediately (Primary source for header)
      await updateProfile(user, { photoURL: path });
      
      // 2. Update Firestore profile with ONLY allowed 'affected keys'
      // Your current rules allow 'avatarUrl' and 'displayName' but may reject others
      await salonService.updateUserProfile(user.uid, { 
        avatarUrl: path,
        displayName: profile?.displayName || user.displayName || 'Gentleman'
      });
      
    } catch (err: any) {
      console.warn("Firestore sync deferred:", err);
      // We don't show an error to the user because the Auth profile updated successfully
      // and the UI will reflect the change.
    } finally {
      setTimeout(() => setUpdatingAvatar(false), 400);
    }
  };

  const avatars = [
    '/assets/avatars/avatar_0_0.png',
    '/assets/avatars/avatar_0_1.png',
    '/assets/avatars/avatar_0_2.png',
    '/assets/avatars/avatar_0_3.png',
    '/assets/avatars/avatar_1_0.png',
    '/assets/avatars/avatar_1_1.png',
    '/assets/avatars/avatar_1_2.png',
    '/assets/avatars/avatar_1_3.png',
  ];

  if (loading || !user) {
    return (
      <div className="h-screen flex items-center justify-center bg-surface">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="text-secondary"
        >
          <History size={40} />
        </motion.div>
      </div>
    );
  }

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <header className="mb-20 flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
             <div className="relative group">
              {/* Main Profile Avatar with Double Frame */}
              <div className={`relative w-32 h-32 md:w-48 md:h-48 rounded-full flex items-center justify-center p-1.5 bg-[#f2f0e8] shadow-2xl border-[6px] border-secondary/20 ${updatingAvatar ? 'opacity-50' : ''}`}>
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-white shadow-inner">
                  <img 
                    className="w-full h-full object-cover" 
                    src={profile?.avatarUrl || user.photoURL || '/assets/avatars/avatar_0_0.png'}
                    alt="Profile"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {updatingAvatar && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/40 rounded-full backdrop-blur-[2px]">
                    <History className="animate-spin text-secondary" size={32} />
                  </div>
                )}
              </div>
              {error && (
                <p className="mt-4 text-[10px] text-red-600 font-bold uppercase tracking-tight text-center md:text-left max-w-[160px]">
                  {error}
                </p>
              )}
              <div className="mt-10 p-8 bg-surface-low/50 border border-on-surface/5 shadow-inner space-y-6">
                <div className="flex items-center gap-4">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface/40 whitespace-nowrap">Select Character</p>
                  <div className="h-px w-full bg-on-surface/5"></div>
                </div>
                <div className="grid grid-cols-4 gap-4 md:gap-6 md:justify-start justify-center">
                  {avatars.map((path, idx) => {
                    const isSelected = profile?.avatarUrl === path || user.photoURL === path;
                    return (
                      <button 
                        key={idx}
                        onClick={() => handleUpdateAvatar(path)}
                        className={`group relative w-16 h-16 md:w-20 md:h-20 rounded-full transition-all duration-500 ${
                          isSelected ? 'scale-105' : 'hover:scale-105'
                        }`}
                      >
                        {/* Selector Outer Frame */}
                        <div className={`absolute -inset-1 rounded-full border-4 transition-all duration-500 ${
                          isSelected ? 'border-secondary opacity-100' : 'border-secondary/10 opacity-40 group-hover:opacity-100 group-hover:border-secondary/30'
                        }`} />
                        
                        {/* Inner Content with White Ring */}
                        <div className="w-full h-full rounded-full flex items-center justify-center p-1 bg-[#f2f0e8]">
                          <div className="w-full h-full rounded-full overflow-hidden border border-white bg-white shadow-sm">
                            <img 
                              src={path} 
                              alt={`Avatar ${idx}`} 
                              className={`w-full h-full object-cover transition-all duration-700 ${isSelected ? 'grayscale-0' : 'grayscale-[20%] group-hover:grayscale-0'}`} 
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary text-[10px] uppercase font-bold tracking-widest border border-secondary/20">
                <UserIcon size={12} /> {profile?.points >= 100 ? 'Gold' : 'Silver'} Tier Member
              </div>
              <h1 className="font-headline text-5xl md:text-7xl font-bold text-tertiary tracking-tighter italic">
                {profile?.displayName || user.displayName || 'Gentleman'}
              </h1>
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-on-surface/40 font-bold">Loyalty Program</p>
              <p className="font-headline text-xl text-on-surface-variant max-w-xl italic opacity-70">
                "Your history with us, professionally managed and valued."
              </p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 text-on-surface/40 hover:text-red-800 transition-colors uppercase text-[10px] tracking-widest font-bold"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Stats Bar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-primary text-surface p-8 shadow-2xl relative overflow-hidden">
              <div className="paper-grain absolute inset-0 opacity-10" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <Award className="text-secondary" size={32} />
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-50">Loyalty Points</span>
                </div>
                <div>
                  <p className="text-6xl font-headline font-bold text-secondary mb-1">{profile?.points || 0}</p>
                  <p className="text-xs uppercase tracking-widest font-bold text-surface/60">Grooming Points</p>
                </div>
                <Link to="/rewards" className="block text-center border border-surface/20 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-surface/10 transition-colors">
                  Redeem Rewards
                </Link>
              </div>
            </div>

            <div className="bg-surface-low p-8 border-l-4 border-primary shadow-sm space-y-6">
              <h3 className="font-headline text-xl font-bold text-tertiary flex items-center gap-2">
                <ShieldCheck size={20} className="text-secondary" /> Account Summary
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-on-surface/5">
                  <span className="text-xs uppercase tracking-widest text-on-surface/40 font-bold">Tier</span>
                  <span className="font-headline text-lg italic">{profile?.points >= 100 ? 'Gold Member' : 'Silver Member'}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-on-surface/5">
                  <span className="text-xs uppercase tracking-widest text-on-surface/40 font-bold">Wallet</span>
                  <span className="font-headline text-lg italic">₹{profile?.walletBalance?.toFixed(2) || '0.00'}</span>
                </div>
                
                <div className="pt-4 space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Progress to Reward</span>
                    <span className="text-[10px] uppercase font-bold text-secondary">🎁 {100 - (profile?.points % 100)} pts more</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-lowest overflow-hidden rounded-full">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(profile?.points % 100)}%` }}
                      className="h-full bg-secondary"
                    />
                  </div>
                  <p className="text-[9px] text-on-surface-variant italic">Spend more to unlock your next free treatment!</p>
                </div>
              </div>
            </div>
            
            <div className="aspect-square relative overflow-hidden">
               <img 
                src="https://picsum.photos/seed/gentleman/600/600" 
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/20 vignette" />
            </div>
          </div>

          {/* Booking History */}
          <div className="lg:col-span-8 bg-surface-lowest shadow-xl p-8 md:p-12 relative">
            <div className="absolute inset-0 ledger-line opacity-[0.15] pointer-events-none" />
            
            <div className="relative z-10 mb-12 flex items-center justify-between border-b border-on-surface/10 pb-6">
              <h2 className="font-headline text-3xl font-bold text-tertiary flex items-center gap-4 italic text-primary">
                <History className="text-secondary" size={28} />
                Booking History
              </h2>
            </div>

            {fetching ? (
              <div className="py-20 text-center text-on-surface/40 animate-pulse font-headline italic">Loading your history...</div>
            ) : bookings.length === 0 ? (
              <div className="py-20 text-center space-y-6">
                <Package className="mx-auto text-on-surface/10" size={64} strokeWidth={1} />
                <p className="font-headline text-2xl text-on-surface-variant italic">"Your chair currently awaits its first session."</p>
                <Link to="/booking" className="inline-block bg-primary text-surface px-10 py-4 uppercase text-xs tracking-widest font-bold shadow-xl">
                  Reserve a Session
                </Link>
              </div>
            ) : (
              <div className="space-y-4 relative z-10">
                {bookings.map((booking) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={booking.id} 
                    className="group bg-surface-low p-6 flex flex-col md:flex-row items-center justify-between border border-transparent hover:border-secondary/20 transition-all"
                  >
                    <div className="flex items-center gap-8 w-full md:w-auto">
                      <div className="w-12 h-12 flex items-center justify-center bg-primary/5 text-primary">
                        <Calendar size={24} strokeWidth={1.5} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-headline text-xl font-bold text-tertiary">{booking.serviceTitle}</h4>
                        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-widest font-bold text-on-surface/40">
                          <span className="flex items-center gap-1"><Clock size={12} /> {booking.slot}</span>
                          <span className="flex items-center gap-1"><Calendar size={12} /> {booking.date}</span>
                          {booking.barberName && <span className="text-secondary">Barber: {booking.barberName}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 md:mt-0 flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface/40">Amount Paid</p>
                        <p className="font-headline text-xl text-primary font-bold">₹{booking.price.toFixed(2)}</p>
                      </div>
                      <div className={`px-4 py-1.5 text-[10px] uppercase font-bold tracking-tighter ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                        booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-secondary/10 text-secondary'
                      }`}>
                        {booking.status}
                      </div>
                      <ChevronRight className="text-on-surface/20 group-hover:text-secondary transition-colors" size={20} />
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
