import { useContext, useEffect, useState } from "react";
import { login, register, logout, getMe } from "../services/authapi"
import { AuthContext } from "../authcontext";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    const [registrationError, setRegistrationError] = useState("")
    const [loginError, setLoginError] = useState("")

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        setLoginError("")
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return true
        } catch (err) {
            console.log(`Error : ${err}`)
            if (err.response?.status && err.response.status < 500) {
                setLoginError(err.response.data?.message || "Login details were rejected. Please check them and try again.")
            } else if (err.response) {
                setLoginError("The server could not complete login. Please try again later.")
            } else {
                setLoginError("Could not reach the server. Please try again in a moment.")
            }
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
        } catch (err) {
            console.log(`Error : ${err}`)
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

    return {user, loading, registrationError, loginError, handleRegister, handleLogin, handleLogout }
}