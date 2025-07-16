import type { User } from "./user.type"

export type FormProps = {
    setUser: React.Dispatch<React.SetStateAction<User[]>>
    setUserEdit: React.Dispatch<React.SetStateAction<User | null>>
    userEdit: User | null
}   

export type TableProps = {
    users: User[]
    onEdit: (user: User) => void
    onDelete: (id: number) => void
}

