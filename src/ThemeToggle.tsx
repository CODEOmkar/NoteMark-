import { Button } from "react-bootstrap"
import { useEffect, useState } from "react"

// Minimal SVG icons for theme toggle
const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="4" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M8 3V1.5M8 14.5V13M13 8h1.5M1.5 8H3M11.5 11.5l1 1M3.5 3.5l1 1M11.5 4.5l1-1M3.5 12.5l1-1" 
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
)

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 2.5C5 2.5 2.5 5 2.5 8s2.5 6.5 6.5 6.5c1.83 0 3.44-.9 4.43-2.27-.37.1-.76.15-1.16.15-2.76 0-5-2.24-5-5 0-2.4 1.7-4.4 3.96-4.87A5.5 5.5 0 0 0 8 2.5z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(() => {
    // Check if we have a saved preference
    const saved = localStorage.getItem("theme")
    return saved === "light"
  })

  useEffect(() => {
    // Update the class on body when theme changes
    document.body.classList.toggle("light-mode", isLight)
    // Save preference
    localStorage.setItem("theme", isLight ? "light" : "dark")
  }, [isLight])

  return (
    <Button
      variant="outline-secondary"
      size="sm"
      onClick={() => setIsLight(prev => !prev)}
      title={`Switch to ${isLight ? "dark" : "light"} mode`}
      style={{ padding: "0.25rem 0.5rem", lineHeight: 1 }}
    >
      {isLight ? <MoonIcon /> : <SunIcon />}
    </Button>
  )
}