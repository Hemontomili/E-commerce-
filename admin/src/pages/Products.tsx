import React, { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db } from '@/services/firebase';

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [title, setTitle] = useState('New Product');
  const [price, setPrice] = useState(999);

  async function load() {
    const snap = await getDocs(collection(db, 'products'));
    setProducts(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
  }
  useEffect(() => {
    load();
  }, []);

  async function add() {
    await addDoc(collection(db, 'products'), { title, price, currency: 'INR', images: [] });
    await load();
  }
  async function remove(id: string) {
    await deleteDoc(doc(db, 'products', id));
    await load();
  }

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} placeholder="Price (paise)" />
        <button onClick={add}>Add</button>
      </div>
      <table>
        <thead>
          <tr><th>Title</th><th>Price</th><th></th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.price}</td>
              <td><button onClick={() => remove(p.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

