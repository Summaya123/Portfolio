import { Box, Paper, Stack, Typography, Chip } from '@mui/material'
import WorkOutlineIcon from '@mui/icons-material/WorkOutline'
import Section from './Section.jsx'
import { experiences } from '../data.js'

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Where I've applied my skills in the real world."
    >
      <Box sx={{ position: 'relative', maxWidth: 820, mx: 'auto', pl: { xs: 3, md: 0 } }}>
        <Box
          sx={{
            position: 'absolute',
            left: { xs: 10, md: '50%' },
            top: 0,
            bottom: 0,
            width: 2,
            background: 'linear-gradient(#7c3aed,#2563eb)',
            opacity: 0.4,
          }}
        />
        {experiences.map((exp, i) => (
          <Box
            key={i}
            sx={{
              position: 'relative',
              mb: 4,
              width: { xs: '100%', md: '50%' },
              left: { md: i % 2 === 0 ? 0 : '50%' },
              pl: { xs: 4, md: 4 },
              pr: { md: i % 2 === 0 ? 4 : 0 },
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                left: { xs: -16, md: i % 2 === 0 ? 'auto' : -9 },
                right: { md: i % 2 === 0 ? -9 : 'auto' },
                top: 18,
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#7c3aed,#2563eb)',
                border: '3px solid #0b0f1a',
              }}
            />
            <Paper className="glass" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <WorkOutlineIcon className="gradient-text" />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {exp.role}
                </Typography>
              </Stack>
              <Typography variant="subtitle2" className="gradient-text">
                {exp.company}
              </Typography>
              <Chip
                label={exp.period}
                size="small"
                sx={{ my: 1.5, background: 'rgba(124,58,237,0.15)', color: '#cbb6ff' }}
              />
              <Box component="ul" sx={{ m: 0, pl: 2.5, color: 'text.secondary' }}>
                {exp.points.map((p, idx) => (
                  <Typography component="li" key={idx} variant="body2" sx={{ mb: 0.8, lineHeight: 1.6 }}>
                    {p}
                  </Typography>
                ))}
              </Box>
            </Paper>
          </Box>
        ))}
        <Box
          sx={{
            textAlign: 'center',
            mt: 2,
            width: '100%',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Chip
            label="Open to MERN Stack internships & entry-level roles"
            sx={{ background: 'rgba(37,99,235,0.15)', color: '#bcd2ff', fontWeight: 600 }}
          />
        </Box>
      </Box>
    </Section>
  )
}
