import React, { useEffect, useState } from 'react';
import { collection, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  async function load() {
    const snap = await getDocs(collection(db, 'orders'));
    setOrders(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
  }
  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    await updateDoc(doc(db, 'orders', id), { status });
    await load();
  }

  return (
    <div>
      <h2>Orders</h2>
      <table>
        <thead>
          <tr><th>ID</th><th>User</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.userId}</td>
              <td>{o.status}</td>
              <td>
                <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}>
                  <option value="placed">placed</option>
                  <option value="packed">packed</option>
                  <option value="shipped">shipped</option>
                  <option value="delivered">delivered</option>
                  <option value="cancelled">cancelled</option>
                  <option value="returned">returned</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

