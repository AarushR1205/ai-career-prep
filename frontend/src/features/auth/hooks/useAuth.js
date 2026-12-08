import { useContext, useEffect } from "react";
import { login, register, logout, getMe } from "../services/authapi"
import { AuthContext } from "../authcontext";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    
    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return true
        } catch (err) {
            console.log(`Error : ${err}`)
            return false
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({username, email, password})=>{
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return true
        } catch (err) {
            console.log(`Error : ${err}`)
            return false
        }
        finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        try {
            await logout()
            setUser(null)
            return true
        } catch (err) {
            console.log(`Error : ${err}`)
            return false
        }
    }

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                setUser(data.user)
            } catch (err) {
                console.log(`Error : ${err}`)
            }
            finally {
                setLoading(false)
            }
        }
        getAndSetUser()
    }, [setLoading, setUser])

    return {user, loading, handleRegister, handleLogin, handleLogout}
}