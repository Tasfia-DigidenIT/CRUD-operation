
import { useState } from 'react'
import './App.css'
import UserForm from './components/UserForm'
import { UserTable } from './components/UserTable'
import type { User } from './type/user.type'

function App() {
 const [users, setUsers] = useState<User[]>([])


  return (
    <>
      <UserForm setUser={setUsers} />
      <UserTable users={users}/>
    </>
  )
}

export default App
