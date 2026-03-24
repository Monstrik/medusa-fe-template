"use client"

import { useState, useEffect } from "react"
import { Sun, Moon } from "@medusajs/icons"

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<string>("light")

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light"
    setTheme(savedTheme)
    document.documentElement.setAttribute("data-mode", savedTheme)
    document.documentElement.classList.toggle("dark", savedTheme === "dark")
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.setAttribute("data-mode", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
    
    // Force a re-render of components that might not be listening to data-mode
    window.dispatchEvent(new Event('storage'))
  }

  return (
    <button 
      onClick={toggleTheme} 
      className="flex items-center justify-between w-full py-1 focus:outline-none hover:text-ui-fg-base transition-colors duration-200"
      data-testid="theme-toggle"
    >
      <div className="flex items-center gap-x-2">
        <span className="txt-compact-small">Theme:</span>
        <span className="txt-compact-small flex items-center gap-x-2 capitalize">
          {theme === "light" ? <Moon /> : <Sun />}
          {theme}
        </span>
      </div>
    </button>
  )
}

export default ThemeToggle
