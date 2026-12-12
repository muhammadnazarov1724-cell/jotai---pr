import { useAtom } from 'jotai'
import React from 'react'
import { deleteData } from '../store/jotai'

export default function Delete({ user, Onclose }:any) {
  const [, deleteU] = useAtom(deleteData)

  return (
    <dialog open={user}>
        <h1>Are you really sure you want to delete {user?.name}?</h1>
        <button onClick={Onclose}>No</button>
        <button onClick={() => {
          deleteU(user?.id)
          Onclose()
        }}>Yes</button>
    </dialog>
  )
}
