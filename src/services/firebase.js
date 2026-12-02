import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  setDoc,
  doc,
  query,
  orderBy,
  limit,
  serverTimestamp
} from 'firebase/firestore';
import { DEFAULT_MENU, DEFAULT_REVIEWS } from '../data/menu.js';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let db = null;
if (isFirebaseConfigured) {
  try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  } catch (err) {
    console.warn('Không thể khởi tạo Firebase, chuyển sang chế độ Local:', err);
  }
}

const LOCAL_ORDERS_KEY = 'xe_tra_sua_orders';
const LOCAL_REVIEWS_KEY = 'xe_tra_sua_reviews';

export async function fetchMenuItems() {
  if (!db) return { items: DEFAULT_MENU, source: 'local' };

  try {
    const snap = await getDocs(collection(db, 'menu_items'));
    if (snap.empty) {
      // Tự động nạp thực đơn mẫu lên Firestore lần đầu tiên
      await Promise.all(
        DEFAULT_MENU.map((item) => setDoc(doc(db, 'menu_items', item.id), item))
      );
      return { items: DEFAULT_MENU, source: 'firebase' };
    }
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return { items, source: 'firebase' };
  } catch (err) {
    console.warn('Lỗi đọc menu từ Firebase, dùng dữ liệu mẫu:', err);
    return { items: DEFAULT_MENU, source: 'local' };
  }
}

export async function createOrder(orderData) {
  const payload = {
    ...orderData,
    status: 'pending',
    createdAtText: new Date().toLocaleString('vi-VN')
  };

  // Luôn lưu bản sao vào localStorage để khách xem lại lịch sử ngay
  const existing = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
  const localRecord = { id: `LOCAL-${Date.now().toString().slice(-5)}`, ...payload };

  if (!db) {
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify([localRecord, ...existing].slice(0, 10)));
    return { id: localRecord.id, source: 'local' };
  }

  try {
    const ref = await addDoc(collection(db, 'orders'), {
      ...payload,
      createdAt: serverTimestamp()
    });
    const saved = { id: ref.id.slice(0, 8).toUpperCase(), ...payload };
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify([saved, ...existing].slice(0, 10)));
    return { id: saved.id, source: 'firebase' };
  } catch (err) {
    console.warn('Lỗi gửi đơn lên Firebase, lưu tạm trên Local:', err);
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify([localRecord, ...existing].slice(0, 10)));
    return { id: localRecord.id, source: 'local' };
  }
}

export async function fetchReviews() {
  const localReviews = JSON.parse(localStorage.getItem(LOCAL_REVIEWS_KEY) || 'null');
  const fallback = localReviews || DEFAULT_REVIEWS;

  if (!db) return fallback;

  try {
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'), limit(12));
    const snap = await getDocs(q);
    if (snap.empty) return fallback;
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        author: data.author,
        rating: data.rating || 5,
        comment: data.comment,
        createdAt: data.createdAtText || 'Vừa xong'
      };
    });
  } catch (err) {
    console.warn('Lỗi đọc đánh giá từ Firebase:', err);
    return fallback;
  }
}

export async function createReview({ author, rating, comment }) {
  const entry = {
    id: `rev-${Date.now()}`,
    author: author.trim(),
    rating: Number(rating) || 5,
    comment: comment.trim(),
    createdAt: 'Vừa xong',
    createdAtText: new Date().toLocaleDateString('vi-VN')
  };

  const existing = JSON.parse(localStorage.getItem(LOCAL_REVIEWS_KEY) || 'null') || DEFAULT_REVIEWS;
  localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify([entry, ...existing].slice(0, 12)));

  if (db) {
    try {
      await addDoc(collection(db, 'reviews'), {
        author: entry.author,
        rating: entry.rating,
        comment: entry.comment,
        createdAtText: entry.createdAtText,
        createdAt: serverTimestamp()
      });
    } catch (err) {
      console.warn('Lỗi lưu đánh giá lên Firebase:', err);
    }
  }

  return entry;
}
