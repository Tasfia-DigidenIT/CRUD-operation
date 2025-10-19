
import { useState } from 'react'
import './App.css'
import UserForm from './components/UserForm'
import { UserTable } from './components/UserTable'
import type { User } from './type/user.type'
import { Input, Select, Space } from 'antd'
import Home from './pages/home/Home'

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [userEdit, setUserEdit] = useState<User | null>(null)
  const [search, setSearch] = useState('')
  const [emailFilter, setEmailFilter] = useState<string[]>([])

  const handleEdit = (user: User) => {
    //    console.log(user);
    setUserEdit(user);
  }

  const handleDelete = (id: number) => {
    setUsers(prev => prev.filter(user => id !== user.id))
  }

  const filterUser = users.filter(user => {
    const searchName = user.name.toLowerCase().includes(search.toLowerCase()) || user.name.toLowerCase().includes(search.toLowerCase());
    const filterEmail = emailFilter.length === 0 ? true : emailFilter.some(mail => user.email.endsWith(mail))
    return searchName && filterEmail
  })

  return (
    <>
      <div className='mx-auto max-w-7xl'>
        <Space wrap direction="horizontal" className='!m-6'>
          <Input className='!w-full' size="large" value={search} onChange={(e) => setSearch(e.target.value)} ></Input>
          <Select className='!w-60' mode="multiple" allowClear value={emailFilter} onChange={(check) => setEmailFilter(check as string[])} options={[
            { value: '@gmail.com', label: '@gmail.com' },
            { value: '@yahoo.com', label: '@yahoo.com' },
            { value: '@outlook.com', label: '@outlook.com' },
          ]}></Select>
        </Space>
        <UserForm setUser={setUsers} userEdit={userEdit} setUserEdit={setUserEdit} />
        <UserTable users={filterUser} onEdit={handleEdit} onDelete={handleDelete} />
        <Home></Home>
      </div>
    </>
  )
}

export default App
