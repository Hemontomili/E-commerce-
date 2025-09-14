import React, { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db } from '@/services/firebase';

export default function Coupons() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [code, setCode] = useState('WELCOME10');
  const [value, setValue] = useState(10);

  async function load() {
    const snap = await getDocs(collection(db, 'coupons'));
    setCoupons(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
  }
  useEffect(() => {
    load();
  }, []);

  async function add() {
    await addDoc(collection(db, 'coupons'), { code, type: 'percent', value, active: true });
    await load();
  }
  async function remove(id: string) {
    await deleteDoc(doc(db, 'coupons', id));
    await load();
  }

  return (
    <div>
      <h2>Coupons</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code" />
        <input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} placeholder="Value" />
        <button onClick={add}>Add</button>
      </div>
      <table>
        <thead>
          <tr><th>Code</th><th>Type</th><th>Value</th><th></th></tr>
        </thead>
        <tbody>
          {coupons.map((c) => (
            <tr key={c.id}>
              <td>{c.code}</td>
              <td>{c.type}</td>
              <td>{c.value}</td>
              <td><button onClick={() => remove(c.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

