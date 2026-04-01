import React, { createContext, useEffect, useState } from 'react'
import { employees, admin } from '../utills/localStorage'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  //localStorage.clear()
  const [userData, setUserData] = useState(() => {
    const stored = localStorage.getItem("employees")

    if (stored) {
      return JSON.parse(stored)
    } else {
      localStorage.setItem("employees", JSON.stringify(employees))
      localStorage.setItem("admin", JSON.stringify(admin))
      return employees
    }
  })

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(userData))
  }, [userData])

  return (
    <AuthContext.Provider value={[userData, setUserData]}>
      {children}
    </AuthContext.Provider>
  )
}