import React, { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db } from '@/services/firebase';

export default function Banners() {
  const [banners, setBanners] = useState<any[]>([]);
  const [imageUrl, setImageUrl] = useState('https://picsum.photos/seed/new/1200/500');
  const [link, setLink] = useState('/');

  async function load() {
    const snap = await getDocs(collection(db, 'banners'));
    setBanners(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
  }
  useEffect(() => {
    load();
  }, []);

  async function add() {
    await addDoc(collection(db, 'banners'), { imageUrl, link });
    await load();
  }
  async function remove(id: string) {
    await deleteDoc(doc(db, 'banners', id));
    await load();
  }

  return (
    <div>
      <h2>Banners</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Image URL" />
        <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Link" />
        <button onClick={add}>Add</button>
      </div>
      <table>
        <thead>
          <tr><th>Image</th><th>Link</th><th></th></tr>
        </thead>
        <tbody>
          {banners.map((b) => (
            <tr key={b.id}>
              <td><img src={b.imageUrl} width={120} /></td>
              <td>{b.link}</td>
              <td><button onClick={() => remove(b.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

