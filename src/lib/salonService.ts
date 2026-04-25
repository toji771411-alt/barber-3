import { 
  collection, 
  addDoc,
  setDoc,
  query, 
  where, 
  getDocs, 
  doc, 
  updateDoc, 
  serverTimestamp,
  orderBy,
  increment
} from 'firebase/firestore';
import { db, handleFirestoreError } from './firebase';

export interface BookingData {
  serviceId: string;
  serviceTitle: string;
  slot: string;
  date: string;
  isEmergency: boolean;
  barberName: string;
  price: number;
}

export const salonService = {
  // Book appointment
  async createBooking(userId: string, userEmail: string, data: BookingData) {
    try {
      // Calculate points earned
      // Base: 10 points per ₹100
      const spendPoints = Math.floor(data.price / 100) * 10;
      
      // Bonus based on service (simplified check)
      let bonusPoints = 10; // Default service points
      if (data.serviceTitle.toLowerCase().includes('combo')) {
        bonusPoints = 25;
      }
      
      const totalPoints = spendPoints + bonusPoints;

      const bookingRef = collection(db, 'bookings');
      const booking = await addDoc(bookingRef, {
        ...data,
        userId,
        userEmail,
        pointsEarned: totalPoints,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      // Update user points
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        points: increment(totalPoints)
      });

      return booking;
    } catch (error) {
      handleFirestoreError(error, 'create', 'bookings');
    }
  },

  // Get user bookings
  async getUserBookings(userId: string) {
    try {
      const q = query(
        collection(db, 'bookings'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      handleFirestoreError(error, 'list', 'bookings');
    }
  },

  // Sync user profile (points)
  async updateUserPoints(userId: string, pointsToAdd: number) {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        points: increment(pointsToAdd)
      });
    } catch (error) {
      handleFirestoreError(error, 'update', `users/${userId}`);
    }
  },

  // Redeem reward
  async redeemReward(userId: string, rewardTitle: string, pointCost: number) {
    try {
      const userRef = doc(db, 'users', userId);
      
      // Update user points
      await updateDoc(userRef, {
        points: increment(-pointCost)
      });

      // Record the redemption
      const redemptionsRef = collection(db, 'redemptions');
      await addDoc(redemptionsRef, {
        userId,
        rewardTitle,
        pointCost,
        createdAt: serverTimestamp(),
        status: 'pending_fulfillment'
      });

      return true;
    } catch (error) {
      handleFirestoreError(error, 'create', 'redemptions');
    }
  },

  // ADMIN: Get all bookings
  async getAllBookings() {
    try {
      const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      handleFirestoreError(error, 'list', 'bookings');
    }
  },

  // ADMIN: Get all redemptions
  async getAllRedemptions() {
    try {
      const q = query(collection(db, 'redemptions'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      handleFirestoreError(error, 'list', 'redemptions');
    }
  },

  // ADMIN: Update booking status
  async updateBookingStatus(bookingId: string, status: string) {
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      await updateDoc(bookingRef, { status });
      return true;
    } catch (error) {
      handleFirestoreError(error, 'update', `bookings/${bookingId}`);
    }
  },

  // ADMIN: Update redemption status
  async updateRedemptionStatus(redemptionId: string, status: string) {
    try {
      const redemptionRef = doc(db, 'redemptions', redemptionId);
      await updateDoc(redemptionRef, { status });
      return true;
    } catch (error) {
      handleFirestoreError(error, 'update', `redemptions/${redemptionId}`);
    }
  },

  // Update user profile (name, avatar)
  async updateUserProfile(userId: string, data: { displayName?: string, avatarUrl?: string, email?: string, points?: number, walletBalance?: number }) {
    try {
      const userRef = doc(db, 'users', userId);
      // Use setDoc with merge to create the document if it doesn't exist
      await setDoc(userRef, data, { merge: true });
      return true;
    } catch (error) {
      handleFirestoreError(error, 'update', `users/${userId}`);
    }
  }
};
