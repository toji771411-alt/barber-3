import React, { useState } from 'react';
import { motion } from 'motion/react';
import { auth, db } from '../lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import { Mail, Lock, User, ArrowRight, Loader2, Globe } from 'lucide-react';

export default function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if profile exists
      const profileRef = doc(db, 'users', user.uid);
      const profileSnap = await getDoc(profileRef);

      if (!profileSnap.exists()) {
        await setDoc(profileRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          avatarUrl: '/assets/avatars/avatar_0_0.png',
          points: 0,
          walletBalance: 0,
          role: user.email === 'thebarbercraft@gmail.com' ? 'admin' : 'customer',
          createdAt: serverTimestamp()
        });
      }
      navigate('/account');
    } catch (err: any) {
      setError(err.message || 'Google authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isRegistering) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName });
        
        // Create user profile document
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          uid: userCredential.user.uid,
          email,
          displayName,
          avatarUrl: '/assets/avatars/avatar_0_0.png',
          points: 0,
          walletBalance: 0,
          role: email === 'thebarbercraft@gmail.com' ? 'admin' : 'customer',
          createdAt: serverTimestamp()
        });

        await sendEmailVerification(userCredential.user);
        alert('Verification email sent. Please verify your email before booking.');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/account');
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-20 relative">
        <div className="paper-grain absolute inset-0 opacity-5" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-surface-low p-8 md:p-12 shadow-2xl relative border-b-4 border-secondary overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rotate-45 translate-x-12 -translate-y-12" />
          
          <div className="relative z-10 space-y-8 text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary italic leading-none">
              {isRegistering ? 'Create Account' : 'Sign In'}
            </h1>
            <p className="text-sm uppercase tracking-[0.2em] text-on-surface-variant font-medium">
              {isRegistering ? 'Register for rewards and booking' : 'Manage your appointments'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            {isRegistering && (
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface/40 flex items-center gap-2">
                  <User size={12} /> Full Name
                </label>
                <input 
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-surface-lowest border border-on-surface/10 px-4 py-3 font-sans focus:outline-none focus:ring-1 focus:ring-secondary transition-all"
                  placeholder="John Doe"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface/40 flex items-center gap-2">
                <Mail size={12} /> Email Address
              </label>
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-surface-lowest border border-on-surface/10 px-4 py-3 font-sans focus:outline-none focus:ring-1 focus:ring-secondary transition-all"
                placeholder="name@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-on-surface/40 flex items-center gap-2">
                <Lock size={12} /> Password
              </label>
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-lowest border border-on-surface/10 px-4 py-3 font-sans focus:outline-none focus:ring-1 focus:ring-secondary transition-all"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-red-800 bg-red-50 p-3 italic border-l-2 border-red-800"
              >
                {error}
              </motion.p>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-surface py-4 font-sans font-bold uppercase tracking-[0.2em] text-xs hover:bg-primary/95 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : isRegistering ? 'Register' : 'Sign In'}
              {!loading && <ArrowRight size={14} />}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-on-surface/10"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-surface-low px-4 text-[10px] uppercase font-bold tracking-widest text-on-surface/30">Or Continue With</span>
              </div>
            </div>

            <button 
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full bg-white border border-on-surface/10 text-tertiary py-4 font-sans font-bold uppercase tracking-[0.1em] text-xs hover:bg-surface-low transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="Google" />
              Sign in with Google
            </button>
          </form>

          <div className="mt-10 text-center relative z-10">
            <button 
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-[10px] uppercase tracking-widest font-bold text-secondary hover:text-secondary/80 transition-colors"
            >
              {isRegistering ? 'Already have an account? Sign In' : 'New here? Create Account'}
            </button>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
