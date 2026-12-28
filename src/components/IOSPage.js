import React from 'react';
import { Box, Container, Typography, Button, Divider, Paper } from '@mui/material';
import Grid2 from '@mui/material/Grid2';

const CHROME_EXT_URL =
  'https://chromewebstore.google.com/detail/echo-chamber/ihleleinncbgegegpiegibkbfbggncah?authuser=1&hl=en';

const features = [
  {
    title: 'Analyze anywhere',
    description:
      'Share a YouTube video, Reddit thread, or X post straight to Echo Chamber from any app — no copy-paste needed.',
  },
  {
    title: 'Same engine, mobile-native',
    description:
      'The same analysis you rely on in the Chrome extension, redesigned for the iPhone with a native share extension and deep-link support.',
  },
  {
    title: 'Private by design',
    description:
      'No tracking, no ads. Only the content you choose to analyze is sent to our servers.',
  },
];

const IOSPage = () => {
  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          minHeight: '50vh',
          bgcolor: '#f2a1c4',
          p: 4,
        }}
      >
        <Box
          component="img"
          src="/echo-chamber-high-resolution-logo.png"
          alt="Echo Chamber"
          sx={{ width: 96, height: 96, borderRadius: 3, mb: 2 }}
        />
        <Typography
          variant="h2"
          component="h1"
          sx={{ color: '#014397', marginBottom: '12px' }}
          gutterBottom
        >
          Echo Chamber on iOS
        </Typography>
        <Typography
          variant="h6"
          sx={{ color: '#014397', marginBottom: '24px', maxWidth: 640 }}
        >
          Coming to the App Store soon. Spot biased echo chambers on YouTube,
          Reddit, and X — right from your phone.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => window.open(CHROME_EXT_URL, '_blank')}
          >
            Use the Chrome extension meanwhile
          </Button>
        </Box>
      </Box>

      {/* Divider */}
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <Divider sx={{ width: '50%', borderColor: '#ccc' }} />
      </Box>

      {/* Features */}
      <Box sx={{ margin: '32px 0' }}>
        <Container>
          <Typography
            variant="h4"
            component="h2"
            align="center"
            sx={{ color: '#014397', mb: 4 }}
          >
            What you'll get
          </Typography>
          <Grid2 container spacing={4} justifyContent="center">
            {features.map((f) => (
              <Grid2 key={f.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Paper
                  elevation={2}
                  sx={{ p: 3, height: '100%', borderRadius: 2 }}
                >
                  <Typography
                    variant="h6"
                    sx={{ color: '#014397', mb: 1 }}
                    gutterBottom
                  >
                    {f.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {f.description}
                  </Typography>
                </Paper>
              </Grid2>
            ))}
          </Grid2>
        </Container>
      </Box>

      {/* Divider */}
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <Divider sx={{ width: '50%', borderColor: '#ccc' }} />
      </Box>

      {/* Closing CTA */}
      <Container sx={{ textAlign: 'center', pb: 8 }}>
        <Typography variant="h5" sx={{ color: '#014397', mb: 2 }}>
          Want to know when it ships?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Install the Chrome extension — we'll announce the iOS launch to our
          users first.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => window.open(CHROME_EXT_URL, '_blank')}
        >
          Install the Chrome extension
        </Button>
      </Container>
    </Box>
  );
};

export default IOSPage;
