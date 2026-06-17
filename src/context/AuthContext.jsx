import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

const getNameFromEmail = (email) => {
  if (!email) return ''
  const localPart = email.split('@')[0]
  return localPart
    .split(/[._-]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  const login = (email) => {
    const name = getNameFromEmail(email)
    setUser({ email, name })
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
