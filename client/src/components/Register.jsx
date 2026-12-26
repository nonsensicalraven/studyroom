import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../config';
import AccountPage from './AccountPage';

function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('Creating your account...')
    setMessageType('info')

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('studyArenaToken', data.token)
        setMessage('Account Created Successfully! Redirecting to login...')
        setMessageType('success')
        console.log("Full Response from Server Vault:", data)
        
        setTimeout(() => {
          navigate('/login')
        }, 1500)

      } else {
        setMessage(`Sign up failed: ${data.message || 'Unknown Error'}`)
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
      mode="signup"
      values={{ username, email, password }}
      onChange={(id, value) => ({ username: setUsername, email: setEmail, password: setPassword })[id](value)}
      onSubmit={handleSubmit}
      busy={messageType === 'info' || messageType === 'success'}
      message={message}
      messageType={messageType}
    />
  )
}

export default Register