import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import SchoolIcon from '@mui/icons-material/School'
import Section from './Section.jsx'
import { about, profile } from '../data.js'

export default function About() {
  return (
    <Section id="about" title="About Me" subtitle="Get to know the person behind the code.">
      <Paper className="glass" sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={5}
          alignItems={{ xs: 'flex-start', md: 'center' }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {about.bio.map((p, i) => (
              <Typography
                key={i}
                variant="body1"
                sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.8 }}
              >
                {p}
              </Typography>
            ))}

            <Typography
              variant="subtitle1"
              sx={{ mt: 1, color: 'text.primary', fontWeight: 600 }}
            >
              Core Skills
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {about.coreSkills}
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              sx={{ mt: 2 }}
            >
              <Chip icon={<LocationOnIcon />} label={profile.location} variant="outlined" />
              <Chip icon={<PhoneIcon />} label={profile.phone} variant="outlined" />
              <Chip icon={<EmailIcon />} label={profile.email} variant="outlined" />
              <Chip icon={<SchoolIcon />} label="BS IT · 5th Semester" variant="outlined" />
            </Stack>

            <Button
              variant="contained"
              startIcon={<LinkedInIcon />}
              href={profile.linkedin}
              target="_blank"
              rel="noopener"
              sx={{ mt: 3, background: 'linear-gradient(90deg,#7c3aed,#2563eb)' }}
            >
              Connect on LinkedIn
            </Button>
          </Box>

          <Box
            sx={{
              width: '100%',
              maxWidth: 360,
              mx: { xs: 'auto', md: 'inherit' },
            }}
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(2, 1fr)' },
                gap: 2,
              }}
            >
              {about.highlights.map((h) => (
                <Paper
                  key={h.label}
                  className="glass"
                  sx={{ p: 2.5, textAlign: 'center', borderRadius: 3, minWidth: 0 }}
                >
                  <Typography
                    variant="h4"
                    className="gradient-text"
                    sx={{ fontWeight: 800, fontSize: { xs: '1.5rem', md: '1.9rem' }, lineHeight: 1.3, pb: 0.3, overflowWrap: 'break-word' }}
                  >
                    {h.value}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', mt: 0.5, overflowWrap: 'break-word' }}
                  >
                    {h.label}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Section>
  )
}
