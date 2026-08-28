import { Box, Button, Card, CardContent, Chip, Typography } from '@mui/material'
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium'
import LaunchIcon from '@mui/icons-material/Launch'
import Section from './Section.jsx'
import { certifications } from '../data.js'

export default function Certifications() {
  return (
    <Section
      id="certifications"
      title="Certifications"
      subtitle="Continuous learning — add your credentials here."
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {certifications.map((c) => (
          <Card
            key={c.title}
            className="glass"
            sx={{
              borderRadius: 4,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform .3s, box-shadow .3s',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: '0 18px 45px rgba(37,99,235,0.3)',
              },
            }}
          >
            <CardContent sx={{ p: 3.5, flexGrow: 1 }}>
              <WorkspacePremiumIcon className="gradient-text" sx={{ fontSize: 38 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1.5 }}>
                {c.title}
              </Typography>
              <Chip
                label={`${c.issuer} · ${c.year}`}
                size="small"
                sx={{ mt: 1, background: 'rgba(124,58,237,0.15)', color: '#cbb6ff' }}
              />
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1.5, lineHeight: 1.6 }}>
                {c.note}
              </Typography>
            </CardContent>
            {c.link && (
              <Box sx={{ px: 3.5, pb: 3 }}>
                <Button
                  fullWidth
                  variant="contained"
                  endIcon={<LaunchIcon />}
                  href={c.link}
                  target="_blank"
                  rel="noopener"
                  sx={{ background: 'linear-gradient(90deg,#7c3aed,#2563eb)' }}
                >
                  View Credential
                </Button>
              </Box>
            )}
          </Card>
        ))}
      </Box>
    </Section>
  )
}
