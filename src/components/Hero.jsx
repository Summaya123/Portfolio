import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Paper from '@mui/material/Paper'
import { motion } from 'framer-motion'
import DownloadIcon from '@mui/icons-material/Download'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { SiReact, SiNodedotjs, SiMongodb, SiGit, SiMui, SiTailwindcss } from 'react-icons/si'
import { profile, techStack } from '../data.js'

const techIcons = {
  React: SiReact,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
  Git: SiGit,
  MUI: SiMui,
  Tailwind: SiTailwindcss,
}

function useTyping(words, speed = 90) {
  const [text, setText] = useState('')
  const [wi, setWi] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wi % words.length]
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1))
        if (text.length + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1200)
        }
      } else {
        setText(word.slice(0, text.length - 1))
        if (text.length === 0) {
          setDeleting(false)
          setWi(wi + 1)
        }
      }
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timer)
  }, [text, deleting, wi, words, speed])

  return text
}

export default function Hero() {
  const typed = useTyping([
    'React.js Enthusiast',
    'UI Builder',
    'Problem Solver',
    'Full-Stack Learner',
  ])

  return (
    <Box
      component="section"
      id="home"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 12, md: 10 },
        pb: 6,
        overflow: 'hidden',
      }}
    >
      {/* decorative background blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.35), transparent 70%)',
          filter: 'blur(20px)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.28), transparent 70%)',
          filter: 'blur(20px)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={5}
          alignItems="center"
        >
          <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Typography
                sx={{ color: 'text.secondary', letterSpacing: 3, fontWeight: 600, fontSize: 18 }}
              >
                HELLO, I'M
              </Typography>
              <Typography
                variant="h1"
                sx={{ fontSize: { xs: 56, md: 84 }, lineHeight: 1.02, mt: 1, fontWeight: 800 }}
              >
                {profile.name}
              </Typography>
              <Typography
                variant="h4"
                sx={{ mt: 1.5, fontWeight: 700, color: '#cbb6ff', fontSize: { xs: 22, md: 34 }, lineHeight: 1.4 }}
              >
                Aspiring MERN Stack Developer
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ mt: 1, color: 'text.secondary', fontWeight: 600, fontSize: { xs: 15, md: 18 } }}
              >
                Currently in 5th Semester · BS IT, Bahria University
              </Typography>
              <Typography
                variant="h6"
                sx={{ mt: 1, fontWeight: 600, minHeight: 34, color: 'text.secondary' }}
              >
                <span className="gradient-text">{typed}</span>
                <Box
                  component="span"
                  sx={{
                    display: 'inline-block',
                    width: 3,
                    height: 26,
                    ml: 0.5,
                    background: '#a78bfa',
                    animation: 'float 1s infinite',
                    verticalAlign: 'middle',
                  }}
                />
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{
                  mt: 2,
                  color: 'text.secondary',
                  justifyContent: { xs: 'center', md: 'flex-start' },
                }}
              >
                <LocationOnIcon fontSize="small" />
                <Typography variant="body1">{profile.location}</Typography>
              </Stack>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ mt: 4, justifyContent: { xs: 'center', md: 'flex-start' } }}
              >
                <Button
                  variant="contained"
                  size="large"
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  sx={{ background: 'linear-gradient(90deg,#7c3aed,#2563eb)', fontSize: 16 }}
                >
                  Get in Touch
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<DownloadIcon />}
                  href={profile.cvUrl}
                  download
                  sx={{ fontSize: 16 }}
                >
                  Download CV
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<LinkedInIcon />}
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener"
                  sx={{ fontSize: 16 }}
                >
                  LinkedIn
                </Button>
              </Stack>

              <Stack
                direction="row"
                spacing={2}
                sx={{ mt: 3, justifyContent: { xs: 'center', md: 'flex-start' } }}
              >
                <Button
                  color="inherit"
                  href={profile.github}
                  target="_blank"
                  rel="noopener"
                  startIcon={<GitHubIcon />}
                  sx={{ fontSize: 16 }}
                >
                  GitHub
                </Button>
              </Stack>
            </motion.div>
          </Box>

          <Box sx={{ flex: '0 0 auto', width: { xs: '100%', md: 'auto' } }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: 'text.secondary',
                  letterSpacing: 2,
                  textAlign: { xs: 'center', md: 'left' },
                  display: 'block',
                  mb: 1.5,
                  fontSize: 15,
                }}
              >
                My Toolkit
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(3, 1fr)', md: 'repeat(3, 1fr)' },
                  gap: 2,
                  maxWidth: 380,
                }}
              >
                {techStack.map((t, i) => {
                  const Icon = techIcons[t.name]
                  return (
                    <motion.div
                      key={t.name}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                    >
                      <Paper
                        className="glass"
                        sx={{
                          p: 2.5,
                          borderRadius: 3,
                          textAlign: 'center',
                          transition: 'transform .25s, border-color .25s',
                          '&:hover': {
                            transform: 'translateY(-5px)',
                            borderColor: t.color,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            fontSize: 34,
                            color: t.color,
                            mb: 1,
                            display: 'flex',
                            justifyContent: 'center',
                          }}
                        >
                          {Icon ? <Icon /> : null}
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {t.name}
                        </Typography>
                      </Paper>
                    </motion.div>
                  )
                })}
              </Box>
            </motion.div>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
