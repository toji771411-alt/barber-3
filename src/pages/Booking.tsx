import { motion } from 'motion/react';
import { Bolt, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Moon, Sun, User as UserIcon, Info as InfoIcon, History as HistoryIcon, Loader2, CheckCircle2, Calendar } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import { useAuth } from '../lib/AuthContext';
import { salonService } from '../lib/salonService';
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Booking() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [bookingLoading, setBookingLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [lastBooking, setLastBooking] = useState<{
    barber: string;
    service: string;
    slot: string;
    date: string;
    price: number;
  } | null>(null);

  const isAdmin = profile?.role === 'admin' || user?.email === 'thebarbercraft@gmail.com';

  const barbers = [
    { id: 'lucky', name: 'Lucky (Owner)', description: 'Master Barber & Shop Owner' },
    { id: 'staff', name: 'Other Available Barber', description: 'Experienced Grooming Expert' },
  ];

  const timeSlots = {
    morningEmergency: ["08:00 AM", "08:45 AM"],
    standard: [
      "09:30 AM", "10:30 AM", "11:30 AM", "01:00 PM", 
      "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", 
      "06:30 PM", "07:30 PM", "08:30 PM", "09:30 PM"
    ],
    nightEmergency: ["10:45 PM", "11:30 PM"],
    mondayHours: ["04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"]
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isMonday = useMemo(() => selectedDate.getDay() === 1, [selectedDate]);

  const availableDates = useMemo(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    
    if (isAdmin) {
      // If admin, show today and next 30 days
      const dates = [];
      for (let i = 0; i < 30; i++) {
        const d = new Date();
        d.setDate(today.getDate() + i);
        dates.push(d);
      }
      return dates;
    }
    
    return [today, tomorrow];
  }, [isAdmin]);

  const handleBook = async (slot: string, isEmergency: boolean) => {
    if (!user) {
      navigate('/login');
      return;
    }

    setBookingLoading(slot);
    try {
      const barberName = barbers.find(b => b.id === selectedBarber)?.name || 'Default';
      const serviceTitle = 'Signature Haircut';
      const dateStr = formatDate(selectedDate);
      const price = isEmergency ? 1800.00 : 600.00;

      await salonService.createBooking(user.uid, user.email || '', {
        serviceId: 'signature-haircut',
        serviceTitle,
        slot,
        date: dateStr,
        isEmergency,
        barberName,
        price
      });

      setLastBooking({
        barber: barberName,
        service: serviceTitle,
        slot,
        date: dateStr,
        price
      });
      setSuccess(true);
    } catch (error) {
      console.error(error);
      alert('Correspondence failed. Please try again.');
    } finally {
      setBookingLoading(null);
    }
  };

  if (success) {
    return (
      <PageLayout>
        <div className="min-h-[80vh] flex items-center justify-center p-6">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-8 max-w-md w-full"
          >
            <div className="space-y-6">
              <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto text-secondary">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="font-headline text-4xl text-tertiary font-bold italic">Reservation Confirmed</h2>
              <p className="text-on-surface-variant font-headline italic text-xl">"Your booking is confirmed. We look forward to seeing you."</p>
            </div>

            {lastBooking && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-surface-low border border-on-surface/5 p-8 text-left space-y-6 relative overflow-hidden shadow-xl"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                   <Bolt size={100} />
                </div>
                <div className="border-b border-on-surface/10 pb-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface/40 mb-1">Service Details</p>
                  <h4 className="font-headline text-2xl font-bold text-tertiary">{lastBooking.service}</h4>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface/40 mb-1">Barber</p>
                    <p className="font-headline text-lg font-bold text-tertiary">{lastBooking.barber}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface/40 mb-1">Amount</p>
                    <p className="font-headline text-lg font-bold text-primary">₹{lastBooking.price}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface/40 mb-1">Time Slot</p>
                    <p className="font-headline text-lg font-bold text-tertiary">{lastBooking.slot}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface/40 mb-1">Date</p>
                    <p className="font-headline text-lg font-bold text-tertiary">{lastBooking.date}</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/account')}
                  className="w-full bg-primary text-surface py-4 font-bold uppercase tracking-[0.2em] text-[10px] hover:brightness-110 transition-all mt-4"
                >
                  View My Account
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <header className="mb-16 relative">
          <div className="inline-block mb-4">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-secondary font-semibold">The Barber Craft</span>
          </div>
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-tertiary tracking-tight max-w-2xl leading-none">
            Book Appointment
          </h1>
          <p className="mt-8 font-headline italic text-xl md:text-2xl text-on-surface-variant max-w-xl leading-relaxed">
            Secure your time with our expert barbers. Choose a slot below for professional grooming services.
          </p>
          <div className="absolute -right-4 -top-8 opacity-[0.03] hidden lg:block pointer-events-none">
            <Bolt size={300} />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sidebar Info */}
          <aside className="lg:col-span-4 space-y-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-primary text-surface p-8 shadow-2xl relative overflow-hidden"
            >
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <Bolt className="text-secondary" size={24} />
                  <span className="text-xs uppercase tracking-[0.2em] font-bold">Premium Slot</span>
                </div>
                <h2 className="font-headline text-3xl font-bold">Priority Booking</h2>
                <p className="text-sm text-surface/70 leading-relaxed mb-6">
                  For urgent needs. Get priority seating with our head barber for immediate service.
                </p>
                <button className="w-full bg-secondary text-surface py-5 font-bold uppercase tracking-[0.2em] text-sm hover:brightness-110 transition-all shadow-xl">
                  Book Priority Now
                </button>
              </div>
              <div className="absolute -bottom-10 -right-10 opacity-10">
                <Bolt size={200} />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface-low p-8 border-l-4 border-secondary shadow-sm"
            >
              <h3 className="font-headline text-xl font-bold text-tertiary mb-4 flex items-center gap-2">
                <InfoIcon size={18} className="text-secondary" /> Important Note
              </h3>
              <p className="text-sm text-on-surface leading-relaxed">
                Slots marked with the <span className="text-secondary font-bold">PREMIUM</span> badge are outside standard hours and carry a <span className="bg-secondary/10 px-1 py-0.5 font-bold text-secondary">3X Premium</span> service fee.
              </p>
            </motion.div>

            <div className="relative group aspect-square overflow-hidden group">
              <img 
                className="w-full h-full object-cover grayscale-[0.3] brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFjLBSltqsDUCBGqEqwtnSIx1SJxRyUNhd-Awv-_daXMOU4SDAzMtlr9FizY8dbi3jtl9psr6kHM2GsAWKojj4949LibBa2cEICq6ZscKDlYh64cV4N3ODx5GjMuXNNtwG9A1AK0WyBqSImYn8U19pKdt9sOvcmpybXa8320UzXaH-ws6m7b7yDOOW0_D9KHzSsQEt7NXUS1V4ks98_rDjj-TFumG0zI5I-yed4DKi4Ji40qxjD3pxhq-xQOSgsfPsRmT7fpDog2o"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/20 vignette" />
              <div className="absolute bottom-8 left-8 right-8 p-8 border border-surface/20 backdrop-blur-md bg-primary/10">
                <p className="text-surface font-headline italic text-xl text-center">"Precision is a silent dialogue between steel and tradition."</p>
              </div>
            </div>
          </aside>

          {/* Selection List */}
          <div className="lg:col-span-8 bg-surface-lowest shadow-2xl p-8 md:p-12 relative overflow-hidden min-h-[400px]">
            <div className="absolute inset-0 ledger-line opacity-[0.15] pointer-events-none" />
            
            {!user ? (
               <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8 text-center py-20">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <UserIcon size={40} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-headline text-3xl font-bold text-tertiary">Sign In to Book</h3>
                    <p className="text-on-surface-variant max-w-sm mx-auto">Please register or sign in to your account before you can view and book available time slots.</p>
                  </div>
                  <button 
                    onClick={() => navigate('/login')}
                    className="bg-primary text-surface px-12 py-5 font-bold uppercase tracking-[0.2em] text-sm hover:bg-primary/90 transition-all shadow-xl"
                  >
                    Sign In / Register
                  </button>
               </div>
            ) : !selectedBarber ? (
              <div className="relative z-10 space-y-12 py-10">
                <div className="text-center space-y-4">
                  <h3 className="font-headline text-4xl font-bold text-tertiary">Select Your Barber</h3>
                  <p className="text-on-surface-variant uppercase tracking-widest text-xs">Choose who will craft your style</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {barbers.map((barber) => (
                    <div 
                      key={barber.id}
                      onClick={() => setSelectedBarber(barber.id)}
                      className="group p-8 bg-surface-low border border-on-surface/5 hover:border-secondary transition-all cursor-pointer relative overflow-hidden"
                    >
                      <div className="relative z-10 space-y-4">
                        <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-surface transition-all duration-500">
                          <UserIcon size={32} strokeWidth={1} />
                        </div>
                        <div>
                          <h4 className="font-headline text-2xl font-bold text-tertiary">{barber.name}</h4>
                          <p className="text-sm text-on-surface-variant italic">{barber.description}</p>
                        </div>
                        <div className="pt-4 flex items-center text-xs uppercase tracking-widest font-bold text-secondary group-hover:translate-x-2 transition-transform">
                          Select Barber <ChevronRight size={14} className="ml-1" />
                        </div>
                      </div>
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-2 h-2 rounded-full bg-secondary" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-on-surface/10 pb-6 relative z-10 gap-6">
              <div className="space-y-4 w-full md:w-auto">
                <button 
                  onClick={() => setSelectedBarber(null)}
                  className="text-[10px] uppercase tracking-widest font-bold text-secondary flex items-center gap-2 hover:opacity-70 transition-opacity mb-4"
                >
                  <ChevronLeft size={12} /> Change Barber
                </button>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface/40 flex items-center gap-2">
                    <CalendarIcon size={12} /> {isAdmin ? "Administration Overide" : "Select Date"}
                  </span>
                  <div className="flex items-center gap-4">
                    <h3 className="font-headline text-3xl font-bold text-tertiary">{formatDate(selectedDate)}</h3>
                    {isAdmin && (
                        <div className="px-2 py-1 bg-red-100 text-red-800 text-[10px] font-bold uppercase tracking-widest">Admin Mode</div>
                    )}
                  </div>
                  <p className="text-xs font-bold text-secondary uppercase tracking-widest">Barber: {barbers.find(b => b.id === selectedBarber)?.name}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 w-full md:w-auto">
                {availableDates.map((date) => (
                    <button
                        key={date.toISOString()}
                        onClick={() => setSelectedDate(date)}
                        className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all ${
                            selectedDate.toDateString() === date.toDateString()
                            ? 'bg-primary text-surface border-primary shadow-lg'
                            : 'bg-surface-low border-on-surface/10 text-on-surface/60 hover:bg-surface-container'
                        }`}
                    >
                        {new Date().toDateString() === date.toDateString() ? 'Today' : 
                         new Date(new Date().setDate(new Date().getDate() + 1)).toDateString() === date.toDateString() ? 'Tomorrow' :
                         date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                    </button>
                ))}
              </div>
            </div>

            <div className="space-y-16 relative z-10">
              {/* Morning Emergency */}
              {!isMonday && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Moon className="text-secondary" size={20} strokeWidth={1.5} />
                    <span className="text-xs uppercase tracking-[0.3em] font-bold text-on-surface/40">Morning 🚨 Emergency • 3X Price</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {timeSlots.morningEmergency.map(slot => (
                      <div 
                        key={slot} 
                        onClick={() => handleBook(slot, true)}
                        className="flex items-center justify-between p-6 bg-surface-low shadow-sm hover:ring-2 ring-secondary/50 group cursor-pointer transition-all border-l-2 border-transparent hover:border-secondary"
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-headline text-2xl font-bold text-tertiary">{slot}</span>
                          <span className="px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold tracking-tighter uppercase whitespace-nowrap">3X Premium</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {bookingLoading === slot && <Loader2 className="animate-spin text-secondary" size={16} />}
                          <span className="text-xs uppercase font-bold text-secondary opacity-0 group-hover:opacity-100 transition-opacity">Select</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Day Slots */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Sun className="text-primary" size={20} strokeWidth={1.5} />
                  <span className="text-xs uppercase tracking-[0.3em] font-bold text-on-surface/40">
                    {isMonday ? 'Monday Hours • Special Schedule' : 'Standard • Regular Hours'}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(isMonday ? timeSlots.mondayHours : timeSlots.standard).map((slot, i) => (
                    <div 
                      key={slot} 
                      onClick={() => i !== 2 && handleBook(slot, false)}
                      className={`flex items-center justify-between p-6 shadow-sm border-l-2 ${
                        i === 2 
                          ? 'opacity-40 bg-surface-container cursor-not-allowed border-transparent' 
                          : 'bg-surface-low hover:ring-2 ring-secondary/50 group cursor-pointer border-primary/20 hover:border-secondary overflow-hidden transition-all'
                      }`}
                    >
                      <span className={`font-headline text-2xl font-bold text-tertiary ${i === 2 ? 'line-through' : ''}`}>{slot}</span>
                      {i === 2 ? (
                        <span className="text-[10px] uppercase font-bold italic tracking-widest text-on-surface-variant">Occupied</span>
                      ) : (
                        <div className="flex items-center gap-3">
                           {bookingLoading === slot && <Loader2 className="animate-spin text-secondary" size={16} />}
                           <span className="text-xs uppercase font-bold text-secondary opacity-0 group-hover:opacity-100 transition-opacity">Select</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Night Emergency */}
              {!isMonday && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Moon className="text-secondary" size={20} strokeWidth={1.5} />
                    <span className="text-xs uppercase tracking-[0.3em] font-bold text-on-surface/40">Night 🚨 Emergency • 3X Price</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {timeSlots.nightEmergency.map(slot => (
                      <div 
                        key={slot} 
                        onClick={() => handleBook(slot, true)}
                        className="flex items-center justify-between p-6 bg-surface-low shadow-sm hover:ring-2 ring-secondary/50 group cursor-pointer transition-all border-l-2 border-transparent hover:border-secondary"
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-headline text-2xl font-bold text-tertiary">{slot}</span>
                          <span className="px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold tracking-tighter uppercase whitespace-nowrap">3X Premium</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {bookingLoading === slot && <Loader2 className="animate-spin text-secondary" size={16} />}
                          <span className="text-xs uppercase font-bold text-secondary opacity-0 group-hover:opacity-100 transition-opacity">Select</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-on-surface/10 pt-10">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-secondary/20 p-1">
                  <img 
                    className="w-full h-full rounded-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoCaC1BwSLuzFSemjzXMaXEqAby2_3vaxZF5ios-06bcfEGZNil-GRZHPRusoJXSDGaNrxszcaLcnc7nkgB9bucIZ03T-VF-Kdz3Xs0op_5ZNi6rQ5StO8IxWTgO5Woi9NgicM38Uy7ruo4pix-RmT5WSyjpwmK-iO-Cz-gkxisQPdSSa9Q3zI-D-jj4QkMZh8hSatp69uR3xMQOGycFmm27qFlXdu_0BkemsthB8zeOxvRdNdx4RCmwZAkYggxkkTGcmqXn8299w"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="font-headline text-lg font-bold text-tertiary">The Barber Craft</p>
                  <p className="text-xs uppercase tracking-widest text-on-surface/40 font-bold">Master Barber</p>
                </div>
              </div>
              <div className="text-right w-full md:w-auto">
                <p className="text-xs uppercase tracking-widest text-on-surface/40 mb-1 font-bold">Standard Haircut</p>
                <p className="font-headline text-4xl font-bold text-primary">₹600</p>
              </div>
            </div>
            </>
            )}
          </div>
        </div>

        {/* House Rules */}
        <section className="mt-32 p-10 md:p-20 bg-surface-container relative overflow-hidden group">
          <div className="absolute -left-20 -bottom-20 opacity-5 group-hover:scale-110 transition-transform duration-1000">
            <HistoryIcon size={400} />
          </div>
          <div className="relative z-10 max-w-2xl space-y-8">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-tertiary">House Rules</h2>
            <ul className="space-y-6 font-headline text-xl md:text-2xl italic text-on-surface-variant">
              <motion.li initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} className="flex gap-6">
                <span className="text-secondary font-bold font-sans not-italic text-lg">1.</span> 
                10 minutes late leads to automatic cancellation.
              </motion.li>
              <motion.li initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="flex gap-6">
                <span className="text-secondary font-bold font-sans not-italic text-lg">2.</span> 
                No-show: 3-day rebooking window, thereafter moved to wallet.
              </motion.li>
              <motion.li initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex gap-6">
                <span className="text-secondary font-bold font-sans not-italic text-lg">3.</span> 
                Wallet balance is only usable for add-on services.
              </motion.li>
            </ul>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
