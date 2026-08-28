import { useEffect, useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import { motion } from 'framer-motion'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import { navItems, profile } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [anchor, setAnchor] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: scrolled ? 'rgba(11,15,26,0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.08)'
          : '1px solid transparent',
        transition: 'all .3s ease',
      }}
    >
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, md: 4 }, minHeight: 60 }}>
          <Typography
          variant="h6"
          sx={{ fontWeight: 800, letterSpacing: 0.5, flexGrow: 1, cursor: 'pointer' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="gradient-text">{profile.name}</span>
        </Typography>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
          {navItems.map((item) => (
            <Button key={item.id} color="inherit" onClick={() => go(item.id)}>
              {item.label}
            </Button>
          ))}
          <Button
            variant="contained"
            onClick={() => go('contact')}
            sx={{ ml: 1, background: 'linear-gradient(90deg,#7c3aed,#2563eb)' }}
          >
            Get in Touch
          </Button>
        </Box>

        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton color="inherit" onClick={(e) => setAnchor(e.currentTarget)}>
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchor}
            open={Boolean(anchor)}
            onClose={() => setAnchor(null)}
            PaperProps={{
              sx: { background: '#11162a', color: 'text.primary', mt: 1 },
            }}
          >
            {navItems.map((item) => (
              <MenuItem
                key={item.id}
                onClick={() => {
                  setAnchor(null)
                  go(item.id)
                }}
              >
                {item.label}
              </MenuItem>
            ))}
            <MenuItem
              onClick={() => {
                setAnchor(null)
                go('contact')
              }}
            >
              Get in Touch
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
