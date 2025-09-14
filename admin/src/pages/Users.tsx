import React, { useEffect, useState } from 'react';
import { collection, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  async function load() {
    const snap = await getDocs(collection(db, 'users'));
    setUsers(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
  }
  useEffect(() => {
    load();
  }, []);
  async function toggleBlock(id: string, blocked: boolean) {
    await updateDoc(doc(db, 'users', id), { blocked });
    await load();
  }
  return (
    <div>
      <h2>Users</h2>
      <table>
        <thead>
          <tr><th>Email</th><th>Blocked</th><th></th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.email}</td>
              <td>{u.blocked ? 'Yes' : 'No'}</td>
              <td><button onClick={() => toggleBlock(u.id, !u.blocked)}>{u.blocked ? 'Unblock' : 'Block'}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

