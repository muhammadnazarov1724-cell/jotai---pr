import { useAtom } from 'jotai'
import React, { useState } from 'react'
import { getData } from './store/jotai'
import Delete from './components/Delete'
import Add from './components/Add'
import Edit from './components/Edit'

export default function App() {
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const [data, setData] = useAtom(getData)

  return (
    <div>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>
      

      <button onClick={() => setAddOpen(true)}>ADD USERS</button>
      {data.map((user: any) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <h3>{user.age}</h3>
          <p>{user.status ? "ACTIVE" : "INACTIVE"}</p>
          <button onClick={() => setDeleteOpen(user)}>DELETE</button>
          <button onClick={() => setEditOpen(user)}>EDIT</button>
          <br /><br />
        </div>
      ))}
    </div>
  )
}
