import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext(null)

export function AuthProvider({ children }){
    const [user, setUser] = useState(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    useEffect(() => {
        const savedUser = localStorage.getItem('blog_user')
        if (savedUser){
            const parsed = JSON.parse(savedUser)
            setUser(parsed)
            setIsAuthenticated(true)
        }
    },[])

    const register = (username,password) => {
        const users = JSON.parse(localStorage.getItem('blog_users') || '[]')

        const exists = users.find(u => u.username === username)

        if(exists){
            throw new Error('Username already taken!!')
        }

        const newUser = {
            id: Date.now().toString(),
            username: username,
            password: password,
            role: 'user',
        }

        users.push(newUser)
        localStorage.setItem('blog_users',JSON.stringify(users))

        const { password: _, ...safeUser } = newUser
        setUser(safeUser)
        setIsAuthenticated(true)
        localStorage.setItem('blog_user',JSON.stringify(safeUser))
    }

    const login = (username,password) => {
        const users = JSON.parse(localStorage.getItem('blog_users') || [])
        const found = users.find(u => u.username  === username &&  u.password === password)

        if (!found){
            throw new Error('Invalid username or password!!');
        }

        const { password:_, ...safeUser } = found
        setUser(safeUser)
        setIsAuthenticated(true)
        localStorage.setItem('blog_user',JSON.stringify(safeUser))
    }

    const logout = () => {
        setUser(null)
        setIsAuthenticated(false)
        localStorage.removeItem('blog_user')
    }

    const value = { user, isAuthenticated, login, logout, register }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(){
    const context = useContext(AuthContext)
    if(!context){
        throw new Error('useAuth must be used inside AuthProvider')
    }
    return context
}