import { motion } from 'framer-motion'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

export default function Section({ id, title, subtitle, children }) {
  return (
    <Box component="section" id={id} sx={{ py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 6 } }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {title && (
            <Box sx={{ textAlign: 'center', mb: 7, py: 1 }}>
              <Typography
                variant="h3"
                sx={{ fontWeight: 800, fontSize: { xs: 36, md: 52 }, lineHeight: 1.1 }}
              >
                {title}
              </Typography>
              <Box
                sx={{
                  width: 80,
                  height: 5,
                  borderRadius: 5,
                  mx: 'auto',
                  mt: 2,
                  background: 'linear-gradient(90deg,#7c3aed,#2563eb)',
                }}
              />
              {subtitle && (
                <Typography
                  variant="body1"
                  sx={{ color: 'text.secondary', mt: 2.5, maxWidth: 680, mx: 'auto', fontSize: { xs: 17, md: 19 } }}
                >
                  {subtitle}
                </Typography>
              )}
            </Box>
          )}
          {children}
        </motion.div>
      </Container>
    </Box>
  )
}
