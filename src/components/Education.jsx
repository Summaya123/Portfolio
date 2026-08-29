import { Box, Paper, Stack, Typography, Chip } from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'
import Section from './Section.jsx'
import { education } from '../data.js'

export default function Education() {
  return (
    <Section id="education" title="Education" subtitle="My academic foundation.">
      <Stack spacing={3} sx={{ maxWidth: 820, mx: 'auto' }}>
        {education.map((e, i) => (
          <Paper key={i} className="glass" sx={{ p: { xs: 3, md: 4 }, borderRadius: 4 }}>
            <Stack direction="row" spacing={3} alignItems="center">
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                  background: 'linear-gradient(135deg,#7c3aed,#2563eb)',
                }}
              >
                <SchoolIcon sx={{ color: '#fff' }} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {e.degree}
                </Typography>
                <Typography variant="subtitle1" className="gradient-text">
                  {e.school}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1 }}>
                  <Chip label={e.period} size="small" variant="outlined" />
                  <Box
                    sx={{
                      background: 'rgba(124,58,237,0.15)',
                      color: '#cbb6ff',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 999,
                      fontSize: '0.8rem',
                      maxWidth: '100%',
                      overflowWrap: 'break-word',
                      wordBreak: 'break-word',
                    }}
                  >
                    {e.detail}
                  </Box>
                </Stack>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Section>
  )
}
