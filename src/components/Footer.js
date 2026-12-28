import React from 'react';
import { Container, Typography, Box, Stack, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: '#014397', py: 3 }}>
      <Container>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="body2" sx={{ color: '#fff' }}>
            &copy; {new Date().getFullYear()} Echo Chamber &middot; A product of{' '}
            <Link
              href="https://www.okorotechconsulting.com"
              target="_blank"
              rel="noopener"
              sx={{
                color: '#f2a1c4',
                fontWeight: 600,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Okoro Tech Consulting LLC
            </Link>
          </Typography>
          <Stack direction="row" spacing={3}>
            <Link
              component={RouterLink}
              to="/privacy"
              sx={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, textDecoration: 'none', '&:hover': { color: '#f2a1c4' } }}
            >
              Privacy
            </Link>
            <Link
              component={RouterLink}
              to="/support"
              sx={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, textDecoration: 'none', '&:hover': { color: '#f2a1c4' } }}
            >
              Support
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
