import { Box, Paper, Stack, Typography } from '@mui/material'
import WebIcon from '@mui/icons-material/Web'
import StorageIcon from '@mui/icons-material/Storage'
import BuildIcon from '@mui/icons-material/Build'
import Section from './Section.jsx'
import { skillGroups } from '../data.js'

const icons = { Web: WebIcon, Storage: StorageIcon, Build: BuildIcon }

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies I use to build things.">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {skillGroups.map((g) => {
          const Icon = icons[g.icon] || WebIcon
          return (
            <Paper key={g.title} className="glass" sx={{ p: 3.5, borderRadius: 4 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
                <Icon className="gradient-text" />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {g.title}
                </Typography>
              </Stack>
              <Stack spacing={1.5}>
                {g.items.map((item) => (
                  <Box
                    key={item}
                    sx={{
                      px: 2,
                      py: 1.25,
                      borderRadius: 2,
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: 'rgba(255,255,255,0.03)',
                      transition: 'all .25s',
                      '&:hover': {
                        borderColor: 'rgba(124,58,237,0.6)',
                        transform: 'translateX(6px)',
                      },
                    }}
                  >
                    <Typography variant="body2">{item}</Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          )
        })}
      </Box>
    </Section>
  )
}
