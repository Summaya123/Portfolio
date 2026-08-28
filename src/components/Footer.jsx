import { Box, IconButton, Stack, Typography } from '@mui/material'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import EmailIcon from '@mui/icons-material/Email'
import { profile } from '../data.js'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        py: 4,
        mt: 6,
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems="center"
        justifyContent="space-between"
        sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 3 } }}
      >
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          © {new Date().getFullYear()} {profile.name}. Built with React & MUI.
        </Typography>
        <Stack direction="row" spacing={1}>
          <IconButton href={profile.linkedin} target="_blank" rel="noopener" sx={{ color: 'text.secondary' }}>
            <LinkedInIcon />
          </IconButton>
          <IconButton href={profile.github} target="_blank" rel="noopener" sx={{ color: 'text.secondary' }}>
            <GitHubIcon />
          </IconButton>
          <IconButton href={`mailto:${profile.email}`} sx={{ color: 'text.secondary' }}>
            <EmailIcon />
          </IconButton>
        </Stack>
      </Stack>
    </Box>
  )
}
