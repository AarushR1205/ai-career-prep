// import React from 'react'
import { useState } from 'react'
import '../authform.scss'
import { useNavigate,Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const {loading, registrationError, handleRegister} = useAuth()
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    if (await handleRegister({ username, email, password })) {
      navigate("/")
    }
  }

  if (loading) {
    return (<main className="auth-page auth-page--loading"><h1>Loading.....</h1></main>)
  }

  return (
    <main className="auth-page">
      <div className="form-container">
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username </label>
            <input onChange={(e) => { setUsername(e.target.value) }} type="text" name="username" id="username" placeholder='Enter email address ' />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email </label>
            <input onChange={(e) => { setEmail(e.target.value) }} type="email" name="email" id="email" placeholder='Enter email address ' />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password </label>
            <input onChange={(e) => { setPassword(e.target.value) }} type="password" name="password" id="password" placeholder="Enter password" />
          </div>
          <button className="button primary-button">Register</button>
        </form>
        {registrationError && <p className="form-error" role="alert">{registrationError}</p>}
        <p>Already have an account?<Link to={"/login"}>Login</Link></p>
      </div>
    </main>
  )
}

export default Register