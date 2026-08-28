import { Box, Paper, Stack, Typography } from '@mui/material'
import ApiIcon from '@mui/icons-material/Api'
import CodeIcon from '@mui/icons-material/Code'
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiMui,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
} from 'react-icons/si'
import Section from './Section.jsx'
import { skillGroups } from '../data.js'

const skillIcons = {
  'React.js': SiReact,
  'JavaScript (ES6+)': SiJavascript,
  'Tailwind CSS': SiTailwindcss,
  'Material UI (MUI)': SiMui,
  'HTML5 / CSS3': SiHtml5,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  MongoDB: SiMongodb,
  'REST APIs': ApiIcon,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': CodeIcon,
  'Figma (basic)': SiFigma,
}

const skillColors = {
  'React.js': '#61dafb',
  'JavaScript (ES6+)': '#f7df1e',
  'Tailwind CSS': '#38bdf8',
  'Material UI (MUI)': '#0081cb',
  'HTML5 / CSS3': '#e34f26',
  'Node.js': '#3c873a',
  'Express.js': '#b0b0b0',
  MongoDB: '#4db33d',
  'REST APIs': '#a78bfa',
  Git: '#f1502f',
  GitHub: '#ffffff',
  'VS Code': '#007acc',
  'Figma (basic)': '#f24e1e',
}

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
        {skillGroups.map((g) => (
          <Paper key={g.title} className="glass" sx={{ p: 3.5, borderRadius: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5 }}>
              {g.title}
            </Typography>
            <Stack spacing={1.5}>
              {g.items.map((item) => {
                const Icon = skillIcons[item]
                const color = skillColors[item] || '#cbb6ff'
                return (
                  <Box
                    key={item}
                    sx={{
                      px: 2,
                      py: 1.25,
                      borderRadius: 2,
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: 'rgba(255,255,255,0.03)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      transition: 'all .25s',
                      '&:hover': {
                        borderColor: color,
                        transform: 'translateX(6px)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        fontSize: 24,
                        color,
                        display: 'flex',
                        alignItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {Icon ? <Icon /> : null}
                    </Box>
                    <Typography variant="body2">{item}</Typography>
                  </Box>
                )
              })}
            </Stack>
          </Paper>
        ))}
      </Box>
    </Section>
  )
}
