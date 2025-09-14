import React, { useEffect, useState } from 'react';
import { collection, getCountFromServer, query, where } from 'firebase/firestore';
import { db } from '@/services/firebase';

export default function Dashboard() {
  const [stats, setStats] = useState({ orders: 0, products: 0, users: 0 });
  useEffect(() => {
    (async () => {
      const ordersSnap = await getCountFromServer(collection(db, 'orders'));
      const productsSnap = await getCountFromServer(collection(db, 'products'));
      const usersSnap = await getCountFromServer(collection(db, 'users'));
      setStats({ orders: ordersSnap.data().count, products: productsSnap.data().count, users: usersSnap.data().count });
    })();
  }, []);
  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ display: 'flex', gap: 16 }}>
        <Stat label="Orders" value={stats.orders} />
        <Stat label="Products" value={stats.products} />
        <Stat label="Users" value={stats.users} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ border: '1px solid #e5e7eb', padding: 16, borderRadius: 8, minWidth: 160 }}>
      <div style={{ color: '#64748b' }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

