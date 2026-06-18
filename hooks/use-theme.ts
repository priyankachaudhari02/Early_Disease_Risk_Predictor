"use client"

import { useTheme as useNextTheme } from "next-themes"
import { useEffect, useState } from "react"

export type ThemeName = "light" | "dark" | "professional" | "wellness"

export function useTheme() {
  const { theme, setTheme, ...rest } = useNextTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const applyThemeClass = (themeName: ThemeName) => {
    const html = document.documentElement

    // Remove all theme classes
    html.classList.remove("dark", "theme-professional", "theme-wellness")

    // Apply new theme classes
    if (themeName === "dark") {
      html.classList.add("dark")
    } else if (themeName === "professional") {
      html.classList.add("theme-professional")
    } else if (themeName === "wellness") {
      html.classList.add("theme-wellness")
    }
  }

  const updateTheme = (newTheme: ThemeName) => {
    setTheme(newTheme)
    applyThemeClass(newTheme)
  }

  // Apply theme on mount and when theme changes
  useEffect(() => {
    if (mounted && theme) {
      applyThemeClass(theme as ThemeName)
    }
  }, [theme, mounted])

  return {
    theme: (theme as ThemeName) || "light",
    setTheme: updateTheme,
    mounted,
    ...rest,
  }
}
