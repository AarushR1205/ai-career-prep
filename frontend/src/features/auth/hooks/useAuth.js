import { useContext, useEffect, useState } from "react";
import { login, register, logout, getMe } from "../services/authapi"
import { AuthContext } from "../authcontext";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    const [registrationError, setRegistrationError] = useState("")
    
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
        setRegistrationError("")
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return true
        } catch (err) {
            console.log(`Error : ${err}`)
            if (err.response?.status && err.response.status < 500) {
                setRegistrationError(
                    err.response.data?.message || "Registration details were rejected. Please check them and try again."
                )
            } else if (err.response) {
                setRegistrationError("The server could not complete registration. Please check the backend service logs.")
            } else {
                setRegistrationError("Could not reach the server. Please try again in a moment.")
            }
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

    return {user, loading, registrationError, handleRegister, handleLogin, handleLogout}
}