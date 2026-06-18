"use client"

import { Moon, Sun, Palette, Leaf } from "lucide-react"
import { useTheme as useNextTheme } from "next-themes"
import { motion } from "framer-motion"
import { useState } from "react"

export function ThemeSwitcher() {
  const { theme, setTheme: setNextTheme } = useNextTheme()
  const [open, setOpen] = useState(false)

  const setTheme = (themeName: string) => {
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

    setNextTheme(themeName)
  }

  const themes = [
    { name: "light", icon: Sun, label: "Light" },
    { name: "dark", icon: Moon, label: "Dark" },
    { name: "professional", icon: Palette, label: "Professional" },
    { name: "wellness", icon: Leaf, label: "Wellness" },
  ]

  return (
    <div className="relative">
      <motion.button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Sun className="w-4 h-4 text-foreground" />
      </motion.button>

      {open && (
        <motion.div
          className="absolute top-12 right-0 bg-card border border-border rounded-lg shadow-lg p-2 space-y-1 z-50"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {themes.map(({ name, icon: Icon, label }) => (
            <motion.button
              key={name}
              onClick={() => {
                setTheme(name)
                setOpen(false)
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                theme === name ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-4 h-4" />
              {label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  )
}
