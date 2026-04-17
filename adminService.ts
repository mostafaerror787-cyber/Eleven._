import { 
  doc, 
  setDoc, 
  updateDoc, 
  increment, 
  getDoc, 
  serverTimestamp, 
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  getDocs
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

const getTodayDate = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const trackVisit = async (uid: string) => {
  const dateStr = getTodayDate();
  const statsRef = doc(db, 'dailyStats', dateStr);
  const userVisitRef = doc(db, 'dailyStats', dateStr, 'visitors', uid);
  
  try {
    // Check if this user already visited today
    const userVisitSnap = await getDoc(userVisitRef);
    if (userVisitSnap.exists()) return; // Already counted

    // First time visitor today
    await setDoc(userVisitRef, { 
      visitedAt: serverTimestamp(),
      uid: uid 
    });

    const snap = await getDoc(statsRef);
    if (!snap.exists()) {
      await setDoc(statsRef, {
        date: dateStr,
        visitCount: 1,
        orderCount: 0,
        totalRevenue: 0
      });
    } else {
      await updateDoc(statsRef, {
        visitCount: increment(1)
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `dailyStats/${dateStr}/visitors`);
  }
};

export const recordOrder = async (amount: number, itemsCount: number) => {
  const dateStr = getTodayDate();
  const statsRef = doc(db, 'dailyStats', dateStr);
  
  try {
    // 1. Record the order in orders collection
    await addDoc(collection(db, 'orders'), {
      totalAmount: amount,
      itemsCount: itemsCount,
      createdAt: serverTimestamp()
    });

    // 2. Update daily stats
    const snap = await getDoc(statsRef);
    if (!snap.exists()) {
      await setDoc(statsRef, {
        date: dateStr,
        visitCount: 1,
        orderCount: 1,
        totalRevenue: amount
      });
    } else {
      await updateDoc(statsRef, {
        orderCount: increment(1),
        totalRevenue: increment(amount)
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'orders/dailyStats');
  }
};

export const fetchDailyStats = async () => {
  const dateStr = getTodayDate();
  const statsRef = doc(db, 'dailyStats', dateStr);
  try {
    const snap = await getDoc(statsRef);
    return snap.exists() ? snap.data() : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `dailyStats/${dateStr}`);
    return null;
  }
};

export const fetchRecentOrders = async (lim = 10) => {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(lim));
  try {
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'orders');
    return [];
  }
};
