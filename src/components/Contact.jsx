import { useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import SendIcon from '@mui/icons-material/Send'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CheckIcon from '@mui/icons-material/Check'
import Section from './Section.jsx'
import { profile } from '../data.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState('')

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const copy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      setTimeout(() => setCopied(''), 1500)
    } catch {
      /* clipboard not available */
    }
  }

  const socials = [
    { key: 'email', icon: EmailIcon, label: profile.email, value: profile.email, href: `mailto:${profile.email}` },
    { key: 'linkedin', icon: LinkedInIcon, label: 'LinkedIn', value: profile.linkedin, href: profile.linkedin },
    { key: 'github', icon: GitHubIcon, label: 'GitHub', value: profile.github, href: profile.github },
    { key: 'phone', icon: PhoneIcon, label: profile.phone, value: profile.phone, href: `tel:${profile.phone}` },
    { key: 'location', icon: LocationOnIcon, label: profile.location, value: profile.location, href: null, copy: false },
  ]

  return (
    <Section
      id="contact"
      title="Get In Touch"
      subtitle="Feel free to reach out — I'm available for MERN Stack roles."
    >
      <Paper className="glass" sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Let's connect
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7 }}>
              Whether you have a project in mind or want to hire, drop a message and
              I'll get back to you.
            </Typography>
            <Stack spacing={1.5}>
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <Stack key={s.key} direction="row" spacing={1.5} alignItems="center">
                    <IconButton
                      href={s.href || undefined}
                      target={s.href && s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener"
                      sx={{
                        background: 'rgba(124,58,237,0.15)',
                        color: '#cbb6ff',
                        '&:hover': { background: 'rgba(124,58,237,0.3)' },
                      }}
                    >
                      <Icon />
                    </IconButton>
                    <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
                      {s.label}
                    </Typography>
                    {s.copy !== false && (
                      <Tooltip title={copied === s.key ? 'Copied!' : 'Copy'}>
                        <IconButton
                          size="small"
                          onClick={() => copy(s.key, s.value)}
                          aria-label={`copy ${s.key}`}
                          sx={{ color: 'text.secondary' }}
                        >
                          {copied === s.key ? (
                            <CheckIcon fontSize="small" sx={{ color: '#86efac' }} />
                          ) : (
                            <ContentCopyIcon fontSize="small" />
                          )}
                        </IconButton>
                      </Tooltip>
                    )}
                  </Stack>
                )
              })}
            </Stack>
          </Grid>

          <Grid item xs={12} md={7}>
            <form onSubmit={handleSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  label="Your Name"
                  value={form.name}
                  onChange={update('name')}
                  required
                  fullWidth
                  variant="outlined"
                />
                <TextField
                  label="Your Email"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  required
                  fullWidth
                  variant="outlined"
                />
                <TextField
                  label="Message"
                  value={form.message}
                  onChange={update('message')}
                  required
                  fullWidth
                  multiline
                  minRows={4}
                  variant="outlined"
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={<SendIcon />}
                  sx={{ alignSelf: 'flex-start', background: 'linear-gradient(90deg,#7c3aed,#2563eb)' }}
                >
                  Send Message
                </Button>
                {sent && (
                  <Typography variant="body2" sx={{ color: '#86efac' }}>
                    Opening your email app… if nothing happened, email me at{' '}
                    {profile.email}.
                  </Typography>
                )}
              </Stack>
            </form>
          </Grid>
        </Grid>
      </Paper>
    </Section>
  )
}
