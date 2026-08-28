import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import LaunchIcon from '@mui/icons-material/Launch'
import CodeIcon from '@mui/icons-material/Code'
import Section from './Section.jsx'
import { projects } from '../data.js'

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="A few things I've designed and built."
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gap: 3,
        }}
      >
        {projects.map((p) => (
          <Card
            key={p.title}
            className="glass"
            sx={{
              borderRadius: 4,
              height: '100%',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform .3s, box-shadow .3s',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: '0 20px 50px rgba(124,58,237,0.35)',
              },
            }}
          >
            <Box
              sx={{
                height: 6,
                background: 'linear-gradient(90deg,#7c3aed,#2563eb)',
              }}
            />
            <CardContent sx={{ p: 3.5 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                <CodeIcon className="gradient-text" />
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {p.title}
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                {p.description}
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2.5, mb: 1 }}>
                {p.tech.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    size="small"
                    sx={{ background: 'rgba(37,99,235,0.14)', color: '#bcd2ff' }}
                  />
                ))}
              </Stack>
              {p.link && p.link !== '#' && (
                <Button
                  endIcon={<LaunchIcon />}
                  href={p.link}
                  target="_blank"
                  rel="noopener"
                  sx={{ mt: 1, color: '#cbb6ff' }}
                >
                  View Project
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </Box>
    </Section>
  )
}
