import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../lib/AuthContext';
import { salonService } from '../lib/salonService';
import PageLayout from '../components/PageLayout';
import { 
  ShieldAlert, 
  Calendar, 
  Clock, 
  User as UserIcon, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  Users, 
  Gift,
  RefreshCw,
  Search,
  Filter,
  Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const { user, profile, loading } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [redemptions, setRedemptions] = useState<any[]>([]);
  const [fetching, setFetching] = useState(true);
  const [activeTab, setActiveTab] = useState<'bookings' | 'redemptions' | 'manual'>('bookings');
  const [manualBooking, setManualBooking] = useState({
    email: '',
    service: 'Signature Haircut',
    barber: 'Lucky (Owner)',
    date: new Date().toISOString().split('T')[0],
    time: '10:30 AM',
    price: 600
  });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const barbers = [
    { id: 'lucky', name: 'Lucky (Owner)' },
    { id: 'staff', name: 'Other Available Barber' },
  ];

  const services = [
    { name: 'Signature Haircut', price: 600 },
    { name: 'Beard Crafting', price: 400 },
    { name: 'The Royal Combo', price: 900 },
    { name: 'Head Massage', price: 300 },
  ];

  // Security Gate
  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login');
      } else if (profile && profile.role !== 'admin' && user.email !== 'thebarbercraft@gmail.com') {
        // Fallback admin check for the user email provided
        navigate('/account');
      }
    }
  }, [user, profile, loading, navigate]);

  const loadData = async () => {
    setFetching(true);
    const [bookingsData, redemptionsData] = await Promise.all([
      salonService.getAllBookings(),
      salonService.getAllRedemptions()
    ]);
    setBookings(bookingsData || []);
    setRedemptions(redemptionsData || []);
    setFetching(false);
  };

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // For manual bookings, we use a placeholder or the provided email as userId reference
      await salonService.createBooking('manual-entry', manualBooking.email, {
        serviceId: manualBooking.service.toLowerCase().replace(/ /g, '-'),
        serviceTitle: manualBooking.service,
        slot: manualBooking.time,
        date: new Date(manualBooking.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }),
        isEmergency: false,
        barberName: manualBooking.barber,
        price: manualBooking.price
      });
      alert('Manual booking recorded successfully.');
      setManualBooking({
        email: '',
        service: 'Signature Haircut',
        barber: 'Lucky (Owner)',
        date: new Date().toISOString().split('T')[0],
        time: '10:30 AM',
        price: 600
      });
      setActiveTab('bookings');
      loadData();
    } catch (error) {
      alert('Failed to record booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateBooking = async (id: string, status: string) => {
    const success = await salonService.updateBookingStatus(id, status);
    if (success) loadData();
  };

  const handleUpdateRedemption = async (id: string, status: string) => {
    const success = await salonService.updateRedemptionStatus(id, status);
    if (success) loadData();
  };

  if (loading || fetching) {
    return (
      <div className="h-screen flex items-center justify-center bg-surface">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="text-secondary"
        >
          <RefreshCw size={40} />
        </motion.div>
      </div>
    );
  }

  const revenue = bookings.reduce((acc, b) => acc + (b.price || 0), 0);
  const activeBookings = bookings.filter(b => b.status === 'pending' || b.status === 'confirmed').length;

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <header className="mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-800 text-[10px] uppercase font-bold tracking-widest border border-red-200">
            <ShieldAlert size={12} /> Command Center
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-tertiary tracking-tighter italic">
            Atelier Administration
          </h1>
          <p className="font-headline text-xl text-on-surface-variant max-w-xl italic opacity-70">
            "Governance of the craft. Oversee sessions, loyalty, and commerce."
          </p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-primary text-surface p-8 shadow-xl relative overflow-hidden group">
            <div className="paper-grain absolute inset-0 opacity-10" />
            <TrendingUp size={100} className="absolute -bottom-4 -right-4 text-surface/5 group-hover:scale-110 transition-transform" />
            <div className="relative z-10 space-y-2">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Total Revenue</p>
              <h3 className="text-5xl font-headline font-bold text-secondary">₹{revenue.toLocaleString()}</h3>
              <p className="text-[9px] text-surface/60 italic">Aggregated commerce from all sessions</p>
            </div>
          </div>
          
          <div className="bg-surface-low p-8 border-l-4 border-secondary shadow-sm relative group">
            <Calendar size={100} className="absolute -bottom-4 -right-4 text-on-surface/5 group-hover:scale-110 transition-transform" />
            <div className="relative z-10 space-y-2">
              <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface/40">Active Sessions</p>
              <h3 className="text-5xl font-headline font-bold text-tertiary">{activeBookings}</h3>
              <p className="text-[9px] text-on-surface-variant italic">Upcoming and pending reservations</p>
            </div>
          </div>

          <div className="bg-surface-low p-8 border-l-4 border-primary shadow-sm relative group">
            <Users size={100} className="absolute -bottom-4 -right-4 text-on-surface/5 group-hover:scale-110 transition-transform" />
            <div className="relative z-10 space-y-2">
              <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface/40">Total Clients</p>
              <h3 className="text-5xl font-headline font-bold text-tertiary">{new Set(bookings.map(b => b.userId)).size}</h3>
              <p className="text-[9px] text-on-surface-variant italic">Unique patrons in the database</p>
            </div>
          </div>
        </div>

        {/* Console Interface */}
        <div className="bg-white shadow-2xl relative">
          <div className="absolute inset-0 ledger-line opacity-[0.1] pointer-events-none" />
          
          <nav className="flex border-b border-on-surface/10 relative z-10">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-10 py-6 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'bookings' ? 'bg-primary text-surface border-b-2 border-secondary' : 'text-on-surface/40 hover:bg-surface-low'}`}
            >
              <div className="flex items-center gap-3">
                <Calendar size={16} /> Session Log
              </div>
            </button>
            <button 
              onClick={() => setActiveTab('redemptions')}
              className={`px-10 py-6 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'redemptions' ? 'bg-primary text-surface border-b-2 border-secondary' : 'text-on-surface/40 hover:bg-surface-low'}`}
            >
              <div className="flex items-center gap-3">
                <Gift size={16} /> Reward Claims
              </div>
            </button>
            <button 
              onClick={() => setActiveTab('manual')}
              className={`px-10 py-6 text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'manual' ? 'bg-primary text-surface border-b-2 border-secondary' : 'text-on-surface/40 hover:bg-surface-low'}`}
            >
              <div className="flex items-center gap-3">
                <RefreshCw size={16} /> Manual Entry
              </div>
            </button>
          </nav>

          <div className="p-8 md:p-12 relative z-10">
            {activeTab === 'manual' ? (
              <div className="max-w-2xl mx-auto space-y-10 py-10">
                <div className="space-y-4 text-center">
                  <h3 className="font-headline text-4xl font-bold text-tertiary">Create Custom Booking</h3>
                  <p className="text-on-surface-variant font-headline italic text-lg opacity-70">"Override standard constraints for preferred patrons."</p>
                </div>

                <form onSubmit={handleManualSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface-low p-10 shadow-inner">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface/40">Client Email</label>
                    <input 
                      type="email" 
                      required
                      value={manualBooking.email}
                      onChange={(e) => setManualBooking({...manualBooking, email: e.target.value})}
                      className="w-full bg-white border border-on-surface/10 px-4 py-3 font-sans text-sm focus:outline-none ring-1 ring-transparent focus:ring-secondary/30" 
                      placeholder="patron@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface/40">Service</label>
                    <select 
                      className="w-full bg-white border border-on-surface/10 px-4 py-3 font-sans text-sm focus:outline-none"
                      value={manualBooking.service}
                      onChange={(e) => {
                        const s = services.find(sv => sv.name === e.target.value);
                        setManualBooking({...manualBooking, service: e.target.value, price: s?.price || 600});
                      }}
                    >
                      {services.map(s => <option key={s.name} value={s.name}>{s.name} (₹{s.price})</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface/40">Barber</label>
                    <select 
                      className="w-full bg-white border border-on-surface/10 px-4 py-3 font-sans text-sm focus:outline-none"
                      value={manualBooking.barber}
                      onChange={(e) => setManualBooking({...manualBooking, barber: e.target.value})}
                    >
                      {barbers.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface/40">Date</label>
                    <input 
                      type="date" 
                      required
                      value={manualBooking.date}
                      onChange={(e) => setManualBooking({...manualBooking, date: e.target.value})}
                      className="w-full bg-white border border-on-surface/10 px-4 py-3 font-sans text-sm focus:outline-none" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface/40">Time Slot</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. 11:30 AM"
                      value={manualBooking.time}
                      onChange={(e) => setManualBooking({...manualBooking, time: e.target.value})}
                      className="w-full bg-white border border-on-surface/10 px-4 py-3 font-sans text-sm focus:outline-none" 
                    />
                  </div>

                  <div className="md:col-span-2 pt-6">
                    <button 
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-primary text-surface py-5 font-bold uppercase tracking-[0.2em] text-xs hover:brightness-110 transition-all flex items-center justify-center gap-3"
                    >
                      {submitting ? <Loader2 className="animate-spin" size={16} /> : <CheckCircle2 size={16} />}
                      Record Custom Session
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <>
                {/* Filter Bar */}
            <div className="flex flex-col md:flex-row gap-6 justify-between mb-10">
              <div className="relative flex-1 max-w-md">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface/30" />
                <input 
                  type="text" 
                  placeholder="Scan records..." 
                  className="w-full bg-surface-low border border-on-surface/10 pl-12 pr-6 py-4 text-sm font-sans focus:outline-none focus:ring-1 ring-secondary/50"
                />
              </div>
              <div className="flex gap-4">
                <button className="flex items-center gap-2 px-6 py-4 bg-surface-low border border-on-surface/10 text-[10px] uppercase font-bold tracking-widest hover:bg-surface-container transition-colors">
                  <Filter size={14} /> Filter
                </button>
                <button onClick={loadData} className="p-4 bg-surface-low border border-on-surface/10 text-on-surface/60 hover:text-secondary transition-colors">
                  <RefreshCw size={18} className={fetching ? 'animate-spin' : ''} />
                </button>
              </div>
            </div>

            {/* List Table */}
            <div className="space-y-1 overflow-x-auto min-w-full">
              {activeTab === 'bookings' ? (
                <>
                  <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] p-4 text-[10px] uppercase font-bold tracking-widest text-on-surface/30 border-b border-on-surface/5 pb-2">
                    <div>Service & Client</div>
                    <div>Barber</div>
                    <div>Slot & Date</div>
                    <div>Value</div>
                    <div className="text-right">Actions</div>
                  </div>
                  {bookings.map((booking) => (
                    <motion.div 
                      key={booking.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] items-center p-6 bg-surface-low hover:bg-surface-container transition-colors group border-b border-on-surface/5"
                    >
                      <div className="space-y-1">
                        <p className="font-headline text-lg font-bold text-tertiary">{booking.serviceTitle}</p>
                        <p className="text-[10px] font-sans text-on-surface/40 truncate">{booking.userEmail}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-secondary uppercase tracking-widest">{booking.barberName || 'Master'}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-bold text-tertiary">
                          <Clock size={12} className="text-on-surface/30" /> {booking.slot}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-on-surface/40">
                          <Calendar size={12} /> {booking.date}
                        </div>
                      </div>
                      <div>
                        <p className="font-headline text-xl font-bold text-primary">₹{booking.price}</p>
                      </div>
                      <div className="flex justify-end gap-3 translate-x-4 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all">
                        {booking.status === 'pending' && (
                          <button 
                            onClick={() => handleUpdateBooking(booking.id, 'confirmed')}
                            className="p-2 text-green-600 hover:bg-green-50 transition-colors"
                            title="Confirm Booking"
                          >
                            <CheckCircle2 size={20} />
                          </button>
                        )}
                        {booking.status !== 'cancelled' && (
                          <button 
                            onClick={() => handleUpdateBooking(booking.id, 'cancelled')}
                            className="p-2 text-red-600 hover:bg-red-50 transition-colors"
                            title="Cancel Booking"
                          >
                            <XCircle size={20} />
                          </button>
                        )}
                        <span className={`px-3 py-1 text-[9px] uppercase font-bold tracking-widest ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                          booking.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-secondary/10 text-secondary'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                  {bookings.length === 0 && (
                    <div className="py-20 text-center font-headline text-2xl text-on-surface-variant italic opacity-30">"The log is currently empty of records."</div>
                  )}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] p-4 text-[10px] uppercase font-bold tracking-widest text-on-surface/30 border-b border-on-surface/5 pb-2">
                    <div>Reward & Client</div>
                    <div>Cost</div>
                    <div>Status</div>
                    <div className="text-right">Actions</div>
                  </div>
                  {redemptions.map((redemption) => (
                    <motion.div 
                      key={redemption.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center p-6 bg-surface-low hover:bg-surface-container transition-colors group border-b border-on-surface/5"
                    >
                      <div className="space-y-1">
                        <p className="font-headline text-lg font-bold text-tertiary">{redemption.rewardTitle}</p>
                        <p className="text-[10px] font-sans text-on-surface/40">{redemption.userId}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-secondary uppercase tracking-widest">{redemption.pointCost} PTS</p>
                      </div>
                      <div>
                         <span className={`px-3 py-1 text-[9px] uppercase font-bold tracking-widest ${
                          redemption.status === 'fulfilled' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                        }`}>
                          {redemption.status.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="flex justify-end gap-3 translate-x-4 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all">
                        {redemption.status === 'pending_fulfillment' && (
                          <button 
                            onClick={() => handleUpdateRedemption(redemption.id, 'fulfilled')}
                            className="p-2 text-blue-600 hover:bg-blue-50 transition-colors"
                            title="Mark Fulfilled"
                          >
                            <CheckCircle2 size={20} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleUpdateRedemption(redemption.id, 'cancelled')}
                          className="p-2 text-red-600 hover:bg-red-50 transition-colors"
                          title="Reject Claim"
                        >
                          <XCircle size={20} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                  {redemptions.length === 0 && (
                    <div className="py-20 text-center font-headline text-2xl text-on-surface-variant italic opacity-30">"No reward claims awaiting processing."</div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  </div>
</PageLayout>
  );
}
