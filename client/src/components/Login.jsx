import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../config';
import AccountPage from './AccountPage';

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('') // 'success' or 'error'
  
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('Signing you in...')
    setMessageType('info')

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('studyArenaToken', data.token)
        localStorage.setItem('studyArenaUser', JSON.stringify(data.user))

        setMessage(`Welcome back, ${data.user.username}!`)
        setMessageType('success')
        console.log("Logged In Successfully! Response:", data)
        
        setTimeout(() => {
          navigate('/lobby')
        }, 1500)

      } else {
        setMessage(`Login Failed: ${data.message || 'Unknown Error'}`)
        setMessageType('error')
      }
    } catch (error) {
      console.error("Network Error:", error)
      setMessage('Could not connect to the backend server.')
      setMessageType('error')
    }
  }

  return (
    <AccountPage
      mode="login"
      values={{ email, password }}
      onChange={(id, value) => ({ email: setEmail, password: setPassword })[id](value)}
      onSubmit={handleSubmit}
      busy={messageType === 'info' || messageType === 'success'}
      message={message}
      messageType={messageType}
    />
  )
}

export default Login