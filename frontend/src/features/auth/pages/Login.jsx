// import React from 'react'
import '../authform.scss'
import { useNavigate,Link } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';

const Login = () => {
  const { loading, loginError, handleLogin } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (await handleLogin({ email, password })) {
      navigate('/')
    }
  }

  if (loading) {
    return (<main className="auth-page auth-page--loading"><h1>Loading......</h1></main>)
  }
  
  return (
    <main className="auth-page">
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email </label>
            <input onChange={(e) => { setEmail(e.target.value) }} type="email" name="email" id="email" placeholder='Enter email address ' />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password </label>
            <input onChange={(e) => { setPassword(e.target.value) }} type="password" name="password" id="password" placeholder="Enter password" />
          </div>
          <button className="button primary-button">Login</button>
        </form>
        {loginError && <p className="form-error" role="alert">{loginError}</p>}
        <p>Don't have an account?<Link to={"/register"}>Register</Link></p>
      </div>
    </main>
  )
}

export default Login