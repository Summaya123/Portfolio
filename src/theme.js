import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#7c3aed' },
    secondary: { main: '#2563eb' },
    background: {
      default: '#0b0f1a',
      paper: 'rgba(255,255,255,0.04)',
    },
    text: {
      primary: '#e8ecf4',
      secondary: '#9aa6c0',
    },
  },
  typography: {
    fontFamily: '"Inter","Poppins", system-ui, sans-serif',
    htmlFontSize: 17,
    h1: { fontFamily: '"Poppins", sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Poppins", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Poppins", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Poppins", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Poppins", sans-serif', fontWeight: 600 },
    body1: { fontSize: '1.06rem', lineHeight: 1.8 },
    body2: { fontSize: '0.98rem', lineHeight: 1.7 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 22, paddingBlock: 10 },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
  },
})

export default theme
