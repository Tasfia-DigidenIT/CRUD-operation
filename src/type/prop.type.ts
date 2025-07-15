import type { User } from "./user.type"

export type FormProps = {
    
    setUser: React.Dispatch<React.SetStateAction<User[]>>
}

export type TableProps = {
    users: User[]
}
