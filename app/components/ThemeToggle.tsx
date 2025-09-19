'use client'

import { useThemeMode } from '@/lib/ThemeContext'
import { ModeNight } from '@mui/icons-material'
import { IconButton } from '@mui/material'
import LightModeIcon from '@mui/icons-material/LightMode';

export default function ThemeToggle() {
  const { mode, toggleTheme } = useThemeMode()

  return (
    <IconButton onClick={toggleTheme}>
      {mode === 'light' ? <LightModeIcon /> : <ModeNight />}
    </IconButton>
  )
}